---
title: Fishing Bucket 진행 상황
slug: /progress/fisherman
description: 낚시 기록과 오늘 밤 조건을 한눈에 보는 앱. 매일 자동으로 갱신됩니다.
---

# Fishing Bucket

낚시 기록과 오늘 밤 조건을 한눈에 보는 앱.

마지막 갱신: **2026-12-23** · [앱 소개](/bucket) · [문서 사이트](https://kakwak123.github.io/fisherman/) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **36건**, 검토를 기다리는 변경 **0건**.

- 낚시 지도를 개선했습니다. 빅토리아주의 잘 알려진 육상 낚시 포인트 31곳을 추가하고, 모든 핀을 실제 낚시 구조물 위치에 맞췄으며, 일부 포인트 이름을 바로잡았고, 지도가 더 빨리 열리도록 손봤습니다.
- 조과를 저장하면 Log 목록에 바로 표시되고, 앱에 오류가 나도 빈 화면으로 꺼지는 대신 오류 안내 화면이 뜹니다. 조과 CSV 내보내기도 더 안전해졌습니다.
- 로그인 화면과 Log 탭의 큰 액션 카드에 새 디자인 1단계를 적용하고, Credits 화면을 추가했으며, 게시물이 적은 Community 피드에는 그림으로 된 사용 팁을 넣었습니다.
- 내부적으로는 안 쓰는 코드를 정리하고 테스트와 문서를 다듬었습니다.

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

![Tonight: the best fishing windows for a chosen spot and target, scored from swell, tide and light](/img/progress/fisherman/tonight-mobile.webp)

**Log & Share: post a catch or record a whole session, with your recent catches**

![Log & Share: post a catch or record a whole session, with your recent catches](/img/progress/fisherman/log-mobile.webp)

**You: your level, catch history and fishing sessions**

![You: your level, catch history and fishing sessions](/img/progress/fisherman/profile-mobile.webp)

**Leaderboard: anglers ranked by points**

![Leaderboard: anglers ranked by points](/img/progress/fisherman/leaderboard-mobile.webp)
