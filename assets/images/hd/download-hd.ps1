$ErrorActionPreference = "Continue"
$outDir = $PSScriptRoot
$ua = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"

function Get-PexelsUrl($id, $width) {
  "https://images.pexels.com/photos/$id/pexels-photo-$id.jpeg?auto=compress&cs=tinysrgb&w=$width"
}

$images = @(
  @{ Name = "hero-bg.jpg"; Id = 1884581; W = 1920 },
  @{ Name = "about.jpg"; Id = 996329; W = 1400 },
  @{ Name = "collection-homme.jpg"; Id = 1183266; W = 1400 },
  @{ Name = "collection-femme.jpg"; Id = 1536619; W = 1400 },
  @{ Name = "collection-accessoires.jpg"; Id = 2783873; W = 1400 },
  @{ Name = "collection-iphone.jpg"; Url = "https://unsplash.com/photos/bkbYZrM-lSU/download?force=true&w=1400" },
  @{ Name = "article-iphone-17-pro.jpg"; Url = "https://unsplash.com/photos/bkbYZrM-lSU/download?force=true&w=1920" },
  @{ Name = "article-iphone-15.jpg"; Id = 1471107; W = 1400 },
  @{ Name = "article-iphone-14.jpg"; Url = "https://unsplash.com/photos/M50ff-rGhJE/download?force=true&w=1920" },
  @{ Name = "article-iphone-13.jpg"; Url = "https://unsplash.com/photos/ToO827r1jRY/download?force=true&w=1920" },
  @{ Name = "article-jordan-1.png"; Local = "user" },
  @{ Name = "article-jordan-11.png"; Local = "user" },
  @{ Name = "article-iphone-16.jpg"; Url = "https://unsplash.com/photos/bIcREUbEzX0/download?force=true&w=1920" },
  @{ Name = "features.jpg"; Id = 6311392; W = 1600 },
  @{ Name = "article-robe.jpg"; Id = 9855750; W = 1400 },
  @{ Name = "article-costume.jpg"; Id = 1656684; W = 1400 },
  @{ Name = "article-baskets.jpg"; Id = 2529148; W = 1600 },
  @{ Name = "article-ensemble.jpg"; Id = 3991889; W = 1400 },
  @{ Name = "article-chemise.jpg"; Id = 297933; W = 1400 },
  @{ Name = "article-escarpins.jpg"; Id = 336372; W = 1400 },
  @{ Name = "article-montre.jpg"; Id = 190819; W = 1400 },
  @{ Name = "article-veste.jpg"; Id = 1124468; W = 1600 },
  @{ Name = "article-sac.jpg"; Id = 1152077; W = 1400 },
  @{ Name = "article-blazer.jpg"; Id = 7679869; W = 1400 },
  @{ Name = "article-mocassins.jpg"; Id = 292999; W = 1400 },
  @{ Name = "article-lunettes.jpg"; Id = 701877; W = 1400 },
  @{ Name = "delivery-bg.jpg"; Id = 1126998; W = 1920 },
  @{ Name = "blog-printemps.jpg"; Id = 1926769; W = 1200 },
  @{ Name = "blog-chaussures.jpg"; Id = 1598508; W = 1200 },
  @{ Name = "blog-accessoires.jpg"; Id = 1693595; W = 1200 },
  @{ Name = "contact.jpg"; Id = 5632402; W = 1400 }
)

foreach ($item in $images) {
  if ($item.Local) { continue }
  $target = Join-Path $outDir $item.Name
  $url = if ($item.Url) { $item.Url } else { Get-PexelsUrl $item.Id $item.W }
  try {
    curl.exe -L -A $ua -s -o $target $url
    $size = (Get-Item $target -ErrorAction Stop).Length
    if ($size -lt 5000) {
      throw "Fichier trop petit ($size octets)"
    }
    Write-Output "OK: $($item.Name) ($([math]::Round($size/1KB)) Ko)"
  } catch {
    Write-Warning "Echec: $($item.Name) - $_"
  }
}

Write-Output "Termine -> $outDir"
