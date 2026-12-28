Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$markPath = Join-Path $root 'src\assets\nisdon-shield-mark.png'
$horizontalPath = Join-Path $root 'src\assets\nisdon-brand-horizontal-pro.png'
$verticalPath = Join-Path $root 'src\assets\nisdon-brand-vertical-pro.png'
$horizontalCompactPath = Join-Path $root 'src\assets\nisdon-brand-horizontal-compact.png'
$verticalCompactPath = Join-Path $root 'src\assets\nisdon-brand-vertical-compact.png'
$horizontalSignaturePath = Join-Path $root 'src\assets\nisdon-brand-horizontal-signature.png'
$verticalSignaturePath = Join-Path $root 'src\assets\nisdon-brand-vertical-signature.png'
$horizontalRefinedPath = Join-Path $root 'src\assets\nisdon-brand-horizontal-refined.png'
$verticalRefinedPath = Join-Path $root 'src\assets\nisdon-brand-vertical-refined.png'

function New-Canvas([int]$width, [int]$height) {
    $bitmap = [System.Drawing.Bitmap]::new($width, $height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.Clear([System.Drawing.Color]::White)
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    return @($bitmap, $graphics)
}

function Draw-TrackedText($graphics, [string]$text, $font, $brush, [float]$x, [float]$y, [float]$tracking) {
    foreach ($character in $text.ToCharArray()) {
        $graphics.DrawString([string]$character, $font, $brush, $x, $y)
        $x += $graphics.MeasureString([string]$character, $font).Width + $tracking
    }
}

function Get-TrackedWidth($graphics, [string]$text, $font, [float]$tracking) {
    $width = 0
    foreach ($character in $text.ToCharArray()) { $width += $graphics.MeasureString([string]$character, $font).Width }
    return $width + (($text.Length - 1) * $tracking)
}

function Draw-NisdonSignature($graphics, $font, $navyBrush, $orangeBrush, [float]$x, [float]$y) {
    $graphics.DrawString('NISDON', $font, $navyBrush, $x, $y)
}

$mark = [System.Drawing.Image]::FromFile($markPath)
$navy = [System.Drawing.ColorTranslator]::FromHtml('#123C72')
$orange = [System.Drawing.ColorTranslator]::FromHtml('#EE7627')
$slate = [System.Drawing.ColorTranslator]::FromHtml('#536577')
$navyBrush = [System.Drawing.SolidBrush]::new($navy)
$orangeBrush = [System.Drawing.SolidBrush]::new($orange)
$slateBrush = [System.Drawing.SolidBrush]::new($slate)
$wordFont = [System.Drawing.Font]::new('Bahnschrift SemiBold', 220, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$descriptorFont = [System.Drawing.Font]::new('Bahnschrift', 33, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)

# Horizontal master lockup. The supplied shield stays untouched; the typography gets a stronger industrial rhythm.
$horizontalCanvas = New-Canvas 2200 850
$horizontalBitmap = $horizontalCanvas[0]
$horizontalGraphics = $horizontalCanvas[1]
$horizontalGraphics.DrawImage($mark, [System.Drawing.Rectangle]::new(150, 215, 390, 413))
$horizontalGraphics.FillRectangle($orangeBrush, 640, 220, 13, 405)
Draw-TrackedText $horizontalGraphics 'NISDON' $wordFont $navyBrush 745 245 11
$horizontalGraphics.FillRectangle($navyBrush, 751, 548, 830, 10)
$horizontalGraphics.FillRectangle($orangeBrush, 751, 602, 126, 10)
Draw-TrackedText $horizontalGraphics 'INDUSTRIAL SAFETY FOOTWEAR' $descriptorFont $slateBrush 905 580 6
$horizontalBitmap.Save($horizontalPath, [System.Drawing.Imaging.ImageFormat]::Png)
$horizontalGraphics.Dispose()
$horizontalBitmap.Dispose()

# Vertical master lockup. It uses the same wordmark proportions and orange signature line.
$verticalCanvas = New-Canvas 1100 1400
$verticalBitmap = $verticalCanvas[0]
$verticalGraphics = $verticalCanvas[1]
$verticalGraphics.DrawImage($mark, [System.Drawing.Rectangle]::new(330, 145, 440, 466))
$verticalWordFont = [System.Drawing.Font]::new('Bahnschrift SemiBold', 128, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$verticalWordWidth = Get-TrackedWidth $verticalGraphics 'NISDON' $verticalWordFont 7
Draw-TrackedText $verticalGraphics 'NISDON' $verticalWordFont $navyBrush ((1100 - $verticalWordWidth) / 2) 735 7
$verticalGraphics.FillRectangle($navyBrush, 195, 1040, 710, 10)
$verticalGraphics.FillRectangle($orangeBrush, 195, 1098, 112, 10)
$verticalDescriptorWidth = Get-TrackedWidth $verticalGraphics 'INDUSTRIAL SAFETY FOOTWEAR' $descriptorFont 5
Draw-TrackedText $verticalGraphics 'INDUSTRIAL SAFETY FOOTWEAR' $descriptorFont $slateBrush ((1100 - $verticalDescriptorWidth) / 2) 1072 5
$verticalBitmap.Save($verticalPath, [System.Drawing.Imaging.ImageFormat]::Png)
$verticalGraphics.Dispose()
$verticalBitmap.Dispose()

# Compact logo lockups: the shield and wordmark behave as one trademark unit, with no secondary copy.
$compactWordFont = [System.Drawing.Font]::new('Bahnschrift SemiBold', 155, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$horizontalCompactCanvas = New-Canvas 1600 620
$horizontalCompactBitmap = $horizontalCompactCanvas[0]
$horizontalCompactGraphics = $horizontalCompactCanvas[1]
$horizontalCompactGraphics.DrawImage($mark, [System.Drawing.Rectangle]::new(180, 135, 290, 307))
$horizontalCompactGraphics.DrawString('NISDON', $compactWordFont, $navyBrush, 490, 214)
$horizontalCompactGraphics.FillRectangle($orangeBrush, 497, 412, 535, 9)
$horizontalCompactBitmap.Save($horizontalCompactPath, [System.Drawing.Imaging.ImageFormat]::Png)
$horizontalCompactGraphics.Dispose()
$horizontalCompactBitmap.Dispose()

$verticalCompactCanvas = New-Canvas 900 980
$verticalCompactBitmap = $verticalCompactCanvas[0]
$verticalCompactGraphics = $verticalCompactCanvas[1]
$verticalCompactGraphics.DrawImage($mark, [System.Drawing.Rectangle]::new(280, 100, 340, 360))
$verticalCompactFont = [System.Drawing.Font]::new('Bahnschrift SemiBold', 118, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$compactCenter = [System.Drawing.StringFormat]::new()
$compactCenter.Alignment = [System.Drawing.StringAlignment]::Center
$verticalCompactGraphics.DrawString('NISDON', $verticalCompactFont, $navyBrush, [System.Drawing.RectangleF]::new(0, 535, 900, 150), $compactCenter)
$verticalCompactGraphics.FillRectangle($orangeBrush, 270, 694, 360, 9)
$verticalCompactBitmap.Save($verticalCompactPath, [System.Drawing.Imaging.ImageFormat]::Png)
$compactCenter.Dispose()
$verticalCompactFont.Dispose()
$verticalCompactGraphics.Dispose()
$verticalCompactBitmap.Dispose()

$compactWordFont.Dispose()

# Signature lockups: no divider or underline. The orange O carries the second brand color into the wordmark.
$signatureFont = [System.Drawing.Font]::new('Bahnschrift SemiBold', 176, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$horizontalSignatureCanvas = New-Canvas 1600 580
$horizontalSignatureBitmap = $horizontalSignatureCanvas[0]
$horizontalSignatureGraphics = $horizontalSignatureCanvas[1]
$horizontalSignatureGraphics.DrawImage($mark, [System.Drawing.Rectangle]::new(150, 127, 290, 307))
Draw-NisdonSignature $horizontalSignatureGraphics $signatureFont $navyBrush $orangeBrush 462 190
$horizontalSignatureBitmap.Save($horizontalSignaturePath, [System.Drawing.Imaging.ImageFormat]::Png)
$horizontalSignatureGraphics.Dispose()
$horizontalSignatureBitmap.Dispose()

$verticalSignatureCanvas = New-Canvas 900 920
$verticalSignatureBitmap = $verticalSignatureCanvas[0]
$verticalSignatureGraphics = $verticalSignatureCanvas[1]
$verticalSignatureGraphics.DrawImage($mark, [System.Drawing.Rectangle]::new(295, 90, 310, 328))
$verticalSignatureFont = [System.Drawing.Font]::new('Bahnschrift SemiBold', 120, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$signatureWidth = $verticalSignatureGraphics.MeasureString('NISDON', $verticalSignatureFont).Width
Draw-NisdonSignature $verticalSignatureGraphics $verticalSignatureFont $navyBrush $orangeBrush ((900 - $signatureWidth) / 2) 495
$verticalSignatureBitmap.Save($verticalSignaturePath, [System.Drawing.Imaging.ImageFormat]::Png)
$verticalSignatureFont.Dispose()
$verticalSignatureGraphics.Dispose()
$verticalSignatureBitmap.Dispose()

$signatureFont.Dispose()

# Refined preferred system: original shield, compact navy wordmark, and a precisely aligned orange rule.
$refinedFont = [System.Drawing.Font]::new('Bahnschrift SemiBold', 185, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$horizontalRefinedCanvas = New-Canvas 1800 650
$horizontalRefinedBitmap = $horizontalRefinedCanvas[0]
$horizontalRefinedGraphics = $horizontalRefinedCanvas[1]
$horizontalRefinedGraphics.DrawImage($mark, [System.Drawing.Rectangle]::new(155, 133, 335, 355))
$horizontalWordX = 560
$horizontalWordY = 193
$horizontalRefinedGraphics.DrawString('NISDON', $refinedFont, $navyBrush, $horizontalWordX, $horizontalWordY)
$horizontalWordWidth = $horizontalRefinedGraphics.MeasureString('NISDON', $refinedFont).Width - 12
$horizontalRefinedGraphics.FillRectangle($orangeBrush, $horizontalWordX + 8, 438, $horizontalWordWidth - 16, 8)
$horizontalRefinedBitmap.Save($horizontalRefinedPath, [System.Drawing.Imaging.ImageFormat]::Png)
$horizontalRefinedGraphics.Dispose()
$horizontalRefinedBitmap.Dispose()

$verticalRefinedCanvas = New-Canvas 1000 1080
$verticalRefinedBitmap = $verticalRefinedCanvas[0]
$verticalRefinedGraphics = $verticalRefinedCanvas[1]
$verticalRefinedGraphics.DrawImage($mark, [System.Drawing.Rectangle]::new(330, 120, 340, 360))
$verticalRefinedFont = [System.Drawing.Font]::new('Bahnschrift SemiBold', 142, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$verticalWordWidth = $verticalRefinedGraphics.MeasureString('NISDON', $verticalRefinedFont).Width
$verticalWordX = (1000 - $verticalWordWidth) / 2
$verticalRefinedGraphics.DrawString('NISDON', $verticalRefinedFont, $navyBrush, $verticalWordX, 530)
$verticalRefinedGraphics.FillRectangle($orangeBrush, $verticalWordX + 12, 715, $verticalWordWidth - 24, 8)
$verticalRefinedBitmap.Save($verticalRefinedPath, [System.Drawing.Imaging.ImageFormat]::Png)
$verticalRefinedFont.Dispose()
$verticalRefinedGraphics.Dispose()
$verticalRefinedBitmap.Dispose()

$refinedFont.Dispose()
$verticalWordFont.Dispose()
$wordFont.Dispose()
$descriptorFont.Dispose()
$mark.Dispose()
$navyBrush.Dispose()
$orangeBrush.Dispose()
$slateBrush.Dispose()
