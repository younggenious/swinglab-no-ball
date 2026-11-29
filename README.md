# 스윙랩 | 공 없는 스크린야구

카메라 기반 자세 추적과 스윙 시뮬레이션을 제공하는 정적 웹 앱입니다.

## 배포

이 저장소를 GitHub에 올리면 main 브랜치 푸시 때 GitHub Actions가 Pages로 배포합니다. 저장소 Settings → Pages에서 Build and deployment source가 GitHub Actions인지 확인하세요.

## Supabase 기록 공유 설정

1. Supabase 프로젝트의 SQL Editor에서 supabase/schema.sql을 실행합니다.
2. 프로젝트 URL과 anon / publishable key를 복사합니다.
3. 사이트에서 카메라 시작을 누르고 Supabase에 기록 공유를 선택한 다음 URL과 공개 키를 입력합니다.
4. 카메라 동의 후 설정 저장을 누릅니다. 브라우저가 카메라 권한을 별도로 물어볼 수 있습니다.

영상은 저장하거나 전송하지 않습니다. 기록 공유를 선택하면 추정 비거리, 자세 점수, 스윙 타이밍, 종합 점수, 속도, 발사각, 임의 익명 ID, 기록 시간이 Supabase에 저장됩니다. 공개 공유 정책을 사용하므로 테이블의 공유 기록은 프로젝트에 접근하는 누구나 읽을 수 있습니다. 공유 목록에는 플레이어 ID가 노출되지 않습니다. 사용자 이름, 이메일, 영상은 전송하지 않습니다. 브라우저의 설정에서 공유를 끄면 이후 기록은 클라우드에 전송되지 않습니다. 앱의 다른 플레이어 공유 기록에는 점수 상위 5개가 익명으로 표시됩니다.

Supabase anon key는 브라우저에서 사용하도록 공개된 키입니다. service_role key는 사이트에 절대 입력하거나 커밋하지 마세요. 테이블 보안은 RLS 정책에 의존합니다.

## 실행

카메라 접근을 위해 HTTPS 사이트 또는 localhost에서 실행하세요. 프로젝트 폴더에서 PowerShell을 열고 아래 명령을 실행한 뒤 브라우저에서 `http://localhost:8000`을 엽니다.

```powershell
py -m http.server 8000
```

`py` 명령이 없다면 `python -m http.server 8000`을 사용하세요. 종료할 때는 PowerShell에서 `Ctrl+C`를 누릅니다. GitHub Pages에 배포해도 HTTPS에서 카메라를 사용할 수 있습니다.

## 분석 관련

자세 점수, 속도, 타구 거리, 발사각은 단일 카메라 포즈 동작으로 계산한 시뮬레이션 추정치입니다. 레이더/실제 공의 측정값이 아니며 실제 타구 결과와 다를 수 있습니다. MediaPipe 포즈 모델은 CDN에서 불러옵니다.
