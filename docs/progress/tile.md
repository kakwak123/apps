---
title: Tile Floor Designer 진행 상황
slug: /progress/tile
description: 방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱. 매일 자동으로 갱신됩니다.
---

# Tile Floor Designer

방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱.

마지막 갱신: **2026-12-21** · [앱 소개](/tile-designer) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **51건**, 검토를 기다리는 변경 **0건**.

- 로그인 화면을 더 깔끔하게 정리하는 작업을 시작했습니다(헤더와 중앙 제목 정리).
- 홈 화면의 프로젝트 카드를 사진 중심으로 바꾸는 작업을 시작했습니다. *(추가 2026-12-21: 아래 2026-12-21 Home 화면에서 프로젝트 카드가 방 사진 위에 이름을 얹은 모습으로 보입니다.)*
- 표면 모서리 조정 기능에 키보드 방향키(Shift로 큰 이동), 스크린 리더용 위·아래 이동, 윤곽선이 교차하거나 안쪽으로 꺾이면 경고하고 완료를 막는 기능을 추가했습니다.
- 키보드와 스크린 리더 사용성을 손봤습니다. *(정정 2026-12-19: "대폭 개선"이라고 적혀 있었지만 잰 값이 없어 뺐습니다.)* 여러 화면에서 창이나 확인창을 닫으면 포커스가 원래 위치로 돌아가고, 삭제 후 되돌리기 버튼으로 포커스가 이동합니다.
- 크레딧 화면의 렌더 팩을 세로 줄 대신 가로 3개 타일로 보여 주는 1단계 작업을 합쳤습니다. *(추가 2026-12-20: tile-floor-designer-au 저장소의 변경 #634이고, 바뀐 파일은 `tile-app/src/app/account.tsx` 하나입니다. 그 변경의 설명에 빌드 스크린샷은 찍지 못했다고 적혀 있어, 코드 기준으로만 적습니다.)* *(추가 2026-12-21: "코드 기준"이 무엇을 읽었다는 뜻인지 적혀 있지 않았습니다. 2026-12-21에 그 변경의 diff를 읽었습니다. 팩 한 줄씩의 스타일(`packRow`)이 빠지고 가로로 나란히 놓이는 같은 너비의 타일 스타일이 들어갔습니다. "3개"는 변경 제목("팩 3열 타일")에 적힌 수이고, 화면에서 세어 본 것은 아닙니다.)* *(추가 2026-12-21: 이어서 같은 파일의 변경 #638이 합쳐졌습니다. diff를 읽었습니다: 팩 타일의 렌더 수 글자 종류가 `subtitle`에서 `title`로, 가격 글자 종류가 `smallBold`에서 `default`로 바뀌고 가격에 굵기 700이 더해졌습니다. 화면에서 크기를 확인하지는 않았습니다. 자동으로 만든 요약의 "바뀌었고", "더 크게 보이도록 개선했습니다"는 화면을 보고 쓴 말이 아니어서 쓰지 않았습니다.)*
- 그 외 연결되지 않은 링크용 안내 페이지, 자동 작업, 문서 정리, 리서치 기록, 코드 브랜치 동기화 등 내부 정리 작업을 진행했습니다. *(추가 2026-12-21: 2026-12-13에 합쳐져 지난 7일 범위에서 벗어난 항목(진행 표시줄·정책 요약 목록의 라벨, 저장 중 표시)은 이 목록에서 뺐습니다.)*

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

2026-12-21에 개발 버전을 테스트용 가짜 데이터로 실행해서 찍은 화면입니다. *(추가 2026-12-21: 2026-12-14에 찍은 그림을 2026-12-21에 새로 찍은 그림으로 바꿨습니다. 자동으로 만든 문장은 "오늘" 찍었다고 쓰는데, 2026-12-17 정정과 같은 기준으로 찍은 날짜를 적었습니다.)*

**Welcome: see tiles on your own walls before you buy, with a before/after preview**

![Welcome: see tiles on your own walls before you buy, with a before/after preview](/img/progress/tile/welcome-mobile.webp)

**Home: your tiling projects and a button to start a new one**

![Home: your tiling projects and a button to start a new one](/img/progress/tile/home-mobile.webp)

**Choose your tiles: the range with price per box and per square metre, sortable and filterable**

![Choose your tiles: the range with price per box and per square metre, sortable and filterable](/img/progress/tile/tiles-mobile.webp)

**Preview and edit: before/after slider with tile, grout and pattern choices**

![Preview and edit: before/after slider with tile, grout and pattern choices](/img/progress/tile/preview-mobile.webp)

**Estimate: tiles, grout and labour cost worked out from the room size**

![Estimate: tiles, grout and labour cost worked out from the room size](/img/progress/tile/estimate-mobile.webp)

**Find a tiler: local tilers to send the project to (sample listings)**

![Find a tiler: local tilers to send the project to (sample listings)](/img/progress/tile/tilers-mobile.webp)
