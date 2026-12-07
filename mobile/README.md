# 탐정의 서재 · 안드로이드 시험 앱

웹 게임(`app/`)을 Capacitor로 감싼 안드로이드 앱이다. 코드는 웹과 같고, 이 폴더는 포장만 맡는다.

## 이 컴퓨터에 깔아 둔 것 (2026-12-02)
- JDK 21(Microsoft OpenJDK): `%LOCALAPPDATA%\Programs\jdk21\`
- 안드로이드 SDK: `%LOCALAPPDATA%\Android\Sdk\`
  - 명령줄 도구, platform-tools, Android 15(API 35), build-tools 35.0.0
- 시스템 환경 변수는 건드리지 않았다. 빌드할 때 아래처럼 그 창에서만 JAVA_HOME을 정한다.

## 시험 APK 만들기
```powershell
powershell -ExecutionPolicy Bypass -File D:\brain-survival-game\mobile\build-apk.ps1
```
- 결과: `mobile\locked-door-test-<월일>.apk`
- 이 스크립트가 하는 일
  1. `tools/build_web.mjs --app` 으로 `www/` 를 새로 만든다.
  2. Capacitor로 안드로이드 프로젝트에 복사한다.
  3. Gradle로 빌드한다.
- 이 컴퓨터에서 겪은 문제 두 가지(스크립트에 반영함)
  - Java가 기본 임시 폴더에 내부 통신 소켓을 만들지 못해 "Unable to establish loopback connection"으로 빌드가 멈춘다.
    - `JAVA_TOOL_OPTIONS=-Djdk.net.unixdomain.tmpdir=C:/ld-sock`(짧은 전용 폴더)로 피한다.
  - 일부 셸에서는 `gradlew.bat` 이 잡히지 않는다. 그래서 Gradle wrapper jar 를 Java로 직접 부른다.

## 휴대폰에 설치하기
1. APK 파일을 휴대폰으로 옮긴다(카카오톡 나에게 보내기, 구글 드라이브, USB 케이블 등).
2. 휴대폰에서 파일을 누른다. "출처를 알 수 없는 앱 설치"를 허용하라는 안내가 나오면, 그 파일을 연 앱(파일 관리자, 드라이브 등)에만 허용한다.
3. 설치 후 "탐정의 서재"를 연다.

## 시험 앱에서 알아 둘 것
- three.js와 글꼴(고운바탕·고운돋움, Cormorant)은 앱 안에 들어 있어 인터넷 없이도 된다. 일본어 표지 제목 글꼴(Noto Serif JP)만 인터넷이 있을 때 받아 쓰고, 없으면 기기의 명조체로 보인다.
- 광고·결제는 확인 창으로 흉내만 낸다(G.WEBTEST). 실제로 돈이 나가지 않는다.
- 앱 id 는 `com.detectivestudy.app`(2026-12-07, 이름을 "잠긴 문"에서 "탐정의 서재"로 바꾸며 정함). 플레이 스토어에 올리면 다시 못 바꾼다. 업로드 키는 make-android-key.ps1 로 만든다.
- 진행 기록은 앱 안에만 저장된다. 웹 시험판과는 이어지지 않는다(설정의 저장 코드로 옮길 수 있다).
