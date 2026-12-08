# Coffee Chat

커피챗 신청 페이지. 신청자가 날짜·시간·연락처를 입력하면 Gmail SMTP로 신청 메일이 전송된다. 별도 DB는 없다.

## 기술 스택

- Next.js 14 (App Router), React 18, TypeScript
- Tailwind CSS, shadcn/ui
- nodemailer (Gmail SMTP)
- Google Analytics (`@next/third-parties`)

## 실행

패키지 매니저는 yarn을 사용한다.

```bash
yarn install
yarn dev
```

[http://localhost:3000](http://localhost:3000)에서 확인한다. 로컬에서 신청하면 실제 메일이 전송된다.

## 구조

- `src/app/page.tsx`: 신청 페이지
- `src/components/HomeContainer.tsx`: 날짜·시간·에러 상태를 Context로 공유
- `src/components/`: 달력, 시간 선택, 일정 요약, 신청 폼
- `src/app/api/send-mail/route.ts`: 신청 메일 전송 (`POST /api/send-mail`)
