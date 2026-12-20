---
title: Fishing Bucket 진행 상황
slug: /progress/fisherman
description: 낚시 기록과 오늘 밤 조건을 한눈에 보는 앱. 매일 자동으로 갱신됩니다.
---

# Fishing Bucket

낚시 기록과 오늘 밤 조건을 한눈에 보는 앱.

마지막 갱신: **2026-12-20** · [앱 소개](/bucket) · [문서 사이트](https://kakwak123.github.io/fisherman/) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **37건**, 검토를 기다리는 변경 **6건**.

- 로그인·Log·Tonight·You·Spots·Community 등 앱 핵심 화면을 사진 중심(photo-hero) 디자인으로 새로 다듬었고, 로그인 화면(Android 글자 잘림 수정 포함)과 손그림 앱 아이콘 세트도 새로 만들었습니다.
- Community 피드가 한산할 때도 사진이 있는 낚시 팁 카드로 채워지고, Log 탭에는 큰 액션 카드 2개가 생겼습니다.
- 플래너 규칙을 고쳤습니다. 게(크랩)는 시간대와 수심대를, 새우는 썰물 조류를 반영하고, 콘텐츠 필터의 오탐도 고쳤습니다.
- 빅토리아(VIC) 지역 오징어·게·새우·조개류 낚시 포인트 13곳 등 스팟 데이터 보강안을 준비했습니다(적용 전 확인 단계).
- 출시 범위를 빅토리아 지역 한정, 유료 Pro 없음, Apple 로그인 지원으로 정했습니다. *(2026-12-17 추가: 범위를 정한 것이고, Apple 로그인은 아래 남은 일에 있습니다. 지금 개발 빌드의 로그인 화면은 Google과 이메일입니다.)*
- Credits 화면을 새로 넣고 photo-hero 시안으로 바꿨습니다. *(추가 2026-12-20: fisherman 저장소의 변경 #273이 `mobile/app/credits.tsx`를 새로 더하고 설정 화면에 연결했고, #272가 그 화면을 고쳤습니다. GitHub에서 두 변경의 바뀐 파일 목록만 보았고, 앱을 실행해 화면을 확인하지는 않았습니다.)* *(추가 2026-12-21: 두 변경의 diff를 읽어 확인했습니다. #273이 `mobile/app/credits.tsx`를 새로 만들고 `settings.tsx`에 `/credits`로 가는 줄을 더했고, 먼저 합쳐졌습니다(2026-12-19 11:18 UTC). #272는 그 뒤(11:56 UTC)에 합쳐져 같은 파일을 고쳤습니다. "photo-hero 시안"은 #272의 제목에 적힌 이름이고, 화면이 시안과 같은지는 확인하지 않았습니다.)*
- 내부 정리: 12월 리디자인 소개 페이지, 테스트·문서 점검, 자동 작업.

## 출시까지 남은 일

**0 / 9** 완료

- ⬜ 규정 데이터 68행을 사람이 검증해야 함
- ⬜ 해양공원 경계가 임시 사각형(dev bbox)임
- ⬜ Play 업로드를 막는 항목 (ABN, OAuth, 스크린샷, Data Safety, 콘텐츠 등급)
- ⬜ iOS 설정값(Apple Team ID, ASC App ID)과 Apple 로그인
- ⬜ 커뮤니티 자동 콘텐츠 필터 구현
- ⬜ 크래시 리포팅 없음
- ⬜ 결제(Pro 구독) 미연동, 마이그레이션 045 미적용 *(2026-12-18 추가: 이 항목은 2026-12-14 점검 때 적은 것이고, 그 뒤 첫 출시 범위를 "유료 프로 없음"으로 정했습니다. 그래서 결제 연동은 첫 출시를 막는 일이 아닙니다. 이슈가 아직 열려 있어 목록과 9건 숫자에 그대로 남아 있습니다.)*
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
