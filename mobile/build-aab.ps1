# 잠긴 문 · 플레이 스토어용 AAB 만들기(서명됨)
#   powershell -ExecutionPolicy Bypass -File D:\brain-survival-game\mobile\build-aab.ps1
# 1) app/ → www/ (tools/build_web.mjs --app)  2) Capacitor 동기화  3) Gradle 빌드  4) mobile\locked-door-test-<날짜>.apk 로 복사
$ErrorActionPreference = 'Stop'
if (-not (Test-Path 'D:rain-survival-gamemobileandroidkeystore.properties')) { throw '업로드 키가 없습니다. 먼저 make-android-key.ps1 을 실행하세요' }
$root = 'D:\brain-survival-game'
$mobile = Join-Path $root 'mobile'
$proj = Join-Path $mobile 'android'
$jdk = (Get-ChildItem (Join-Path $env:LOCALAPPDATA 'Programs\jdk21') -Directory | Select-Object -First 1).FullName
$env:JAVA_HOME = $jdk
$env:Path = "$jdk\bin;$env:Path"
$env:ANDROID_HOME = Join-Path $env:LOCALAPPDATA 'Android\Sdk'
# 이 컴퓨터는 Java가 기본 임시 폴더에 내부 통신 소켓을 만들지 못한다("Unable to establish loopback connection").
# 짧은 전용 폴더를 쓰게 하면 된다.
New-Item -ItemType Directory -Force 'C:\ld-sock' | Out-Null
$env:JAVA_TOOL_OPTIONS = '-Djdk.net.unixdomain.tmpdir=C:/ld-sock'

Push-Location $mobile
try {
  node ..\tools\build_web.mjs --app
  npx cap sync android
} finally { Pop-Location }

& "$jdk\bin\java.exe" -classpath "$proj\gradle\wrapper\gradle-wrapper.jar" org.gradle.wrapper.GradleWrapperMain -p $proj bundleRelease
if ($LASTEXITCODE -ne 0) { throw "Gradle 빌드 실패($LASTEXITCODE)" }

$apk = Join-Path $proj 'app\build\outputs\bundle\release\app-release.aab'
$out = Join-Path $mobile ("locked-door-{0}.aab" -f (Get-Date -Format 'MMdd'))
Copy-Item $apk $out -Force
"완료: $out ({0} MB)" -f [math]::Round((Get-Item $out).Length / 1MB, 1)
