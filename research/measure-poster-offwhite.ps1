param([Parameter(Mandatory=$true)][string]$ImagePath,
      [Parameter(Mandatory=$true)][string]$OutputPath)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$bitmap=[Drawing.Bitmap]::new($ImagePath)
try {
    if($bitmap.Width -ne 1048 -or $bitmap.Height -ne 1556){throw 'Unexpected poster dimensions'}
    $side=1047
    $separator=$bitmap.GetPixel(0,$side)
    if($separator.R -lt 180 -or $separator.G -gt 80 -or $separator.B -gt 80){throw 'Expected red separator'}
    $palette=@{};$cells=@();$minFeX=$side;$minFeY=$side;$maxFeX=-1;$maxFeY=-1
    for($r=0;$r -lt 14;$r++){for($c=0;$c -lt 14;$c++){
        $top=[int][Math]::Floor($r*$side/14);$bottom=[int][Math]::Floor(($r+1)*$side/14)
        $left=[int][Math]::Floor($c*$side/14);$right=[int][Math]::Floor(($c+1)*$side/14)
        $margin=8;$fe=0;$centerFe=0;$centerTotal=0;$alphaOther=0
        for($y=$top;$y -lt $bottom;$y++){for($x=$left;$x -lt $right;$x++){
            $p=$bitmap.GetPixel($x,$y)
            $rgb='{0:x2}{1:x2}{2:x2}' -f $p.R,$p.G,$p.B
            $palette[$rgb]++
            if($p.A -ne 255){$alphaOther++}
            $inside=$y -ge ($top+$margin) -and $y -lt ($bottom-$margin) -and $x -ge ($left+$margin) -and $x -lt ($right-$margin)
            if($inside){$centerTotal++}
            if($rgb -eq 'fefefe'){
                $fe++;if($inside){$centerFe++}
                $minFeX=[Math]::Min($minFeX,$x);$minFeY=[Math]::Min($minFeY,$y)
                $maxFeX=[Math]::Max($maxFeX,$x);$maxFeY=[Math]::Max($maxFeY,$y)
            }
        }}
        if($fe -gt 0 -or ($r -eq 7 -and $c -eq 4)){
            $cells+=[ordered]@{rowZeroBased=$r;columnZeroBased=$c;bounds=@($left,$top,($right-1),($bottom-1));pixels=($bottom-$top)*($right-$left);offWhitePixels=$fe;interiorMargin=8;interiorPixels=$centerTotal;interiorOffWhitePixels=$centerFe;nonopaquePixels=$alphaOther}
        }
    }}
    [ordered]@{width=$bitmap.Width;height=$bitmap.Height;gridSide=$side;gridPixels=$side*$side;palette=$palette;offWhiteBoundsInclusive=@($minFeX,$minFeY,$maxFeX,$maxFeY);cellsWithOffWhiteOrPredictedCell=$cells;method='Exact RGB FEFEFE census in the same 1047-square bounds as S45; fixed floor bins; also count eight-pixel-inset interiors to exclude boundary overlap'} | ConvertTo-Json -Depth 7 | Set-Content -LiteralPath $OutputPath -Encoding utf8
}finally{$bitmap.Dispose()}
