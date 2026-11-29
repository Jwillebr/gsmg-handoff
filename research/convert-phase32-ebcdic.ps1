param([Parameter(Mandatory=$true)][string]$InputPath,
      [Parameter(Mandatory=$true)][string]$OutputPath)
$ErrorActionPreference = 'Stop'
$latin = [System.Text.Encoding]::GetEncoding(28591)
$ebcdic = [System.Text.Encoding]::GetEncoding(1141, [System.Text.EncoderExceptionFallback]::new(), [System.Text.DecoderExceptionFallback]::new())
$phaseBytes = [System.IO.File]::ReadAllBytes($InputPath)
$blocks = $latin.GetString($phaseBytes) -split '\r?\n\r?\n'
if ($blocks.Count -ne 6) { throw 'Unexpected phase block count' }
# The required direction is Latin-1 byte values -> Unicode -> encode CP1141.
# Decoding the raw bytes as CP1141 goes in the opposite direction.
$letters = $ebcdic.GetBytes($blocks[2])
if ($letters.Length -ne 1539 -or @($letters | Where-Object { $_ -lt 97 -or $_ -gt 122 }).Count -ne 0) { throw 'Expected 1539 lowercase ASCII bytes' }
[System.IO.File]::WriteAllBytes($OutputPath, $letters)
