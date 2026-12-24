---
title: TFT helper 진행 상황
slug: /progress/tft
description: 전략 게임 TFT에서 매 라운드 무엇을 사고 어디에 둘지 알려 주는 데스크톱 도우미. 매일 자동으로 갱신됩니다.
---

# TFT helper

전략 게임 TFT에서 매 라운드 무엇을 사고 어디에 둘지 알려 주는 데스크톱 도우미.

마지막 갱신: **2026-12-25** · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **30건**, 검토를 기다리는 변경 **2건**.

- 오버레이를 게임 화면처럼 다듬었습니다. 지금 할 일 한 가지를 맨 윗줄에 보여주고, 미니 보드와 사기 태그, 두 번째 덱 표시, 교체 안내를 더했습니다.
- 화면에서 대기석 챔피언을 읽는 기능(세트 19)을 더하는 변경(#31), 결과·대기 화면을 읽는 변경(#44), 보드·벤치 인식을 손보는 변경(#46), 챔피언 스캔이 밝은 아레나 배경 위의 회색 특성 줄을 읽고 체력바 수가 맞는 후보가 하나뿐이면 바로 고르게 하는 변경(#23), 19.2b 패치 기준으로 하단 HUD 위치를 다시 재고 보정(v4)을 넣는 변경(#22)이 합쳐졌습니다. *(정정 2026-12-23, 2026-12-24, 2026-12-25: 자동으로 만든 요약에는 "챔피언 스캔과 하단 HUD 인식 위치를 개선했습니다"라고 적혀 있었지만, 정확도를 잰 값이 이 페이지에 없어 바꾼 내용만 적었습니다. 다섯 변경 모두 제목만 보았습니다. 2026-12-24, 2026-12-25 자동 갱신이 이 정정을 지워 다시 넣었습니다.)*
- 게임 중 안내를 개선했습니다. 낀 아이템을 덱 추천에 반영하고, 라운드별 리롤 대상·금액·멈출 시점과 남은 아이템을 알려주며, 엉뚱한 목표 덱 추천, 덱이 자주 바뀌는 문제, 이자 기준 판매와 10레벨 관련 불편을 손봤습니다.
- 출시 준비로 외부 링크 열기와 창 이동 제한을 강화하고, 오버레이를 연 뒤 메인 창을 닫아도 앱이 종료되지 않던 문제와 1스테이지 종료 시점 오류를 고쳤습니다.
- 그 밖에 폴더별 실행, 기록 자동 병합, 중복 코드 정리 등 내부 작업을 진행했습니다.

## 지금 화면

2026-12-21에 개발 버전을 실행해서 찍은 화면입니다. 코치 화면은 예시 보드이고, 티어 화면은 2026-12-21에 MetaTFT에서 받아 온 공개 통계를 보여 줍니다(화면에 받은 시각이 2026. 12. 21. 오전으로 찍혀 있습니다). *(정정 2026-12-23, 2026-12-24, 2026-12-25: 자동 갱신이 이 문장을 "오늘 … 찍은 화면"으로 되돌렸지만, 세 날 모두 글만 바뀌었고 그림은 2026-12-21에 찍은 그대로여서 찍은 날짜로 다시 고쳤습니다. 자동으로 만든 문장의 "테스트용 가짜 데이터로"는 티어 화면이 공개 통계를 보여 주므로 2026-12-18, 2026-12-19 정정과 같은 이유로 뺐습니다.)*

**Coach: live advice for the current TFT game (sample board, gold and shop)**

![Coach: live advice for the current TFT game (sample board, gold and shop)](/img/progress/tft/coach-desktop.webp)

**Tier list: team comps ranked by average placement from public MetaTFT stats**

![Tier list: team comps ranked by average placement from public MetaTFT stats](/img/progress/tft/tier-desktop.webp)

**Emblems: the champions and comps that make best use of each trait emblem**

![Emblems: the champions and comps that make best use of each trait emblem](/img/progress/tft/emblems-desktop.webp)

**Artifacts: which champion to give each artifact item, from community guides**

![Artifacts: which champion to give each artifact item, from community guides](/img/progress/tft/artifacts-desktop.webp)
