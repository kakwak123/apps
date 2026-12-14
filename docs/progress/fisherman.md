---
title: Fishing Bucket 진행 상황
slug: /progress/fisherman
description: 낚시 기록과 오늘 밤 조건을 한눈에 보는 앱. 매일 자동으로 갱신됩니다.
---

# Fishing Bucket

낚시 기록과 오늘 밤 조건을 한눈에 보는 앱.

마지막 갱신: **2026-12-14** · [앱 소개](/bucket) · [문서 사이트](https://kakwak123.github.io/fisherman/) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **9건**, 검토를 기다리는 변경 **1건**.

- 낚시 기록 화면을 새로 디자인했습니다. 오늘 밤 물때를 한눈에 보는 "Tonight" 화면을 물때표 스타일로 바꾸고, 도감 느낌의 글꼴을 적용했습니다.
- 어종 판별과 조과(잡은 물고기) 기록 기능의 문서와 동작을 점검해 바로잡았습니다.
- 모바일 앱의 규정·계획·소셜 기능 설명을 실제 동작에 맞게 고치고, 잘못 빠져 있던 낚시터 식별 정보(spot_id)를 복구했습니다.
- 출시 준비 흐름을 개선했습니다. 휴대폰으로 보낸 아이디어가 몇 가지 간단한 질문을 거쳐 기능 명세 요청이 되고, 한국어 요약이 담긴 명세 PR이 만들어집니다.
- 내부 정리로 문서 사이트 빌드를 Node 22로 올리고 문서 목차를 단순하게 정리했으며, 한국어 사용 안내서를 추가했습니다.

## 출시까지 남은 일

**0 / 8** 완료

- ⬜ 규정 데이터 68행을 사람이 검증해야 함
- ⬜ 해양공원 경계가 임시 사각형(dev bbox)임
- ⬜ Play 업로드를 막는 항목 (ABN, OAuth, 스크린샷, Data Safety, 콘텐츠 등급)
- ⬜ iOS 설정값(Apple Team ID, ASC App ID)과 Apple 로그인
- ⬜ 커뮤니티 자동 콘텐츠 필터 구현
- ⬜ 크래시 리포팅 없음
- ⬜ 결제(Pro 구독) 미연동, 마이그레이션 045 미적용
- ⬜ develop push CI가 11-25 이후 3초 만에 실패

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
