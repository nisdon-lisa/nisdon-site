param(
  [string]$Source = "src/assets/product-library-unified",
  [string]$Backup = "src/assets/product-library-unified-backup-before-normalization",
  [switch]$Apply,
  [switch]$Relaxed,
  [switch]$DarkSubject,
  [string[]]$Include = @()
)

Add-Type -AssemblyName System.Drawing

$canvasWidth = 1600
$canvasHeight = 900
$targetWidth = [int]($canvasWidth * 0.634)
$targetHeight = [int]($canvasHeight * 0.58)
$bottomMargin = [int]($canvasHeight * 0.129)
$background = [System.Drawing.Color]::FromArgb(248, 247, 247)

function Test-BackgroundPixel([System.Drawing.Color]$color) {
  $max = [Math]::Max($color.R, [Math]::Max($color.G, $color.B))
  $min = [Math]::Min($color.R, [Math]::Min($color.G, $color.B))
  if ($DarkSubject) { return ((0.2126 * $color.R) + (0.7152 * $color.G) + (0.0722 * $color.B) -gt 185) }
  if ($Relaxed) { return ($max - $min -lt 38 -and $min -gt 185) }
  return ($max - $min -lt 16 -and $min -gt 220)
}

function Get-SubjectBounds([System.Drawing.Bitmap]$bitmap) {
  $left = $bitmap.Width; $top = $bitmap.Height; $right = -1; $bottom = -1
  $step = 2
  for ($y = 0; $y -lt $bitmap.Height; $y += $step) {
    for ($x = 0; $x -lt $bitmap.Width; $x += $step) {
      if (-not (Test-BackgroundPixel $bitmap.GetPixel($x, $y))) {
        if ($x -lt $left) {$left = $x}; if ($x -gt $right) {$right = $x}
        if ($y -lt $top) {$top = $y}; if ($y -gt $bottom) {$bottom = $y}
      }
    }
  }
  if ($right -lt 0) { return $null }
  $padX = [Math]::Max(4, [int](($right - $left + 1) * 0.01))
  $padY = [Math]::Max(4, [int](($bottom - $top + 1) * 0.015))
  $left = [Math]::Max(0, $left - $padX); $top = [Math]::Max(0, $top - $padY)
  $right = [Math]::Min($bitmap.Width - 1, $right + $padX); $bottom = [Math]::Min($bitmap.Height - 1, $bottom + $padY)
  return [System.Drawing.Rectangle]::FromLTRB($left, $top, $right + 1, $bottom + 1)
}

function Normalize-Image([string]$path, [string]$destination) {
  $source = [System.Drawing.Bitmap]::new($path)
  try {
    $bounds = Get-SubjectBounds $source
    if ($null -eq $bounds) { return $false }
    $coverageW = $bounds.Width / $source.Width
    $coverageH = $bounds.Height / $source.Height
    if ($coverageW -gt 0.96 -or $coverageH -gt 0.94) { return $false }

    $scale = [Math]::Min($targetWidth / $bounds.Width, $targetHeight / $bounds.Height)
    $drawWidth = [Math]::Max(1, [int][Math]::Round($bounds.Width * $scale))
    $drawHeight = [Math]::Max(1, [int][Math]::Round($bounds.Height * $scale))
    $output = [System.Drawing.Bitmap]::new($canvasWidth, $canvasHeight, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    try {
      $graphics = [System.Drawing.Graphics]::FromImage($output)
      try {
        $graphics.Clear($background)
        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $x = [int][Math]::Round(($canvasWidth - $drawWidth) / 2)
        $y = $canvasHeight - $bottomMargin - $drawHeight
        $graphics.DrawImage($source, [System.Drawing.Rectangle]::new($x, $y, $drawWidth, $drawHeight), $bounds, [System.Drawing.GraphicsUnit]::Pixel)
      } finally { $graphics.Dispose() }
      $output.Save($destination, [System.Drawing.Imaging.ImageFormat]::Png)
    } finally { $output.Dispose() }
    return $true
  } finally { $source.Dispose() }
}

$root = Resolve-Path $Source
$backupPath = Join-Path (Split-Path $root -Parent) (Split-Path $Backup -Leaf)
if ($Apply -and -not (Test-Path $backupPath)) {
  Copy-Item $root $backupPath -Recurse
}

$files = Get-ChildItem $root -File -Filter '*.png'
if ($Include.Count -gt 0) { $files = $files | Where-Object { $_.Name -in $Include } }
$results = foreach ($file in $files) {
  $temp = "$($file.FullName).normalizing.tmp.png"
  $ok = Normalize-Image $file.FullName $temp
  if ($ok -and $Apply) { Move-Item $temp $file.FullName -Force } elseif (Test-Path $temp) { Remove-Item $temp }
  [pscustomobject]@{ File=$file.Name; Normalized=$ok }
}
$results | ConvertTo-Json -Depth 2
