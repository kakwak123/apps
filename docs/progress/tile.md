---
title: Tile Floor Designer 진행 상황
slug: /progress/tile
description: 방 사진에 실제 타일을 입혀 보고 견적까지 내는 것을 목표로 만드는 앱. 매일 자동으로 갱신됩니다.
---

# Tile Floor Designer

방 사진에 실제 타일을 입혀 보고 견적까지 내는 것을 목표로 만드는 앱. *(정정 2026-12-29: "…견적까지 내는 앱"이라고만 적혀 있어 이미 되는 기능처럼 읽혔습니다. 아래 "출시까지 남은 일"대로 AI 렌더는 지금 mock이고 타일 카탈로그는 샘플입니다.)* *(추가 2027-01-01: 2027-01-01 자동 갱신이 이 정정을 지우고 "…견적까지 내는 앱"으로 되돌려 다시 넣었습니다.)*

마지막 갱신: **2027-01-01** · [앱 소개](/tile-designer) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **100건**, 검토를 기다리는 변경 **0건**.

*(추가 2026-12-28: 아래 글머리표는 합쳐진 변경의 제목만 보고 AI가 요약한 것입니다. 바뀐 내용을 읽고 쓴 것이 아니므로, "고쳤습니다", "개선했습니다", "강화했습니다" 같은 결과 표현은 이 페이지에서 확인한 것이 아닙니다. "정정" 메모가 붙지 않은 줄은 제목 수준의 설명으로 읽어 주세요.)* *(추가 2026-12-29: 2026-12-29 자동 갱신이 이 고지를 다시 지우고 "고쳤습니다", "바로잡았습니다", "강화했습니다" 같은 결과 표현을 되돌려, 고지를 다시 넣고 해당 줄을 "…변경이 합쳐졌습니다" 형태로 바꿔 적었습니다.)* *(추가 2026-12-30: 2026-12-30 자동 갱신 때도 같은 일이 있어 고지를 다시 넣고, 새 글머리표를 같은 형태로 바꿔 적었습니다.)* *(추가 2026-12-31: 2026-12-31 자동 갱신 때도 같은 일이 있어 고지를 다시 넣고, 새 글머리표를 같은 형태로 바꿔 적었습니다.)* *(추가 2027-01-01: 2027-01-01 자동 갱신 때도 같은 일이 있어 고지를 다시 넣고, 새 글머리표를 같은 형태로 바꿔 적었습니다.)*

- 오래된 문구를 다루는 변경이 합쳐졌습니다.
- 출시 준비와 관련해, 소스 코드의 글자만 확인하던 테스트를 다루는 변경이 합쳐졌습니다.
- 그 밖에 내부 자동 작업 변경이 합쳐졌습니다. 자동 작업은 제목만으로 세부 내용을 확인할 수 없어, 새 기능이나 개선 사항은 따로 적지 않았습니다.

## 출시까지 남은 일

**0 / 9** 완료

- ⬜ 실제 AI 렌더 파이프라인 구현 (지금은 mock)
- ⬜ 자동 빌드가 다듬기만 함: 렌더 구현 쪽으로 돌리기
- ⬜ 배포 인프라 (호스팅 Supabase, eas.json, 앱 이름·아이콘·bundle ID)
- ⬜ 로그인 불완전 (Google/Apple이 익명 로그인으로만 처리됨)
- ⬜ 실제 타일 카탈로그와 타일러 데이터 (지금은 샘플)
- ⬜ 결제 없음 (크레딧 팩이 표시만 됨)
- ⬜ CI가 꺼져 있고 docs-site-sync 테스트가 실패 중
- ⬜ 정식 개인정보처리방침
- ⬜ 익명 로그인 CAPTCHA + Google 로그인 게시

## 지금 화면

개발 버전을 테스트용 가짜 데이터로 실행해서 찍은 화면입니다. 2026-12-28 갱신에서 그림 12장 중 10장(Welcome, Home, Choose your tiles, Preview and edit, Find a tiler)이 새 파일로 바뀌었고, Estimate 화면 2장은 2026-12-21에 올린 파일 그대로입니다. *(정정 2026-12-28: 자동으로 만든 문장은 "오늘 … 찍은 화면"이었는데, 날짜를 적고 바뀌지 않은 Estimate 화면을 구분했습니다.)* *(추가 2026-12-31: 2026-12-31 자동 갱신 때도 같은 문장으로 되돌아가 다시 고쳤습니다. 2026-12-31 갱신에서 그림 파일은 하나도 바뀌지 않았습니다.)* *(추가 2027-01-01: 2027-01-01 자동 갱신 때도 같은 문장으로 되돌아가 다시 고쳤습니다. 2027-01-01 갱신에서도 그림 파일은 하나도 바뀌지 않았습니다.)*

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
