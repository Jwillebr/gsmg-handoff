param([Parameter(Mandatory=$true)][string]$ImagePath)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$bitmap = [Drawing.Bitmap]::new((Resolve-Path -LiteralPath $ImagePath).Path)
try {
    if ($bitmap.Width -ne 350 -or $bitmap.Height -ne 350) { throw 'Expected original grid' }
    $palette=@{}; $cells=@{}; $minX=350; $maxX=-1; $minY=350; $maxY=-1
    for($y=0;$y -lt 350;$y++){for($x=0;$x -lt 350;$x++){
        $pixel=$bitmap.GetPixel($x,$y)
        $hex='{0:x2}{1:x2}{2:x2}' -f $pixel.R,$pixel.G,$pixel.B
        $palette[$hex]++
        if($hex -eq 'fefefe'){
            $cellKey=([int][Math]::Floor($y/25)).ToString()+','+([int][Math]::Floor($x/25)).ToString()
            $cells[$cellKey]++
            $minX=[Math]::Min($minX,$x);$maxX=[Math]::Max($maxX,$x)
            $minY=[Math]::Min($minY,$y);$maxY=[Math]::Max($maxY,$y)
        }
    }}
    [ordered]@{
        source='https://gsmg.io/img/follow_the_white_rabbit.png'
        auditedAt=(Get-Date).ToUniversalTime().ToString('o')
        imageSha256=(Get-FileHash -LiteralPath $ImagePath -Algorithm SHA256).Hash.ToLower()
        method='Exact RGB census; fefefe cell coordinates are zero-based row,column on 25px cells.'
        palette=$palette; offWhiteCells=$cells
        offWhiteBoundsZeroBased=@{minX=$minX;maxX=$maxX;minY=$minY;maxY=$maxY}
    } | ConvertTo-Json -Depth 5
} finally { $bitmap.Dispose() }
