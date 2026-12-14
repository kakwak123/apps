---
title: Tile Floor Designer 진행 상황
slug: /progress/tile
description: 방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱. 매일 자동으로 갱신됩니다.
---

# Tile Floor Designer

방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱.

마지막 갱신: **2026-12-15** · [앱 소개](/tile-designer) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **66건**, 검토를 기다리는 변경 **1건**.

- 모서리 조정 기능에서 방향키로 선택한 모서리를 움직일 수 있고, Shift 키를 함께 누르면 더 크게 움직입니다.
- 키보드와 보조기술 사용성을 여러 화면에서 높였습니다. 창, 편집기, 확인 창을 닫으면 원래 눌렀던 버튼으로 포커스가 돌아갑니다. 프로젝트나 버전을 삭제한 뒤 '되돌리기'로 포커스가 이동하고, 진행 표시줄에도 포커스를 줄 수 있습니다. 여러 단계 안내와 선택 목록에는 이름표를 달았습니다.
- 로그인하지 않은 상태에 대한 안내를 다듬었습니다. 측정, 견적, 시공업체 찾기, 버전 저장 화면에서 저장되지 않는다고 알려 주고 로그인 링크를 보여 줍니다. 이미 로그인한 방문자는 다시 로그인하지 않아도 되고, 저장된 동네의 우편번호도 제안합니다.
- 로딩 표시를 개선했습니다. 주요 버튼에 작업 중 스피너를 넣고, 타일 목록과 시공업체 수에는 '0개'로 잠깐 보이는 대신 로딩 문구를 보여 줍니다. 길을 잘못 든 링크를 위해 사이트 스타일에 맞춘 '페이지를 찾을 수 없음' 화면도 추가했습니다.
- 그 밖에 매일 밤 자동 조사와 기획 문서 작성용 도구 등 내부 작업을 정리했습니다.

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
