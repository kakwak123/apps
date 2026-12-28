---
title: TFT helper 진행 상황
slug: /progress/tft
description: 전략 게임 TFT에서 매 라운드 무엇을 사고 어디에 둘지 알려 주는 데스크톱 도우미. 매일 자동으로 갱신됩니다.
---

# TFT helper

전략 게임 TFT에서 매 라운드 무엇을 사고 어디에 둘지 알려 주는 데스크톱 도우미.

마지막 갱신: **2026-12-29** · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **40건**, 검토를 기다리는 변경 **0건**.

*(추가 2026-12-28: 아래 글머리표는 합쳐진 변경의 제목만 보고 AI가 요약한 것입니다. 바뀐 내용을 읽고 쓴 것이 아니므로, "고쳤습니다", "개선했습니다", "강화했습니다" 같은 결과 표현은 이 페이지에서 확인한 것이 아닙니다. "정정" 메모가 붙지 않은 줄은 제목 수준의 설명으로 읽어 주세요.)* *(추가 2026-12-29: 2026-12-29 자동 갱신이 이 고지를 다시 지우고 "고쳤습니다", "바로잡았습니다", "강화했습니다" 같은 결과 표현을 되돌려, 고지를 다시 넣고 해당 줄을 "…변경이 합쳐졌습니다" 형태로 바꿔 적었습니다.)*

- 화면 인식 관련 변경이 합쳐졌습니다: 챔피언·아이템·보드·벤치 읽기를 손보는 변경, 벤치 챔피언과 낀 아이템 읽기를 더하는 변경, 챔피언 인식에 그래픽카드를 쓰는 변경, 상점 읽기 지연을 없애는 변경.
- 안내 화면 관련 변경이 합쳐졌습니다: 지금 할 일을 한 줄로 보여 주는 게임 UI형 오버레이와 미니 보드, 따라 하기 모드를 추가하는 변경, 오버레이 판이 게임의 마우스 조작을 가로채지 않게 하는 변경.
- 추천 판단 관련 변경이 합쳐졌습니다: 최종 덱을 하나로 유지하게 하는 변경, 레벨업·리롤·이자·아이템·증강·배치 안내에서 실제 게임 중 발견한 문제를 다루는 변경.
- 출시 준비 관련 변경이 합쳐졌습니다: 외부 링크 열기와 창 이동을 제한하는 변경, 오버레이를 연 뒤 메인 창을 닫았을 때의 앱 종료 동작을 다루는 변경, 결과·대기 화면 읽기와 게임 후 리뷰 페이지를 더하는 변경.
- 내부 정리: 자동 작업, 코드 중복 제거, 검사와 문서 정비 변경이 합쳐졌습니다.

## 지금 화면

2026-12-28에 개발 버전을 실행해서 찍은 화면입니다(그림 8장 모두 2026-12-28 갱신에서 바뀌었고, 2026-12-29 갱신에서는 그대로입니다). 코치 화면은 예시 보드이고, 티어 화면은 2026-12-28에 MetaTFT에서 받아 온 공개 통계를 보여 줍니다(화면에 받은 시각이 2026. 12. 28. 오전으로 찍혀 있습니다). *(정정 2026-12-28: 자동으로 만든 문장은 "오늘 개발 버전을 테스트용 가짜 데이터로 실행해서 찍은 화면"이었습니다. "오늘"은 날짜로 바꿨고, "테스트용 가짜 데이터로"는 티어 화면이 공개 통계를 보여 주므로 2026-12-18, 2026-12-19 정정과 같은 이유로 뺐습니다.)*

**Coach: live advice for the current TFT game (sample board, gold and shop)**

![Coach: live advice for the current TFT game (sample board, gold and shop)](/img/progress/tft/coach-desktop.webp)

**Tier list: team comps ranked by average placement from public MetaTFT stats**

![Tier list: team comps ranked by average placement from public MetaTFT stats](/img/progress/tft/tier-desktop.webp)

**Emblems: the champions and comps that make best use of each trait emblem**

![Emblems: the champions and comps that make best use of each trait emblem](/img/progress/tft/emblems-desktop.webp)

**Artifacts: which champion to give each artifact item, from community guides**

![Artifacts: which champion to give each artifact item, from community guides](/img/progress/tft/artifacts-desktop.webp)
