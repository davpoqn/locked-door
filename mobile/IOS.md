# 탐정의 서재 · 아이폰 앱 (TestFlight)

아이폰 앱은 Mac에서만 빌드된다. 이 프로젝트는 GitHub의 macOS 서버(GitHub Actions)에서 빌드하고, TestFlight로 아이폰에 설치한다.

## 2026-12-07 이름·번들 ID 변경
- 앱 이름 "잠긴 문" → "탐정의 서재", 번들 ID `com.lockeddoor.app` → `com.detectivestudy.app`(안드로이드 앱 ID도 같음).
- 아래 옛 기록의 `com.lockeddoor.app`·"잠긴 문"은 그때 기준이다. 옛 App Store Connect 앱은 새 빌드를 받지 못한다.
- 사용자가 할 것: developer.apple.com → Identifiers에 `com.detectivestudy.app` 등록(설명 Detective Study), App Store Connect에 새 앱 "탐정의 서재" 생성(iOS, 한국어, 번들 ID `com.detectivestudy.app`, SKU 예: detectivestudy-001). TestFlight 내부 그룹도 새 앱에 다시 만든다.
- 그 뒤 `gh workflow run iOS -R davpoqn/locked-door --ref main -f testflight=true`로 새 앱에 올린다.

## 이미 해 둔 것 (2026-12-02)
- 아이폰용 Capacitor 프로젝트: `mobile/ios/`
  - Swift Package Manager 방식이라 CocoaPods가 필요 없다.
  - 번들 id `com.lockeddoor.app`(시험용), 이름 "잠긴 문", iOS 14 이상.
  - `ITSAppUsesNonExemptEncryption=false`: TestFlight 수출 규정 질문을 건너뛴다.
- 클라우드 빌드 설정: `.github/workflows/ios.yml`
  - 코드를 올릴 때마다 서명 없이 빌드해서 컴파일되는지 확인한다.
  - Secrets를 넣고 수동으로 돌리면 서명해서 TestFlight에 바로 올린다.
- GitHub 비공개 저장소에는 게임 코드만 올린다(`app/`, `mobile/`, `tools/build_web.mjs`). 설계 문서는 올리지 않는다.

## 2026-12-02 진행
- Apple 개발자 가입 승인됨.
- 앱 ID `com.lockeddoor.app`(설명 Locked Door) 등록. App Store Connect 앱 "잠긴 문" 생성(iOS, 한국어, SKU lockeddoor-001).
- API 키(관리자)는 사용자가 만들었다. 키 파일은 저장소 밖 `D:\apple api key`에 있다.
- GitHub Secrets 4개는 사용자가 `mobile/set-ios-secrets.ps1`로 넣었다(값은 화면에 찍지 않는다).
- TestFlight 내부 그룹 "개발자"를 만들고 계정 소유자를 테스터로 넣었다. 자동 배포가 켜져 있어 새 빌드가 바로 간다.
- 첫 서명 빌드는 "Your team has no devices"로 실패했다. 자동 서명 아카이브가 개발용 프로필을 찾기 때문이다.
  - 아카이브는 서명 없이 만들고, 서명은 내보내기(앱스토어 배포용, 기기 필요 없음)에서 하도록 바꿨다.

## 직접 하실 것 (계정·결제·키는 본인만 할 수 있다)
1. **Apple 개발자 프로그램 가입**
   - https://developer.apple.com/programs/ 에서 개인으로 가입한다. 1년 99달러이고, 승인에 보통 하루~이틀 걸린다.
2. **App Store Connect에 앱 만들기**
   - https://appstoreconnect.apple.com → 앱 → +
   - 플랫폼 iOS, 이름(예: 잠긴 문. 이미 있는 이름이면 다른 이름), 기본 언어 한국어
   - 번들 ID는 `com.lockeddoor.app`. 목록에 없으면 developer.apple.com → Identifiers에서 먼저 등록한다. 다른 번들 ID를 쓰려면 알려 달라. 프로젝트를 고친다.
3. **App Store Connect API 키 만들기**
   - 사용자 및 액세스 → 통합 → App Store Connect API → 키 만들기. 권한은 "관리자(Admin)"로 한다. 클라우드에서 인증서를 자동으로 만들려면 필요하다.
   - 키 ID와 발급자(Issuer) ID를 적어 두고, `AuthKey_XXXX.p8` 파일을 내려받는다. 한 번만 받을 수 있다.
4. **GitHub 저장소에 Secrets 넣기**
   - 저장소 → Settings → Secrets and variables → Actions → New repository secret
   - `APPLE_TEAM_ID`: developer.apple.com → Membership의 팀 ID(10자리)
   - `ASC_KEY_ID`, `ASC_ISSUER_ID`: 3번에서 적은 값
   - `ASC_KEY_P8_BASE64`: p8 파일을 base64로 바꾼 글자. PowerShell에서 아래처럼 만든다.
     ```powershell
     [Convert]::ToBase64String([IO.File]::ReadAllBytes("C:\경로\AuthKey_XXXX.p8")) | Set-Clipboard
     ```
   - 키 파일과 값은 채팅에 붙여 넣지 말고 GitHub 화면에만 넣는다.
5. **TestFlight로 올리기**
   - 저장소 → Actions → iOS → Run workflow → "TestFlight로 올리기"를 켜고 실행한다(10~20분).
   - 처리가 끝나면 App Store Connect의 TestFlight 탭에 빌드가 보인다.
   - 내부 테스터에 본인 Apple ID를 넣는다.
6. **아이폰에 설치**: 앱스토어에서 "TestFlight" 앱을 받고, 초대 메일이나 TestFlight 앱에서 "잠긴 문"을 설치한다.

## 알아 둘 것
- GitHub 비공개 저장소의 macOS 빌드는 무료 시간이 적다(무료 계정 기준 한 달에 macOS 약 200분). 한 번에 10~20분 걸린다.
- three.js와 글꼴은 앱 안에 들어 있다(일본어 표지 글꼴만 인터넷이 있을 때).
- 아이폰에서 소셜 로그인을 넣으면 애플 로그인도 함께 넣어야 할 수 있다([design/11-online.md](../design/11-online.md)).
