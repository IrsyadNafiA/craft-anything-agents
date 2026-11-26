[CmdletBinding()]
param(
  [string]$Target = ".",
  [switch]$DryRun,
  [switch]$Force
)

$ErrorActionPreference = "Stop"

$RepoRoot = $PSScriptRoot
$SourceAgents = Join-Path $RepoRoot ".agents"
if (-not (Test-Path $SourceAgents)) {
  throw "Source .agents directory not found at $SourceAgents"
}

if ([System.IO.Path]::IsPathRooted($Target)) {
  $ResolvedTarget = [System.IO.Path]::GetFullPath($Target)
} else {
  $ResolvedTarget = [System.IO.Path]::GetFullPath((Join-Path (Get-Location).Path $Target))
}
$DestAgents = Join-Path $ResolvedTarget ".agents"

$SubDirs = @("skills", "rules", "agents")
$Templates = @(
  "mcp_config.headless.example.json",
  "mcp_config.bridge.example.json"
)

Write-Host "Installing Craft Anything Agents (.agents) -> $DestAgents"
if ($DryRun) {
  Write-Host "[DryRun] No files will be modified."
}

if (-not $DryRun) {
  New-Item -ItemType Directory -Force -Path $DestAgents | Out-Null
}

foreach ($dir in $SubDirs) {
  $src = Join-Path $SourceAgents $dir
  $dst = Join-Path $DestAgents $dir
  if (-not (Test-Path $src)) {
    throw "Missing expected source directory: $src"
  }
  if ($DryRun) {
    Write-Host "[DryRun] Copy directory $src -> $dst"
  } else {
    if ((Test-Path $dst) -and (-not $Force)) {
      Write-Host "Updating existing directory: $dst"
    }
    New-Item -ItemType Directory -Force -Path $dst | Out-Null
    Copy-Item -Path (Join-Path $src "*") -Destination $dst -Recurse -Force
    Write-Host "Installed $dir -> $dst"
  }
}

foreach ($tpl in $Templates) {
  $src = Join-Path $SourceAgents $tpl
  $dst = Join-Path $DestAgents $tpl
  if (-not (Test-Path $src)) {
    throw "Missing expected template file: $src"
  }
  if ($DryRun) {
    Write-Host "[DryRun] Copy template $src -> $dst"
  } else {
    Copy-Item -Path $src -Destination $dst -Force
    Write-Host "Installed $tpl -> $dst"
  }
}

Write-Host "Done. Next: run /setup-artcraft or copy an mcp_config.*.example.json template to mcp_config.json."
