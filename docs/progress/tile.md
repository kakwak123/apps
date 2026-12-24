---
title: Tile Floor Designer 진행 상황
slug: /progress/tile
description: 방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱. 매일 자동으로 갱신됩니다.
---

# Tile Floor Designer

방 사진에 실제 타일을 입혀 보고 견적까지 내는 앱.

마지막 갱신: **2026-12-25** · [앱 소개](/tile-designer) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **52건**, 검토를 기다리는 변경 **1건**.

- 견적에서 소수점 계산 오차로 타일 박스가 하나 더 잡히던 문제를 고쳤고, 금액의 센트는 소수 둘째 자리까지 표시합니다.
- Android 미리보기 버전에서 Google 로그인을 준비했고, 로그인 화면의 헤더와 제목 배치를 정리했습니다.
- 크레딧 팩을 3열 타일로 바꾸고 숫자와 가격을 더 크게 표시했습니다.
- 저장, 게스트 이용, 로그아웃 상태 등의 안내 문구를 실제 동작에 맞게 바로잡았습니다.
- 그 밖에 문서, 테스트, 빌드 설정 등 내부 정리 작업을 진행했습니다.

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
