---
title: Fishing Bucket 진행 상황
slug: /progress/fisherman
description: 낚시 기록과 오늘 밤 조건을 한눈에 보는 앱. 매일 자동으로 갱신됩니다.
---

# Fishing Bucket

낚시 기록과 오늘 밤 조건을 한눈에 보는 앱.

마지막 갱신: **2026-12-22** · [앱 소개](/bucket) · [문서 사이트](https://kakwak123.github.io/fisherman/) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **42건**, 검토를 기다리는 변경 **0건**.

- 로그인, Credits, Log 탭 등 앱 화면을 새 디자인(큰 사진 중심)으로 바꿨습니다. Tonight, Spots 지도, Community, You 탭도 같은 방향으로 다듬었습니다.
- 낚시 포인트 데이터를 정리했습니다. 포인트 핀을 실제 낚시 구조물 위치로 옮기고, 빅토리아주 육지 낚시 명소 31곳을 추가했으며, 일부 포인트 이름과 위치를 바로잡았습니다.
- 지도 성능을 높였습니다. Tonight 화면을 보는 동안 Spots 지도를 미리 준비해 두어 지도가 더 빨리 열립니다.
- 낚시 계획 기능을 고쳤습니다. 크랩은 시간대와 수심대, 새우는 썰물 타이밍을 더 알맞게 반영합니다. 커뮤니티 피드에는 사진이 있는 낚시 팁도 들어갑니다.
- 출시 범위는 빅토리아주 한정으로 정했습니다. 유료 Pro는 넣지 않고, Apple로 로그인은 지원합니다. 그 밖에 테스트·문서·자동 작업 정리도 함께 진행했습니다.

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
