---
title: Tile Floor Designer 진행 상황
slug: /progress/tile
description: 방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱. 매일 자동으로 갱신됩니다.
---

# Tile Floor Designer

방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱.

마지막 갱신: **2026-12-20** · [앱 소개](/tile-designer) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **57건**, 검토를 기다리는 변경 **0건**.

- 사진을 먼저 보여 주는 프로젝트 카드로 홈 화면을 개편하고, 크레딧 화면의 팩을 3열 타일로 바꿨으며, 로그인 화면은 헤더와 중앙 제목을 정리한 간결한 형태로 새로 단장했습니다.
- 타일 면의 모서리를 조정하는 기능을 키보드(방향키, Shift+방향키)와 스크린 리더 동작(위/아래 이동)으로 쓸 수 있게 했습니다. 윤곽선이 꼬이거나 안쪽으로 꺾이면 경고하고 '완료'를 막습니다.
- 접근성을 전반적으로 개선했습니다. 창이나 확인 창을 닫으면 원래 있던 버튼으로 포커스가 돌아가고, 삭제 후 '실행 취소'로 포커스가 이동합니다. 진행 표시줄과 목록도 스크린 리더에서 읽을 수 있게 했습니다.
- 잘못 입력한 주소로 들어와도 사이트 안에서 길을 찾을 수 있는 '페이지를 찾을 수 없음' 화면을 추가했고, 저장 버전에 진행 표시(스피너)를 넣었습니다.
- 내부 정리: 자동 작업과 점검 후속 수정, 안내 문구 정정, 테스트 보강, 브랜치 동기화, 야간 조사 기록을 마무리했습니다.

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

오늘 개발 버전을 테스트용 가짜 데이터로 실행해서 찍은 화면입니다.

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
