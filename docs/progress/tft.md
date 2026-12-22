---
title: TFT helper 진행 상황
slug: /progress/tft
description: 전략 게임 TFT에서 매 라운드 무엇을 사고 어디에 둘지 알려 주는 데스크톱 도우미. 매일 자동으로 갱신됩니다.
---

# TFT helper

전략 게임 TFT에서 매 라운드 무엇을 사고 어디에 둘지 알려 주는 데스크톱 도우미.

마지막 갱신: **2026-12-23** · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **27건**, 검토를 기다리는 변경 **0건**.

- 라운드마다 무엇을 찾아 리롤할지, 얼마나 쓸지, 언제 멈출지를 한 번에 안내하고, 남는 아이템 안내는 한 줄로 정리했으며 아이템 바도 읽기 쉽게 바꿨습니다.
- 화면에서 대기석 챔피언을 읽는 기능(세트 19)을 더하는 변경(#31), 챔피언 스캔이 밝은 아레나 배경 위의 회색 특성 줄을 읽고 체력바 수가 맞는 후보가 하나뿐이면 바로 고르게 하는 변경(#23), 19.2b 패치 기준으로 하단 HUD 위치를 다시 재고 보정(v4)을 넣는 변경(#22)이 합쳐졌습니다. *(정정 2026-12-23: 자동으로 만든 요약에는 "챔피언 스캔과 … 위치 보정을 개선했습니다"라고 적혀 있었지만, 정확도를 잰 값이 이 페이지에 없어 바꾼 내용만 적었습니다. 세 변경 모두 제목만 보았습니다.)*
- '다음 라운드' 표시에서 스테이지 1이 1-7이 아닌 1-4에서 끝나도록 바로잡았고, 오버레이를 연 뒤 메인 창을 닫으면 앱이 종료되도록 고쳤습니다.
- 출시 준비의 하나로, 외부 링크는 웹 주소(http/https)만 열고 앱 창이 다른 페이지로 이동하지 않도록 제한했습니다.
- 그 밖에 코드 중복 제거, 문서 정정, 자동 작업 등 내부 정리를 진행했습니다.

## 지금 화면

2026-12-21에 개발 버전을 실행해서 찍은 화면입니다. 코치 화면은 예시 보드이고, 티어 화면은 2026-12-21에 MetaTFT에서 받아 온 공개 통계를 보여 줍니다(화면에 받은 시각이 2026. 12. 21. 오전으로 찍혀 있습니다). *(정정 2026-12-23: 2026-12-23 자동 갱신이 이 문장을 "오늘 … 찍은 화면"으로 되돌렸지만, 그날은 글만 바뀌었고 그림은 2026-12-21에 찍은 그대로여서 찍은 날짜로 다시 고쳤습니다 자동으로 만든 문장의 "테스트용 가짜 데이터로"는 티어 화면이 공개 통계를 보여 주므로 2026-12-18, 2026-12-19 정정과 같은 이유로 뺐습니다.)*

**Coach: live advice for the current TFT game (sample board, gold and shop)**

![Coach: live advice for the current TFT game (sample board, gold and shop)](/img/progress/tft/coach-desktop.webp)

**Tier list: team comps ranked by average placement from public MetaTFT stats**

![Tier list: team comps ranked by average placement from public MetaTFT stats](/img/progress/tft/tier-desktop.webp)

**Emblems: the champions and comps that make best use of each trait emblem**

![Emblems: the champions and comps that make best use of each trait emblem](/img/progress/tft/emblems-desktop.webp)

**Artifacts: which champion to give each artifact item, from community guides**

![Artifacts: which champion to give each artifact item, from community guides](/img/progress/tft/artifacts-desktop.webp)
