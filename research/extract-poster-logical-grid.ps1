param([Parameter(Mandatory=$true)][string]$ImagePath,
      [Parameter(Mandatory=$true)][string]$OutputPath)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$bitmap=[Drawing.Bitmap]::new($ImagePath)
try {
    $side=-1
    for($y=0;$y -lt $bitmap.Height;$y++) {
        $pixel=$bitmap.GetPixel(0,$y)
        if($pixel.R -gt 180 -and $pixel.G -lt 80 -and $pixel.B -lt 80){$side=$y;break}
    }
    if($side -lt 1 -or [Math]::Abs($bitmap.Width-$side) -gt 1){throw 'No near-square grid above red separator'}
    $red=0
    for($x=0;$x -lt $side;$x++){$pixel=$bitmap.GetPixel($x,$side);if($pixel.R -gt 180 -and $pixel.G -lt 80 -and $pixel.B -lt 80){$red++}}
    if($red -lt $side*0.95){throw 'Separator does not span grid'}
    $rows=@();$minimumMajority=1.0
    for($r=0;$r -lt 14;$r++){
        $line=''
        for($c=0;$c -lt 14;$c++){
            $counts=@{}
            $top=[int][Math]::Floor($r*$side/14);$bottom=[int][Math]::Floor(($r+1)*$side/14)
            $left=[int][Math]::Floor($c*$side/14);$right=[int][Math]::Floor(($c+1)*$side/14)
            for($y=$top;$y -lt $bottom;$y++){for($x=$left;$x -lt $right;$x++){
                $p=$bitmap.GetPixel($x,$y)
                $kind=if($p.B -gt 150 -and $p.R -lt 100 -and $p.G -lt 130){'B'}
                elseif($p.R -gt 200 -and $p.G -gt 200 -and $p.B -lt 100){'Y'}
                elseif($p.R -lt 100 -and $p.G -lt 100 -and $p.B -lt 100){'1'}
                elseif($p.R -gt 240 -and $p.G -gt 240 -and $p.B -gt 240){'0'}
                else{throw "Unexpected pixel at $x,$y"}
                $counts[$kind]++
            }}
            $mode=$counts.GetEnumerator() | Sort-Object Value -Descending | Select-Object -First 1
            $minimumMajority=[Math]::Min($minimumMajority,$mode.Value/(($bottom-$top)*($right-$left)))
            $line+=$mode.Key
        }
        $rows+=$line
    }
    [ordered]@{width=$bitmap.Width;height=$bitmap.Height;gridSquareSide=$side;separatorRowZeroBased=$side;separatorRedPixels=$red;method='Source red separator bounds top square; floor-divide into 14x14 bins, same fixed colour thresholds as original small-grid audit, dominant class per bin';minimumMajorityFraction=$minimumMajority;rows=$rows} | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath $OutputPath -Encoding utf8
}finally{$bitmap.Dispose()}
