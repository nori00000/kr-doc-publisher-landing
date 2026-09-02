# kr-doc-publisher — 사전판매 랜딩

정부지원사업 문서 자동화 서비스의 사전판매 페이지. 단일 정적 HTML.

- 배포: GitHub Pages(`main` 브랜치 루트) — https://nori00000.github.io/kr-doc-publisher-landing/ (2026-08-24 재검증: HTTP 200, 로컬 `index.html`과 바이트 동일 — md5 `9a80fb649647f5649ed8f55b9490e1f0`, `gh api .../pages` 상 `source.branch=main`·`source.path=/` 일치, 변동 없음)
- 본 레포에는 `index.html`, `README.md` 두 파일만 존재. 빌드 스텝 없음(`.github/` 워크플로 없음, `gh api .../contents/.github` 404 확인). <!-- DOC-SYNC: 2026-08-24 재검증, 변동 없음 -->
- 페이지 내 `bench/run.mjs` 재현 안내는 본 레포가 아니라 **비공개** 제품 레포 `kr-doc-publisher`(private)에 있는 파일을 가리킴 — 공개 방문자는 실제로 재현할 수 없으므로 문구 조정 또는 벤치마크 코드 공개 여부 확인 필요. <!-- DOC-SYNC: 사람 판단 미해결(최초 지적 2026-07-15). 2026-08-24 재검증 — 파일 여전히 존재(private repo, default branch main, blob sha aff248018373050e16f25cda924b782d7c4631ad, 이전 검증과 동일 sha — 변동 없음) -->
