---
title: Tile Floor Designer 진행 상황
slug: /progress/tile
description: 방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱. 매일 자동으로 갱신됩니다.
---

# Tile Floor Designer

방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱.

마지막 갱신: **2026-12-17** · [앱 소개](/tile-designer) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **46건**, 검토를 기다리는 변경 **0건**.

- 접근성 개선: 화면을 닫거나 항목을 삭제·복원한 뒤 초점이 알맞은 버튼이나 카드로 돌아가도록 고쳤고, 스크린 리더용 목록·진행 표시줄 안내도 다듬었습니다.
- 표면 모서리 조정 기능 강화: 화살표 키(Shift 키로 큰 이동)와 위·아래 이동 동작으로 모서리를 움직일 수 있고, 윤곽선이 교차하거나 안쪽으로 꺾이면 경고하며 완료 버튼이 비활성 상태로 유지됩니다.
- 버전 저장 중 로딩 표시를 추가했고, 연결이 없는 링크를 위한 '페이지를 찾을 수 없음' 화면(돌아가기 안내 포함)을 새로 만들었습니다.
- 홈·비교 화면의 실행 취소 막대가 포커스나 마우스 오버 중에는 사라지지 않도록 개선했습니다.
- 내부 정리: 매일 진행한 자동 작업과 리서치 기록, 브랜치 동기화, 기획 문서 작성 도구 보강, 품질 점검 보완.

## 출시까지 남은 일

**0 / 8** 완료

- ⬜ 실제 AI 렌더 파이프라인 구현 (지금은 mock)
- ⬜ 자동 빌드가 다듬기만 함: 렌더 구현 쪽으로 돌리기
- ⬜ 배포 인프라 (호스팅 Supabase, eas.json, 앱 이름·아이콘·bundle ID)
- ⬜ 로그인 불완전 (Google/Apple이 익명 로그인으로만 처리됨)
- ⬜ 실제 타일 카탈로그와 타일러 데이터 (지금은 샘플)
- ⬜ 결제 없음 (크레딧 팩이 표시만 됨)
- ⬜ CI가 꺼져 있고 docs-site-sync 테스트가 실패 중
- ⬜ 정식 개인정보처리방침

## 지금 화면

2026-12-14에 개발 버전을 테스트용 가짜 데이터로 실행해서 찍은 화면입니다. *(정정 2026-12-17: "오늘" 찍었다고 적혀 있었지만, 이 그림들은 2026-12-14에 한 번 올린 뒤로 바뀌지 않았습니다.)*

**Welcome: see tiles on your own walls before you buy, with a before/after preview**

![Welcome: see tiles on your own walls before you buy, with a before/after preview](/img/progress/tile/welcome-mobile.png)

**Home: your tiling projects and a button to start a new one**

![Home: your tiling projects and a button to start a new one](/img/progress/tile/home-mobile.png)

**Choose your tiles: the range with price per box and per square metre, sortable and filterable**

![Choose your tiles: the range with price per box and per square metre, sortable and filterable](/img/progress/tile/tiles-mobile.png)

**Preview and edit: before/after slider with tile, grout and pattern choices**

![Preview and edit: before/after slider with tile, grout and pattern choices](/img/progress/tile/preview-mobile.png)

**Estimate: tiles, grout and labour cost worked out from the room size**

![Estimate: tiles, grout and labour cost worked out from the room size](/img/progress/tile/estimate-mobile.png)

**Find a tiler: local tilers to send the project to (sample listings)**

![Find a tiler: local tilers to send the project to (sample listings)](/img/progress/tile/tilers-mobile.png)
