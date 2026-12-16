---
title: Fishing Bucket 진행 상황
slug: /progress/fisherman
description: 낚시 기록과 오늘 밤 조건을 한눈에 보는 앱. 매일 자동으로 갱신됩니다.
---

# Fishing Bucket

낚시 기록과 오늘 밤 조건을 한눈에 보는 앱.

마지막 갱신: **2026-12-16** · [앱 소개](/bucket) · [문서 사이트](https://kakwak123.github.io/fisherman/) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **28건**, 검토를 기다리는 변경 **7건**.

- 이번 주 앱 화면을 대대적으로 새로 디자인했습니다. 로그인, Tonight(사진 첫 화면·조수 곡선·주간 일정), 스팟 지도(생물 핀·가까운 스팟 카드), 커뮤니티, 내 정보 탭을 새 디자인으로 통합했습니다.
- 손으로 그린 새 앱 아이콘 세트를 추가했습니다.
- 낚시 플래너를 개선했습니다. 게(크랩)와 새우 낚시의 시간대·물때 추천을 바로잡았고, 오징어·게·새우·조개 낚시 스팟 데이터를 보강하고 기존 스팟 정보를 보정했습니다.
- 출시 범위를 빅토리아주 한 곳, 무료 버전, Apple로 로그인으로 정했습니다. *(2026-12-17 추가: 범위를 정한 것이고, Apple 로그인은 아래 남은 일에 있습니다. 지금 개발 빌드의 로그인 화면은 Google과 이메일입니다.)*
- 그 외 품질 점검 후속 수정, 문서 정리, 개발 자동화 도구 개선 등 내부 정리 작업도 함께 진행했습니다.

## 출시까지 남은 일

**0 / 9** 완료

- ⬜ 규정 데이터 68행을 사람이 검증해야 함
- ⬜ 해양공원 경계가 임시 사각형(dev bbox)임
- ⬜ Play 업로드를 막는 항목 (ABN, OAuth, 스크린샷, Data Safety, 콘텐츠 등급)
- ⬜ iOS 설정값(Apple Team ID, ASC App ID)과 Apple 로그인
- ⬜ 커뮤니티 자동 콘텐츠 필터 구현
- ⬜ 크래시 리포팅 없음
- ⬜ 결제(Pro 구독) 미연동, 마이그레이션 045 미적용
- ⬜ develop push CI가 11-25 이후 3초 만에 실패
- ⬜ 데이터·이미지 라이선스 (Open-Meteo 무료는 비상업 전용, BOM 조석 서면 허락, 사진은 CC0/CC BY만)

## 지금 화면

2026-12-14에 개발 버전을 테스트용 가짜 데이터로 실행해서 찍은 화면입니다. *(정정 2026-12-17: "오늘" 찍었다고 적혀 있었지만, 이 그림들은 2026-12-14에 한 번 올린 뒤로 바뀌지 않았습니다.)*

이 화면들은 위에 적은 재디자인이 들어가기 전의 웹 화면입니다. 예를 들어 아래 Tonight에는 사진과 조수 곡선이 없고 탭 이름도 Feed이며, 스팟 지도 화면은 없습니다. 새 디자인은 [앱 소개](/bucket)에 있습니다. *(2026-12-17 추가)*

**Tonight: the best fishing windows for a chosen spot and target, scored from swell, tide and light**

![Tonight: the best fishing windows for a chosen spot and target, scored from swell, tide and light](/img/progress/fisherman/tonight-mobile.png)

**Log & Share: post a catch or record a whole session, with your recent catches**

![Log & Share: post a catch or record a whole session, with your recent catches](/img/progress/fisherman/log-mobile.png)

**Feed: recent catches reported by other anglers nearby**

![Feed: recent catches reported by other anglers nearby](/img/progress/fisherman/community-mobile.png)

**You: your level, catch history and fishing sessions**

![You: your level, catch history and fishing sessions](/img/progress/fisherman/profile-mobile.png)

**Leaderboard: anglers ranked by points**

![Leaderboard: anglers ranked by points](/img/progress/fisherman/leaderboard-mobile.png)
