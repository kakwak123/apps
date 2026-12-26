---
title: Fishing Bucket 진행 상황
slug: /progress/fisherman
description: 낚시 기록과 오늘 밤 조건을 한눈에 보는 앱. 매일 자동으로 갱신됩니다.
---

# Fishing Bucket

낚시 기록과 오늘 밤 조건을 한눈에 보는 앱.

마지막 갱신: **2026-12-27** · [앱 소개](/bucket) · [문서 사이트](https://kakwak123.github.io/fisherman/) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **38건**, 검토를 기다리는 변경 **1건**.

- 낚시 스팟 지도를 보강했습니다. 빅토리아주의 잘 알려진 육상 낚시 포인트 31곳을 추가하고, 모든 스팟 핀을 실제 낚시 구조물 위치에 맞췄으며, 일부 스팟 이름도 바로잡았습니다.
- Tonight 화면을 보는 동안 스팟 지도를 미리 준비하고, 저장해 둔 데이터로 열도록 성능을 개선했습니다.
- 조과 기록이 더 편해졌습니다. 저장한 조과는 Log 목록에 바로 나타나고, 조과를 삭제하면 사진도 함께 삭제됩니다.
- 출시 준비로 앱 오류 시 빈 화면 대신 오류 안내 화면이 나오게 하고, CSV 내보내기의 보안을 강화했으며, Credits 화면에 새 디자인을 적용했습니다.
- 그 밖에 테스트와 문서를 손보고, 쓰지 않는 코드를 정리하고, 공유 카드와 가이드 세션 모드의 기획 문서를 작성했습니다.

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
