# 탐정의 서재 · 플레이 스토어 업로드 키 만들기 (한 번만)
#   powershell -ExecutionPolicy Bypass -File D:\brain-survival-game\mobile\make-android-key.ps1
# 비밀번호는 직접 입력한다(화면에 안 보임). 키 파일은 D:\android key\ 에 두고, 그 위치와 비밀번호를
# mobile\android\keystore.properties(깃에 안 올라감)에 적는다. 이 키와 비밀번호를 잃으면 앱을 업데이트할 수 없으니
# D:\android key\ 폴더를 다른 곳에도 꼭 복사해 두자.
$ErrorActionPreference = 'Stop'
$jdk = (Get-ChildItem (Join-Path $env:LOCALAPPDATA 'Programs\jdk21') -Directory | Select-Object -First 1).FullName
$keytool = Join-Path $jdk 'bin\keytool.exe'
$dir = 'D:\android key'
New-Item -ItemType Directory -Force $dir | Out-Null
$jks = Join-Path $dir 'locked-door-upload.jks'
if (Test-Path $jks) { throw "이미 키가 있습니다: $jks (지우지 마세요)" }

$p1 = Read-Host '키 비밀번호(8자 이상)' -AsSecureString
$p2 = Read-Host '한 번 더' -AsSecureString
$plain1 = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($p1))
$plain2 = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($p2))
if ($plain1 -ne $plain2) { throw '두 비밀번호가 다릅니다' }
if ($plain1.Length -lt 8) { throw '8자 이상이어야 합니다' }
# keytool은 영문·숫자·기호만 받는다. 한글 입력 상태로 치면 실패하니 한/영 키로 영문 상태인지 확인
if ($plain1 -notmatch '^[\x21-\x7E]+$') { throw '비밀번호에 한글이나 공백이 들어갔습니다. 한/영 키를 눌러 영문 상태로 바꾼 뒤 영문·숫자·기호로만 다시 입력하세요' }

# 비밀번호는 명령줄 대신 환경 변수로 넘긴다(기호가 섞여도 깨지지 않게)
$env:LD_KEY_PASS = $plain1
try {
  & $keytool -genkeypair -v -keystore $jks -alias upload -keyalg RSA -keysize 2048 -validity 10000 `
    -storepass:env LD_KEY_PASS -keypass:env LD_KEY_PASS -dname "CN=Locked Door, O=Locked Door, C=KR"
  if ($LASTEXITCODE -ne 0) { throw 'keytool 실패' }
} finally { Remove-Item Env:LD_KEY_PASS -ErrorAction SilentlyContinue }
$propPass = $plain1.Replace('\', '\\')   # properties 파일에서 \ 는 두 번 써야 그대로 읽힌다

$props = Join-Path $PSScriptRoot 'android\keystore.properties'
@"
storeFile=$($jks -replace '\\','/')
storePassword=$propPass
keyAlias=upload
keyPassword=$propPass
"@ | Set-Content -Encoding ascii $props
"완료: 키 $jks"
"설정: $props (깃에 안 올라감)"
"D:\android key\ 폴더를 USB나 클라우드에도 꼭 복사해 두세요."
