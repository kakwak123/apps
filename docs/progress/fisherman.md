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

- 로그인, Credits, Log 탭, 그리고 Tonight·Spots·Community·You 화면까지 사진 중심(photo-hero) 디자인으로 새로 단장했고, 손으로 그린 앱 아이콘 세트도 새로 나왔습니다.
- 낚시 계획 정확도를 높였습니다. 게 낚시의 시간대와 물 깊이대, 새우 낚시의 썰물 시간 계산을 바로잡았습니다.
- 빅토리아 지역의 오징어·게·새우·조개 낚시터 13곳이 새로 조사되었고, 기존 장소의 어종·조명·방향·좌표 정보도 공개 자료로 보강되었습니다. 둘 다 최종 확인 후 적용됩니다.
- 출시 범위를 빅토리아 지역 한정, 유료 Pro 없음, Apple로 로그인 지원으로 정했습니다. 커뮤니티 피드가 한산할 때를 위해 사진이 곁들여진 낚시 팁 카드도 추가했습니다.
- 그 밖에 테스트 보강, 문서 정리, 자동 작업 등 내부 정리를 진행했습니다.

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

오늘 개발 버전을 테스트용 가짜 데이터로 실행해서 찍은 화면입니다.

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
