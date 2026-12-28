Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$markPath = Join-Path $root 'src\assets\nisdon-shield-mark.png'
$outputDirectory = Join-Path $root 'src\assets'

function New-Board {
    $bitmap = [System.Drawing.Bitmap]::new(2000, 1120, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.Clear([System.Drawing.Color]::White)
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    return @($bitmap, $graphics)
}

function Draw-BoardHeader($graphics, [string]$label, $navyBrush, $orangeBrush) {
    $labelFont = [System.Drawing.Font]::new('Bahnschrift SemiBold', 31, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
    $graphics.FillRectangle($orangeBrush, 100, 90, 86, 10)
    $graphics.DrawString($label, $labelFont, $navyBrush, 100, 116)
    $graphics.DrawLine([System.Drawing.Pen]::new([System.Drawing.ColorTranslator]::FromHtml('#DDE3EA'), 2), 100, 200, 1900, 200)
    $labelFont.Dispose()
}

function Save-Board($canvas, [string]$path) {
    $canvas[0].Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
    $canvas[1].Dispose()
    $canvas[0].Dispose()
}

$mark = [System.Drawing.Image]::FromFile($markPath)
$navy = [System.Drawing.ColorTranslator]::FromHtml('#123C72')
$orange = [System.Drawing.ColorTranslator]::FromHtml('#EF7626')
$slate = [System.Drawing.ColorTranslator]::FromHtml('#506277')
$navyBrush = [System.Drawing.SolidBrush]::new($navy)
$orangeBrush = [System.Drawing.SolidBrush]::new($orange)
$slateBrush = [System.Drawing.SolidBrush]::new($slate)

# A — HARD INDUSTRIAL: a strong navy nameplate with orange structural edge.
$industrial = New-Board
$ig = $industrial[1]
Draw-BoardHeader $ig 'CONCEPT A  /  HARD INDUSTRIAL' $navyBrush $orangeBrush
$ig.DrawImage($mark, [System.Drawing.Rectangle]::new(120, 315, 300, 318))
$ig.FillRectangle($navyBrush, 485, 350, 1170, 245)
$ig.FillRectangle($orangeBrush, 485, 350, 26, 245)
$industrialFont = [System.Drawing.Font]::new('Bahnschrift SemiBold Condensed', 180, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$whiteBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::White)
$ig.DrawString('NISDON', $industrialFont, $whiteBrush, 575, 372)
$ig.DrawImage($mark, [System.Drawing.Rectangle]::new(630, 750, 150, 159))
$ig.FillRectangle($navyBrush, 820, 774, 470, 118)
$ig.FillRectangle($orangeBrush, 820, 774, 14, 118)
$verticalIndustrialFont = [System.Drawing.Font]::new('Bahnschrift SemiBold Condensed', 87, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$ig.DrawString('NISDON', $verticalIndustrialFont, $whiteBrush, 865, 786)
$industrialFont.Dispose(); $verticalIndustrialFont.Dispose(); $whiteBrush.Dispose()
Save-Board $industrial (Join-Path $outputDirectory 'nisdon-concept-a-industrial.png')

# B — PREMIUM INTERNATIONAL: quiet navy wordmark, measured spacing, refined orange micro-accent.
$premium = New-Board
$pg = $premium[1]
Draw-BoardHeader $pg 'CONCEPT B  /  PREMIUM INTERNATIONAL' $navyBrush $orangeBrush
$pg.DrawImage($mark, [System.Drawing.Rectangle]::new(160, 310, 290, 307))
$premiumFont = [System.Drawing.Font]::new('Bahnschrift Light', 187, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$pg.DrawString('NISDON', $premiumFont, $navyBrush, 530, 350)
$pg.FillRectangle($orangeBrush, 538, 579, 630, 8)
$pg.FillRectangle($slateBrush, 1204, 579, 156, 8)
$pg.DrawImage($mark, [System.Drawing.Rectangle]::new(740, 734, 160, 169))
$verticalPremiumFont = [System.Drawing.Font]::new('Bahnschrift Light', 104, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$premiumWidth = $pg.MeasureString('NISDON', $verticalPremiumFont).Width
$pg.DrawString('NISDON', $verticalPremiumFont, $navyBrush, (1000 - $premiumWidth / 2), 925)
$pg.FillRectangle($orangeBrush, 770, 1050, 460, 8)
$premiumFont.Dispose(); $verticalPremiumFont.Dispose()
Save-Board $premium (Join-Path $outputDirectory 'nisdon-concept-b-premium.png')

# C — ACTIVE PROTECTION: forward-leaning custom lettering and a speed cue, while the shield is unchanged.
$sport = New-Board
$sg = $sport[1]
Draw-BoardHeader $sg 'CONCEPT C  /  ACTIVE PROTECTION' $navyBrush $orangeBrush
$sg.DrawImage($mark, [System.Drawing.Rectangle]::new(120, 315, 300, 318))
$sportFont = [System.Drawing.Font]::new('Bahnschrift SemiBold', 180, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$sportPath = [System.Drawing.Drawing2D.GraphicsPath]::new()
$sportPath.AddString('NISDON', $sportFont.FontFamily, [int][System.Drawing.FontStyle]::Regular, 180, [System.Drawing.Point]::new(540, 360), [System.Drawing.StringFormat]::GenericDefault)
$skew = [System.Drawing.Drawing2D.Matrix]::new(1, 0, -0.18, 1, 80, 0)
$sportPath.Transform($skew)
$sg.FillPath($navyBrush, $sportPath)
$sg.FillPolygon($orangeBrush, [System.Drawing.Point[]]@([System.Drawing.Point]::new(558, 580), [System.Drawing.Point]::new(1118, 580), [System.Drawing.Point]::new(1085, 595), [System.Drawing.Point]::new(535, 595)))
$sg.FillPolygon($orangeBrush, [System.Drawing.Point[]]@([System.Drawing.Point]::new(570, 610), [System.Drawing.Point]::new(980, 610), [System.Drawing.Point]::new(950, 622), [System.Drawing.Point]::new(548, 622)))
$sg.DrawImage($mark, [System.Drawing.Rectangle]::new(735, 738, 150, 159))
$verticalSportFont = [System.Drawing.Font]::new('Bahnschrift SemiBold', 94, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$verticalSportPath = [System.Drawing.Drawing2D.GraphicsPath]::new()
$verticalSportPath.AddString('NISDON', $verticalSportFont.FontFamily, [int][System.Drawing.FontStyle]::Regular, 94, [System.Drawing.Point]::new(675, 935), [System.Drawing.StringFormat]::GenericDefault)
$verticalSkew = [System.Drawing.Drawing2D.Matrix]::new(1, 0, -0.17, 1, 55, 0)
$verticalSportPath.Transform($verticalSkew)
$sg.FillPath($navyBrush, $verticalSportPath)
$sg.FillPolygon($orangeBrush, [System.Drawing.Point[]]@([System.Drawing.Point]::new(670, 1053), [System.Drawing.Point]::new(1223, 1053), [System.Drawing.Point]::new(1196, 1064), [System.Drawing.Point]::new(648, 1064)))
$sportFont.Dispose(); $verticalSportFont.Dispose(); $sportPath.Dispose(); $verticalSportPath.Dispose(); $skew.Dispose(); $verticalSkew.Dispose()
Save-Board $sport (Join-Path $outputDirectory 'nisdon-concept-c-sport.png')

$mark.Dispose(); $navyBrush.Dispose(); $orangeBrush.Dispose(); $slateBrush.Dispose()
