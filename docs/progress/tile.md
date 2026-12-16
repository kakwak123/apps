---
title: Tile Floor Designer 진행 상황
slug: /progress/tile
description: 방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱. 매일 자동으로 갱신됩니다.
---

# Tile Floor Designer

방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱.

마지막 갱신: **2026-12-16** · [앱 소개](/tile-designer) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **64건**, 검토를 기다리는 변경 **0건**.

- 접근성 개선이 이번 주의 중심이었습니다. 창을 닫거나 항목을 지운 뒤 키보드·화면낭독기 사용자가 하던 자리로 정확히 돌아오도록 포커스 이동을 여러 화면에 적용했습니다. 되돌리기 알림은 포커스나 마우스가 올라가 있는 동안 사라지지 않습니다.
- 표면 모서리 조정이 더 쓰기 편해졌습니다. 방향키로 모서리를 움직이고, Shift+방향키로 더 크게 옮길 수 있습니다. 화면낭독기용 위/아래 이동 동작도 생겼습니다. 외곽선이 꼬이거나 안쪽으로 꺾이면 경고하고, 그 상태에서는 '완료'가 비활성으로 유지됩니다. 모서리 편집기는 Esc로 닫을 수 있습니다.
- 로그인하지 않은 사용자를 위한 안내가 늘었습니다. 로그아웃 상태에서는 프로젝트·견적·타일러 패키지가 저장되지 않는다는 점과 로그인 링크를 알려 줍니다. 이미 로그인한 방문자는 재방문 사용자로 인식하고, 기존 세션을 유지하며, 저장된 동네의 우편번호를 제안합니다. 로그인이 필요한 화면은 환영 화면으로 안내합니다.
- 화면 구성과 안내가 정리됐습니다. 단계 안내와 약관 요약을 라벨 달린 목록으로 바꿨고, 진행 표시줄에 포커스를 줄 수 있게 했으며, 저장 중에는 스피너를 보여 줍니다. 없는 주소로 들어오면 앱 테마를 유지한 안내 페이지와 돌아갈 길이 나옵니다.
- 내부적으로는 자동 작업 PR, 매일 밤 리서치 기록, 브랜치 동기화, 개발 스킬 문서 정리를 진행했습니다.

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
