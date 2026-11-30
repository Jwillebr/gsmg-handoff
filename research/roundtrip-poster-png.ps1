param([Parameter(Mandatory=$true)][string]$InputPath,
      [Parameter(Mandatory=$true)][string]$OutputPath)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$bitmap=[Drawing.Bitmap]::new($InputPath)
try { $bitmap.Save($OutputPath,[Drawing.Imaging.ImageFormat]::Png) }
finally { $bitmap.Dispose() }
