<#
.SYNOPSIS
  Finds gta6.mp* in your Windows Downloads folder and trims + compresses a
  crisp web-ready clip into media\gta6.mp4 (under ~45 MB, GitHub Pages ready).

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\scripts\shrink-gta6.ps1
  powershell -ExecutionPolicy Bypass -File .\scripts\shrink-gta6.ps1 -Start "00:01:00" -DurationSec 180
#>
param(
  [string]$Start = "00:00:15",
  [int]$DurationSec = 150,
  [string]$InputPath = ""
)

$ErrorActionPreference = "Stop"

if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
  Write-Host ""
  Write-Host "ffmpeg is not installed yet. Install it quickly with:" -ForegroundColor Yellow
  Write-Host "  winget install Gyan.FFmpeg" -ForegroundColor Cyan
  Write-Host "Then reopen PowerShell and run this script again." -ForegroundColor Yellow
  exit 1
}

if ([string]::IsNullOrWhiteSpace($InputPath)) {
  $downloads = Join-Path $env:USERPROFILE "Downloads"
  $match = Get-ChildItem -Path $downloads -Filter "gta6.*" -File -ErrorAction SilentlyContinue |
    Sort-Object Length -Descending |
    Select-Object -First 1

  if (-not $match) {
    Write-Host "Could not find gta6.* inside $downloads" -ForegroundColor Red
    Write-Host "Pass the file manually: .\scripts\shrink-gta6.ps1 -InputPath 'C:\path\to\gta6.mp4'" -ForegroundColor Yellow
    exit 1
  }
  $InputPath = $match.FullName
}

$repoRoot = Split-Path -Parent $PSScriptRoot
$outDir = Join-Path $repoRoot "media"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null
$outFile = Join-Path $outDir "gta6.mp4"

Write-Host "Source : $InputPath" -ForegroundColor Cyan
Write-Host "Clip   : starting at $Start for ${DurationSec}s -> $outFile" -ForegroundColor Cyan
Write-Host "Encoding web-optimized 1080p H.264 MP4 (faststart)..." -ForegroundColor Green

# Target ~2.1 Mbps video + 128k audio => ~40 MB for a 150-second clip
& ffmpeg -y -ss $Start -i $InputPath -t $DurationSec `
  -vf "scale='min(1920,iw)':-2" `
  -c:v libx264 -preset fast -b:v 2100k -maxrate 2800k -bufsize 4200k -pix_fmt yuv420p `
  -c:a aac -b:a 128k `
  -movflags +faststart `
  $outFile

$sizeMb = [math]::Round((Get-Item $outFile).Length / 1MB, 1)
Write-Host ""
Write-Host "Done! Saved $outFile ($sizeMb MB)." -ForegroundColor Green
if ($sizeMb -gt 95) {
  Write-Host "Heads up: file is over GitHub's 100 MB limit. Re-run with a shorter -DurationSec (e.g. -DurationSec 120)." -ForegroundColor Yellow
} else {
  Write-Host "Ready to commit & push straight to GitHub Pages!" -ForegroundColor Cyan
}
