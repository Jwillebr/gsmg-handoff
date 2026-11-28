# S9: read-only GET test of the specific URL byte selected by S6.
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Net.Http
$researchRoot=$PSScriptRoot
$projectRoot=Split-Path -Parent $researchRoot
$s3=Get-Content -LiteralPath (Join-Path $researchRoot 'marker-alignment-S3.json') -Raw | ConvertFrom-Json
$s6=Get-Content -LiteralPath (Join-Path $researchRoot 'byte-bridge-S6.json') -Raw | ConvertFrom-Json
$original=[string]$s3.recoveredUrl
$index=[int]$s6.offWhite.byteIndexZeroBased
if($index -ne 20 -or $original[$index] -ne 'n'){throw 'Unexpected source pointer'}
function Replace-SelectedByte([int]$Value){$original.Substring(0,$index)+[char]$Value+$original.Substring($index+1)}
$cases=@(
    @{name='baseline';hostPath=$original},
    @{name='marker-parity-flip';hostPath=(Replace-SelectedByte ([int][char]'n' -bxor 1))},
    @{name='offwhite-bit-flip';hostPath=(Replace-SelectedByte ([int][char]'n' -bxor 16))},
    @{name='marked-byte-delete';hostPath=($original.Substring(0,$index)+$original.Substring($index+1))},
    @{name='marked-byte-uppercase';hostPath=(Replace-SelectedByte ([int][char]'N'))},
    @{name='unrelated-control';hostPath='gsmg.io/gsmg-research-control-20261128'}
)
$privateDirectory=Join-Path $projectRoot '.gsmg-private\routes-S9'
New-Item -ItemType Directory -Path $privateDirectory -Force | Out-Null
$handler=New-Object System.Net.Http.HttpClientHandler
$handler.AllowAutoRedirect=$false
$client=New-Object System.Net.Http.HttpClient($handler)
$client.Timeout=[TimeSpan]::FromSeconds(15)
$results=@()
try{
    foreach($case in $cases){
        $url='https://'+$case.hostPath
        try{
            $response=$client.GetAsync($url).GetAwaiter().GetResult()
            try{
                $bytes=$response.Content.ReadAsByteArrayAsync().GetAwaiter().GetResult()
                [IO.File]::WriteAllBytes((Join-Path $privateDirectory ($case.name+'.bin')),$bytes)
                $text=[Text.Encoding]::UTF8.GetString($bytes)
                $results += [ordered]@{
                    name=$case.name;url=$url;status=[int]$response.StatusCode
                    bytes=$bytes.Length
                    bodySha256=([BitConverter]::ToString([Security.Cryptography.SHA256]::Create().ComputeHash($bytes))).Replace('-','').ToLower()
                    contentType=[string]$response.Content.Headers.ContentType
                    location=[string]$response.Headers.Location
                    hasForm=($text -match '(?i)<form\b');hasTextarea=($text -match '(?i)<textarea\b')
                }
            }finally{$response.Dispose()}
        }catch{
            $results += [ordered]@{name=$case.name;url=$url;error=$_.Exception.Message}
        }
    }
}finally{$client.Dispose();$handler.Dispose()}
[ordered]@{
    id='S9-2026-11-28';auditedAt=(Get-Date).ToUniversalTime().ToString('o')
    generatorSha256=(Get-FileHash -LiteralPath $PSCommandPath -Algorithm SHA256).Hash.ToLower()
    s6Sha256=(Get-FileHash -LiteralPath (Join-Path $researchRoot 'byte-bridge-S6.json') -Algorithm SHA256).Hash.ToLower()
    method='Six read-only GETs: original URL, four exact byte-21 variants, and unrelated route control. No redirects followed, forms submitted or URL-wide scan.'
    results=$results
    limitation='Tests only these exact live paths at this time. Error or matching response bodies do not disprove every interpretation of S6 or establish historical behavior.'
}|ConvertTo-Json -Depth 6
