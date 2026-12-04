StudyMate v1.6 테스트 후보판
1. v1.3에서 클라우드 저장 및 JSON 백업. GitHub에 index.html, app.js, sw.js, manifest.json, icon.png, README.txt 교체. cloud-config.js 유지.
2. 설정에서 동일 계정 로그인. 안전 동기화 버튼으로 비교. 첫 기록이 다르면 기존 수동 저장/불러오기 중 최신 쪽을 백업 후 선택. 자동 동기화 체크는 선택 사항. 30초마다 화면 활성 상태에서 실행. 동일 항목 충돌은 중단. 기존 수동 작업과 동시에 실행하지 말 것.
3. AI 사용 시 StudyMate Supabase SQL Editor에서 backend/setup-v16.sql 실행. Edge Functions에서 studymate-ai 생성, backend/index.ts 코드 배포. Secrets에 OPENAI_API_KEY 등록 (서버만). OPENAI_MODEL 선택 설정. 기본 gpt-4.1-mini. JWT 검증 유지. 일 30회 계정별 제한, 실패 요청도 차감. API 비용 별도. 기존 앱 SQL 변경 없음.
4. ReadMate 텍스트 PDF/TXT 최대 10MB, 30페이지, 30000자. 스캔 PDF 직접 OCR 미지원. 사진 3MB 이하 AI 분석. 지문/사진은 AI 호출 시 서버 전송. AI 결과는 직접 노트에 복사하여 저장.
5. 통합 인증 및 실제 퀴즈 결과 수집은 기존 앱 전체 소스 및 인증 구조 확인 후 별도 개발. 기존 앱 변경 없음. AI 대화는 계정별 기기 저장만. 업데이트 확인 버튼은 서비스 워커 갱신 요청이며 iOS 즉시 적용 보장 없음.
