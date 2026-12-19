# 深聚 热更新发布脚本
# 用法: 先设置环境变量 $env:GITHUB_TOKEN="你的token"，再运行 .\deploy-release.ps1 -Version 0.0.2
# 流程: git 提交推送 -> 构建安装包 -> 创建 GitHub Release -> 上传安装包/latest.yml/blockmap
# 用户端在 APP 静默时会自动检查并更新
param(
  [string]$Version = "0.0.1",
  [string]$Owner = "ma-kt",
  [string]$Repo = "shenju",
  [string]$Branch = "main",
  [string]$Token = $env:GITHUB_TOKEN
)
$ErrorActionPreference = "Stop"
$distDir = "D:\shenju-dist"

if (-not $Token) { Write-Error "请先设置环境变量 GITHUB_TOKEN (GitHub Personal Access Token, 需 repo 权限)"; exit 1 }

Write-Host "==> [1/4] git 提交并推送" -ForegroundColor Cyan
git add -A
git commit -m "release: v$Version" --allow-empty
git push origin $Branch

Write-Host "==> [2/4] 构建安装包 (输出到 $distDir)" -ForegroundColor Cyan
npm run dist

$exe = Get-ChildItem "$distDir\*.exe" -ErrorAction SilentlyContinue | Sort-Object LastWriteTime -Descending | Select-Object -First 1
if (-not $exe) { Write-Error "未找到生成的安装包 exe"; exit 1 }
$yml = Get-ChildItem "$distDir\latest.yml" -ErrorAction SilentlyContinue
$blockmap = Get-ChildItem "$distDir\*.blockmap" -ErrorAction SilentlyContinue
Write-Host "    产物: $($exe.Name)"

$headers = @{ Authorization = "token $Token"; Accept = "application/vnd.github+json"; "X-GitHub-Api-Version" = "2022-11-28" }
$tag = "v$Version"

Write-Host "==> [3/4] 创建 GitHub Release $tag" -ForegroundColor Cyan
$body = @{ tag_name = $tag; target_commitish = $Branch; name = "深聚 v$Version"; body = "Release v$Version (auto deploy)"; draft = $false; prerelease = $false } | ConvertTo-Json
try {
  Invoke-RestMethod -Uri "https://api.github.com/repos/$Owner/$Repo/releases" -Method Post -Headers $headers -Body $body -ContentType "application/json" | Out-Null
} catch {
  Write-Host "    Release 可能已存在，跳过创建: $($_.Exception.Message)"
}
$rel = Invoke-RestMethod -Uri "https://api.github.com/repos/$Owner/$Repo/releases/tags/$tag" -Headers $headers

Write-Host "==> [4/4] 上传资源到 Release" -ForegroundColor Cyan
foreach ($f in @($exe, $yml, $blockmap)) {
  if ($f) {
    $name = $f.Name
    $up = "https://uploads.github.com/repos/$Owner/$Repo/releases/$($rel.id)/assets?name=$name"
    Write-Host "    上传 $name ..."
    Invoke-RestMethod -Uri $up -Method Post -Headers $headers -ContentType "application/octet-stream" -InFile $f.FullName | Out-Null
  }
}
Write-Host "==> 完成。用户端将在 APP 静默时自动更新到 v$Version" -ForegroundColor Green
