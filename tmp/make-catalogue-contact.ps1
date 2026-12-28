param(
  [int]$Start,
  [int]$End,
  [string]$Output
)

Add-Type -AssemblyName System.Drawing
$cellWidth = 360
$cellHeight = 280
$columns = 5
$count = $End - $Start + 1
$rows = [Math]::Ceiling($count / $columns)
$bitmap = [System.Drawing.Bitmap]::new($cellWidth * $columns, $cellHeight * $rows)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.Clear([System.Drawing.Color]::White)
$graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$font = [System.Drawing.Font]::new('Arial', 24, [System.Drawing.FontStyle]::Bold)
$brush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(13, 36, 59))

try {
  for ($model = $Start; $model -le $End; $model += 1) {
    $index = $model - $Start
    $column = $index % $columns
    $row = [Math]::Floor($index / $columns)
    $x = $column * $cellWidth
    $y = $row * $cellHeight
    $path = Join-Path $PSScriptRoot "..\src\assets\catalogue\products\$('{0:D3}' -f $model).jpg"
    if (Test-Path $path) {
      $image = [System.Drawing.Image]::FromFile($path)
      try {
        $scale = [Math]::Min(($cellWidth - 20) / $image.Width, ($cellHeight - 52) / $image.Height)
        $drawWidth = [Math]::Round($image.Width * $scale)
        $drawHeight = [Math]::Round($image.Height * $scale)
        $drawX = $x + [Math]::Round(($cellWidth - $drawWidth) / 2)
        $drawY = $y + 38 + [Math]::Round((($cellHeight - 38) - $drawHeight) / 2)
        $graphics.DrawImage($image, $drawX, $drawY, $drawWidth, $drawHeight)
      } finally {
        $image.Dispose()
      }
    }
    $graphics.DrawString(('{0:D3}' -f $model), $font, $brush, $x + 12, $y + 6)
  }
  $bitmap.Save($Output, [System.Drawing.Imaging.ImageFormat]::Png)
} finally {
  $brush.Dispose()
  $font.Dispose()
  $graphics.Dispose()
  $bitmap.Dispose()
}
