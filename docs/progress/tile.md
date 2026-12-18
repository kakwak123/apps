---
title: Tile Floor Designer 진행 상황
slug: /progress/tile
description: 방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱. 매일 자동으로 갱신됩니다.
---

# Tile Floor Designer

방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱.

마지막 갱신: **2026-12-18** · [앱 소개](/tile-designer) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **50건**, 검토를 기다리는 변경 **0건**.

- 시안에 맞춰 홈 화면을 사진 우선 프로젝트 카드로 바꾸기 시작했고, 존재하지 않는 링크로 들어와도 길을 잃지 않도록 서비스 디자인에 맞춘 "찾을 수 없음" 페이지를 추가했습니다.
- 키보드와 스크린리더 사용성을 손봤습니다. *(정정 2026-12-19: "대폭 개선"이라고 적혀 있었지만 잰 값이 없어 뺐습니다.)* 방향키(Shift 조합 시 큰 단위)로 표면 모서리를 움직일 수 있고, 위/아래 이동 동작과 윤곽선 교차 경고를 지원하며, 윤곽선이 꼬여 있으면 완료 버튼이 비활성 상태로 유지됩니다.
- 홈, 비교, 미리보기, 타일러 찾기, 계정 등 여러 화면에서 창이나 편집기를 닫거나 항목을 삭제·되돌릴 때 포커스가 알맞은 위치로 돌아가도록 정리했고, 되돌리기 알림은 포커스나 마우스가 올라가 있는 동안 사라지지 않습니다.
- 진행 표시줄에 포커스를 줄 수 있게 했고, 디자인 저장 시 진행 표시, 목록 형태로 읽히는 안내 문구 등 세부 접근성을 다듬었습니다.
- 출시 준비를 위해 로그아웃 문구와 점검 항목을 바로잡고, 자동 작업·조사 기록·개발 흐름 정리 등 내부 작업을 함께 마쳤습니다.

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
