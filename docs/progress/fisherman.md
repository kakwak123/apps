---
title: Fishing Bucket 진행 상황
slug: /progress/fisherman
description: 낚시 기록과 오늘 밤 조건을 한눈에 보는 앱. 매일 자동으로 갱신됩니다.
---

# Fishing Bucket

낚시 기록과 오늘 밤 조건을 한눈에 보는 앱.

마지막 갱신: **2026-12-24** · [앱 소개](/bucket) · [문서 사이트](https://kakwak123.github.io/fisherman/) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **34건**, 검토를 기다리는 변경 **0건**.

- 지도의 낚시 포인트 핀을 실제 낚시 구조물 위치로 옮기고, 빅토리아주의 잘 알려진 육상 낚시 포인트 31곳에 대한 데이터 작업을 했으며, 일부 포인트 이름도 바로잡았습니다.
- Tonight 화면을 보는 동안 Spots 지도를 미리 불러오고 캐시에서 열도록 해, 지도 로딩 성능을 개선했습니다.
- 조과를 저장하면 Log 목록에 바로 표시되고, 앱에 오류가 생겨도 빈 화면 대신 오류 안내 화면이 나오도록 했으며, 조과 CSV 내보내기의 보안을 강화했습니다.
- Credits 화면을 새로 만들고 디자인을 다듬었으며, 로그인 화면 개편의 1단계를 적용했습니다.
- 내부 정리로 테스트와 문서를 보완하고, 쓰지 않는 코드를 삭제하고, 공유 카드와 Guide Session 모드의 기획 문서를 작성했습니다.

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
