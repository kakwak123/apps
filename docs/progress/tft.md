---
title: TFT helper 진행 상황
slug: /progress/tft
description: 전략 게임 TFT에서 매 라운드 무엇을 사고 어디에 둘지 알려 주는 데스크톱 도우미. 매일 자동으로 갱신됩니다.
---

# TFT helper

전략 게임 TFT에서 매 라운드 무엇을 사고 어디에 둘지 알려 주는 데스크톱 도우미.

마지막 갱신: **2026-12-30** · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **29건**, 검토를 기다리는 변경 **0건**.

*(추가 2026-12-28: 아래 글머리표는 합쳐진 변경의 제목만 보고 AI가 요약한 것입니다. 바뀐 내용을 읽고 쓴 것이 아니므로, "고쳤습니다", "개선했습니다", "강화했습니다" 같은 결과 표현은 이 페이지에서 확인한 것이 아닙니다. "정정" 메모가 붙지 않은 줄은 제목 수준의 설명으로 읽어 주세요.)* *(추가 2026-12-29: 2026-12-29 자동 갱신이 이 고지를 다시 지우고 "고쳤습니다", "바로잡았습니다", "강화했습니다" 같은 결과 표현을 되돌려, 고지를 다시 넣고 해당 줄을 "…변경이 합쳐졌습니다" 형태로 바꿔 적었습니다.)* *(추가 2026-12-30: 2026-12-30 자동 갱신 때도 같은 일이 있어 고지를 다시 넣고, 새 글머리표를 같은 형태로 바꿔 적었습니다.)*

- 화면 인식 관련 변경이 합쳐졌습니다: 챔피언·아이템·증강과 보드·벤치 읽기를 손보는 변경, 챔피언 인식에 그래픽카드를 쓰는 변경, 상점 읽기 지연을 다루는 변경.
- 안내 화면 관련 변경이 합쳐졌습니다: 지금 할 일을 한 줄로 보여 주고 미니 보드와 사기 태그를 더하는 게임 UI형 오버레이 변경, 오버레이가 마우스 조작을 가로막지 않게 하는 변경.
- 추천 판단 관련 변경이 합쳐졌습니다: 최종 덱을 하나로 정해 살 것·팔 것을 안내하는 변경, 덱 추천이 자주 바뀌거나 안내가 서로 어긋나던 부분을 다루는 변경.
- 레벨업·리롤·이자·아이템·배치 안내를 다루는 변경과, 게임이 끝난 뒤 돌아보는 복기 페이지를 추가하는 변경이 합쳐졌습니다.
- 그 밖에 검증 절차, 문서, 기록 정리 방식을 손보는 내부 작업 변경이 합쳐졌습니다.

## 지금 화면

2026-12-28에 개발 버전을 실행해서 찍은 화면입니다(그림 8장 모두 2026-12-28 갱신에서 바뀌었고, 2026-12-29, 2026-12-30 갱신에서는 그대로입니다). 코치 화면은 예시 보드이고, 티어 화면은 2026-12-28에 MetaTFT에서 받아 온 공개 통계를 보여 줍니다(화면에 받은 시각이 2026. 12. 28. 오전으로 찍혀 있습니다). *(정정 2026-12-28: 자동으로 만든 문장은 "오늘 개발 버전을 테스트용 가짜 데이터로 실행해서 찍은 화면"이었습니다. "오늘"은 날짜로 바꿨고, "테스트용 가짜 데이터로"는 티어 화면이 공개 통계를 보여 주므로 2026-12-18, 2026-12-19 정정과 같은 이유로 뺐습니다.)*

**Coach: live advice for the current TFT game (sample board, gold and shop)**

![Coach: live advice for the current TFT game (sample board, gold and shop)](/img/progress/tft/coach-desktop.webp)

**Tier list: team comps ranked by average placement from public MetaTFT stats**

![Tier list: team comps ranked by average placement from public MetaTFT stats](/img/progress/tft/tier-desktop.webp)

**Emblems: the champions and comps that make best use of each trait emblem**

![Emblems: the champions and comps that make best use of each trait emblem](/img/progress/tft/emblems-desktop.webp)

**Artifacts: which champion to give each artifact item, from community guides**

![Artifacts: which champion to give each artifact item, from community guides](/img/progress/tft/artifacts-desktop.webp)
