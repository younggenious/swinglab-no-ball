# 스윙랩 | 공 없는 스크린야구

노트북 카메라로 스윙 자세와 타이밍을 추적하고, 동작에 기반한 가상 타구와 예상 비거리를 보여주는 웹 앱입니다.

## GitHub Pages 배포

`main` 브랜치에 변경을 올리면 GitHub Actions가 Pages로 배포합니다. 저장소의 Settings → Pages에서 배포 원본을 GitHub Actions로 설정하세요.

## Supabase 기록 공유 설정

1. Supabase SQL Editor에서 `supabase/schema.sql`을 실행합니다. 테이블에는 RLS가 켜지고 브라우저 역할에는 직접 읽기/쓰기를 허용하지 않습니다.
2. Supabase Authentication 설정에서 익명 로그인을 켭니다. 이 앱은 이메일이나 이름 없이 기록 공유에 쓸 임시 익명 계정을 생성합니다.
3. `supabase/functions/swing-records/index.ts`를 `swing-records` Edge Function으로 배포합니다. Dashboard에서 JWT verification을 끄세요. 이 함수는 `@supabase/server`의 `auth: 'user'`로 로그인 JWT를 직접 검증합니다. 함수는 Supabase가 서버 런타임에 제공하는 비밀 키를 사용하며, 키 값을 코드나 GitHub에 복사할 필요가 없습니다.
4. `supabase-config.js`의 프로젝트 URL과 publishable key를 설정한 뒤 변경 사항을 `main`에 올립니다. 이 publishable key는 브라우저에 공개되는 연결 식별자이며, 비밀 키가 아닙니다.

Supabase CLI를 쓰는 경우 프로젝트에 연결한 뒤 `supabase functions deploy swing-records`를 실행할 수 있습니다. 새 프로젝트에서는 먼저 SQL Editor에서 스키마를 적용하고 익명 로그인을 켜세요. 공개 익명 로그인을 활성화하면 임시 계정 생성이 늘 수 있으므로, 외부 공개 운영 전에는 Supabase가 권장하는 CAPTCHA 또는 Cloudflare Turnstile을 설정하세요.

사용자는 시작 전 설정에서 카메라 사용과 기록 공유를 각각 선택합니다. 카메라 영상은 브라우저 안에서만 처리되고 업로드되지 않습니다. 공유에 동의한 경우 추정 비거리, 자세 점수, 스윙 타이밍, 점수, 속도, 발사각, 생성 시각이 익명 계정 ID와 함께 저장됩니다. ID는 공개 목록에 표시되지 않습니다. 같은 브라우저의 익명 세션은 브라우저 데이터 삭제 또는 기기 변경 시 복구할 수 없습니다.

## 실행

카메라 접근을 위해 HTTPS 또는 localhost에서 실행하세요. 프로젝트 폴더에서 PowerShell을 열고 아래 명령을 실행한 뒤 `http://localhost:8000`을 엽니다.

```powershell
py -m http.server 8000
```

`py`가 없다면 `python -m http.server 8000`을 사용하세요. 종료할 때는 `Ctrl+C`를 누릅니다.

## 분석 관련

자세 점수, 속도, 타구 거리, 발사각은 단일 카메라 포즈 동작에서 계산한 시뮬레이션 추정치입니다. 레이더나 실제 공으로 측정한 결과가 아닙니다. MediaPipe 모델과 Supabase JavaScript SDK는 CDN에서 불러옵니다.
