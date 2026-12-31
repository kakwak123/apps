---
title: Fishing Bucket 진행 상황
slug: /progress/fisherman
description: 낚시 기록과 오늘 밤 조건을 한눈에 보는 앱. 매일 자동으로 갱신됩니다.
---

# Fishing Bucket

낚시 기록과 오늘 밤 조건을 한눈에 보는 앱.

마지막 갱신: **2027-01-01** · [앱 소개](/bucket) · [문서 사이트](https://kakwak123.github.io/fisherman/) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **69건**, 검토를 기다리는 변경 **0건**.

*(추가 2026-12-28: 아래 글머리표는 합쳐진 변경의 제목만 보고 AI가 요약한 것입니다. 바뀐 내용을 읽고 쓴 것이 아니므로, "고쳤습니다", "개선했습니다", "강화했습니다" 같은 결과 표현은 이 페이지에서 확인한 것이 아닙니다. "정정" 메모가 붙지 않은 줄은 제목 수준의 설명으로 읽어 주세요.)* *(추가 2026-12-29: 2026-12-29 자동 갱신이 이 고지를 다시 지우고 "고쳤습니다", "바로잡았습니다", "강화했습니다" 같은 결과 표현을 되돌려, 고지를 다시 넣고 해당 줄을 "…변경이 합쳐졌습니다" 형태로 바꿔 적었습니다.)* *(추가 2026-12-30: 2026-12-30 자동 갱신 때도 같은 일이 있어 고지를 다시 넣고, 새 글머리표를 같은 형태로 바꿔 적었습니다.)* *(추가 2026-12-31: 2026-12-31 자동 갱신 때도 같은 일이 있어 고지를 다시 넣고, 새 글머리표를 같은 형태로 바꿔 적었습니다.)* *(추가 2027-01-01: 2027-01-01 자동 갱신 때도 같은 일이 있어 고지를 다시 넣고, 새 글머리표를 같은 형태로 바꿔 적었습니다.)*

- 모바일 앱에서 바람 정보를 알 수 없을 때 잔잔한 날씨로 점수를 매기던 문제를 다루는 변경이 합쳐졌습니다.
- 모바일 앱에서 시즌 정보를 읽지 못할 때 이용 가능하다고 가정하지 않고 보수적으로 처리하는 변경이 합쳐졌습니다.
- 출시 전 기본 동작 점검에 쓰는 테스트 4개를 다루는 변경이 합쳐졌습니다.
- 그 밖에 문서의 오래되거나 부정확한 설명을 다루는 변경과 내부 정리 변경이 합쳐졌습니다.

## 출시까지 남은 일

**0 / 9** 완료

- ⬜ 규정 데이터 68행을 사람이 검증해야 함
- ⬜ 해양공원 경계가 임시 사각형(dev bbox)임
- ⬜ Play 업로드를 막는 항목 (ABN, OAuth, 스크린샷, Data Safety, 콘텐츠 등급)
- ⬜ iOS 설정값(Apple Team ID, ASC App ID)과 Apple 로그인
- ⬜ 커뮤니티 자동 콘텐츠 필터 구현
- ⬜ 크래시 리포팅 없음
- ⬜ 결제(Pro 구독) 미연동, 마이그레이션 045 미적용 *(2026-12-18 추가: 이 항목은 2026-12-14 점검 때 적은 것이고, 그 뒤 첫 출시 범위를 "유료 프로 없음"으로 정했습니다. 그래서 결제 연동은 첫 출시를 막는 일이 아닙니다. 이슈가 아직 열려 있어 목록과 9건 숫자에 그대로 남아 있습니다.)* *(추가 2027-01-01: 2027-01-01 자동 갱신이 이 설명을 지워 다시 넣었습니다.)*
- ⬜ develop push CI가 11-25 이후 3초 만에 실패
- ⬜ 데이터·이미지 라이선스 (Open-Meteo 무료는 비상업 전용, BOM 조석 서면 허락, 사진은 CC0/CC BY만)

## 지금 화면

개발 버전을 테스트용 가짜 데이터로 실행해서 찍은 화면입니다. 2026-12-28 갱신에서 그림 8장 중 4장(Tonight 2장, You 2장)이 새 파일로 바뀌었고, Log & Share와 Leaderboard 4장은 2026-12-21에 올린 파일 그대로입니다. *(정정 2026-12-28: 자동 갱신이 이 문장을 "오늘 … 찍은 화면"으로 되돌려, 바뀐 그림과 그대로인 그림을 나눠 다시 적었습니다.)*

화면에는 12월 재디자인이 들어가 있습니다. 예를 들어 아래 Tonight에는 사진과 조수 곡선이 있고, 아래 탭 이름은 Community입니다. Spots(스팟 지도) 화면 그림은 없습니다.

Community(예전 이름 Feed) 화면 2장도 없습니다. 2026-12-21 촬영 때 자동 캡처가 그 탭을 누르지 못하고 10초 뒤 시간 초과로 실패해 빠졌고(10장 중 8장 성공), 2026-12-28 갱신에서도 추가되지 않았습니다. 2026-12-14에 찍은 Feed 그림은 지금 화면과 달라 다시 넣지 않았습니다. *(추가 2026-12-31: 2026-12-31 자동 갱신이 위 세 문단을 다시 "오늘 … 찍은 화면" 한 줄로 되돌려 다시 넣었습니다. 2026-12-31 갱신에서 그림 파일은 하나도 바뀌지 않았습니다.)* *(추가 2027-01-01: 2027-01-01 자동 갱신 때도 위 세 문단이 같은 한 줄로 되돌아가 다시 넣었습니다. 2027-01-01 갱신에서도 그림 파일은 하나도 바뀌지 않았습니다.)*

**Tonight: the best fishing windows for a chosen spot and target, scored from swell, tide and light**

![Tonight: the best fishing windows for a chosen spot and target, scored from swell, tide and light](/img/progress/fisherman/tonight-mobile.webp)

**Log & Share: post a catch or record a whole session, with your recent catches**

![Log & Share: post a catch or record a whole session, with your recent catches](/img/progress/fisherman/log-mobile.webp)

**You: your level, catch history and fishing sessions**

![You: your level, catch history and fishing sessions](/img/progress/fisherman/profile-mobile.webp)

**Leaderboard: anglers ranked by points**

![Leaderboard: anglers ranked by points](/img/progress/fisherman/leaderboard-mobile.webp)
