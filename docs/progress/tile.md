---
title: Tile Floor Designer 진행 상황
slug: /progress/tile
description: 방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱. 매일 자동으로 갱신됩니다.
---

# Tile Floor Designer

방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱.

마지막 갱신: **2026-12-14** · [앱 소개](/tile-designer) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **50건**, 검토를 기다리는 변경 **0건**.

- 로그아웃·내 정보·위치 편집·삭제 확인 창 등을 닫으면 키보드 포커스가 원래 버튼으로 돌아오도록 여러 화면을 고쳤습니다. 진행 표시줄도 키보드로 이동할 수 있게 했습니다.
- 로그인하지 않은 상태의 흐름을 정리했습니다. 견적·타일러 찾기·측정 확인 화면에서 "저장되지 않는다"는 안내와 로그인 링크를 보여 주고, 이미 로그인한 방문자는 다시 로그인하지 않도록 했습니다.
- 로딩 상태를 더 분명하게 했습니다. 버튼에 작업 중 표시를 넣고, "0개" 대신 불러오는 중 문구를 보여 주며, 렌더링 진행 단계에는 완료 표시를 넣었습니다.
- 슬레이트·그라우트 색상, 새 글꼴, 측정값을 숫자 중심으로 보여 주는 화면 개편을 했고, 사용 방법·촬영 전 점검 등 여러 목록을 스크린 리더가 읽기 쉬운 형태로 바꿨습니다.
- 내부 정리: 매일 밤 진행한 조사 기록, 자동 작업, 개발 도구 정비를 반영했습니다.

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
