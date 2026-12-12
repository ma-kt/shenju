param(
  [Parameter(Mandatory=$true)][string]$HfUser,
  [Parameter(Mandatory=$true)][string]$HfToken,
  [string]$SpaceName = "deeply"
)
$ErrorActionPreference = "Stop"
$repo = "https://$HfUser`:$HfToken@huggingface.co/spaces/$HfUser/$SpaceName"
Write-Host "目标 Space: $SpaceName  ->  $HfUser/$SpaceName"
git remote remove hf 2>$null | Out-Null
git remote add hf $repo
git add -A
git commit -m "deploy: shenju to HuggingFace Spaces" --allow-empty
git push -u hf main --force
$url = "https://$HfUser-$SpaceName.hf.space"
Write-Host ""
Write-Host "推送完成。首次构建约 2-4 分钟，请到 Space 页面查看日志。"
Write-Host ""
Write-Host "=== 接下来必须在 Space 设置里添加 4 个 Secrets（Backblaze B2）==="
Write-Host "  B2_KEY_ID"
Write-Host "  B2_APP_KEY"
Write-Host "  B2_BUCKET"
Write-Host "  B2_BUCKET_ID"
Write-Host "（可选）PUBLIC_BASE=$url"
Write-Host ""
Write-Host "=== 公网链接（永久，关本机不变）==="
Write-Host "  手机版:  $url/mobile"
Write-Host "  电脑版:  $url/desktop"
Write-Host "  根域名(按UA自动):  $url"
Write-Host ""
Write-Host "PWA 安装: 手机浏览器打开 $url/mobile -> 菜单 -> 添加到主屏幕"