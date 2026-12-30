---
title: Tile Floor Designer 진행 상황
slug: /progress/tile
description: 방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱. 매일 자동으로 갱신됩니다.
---

# Tile Floor Designer

방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱.

마지막 갱신: **2026-12-31** · [앱 소개](/tile-designer) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **100건**, 검토를 기다리는 변경 **0건**.

- 12월 30일과 31일에 Tile Floor Designer 관련 변경이 여러 건 반영되었습니다.
- 출시 준비를 위한 점검 관련 작업도 한 건 포함되었습니다.
- 그 밖의 자동 작업은 공개된 제목만으로 세부 내용을 확인할 수 없어, 새 기능이나 개선 사항은 따로 안내하지 않습니다.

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

오늘 개발 버전을 테스트용 가짜 데이터로 실행해서 찍은 화면입니다.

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
