---
title: TFT helper 진행 상황
slug: /progress/tft
description: 전략 게임 TFT에서 매 라운드 무엇을 사고 어디에 둘지 알려 주는 데스크톱 도우미. 매일 자동으로 갱신됩니다.
---

# TFT helper

전략 게임 TFT에서 매 라운드 무엇을 사고 어디에 둘지 알려 주는 데스크톱 도우미.

마지막 갱신: **2026-12-28** · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **40건**, 검토를 기다리는 변경 **0건**.

*(추가 2026-12-28: 아래 글머리표는 합쳐진 변경의 제목만 보고 AI가 요약한 것입니다. 바뀐 내용을 읽고 쓴 것이 아니므로, "고쳤습니다", "개선했습니다", "강화했습니다" 같은 결과 표현은 이 페이지에서 확인한 것이 아닙니다. "정정" 메모가 붙지 않은 줄은 제목 수준의 설명으로 읽어 주세요.)*

- 화면을 읽는 기능 관련 변경이 합쳐졌습니다: 상점 읽기 지연을 없애는 변경, 챔피언 인식을 그래픽카드로 옮기는 변경, 챔피언·아이템·보드·벤치·결과 화면 인식을 손보는 변경. *(정정 2026-12-28: 자동으로 만든 요약에는 "속도를 개선했고", "인식도 다듬었습니다"라고 적혀 있었습니다. 변경 제목만 보았고, 속도나 인식 정확도를 잰 값은 이 페이지에 없어 바꾼 내용만 적었습니다.)*
- 목표 덱이 자주 바뀌던 문제를 다루는 변경, 리롤·레벨업·이자·아이템·배치 안내를 손보는 변경, 살 것·팔 것을 최종 조합 하나를 기준으로 안내하게 하는 변경이 합쳐졌습니다. *(정정 2026-12-29: 자동으로 만든 요약의 "문제를 줄이고 … 실전 게임에 맞춰 고쳤으며"는 변경 제목만 보고 쓴 결과 표현이어서 바꿨습니다. 실제로 고쳐졌는지는 이 페이지에서 확인하지 않았습니다.)*
- 오버레이를 게임 화면처럼 바꿔 지금 할 일 한 줄, 미니 보드, 사기 태그를 보여 주고, 따라 하기 모드와 게임 후 리뷰 페이지를 추가했습니다.
- 오버레이가 게임의 마우스 조작을 방해하지 않게 하고, 앱 종료 동작과 외부 링크 열기를 제한하는 변경이 합쳐졌습니다.
- 그 밖에 코드 정리, 검사 및 문서 수치 바로잡기, 자동화 작업 등 내부 정리를 진행했습니다.

## 지금 화면

2026-12-28에 개발 버전을 실행해서 찍은 화면입니다(그림 8장 모두 이번 갱신에서 바뀌었습니다). 코치 화면은 예시 보드이고, 티어 화면은 2026-12-28에 MetaTFT에서 받아 온 공개 통계를 보여 줍니다(화면에 받은 시각이 2026. 12. 28. 오전으로 찍혀 있습니다). *(정정 2026-12-28: 자동으로 만든 문장은 "오늘 개발 버전을 테스트용 가짜 데이터로 실행해서 찍은 화면"이었습니다. "오늘"은 날짜로 바꿨고, "테스트용 가짜 데이터로"는 티어 화면이 공개 통계를 보여 주므로 2026-12-18, 2026-12-19 정정과 같은 이유로 뺐습니다.)*

**Coach: live advice for the current TFT game (sample board, gold and shop)**

![Coach: live advice for the current TFT game (sample board, gold and shop)](/img/progress/tft/coach-desktop.webp)

**Tier list: team comps ranked by average placement from public MetaTFT stats**

![Tier list: team comps ranked by average placement from public MetaTFT stats](/img/progress/tft/tier-desktop.webp)

**Emblems: the champions and comps that make best use of each trait emblem**

![Emblems: the champions and comps that make best use of each trait emblem](/img/progress/tft/emblems-desktop.webp)

**Artifacts: which champion to give each artifact item, from community guides**

![Artifacts: which champion to give each artifact item, from community guides](/img/progress/tft/artifacts-desktop.webp)
