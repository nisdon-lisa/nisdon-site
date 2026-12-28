Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$sourcePath = Join-Path $root 'src\assets\nisdon-shield-mark.png'
$horizontalPath = Join-Path $root 'src\assets\nisdon-logo-horizontal.png'
$verticalPath = Join-Path $root 'src\assets\nisdon-logo-vertical.png'

function New-Canvas([int]$width, [int]$height) {
    $bitmap = [System.Drawing.Bitmap]::new($width, $height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.Clear([System.Drawing.Color]::White)
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    return @($bitmap, $graphics)
}

function New-BrandColor([string]$hex) {
    return [System.Drawing.ColorTranslator]::FromHtml($hex)
}

$mark = [System.Drawing.Image]::FromFile($sourcePath)
$navy = New-BrandColor '#164B91'
$orange = New-BrandColor '#E8752A'

# Horizontal: original shield at left, wordmark at right.
$horizontalCanvas = New-Canvas 1600 520
$horizontalBitmap = $horizontalCanvas[0]
$horizontalGraphics = $horizontalCanvas[1]
$horizontalGraphics.DrawImage($mark, [System.Drawing.Rectangle]::new(100, 85, 330, 350))
$orangeBrush = [System.Drawing.SolidBrush]::new($orange)
$navyBrush = [System.Drawing.SolidBrush]::new($navy)
$horizontalGraphics.FillRectangle($orangeBrush, 495, 125, 10, 270)
$horizontalFont = [System.Drawing.Font]::new('Arial', 182, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$horizontalGraphics.DrawString('NISDON', $horizontalFont, $navyBrush, 565, 132)
$horizontalGraphics.FillRectangle($navyBrush, 579, 342, 805, 9)
$horizontalBitmap.Save($horizontalPath, [System.Drawing.Imaging.ImageFormat]::Png)
$horizontalFont.Dispose()
$horizontalGraphics.Dispose()
$horizontalBitmap.Dispose()

# Vertical: original shield above a centered wordmark.
$verticalCanvas = New-Canvas 820 980
$verticalBitmap = $verticalCanvas[0]
$verticalGraphics = $verticalCanvas[1]
$verticalGraphics.DrawImage($mark, [System.Drawing.Rectangle]::new(220, 95, 380, 402))
$verticalFont = [System.Drawing.Font]::new('Arial', 148, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$centered = [System.Drawing.StringFormat]::new()
$centered.Alignment = [System.Drawing.StringAlignment]::Center
$verticalGraphics.DrawString('NISDON', $verticalFont, $navyBrush, [System.Drawing.RectangleF]::new(0, 565, 820, 175), $centered)
$verticalGraphics.FillRectangle($orangeBrush, 174, 754, 472, 10)
$verticalBitmap.Save($verticalPath, [System.Drawing.Imaging.ImageFormat]::Png)
$centered.Dispose()
$verticalFont.Dispose()
$verticalGraphics.Dispose()
$verticalBitmap.Dispose()

$mark.Dispose()
$orangeBrush.Dispose()
$navyBrush.Dispose()
