# 아이폰 TestFlight 업로드에 쓰는 값 4개를 GitHub 저장소의 Secrets(잠긴 금고)에 넣는다.
# 값은 이 컴퓨터에서 GitHub로만 간다. 화면에 찍지 않고, 넣은 뒤에는 GitHub에서도 다시 볼 수 없다.
#   powershell -ExecutionPolicy Bypass -File D:\brain-survival-game\mobile\set-ios-secrets.ps1 -TeamId 팀ID
#   -KeyPath: AuthKey_키ID.p8 파일 또는 그 파일 하나만 든 폴더(기본 D:\apple api key)
param(
  [string]$KeyPath = 'D:\apple api key',
  [string]$TeamId = '',
  [string]$Repo = 'davpoqn/locked-door'
)
$ErrorActionPreference = 'Stop'

if (Test-Path -LiteralPath $KeyPath -PathType Container) {
  $files = @(Get-ChildItem -LiteralPath $KeyPath -Filter 'AuthKey_*.p8')
  if ($files.Count -ne 1) { throw "폴더에 AuthKey_*.p8 파일이 하나만 있어야 합니다(지금 $($files.Count)개)." }
  $file = $files[0].FullName
} else { $file = $KeyPath }
if (-not (Test-Path -LiteralPath $file)) { throw "키 파일을 찾지 못했습니다: $file" }
$name = [IO.Path]::GetFileNameWithoutExtension($file)
if ($name -notmatch '^AuthKey_([A-Z0-9]+)$') { throw "파일 이름이 AuthKey_키ID.p8 모양이 아닙니다: $name" }
$keyId = $Matches[1]

if (-not $TeamId) { $TeamId = Read-Host '팀 ID(10자리, developer.apple.com 오른쪽 위 이름 옆)' }
$issuer = Read-Host '발급자 ID(Issuer ID: App Store Connect > 사용자 및 액세스 > 통합 > App Store Connect API 화면 위쪽)'
$TeamId = $TeamId.Trim(); $issuer = $issuer.Trim()
if ($TeamId -notmatch '^[A-Z0-9]{10}$') { throw '팀 ID는 영문 대문자·숫자 10자리입니다.' }
if ($issuer -notmatch '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$') { throw '발급자 ID는 8-4-4-4-12 모양(36자)입니다.' }
$p8 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($file))

function Set-RepoSecret([string]$key, [string]$value) {
  gh secret set $key -R $Repo --body $value | Out-Null
  if ($LASTEXITCODE -ne 0) { throw "$key 를 넣지 못했습니다(gh 로그인 상태를 확인하세요: gh auth status)." }
  Write-Host "넣음: $key"
}
Set-RepoSecret 'APPLE_TEAM_ID' $TeamId
Set-RepoSecret 'ASC_KEY_ID' $keyId
Set-RepoSecret 'ASC_ISSUER_ID' $issuer
Set-RepoSecret 'ASC_KEY_P8_BASE64' $p8
Write-Host ''
Write-Host '끝: GitHub에 4개를 넣었습니다. 키 파일(.p8)은 저장소 밖 안전한 곳에 두세요.'
gh secret list -R $Repo
