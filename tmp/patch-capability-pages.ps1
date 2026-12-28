Add-Type -AssemblyName System.Drawing

$root = 'D:\建站（独立站）'
$sourceDir = Join-Path $root 'tmp\original-capabilities'
$targetDir = Join-Path $root 'src\assets\capabilities'

function Patch-PageNumber {
  param(
    [string]$Name,
    [string]$Number,
    [int]$X,
    [int]$Y,
    [int]$ClearX,
    [int]$ClearY,
    [int]$ClearWidth,
    [int]$ClearHeight,
    [int]$SampleX,
    [int]$SampleY,
    [float]$FontSize = 16
  )

  $source = Join-Path $sourceDir $Name
  $target = Join-Path $targetDir $Name
  $bitmap = [System.Drawing.Bitmap]::FromFile($source)
  try {
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    try {
      $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
      $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::NearestNeighbor
      $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
      $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

      $background = $bitmap.GetPixel($SampleX, $SampleY)
      $backgroundBrush = [System.Drawing.SolidBrush]::new($background)
      try {
        $graphics.FillRectangle($backgroundBrush, $ClearX, $ClearY, $ClearWidth, $ClearHeight)
      } finally {
        $backgroundBrush.Dispose()
      }

      $font = [System.Drawing.Font]::new('Arial', $FontSize, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
      $textBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(246, 247, 248))
      try {
        $graphics.DrawString($Number, $font, $textBrush, [float]$X, [float]$Y)
      } finally {
        $textBrush.Dispose()
        $font.Dispose()
      }
    } finally {
      $graphics.Dispose()
    }

    $bitmap.Save($target, [System.Drawing.Imaging.ImageFormat]::Png)
  } finally {
    $bitmap.Dispose()
  }
}

Patch-PageNumber -Name 'manufacturing-warehousing.png' -Number '01' -X 997 -Y 1412 -ClearX 994 -ClearY 1407 -ClearWidth 35 -ClearHeight 31 -SampleX 965 -SampleY 1414 -FontSize 17
Patch-PageNumber -Name 'manufacturing-process.png' -Number '02' -X 1007 -Y 1361 -ClearX 1003 -ClearY 1356 -ClearWidth 36 -ClearHeight 31 -SampleX 970 -SampleY 1365 -FontSize 17
Patch-PageNumber -Name 'quality-control.png' -Number '03' -X 999 -Y 1397 -ClearX 995 -ClearY 1392 -ClearWidth 36 -ClearHeight 31 -SampleX 965 -SampleY 1400 -FontSize 17
Patch-PageNumber -Name 'customization-cooperation.png' -Number '05' -X 995 -Y 1404 -ClearX 991 -ClearY 1399 -ClearWidth 36 -ClearHeight 31 -SampleX 960 -SampleY 1407 -FontSize 17

# Compliance image: clean only the isolated lower-left smudge, then replace the footer page number.
$complianceSource = Join-Path $sourceDir 'compliance-documents.png'
$complianceTarget = Join-Path $targetDir 'compliance-documents.png'
$compliance = [System.Drawing.Bitmap]::FromFile($complianceSource)
try {
  $graphics = [System.Drawing.Graphics]::FromImage($compliance)
  try {
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $footerBackground = $compliance.GetPixel(620, 1400)
    $footerBrush = [System.Drawing.SolidBrush]::new($footerBackground)
    try {
      # Rebuild the complete text area of item 05 so the source's gray mosaic/smudge
      # is removed without touching the orange number box, separator or other rows.
      $graphics.FillRectangle($footerBrush, 172, 1338, 790, 72)
      $graphics.FillRectangle($footerBrush, 989, 1428, 36, 31)
    } finally {
      $footerBrush.Dispose()
    }
    $headingFont = [System.Drawing.Font]::new('Arial', 19, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
    $copyFont = [System.Drawing.Font]::new('Arial', 17, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
    $font = [System.Drawing.Font]::new('Arial', 17, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
    $textBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(16, 43, 76))
    $copyBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(73, 94, 119))
    try {
      $graphics.DrawString('QUALITY MANAGEMENT SYSTEM', $headingFont, $textBrush, 179, 1345)
      $graphics.DrawString('Where certified, show the certification body, scope, certificate number and validity period.', $copyFont, $copyBrush, 179, 1374)
      $graphics.DrawString('04', $font, $textBrush, 994, 1435)
    } finally {
      $copyBrush.Dispose()
      $textBrush.Dispose()
      $copyFont.Dispose()
      $headingFont.Dispose()
      $font.Dispose()
    }
  } finally {
    $graphics.Dispose()
  }
  $compliance.Save($complianceTarget, [System.Drawing.Imaging.ImageFormat]::Png)
} finally {
  $compliance.Dispose()
}
