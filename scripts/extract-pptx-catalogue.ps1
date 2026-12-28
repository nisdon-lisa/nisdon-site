param(
  [Parameter(Mandatory = $true)][string]$SourcePptx,
  [string]$ProjectRoot = (Split-Path -Parent $PSScriptRoot)
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
Add-Type -AssemblyName System.Drawing

$productDirectory = Join-Path $ProjectRoot 'src/assets/catalogue/products'
$pageDirectory = Join-Path $ProjectRoot 'src/assets/catalogue/pages'
$dataPath = Join-Path $ProjectRoot 'src/data/catalogue.json'
[IO.Directory]::CreateDirectory($productDirectory) | Out-Null
[IO.Directory]::CreateDirectory($pageDirectory) | Out-Null

function Read-ZipText($zip, [string]$path) {
  $entry = $zip.GetEntry($path)
  if (-not $entry) { throw "Missing PowerPoint package entry: $path" }
  $reader = [IO.StreamReader]::new($entry.Open())
  try { return $reader.ReadToEnd() } finally { $reader.Dispose() }
}

function Get-NamespaceManager($xml) {
  $manager = [Xml.XmlNamespaceManager]::new($xml.NameTable)
  $manager.AddNamespace('p', 'http://schemas.openxmlformats.org/presentationml/2006/main') | Out-Null
  $manager.AddNamespace('a', 'http://schemas.openxmlformats.org/drawingml/2006/main') | Out-Null
  $manager.AddNamespace('r', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships') | Out-Null
  $manager.AddNamespace('pr', 'http://schemas.openxmlformats.org/package/2006/relationships') | Out-Null
  return ,$manager
}

function Export-OptimizedJpeg($entry, [string]$destination, [int]$maxWidth, [int]$maxHeight, [int]$quality = 88) {
  $sourceStream = $entry.Open()
  try {
    $sourceImage = [Drawing.Image]::FromStream($sourceStream)
    try {
      $scale = [Math]::Min($maxWidth / $sourceImage.Width, $maxHeight / $sourceImage.Height)
      $scale = [Math]::Min(1, $scale)
      $width = [Math]::Max(1, [int][Math]::Round($sourceImage.Width * $scale))
      $height = [Math]::Max(1, [int][Math]::Round($sourceImage.Height * $scale))
      $canvas = [Drawing.Bitmap]::new($width, $height)
      try {
        $canvas.SetResolution(96, 96)
        $graphics = [Drawing.Graphics]::FromImage($canvas)
        try {
          $graphics.Clear([Drawing.Color]::White)
          $graphics.CompositingQuality = [Drawing.Drawing2D.CompositingQuality]::HighQuality
          $graphics.InterpolationMode = [Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
          $graphics.SmoothingMode = [Drawing.Drawing2D.SmoothingMode]::HighQuality
          $graphics.DrawImage($sourceImage, 0, 0, $width, $height)
        } finally { $graphics.Dispose() }

        $codec = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
        $parameters = [Drawing.Imaging.EncoderParameters]::new(1)
        $parameters.Param[0] = [Drawing.Imaging.EncoderParameter]::new([Drawing.Imaging.Encoder]::Quality, [long]$quality)
        try { $canvas.Save($destination, $codec, $parameters) } finally { $parameters.Dispose() }
      } finally { $canvas.Dispose() }
    } finally { $sourceImage.Dispose() }
  } finally { $sourceStream.Dispose() }
}

function Normalize-Value([string]$value) {
  return (($value -replace '[：:]', ' ' -replace '\s+', ' ').Trim())
}

function Get-Tags([string]$function, [string]$material) {
  $tags = [Collections.Generic.List[string]]::new()
  if ($function -match 'IMPACT|PUNCTURE') { $tags.Add('impact-puncture') }
  if ($function -match 'INSULATION') { $tags.Add('insulation') }
  if ($function -match 'ANTISTATIC|ANTI-STATIC') { $tags.Add('anti-static') }
  if ($function -match 'HEAT') { $tags.Add('heat-resistant') }
  if ($material -match 'RUBBER') { $tags.Add('rubber-outsole') }
  if ($material -match 'PU') { $tags.Add('pu-outsole') }
  if ($material -match 'EVA') { $tags.Add('eva-outsole') }
  if ($material -match 'AIR-CUSHION') { $tags.Add('air-cushion') }
  if ($tags.Count -eq 0) { $tags.Add('safety-footwear') }
  return @($tags | Select-Object -Unique)
}

$zip = [IO.Compression.ZipFile]::OpenRead($SourcePptx)
try {
  $products = [Collections.Generic.List[object]]::new()

  foreach ($slideNumber in 9..31) {
    [xml]$slideXml = Read-ZipText $zip "ppt/slides/slide$slideNumber.xml"
    [xml]$relsXml = Read-ZipText $zip "ppt/slides/_rels/slide$slideNumber.xml.rels"
    $ns = Get-NamespaceManager $slideXml
    $relsNs = Get-NamespaceManager $relsXml
    $relationshipTargets = @{}
    foreach ($relationship in $relsXml.SelectNodes('//pr:Relationship', $relsNs)) {
      $relationshipTargets[$relationship.Id] = $relationship.Target
    }

    $pictures = @($slideXml.SelectNodes('//p:pic', $ns) | ForEach-Object {
      $off = $_.SelectSingleNode('p:spPr/a:xfrm/a:off', $ns)
      $blip = $_.SelectSingleNode('p:blipFill/a:blip', $ns)
      [pscustomobject]@{
        Node = $_
        X = [long]$off.x
        Y = [long]$off.y
        RelationshipId = $blip.GetAttribute('embed', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships')
      }
    } | Sort-Object @{ Expression = { [Math]::Round($_.Y / 1000000) } }, X)

    if ($pictures.Count -ne 9) { throw "Slide $slideNumber has $($pictures.Count) pictures; expected 9." }

    $textShapes = @($slideXml.SelectNodes('//p:sp', $ns) | ForEach-Object {
      $text = (@($_.SelectNodes('.//a:t', $ns) | ForEach-Object InnerText) -join ' ').Trim()
      $off = $_.SelectSingleNode('p:spPr/a:xfrm/a:off', $ns)
      $ext = $_.SelectSingleNode('p:spPr/a:xfrm/a:ext', $ns)
      if ($text -and $off) {
        [pscustomobject]@{ Text = $text; X = [long]$off.x; Y = [long]$off.y; H = if ($ext) { [long]$ext.cy } else { 0 } }
      }
    })

    for ($index = 0; $index -lt 9; $index += 1) {
      $number = (($slideNumber - 9) * 9) + $index + 1
      $id = $number.ToString('000')
      $row = [Math]::Floor($index / 3)
      $column = $index % 3
      $columnMin = @(300000, 2500000, 4800000)[$column]
      $columnMax = @(2600000, 4900000, 7300000)[$column]
      $rowMin = @(1200000, 4200000, 7100000)[$row]
      $rowMax = @(4200000, 7100000, 10100000)[$row]
      $cellText = @($textShapes | Where-Object {
        $_.X -ge $columnMin -and $_.X -lt $columnMax -and $_.Y -ge $rowMin -and $_.Y -lt $rowMax -and $_.H -lt 1000000
      })

      $functionShape = $cellText | Where-Object Text -match '^FUNCTION' | Sort-Object Y | Select-Object -First 1
      $materialShape = $cellText | Where-Object Text -match '^MATERIAL' | Sort-Object Y | Select-Object -First 1
      $function = if ($functionShape) { $functionShape.Text -replace '^FUNCTION\s*[：:]?\s*', '' } else { 'IMPACT / PUNCTURE' }
      $material = if ($materialShape) { $materialShape.Text -replace '^MATERIAL\s*[：:]?\s*', '' } else { 'TO BE UPDATED' }
      $function = Normalize-Value ($function -replace '^I?MPACT', 'IMPACT' -replace '6KVa\s*a?', '6KV')
      $material = Normalize-Value $material

      $target = $relationshipTargets[$pictures[$index].RelationshipId] -replace '^\.\./', 'ppt/'
      $mediaEntry = $zip.GetEntry($target)
      if (-not $mediaEntry) { throw "Missing media $target for product $id." }
      $imageName = "$id.jpg"
      Export-OptimizedJpeg $mediaEntry (Join-Path $productDirectory $imageName) 1400 1100 88

      $isPlaceholder = $id -in @('135', '144', '153')
      $products.Add([ordered]@{
        id = $id
        model = $id
        name = if ($isPlaceholder) { "Editable product slot $id" } else { "NISDON Safety Footwear $id" }
        function = $function
        material = $material
        size = '36-46'
        image = $imageName
        isPlaceholder = $isPlaceholder
        tags = @(Get-Tags $function $material)
        description = if ($isPlaceholder) { 'This catalogue position is reserved for a new product. Use the editor to replace its image and specifications.' } else { 'Catalogue-listed safety footwear configuration. Confirm the required construction and supporting documentation before quotation.' }
      })
    }
  }

  foreach ($slideNumber in @(1..8) + 32) {
    [xml]$slideXml = Read-ZipText $zip "ppt/slides/slide$slideNumber.xml"
    [xml]$relsXml = Read-ZipText $zip "ppt/slides/_rels/slide$slideNumber.xml.rels"
    $ns = Get-NamespaceManager $slideXml
    $relsNs = Get-NamespaceManager $relsXml
    $picture = $slideXml.SelectSingleNode('//p:pic', $ns)
    if (-not $picture) { continue }
    $embed = $picture.SelectSingleNode('p:blipFill/a:blip', $ns).GetAttribute('embed', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships')
    $relationship = $relsXml.SelectSingleNode("//pr:Relationship[@Id='$embed']", $relsNs)
    $target = $relationship.Target -replace '^\.\./', 'ppt/'
    $mediaEntry = $zip.GetEntry($target)
    if ($mediaEntry) { Export-OptimizedJpeg $mediaEntry (Join-Path $pageDirectory ("page-{0:D2}.jpg" -f $slideNumber)) 2200 1600 88 }
  }

  $json = $products | ConvertTo-Json -Depth 6
  [IO.File]::WriteAllText($dataPath, $json, [Text.UTF8Encoding]::new($false))
  Write-Output "Extracted $($products.Count) products to $productDirectory"
  Write-Output "Wrote catalogue data to $dataPath"
} finally {
  $zip.Dispose()
}
