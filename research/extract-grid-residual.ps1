param([Parameter(Mandatory=$true)][string]$ImagePath,
      [Parameter(Mandatory=$true)][string]$GridPath,
      [Parameter(Mandatory=$true)][string]$OutputPath)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$grid=Get-Content -LiteralPath $GridPath -Raw | ConvertFrom-Json
$bitmap=[Drawing.Bitmap]::new($ImagePath)
function PixelClass($pixel) {
    $hex='{0:x2}{1:x2}{2:x2}' -f $pixel.R,$pixel.G,$pixel.B
    switch($hex){'000000' {'1'} 'ffffff' {'0'} 'fefefe' {'0'} '3f48cc' {'B'} 'fff200' {'Y'} default {throw "Unexpected colour $hex"}}
}
try {
    if($bitmap.Width -ne 350 -or $bitmap.Height -ne 350){throw 'Unexpected image size'}
    $residualRows=@();$changedBlocks=0;$minR=70;$maxR=-1;$minC=70;$maxC=-1
    for($r=0;$r -lt 70;$r++) {
        $line=''
        for($c=0;$c -lt 70;$c++) {
            $kind=PixelClass ($bitmap.GetPixel($c*5,$r*5))
            for($dy=0;$dy -lt 5;$dy++){for($dx=0;$dx -lt 5;$dx++){
                if((PixelClass ($bitmap.GetPixel($c*5+$dx,$r*5+$dy))) -ne $kind){throw 'Nonuniform five-pixel block'}
            }}
            $coarse=[string]$grid.rows[[int][Math]::Floor($r/5)][[int][Math]::Floor($c/5)]
            if($kind -ne $coarse){
                if($kind -notin @('0','1') -or $coarse -notin @('0','1')){throw 'Nonbinary residual'}
                $line+='1';$changedBlocks++
                $minR=[Math]::Min($minR,$r);$maxR=[Math]::Max($maxR,$r)
                $minC=[Math]::Min($minC,$c);$maxC=[Math]::Max($maxC,$c)
            }else{$line+='0'}
        }
        $residualRows+=$line
    }
    if($changedBlocks -eq 0){throw 'No residual'}
    $crop=@();for($r=$minR;$r -le $maxR;$r++){$crop+=$residualRows[$r].Substring($minC,$maxC-$minC+1)}
    $hasher=[System.Security.Cryptography.SHA256]::Create()
    try { $imageHash=[BitConverter]::ToString($hasher.ComputeHash([System.IO.File]::ReadAllBytes($ImagePath))).Replace('-','').ToLower() } finally { $hasher.Dispose() }
    [ordered]@{imageSha256=$imageHash;blockSize=5;allFivePixelBlocksUniform=$true;changedBlocks=$changedBlocks;changedPixels=$changedBlocks*25;boundsInFivePixelBlocks=@{minRow=$minR;maxRow=$maxR;minColumn=$minC;maxColumn=$maxC};width=$maxC-$minC+1;height=$maxR-$minR+1;crop=$crop} | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $OutputPath -Encoding utf8
}finally{$bitmap.Dispose()}
