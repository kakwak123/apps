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

*(추가 2026-12-28: 아래 글머리표는 합쳐진 변경의 제목만 보고 AI가 요약한 것입니다. 바뀐 내용을 읽고 쓴 것이 아니므로, "고쳤습니다", "높였습니다", "강화했습니다" 같은 결과 표현은 이 페이지에서 확인한 것이 아닙니다. "정정" 메모가 붙지 않은 줄은 제목 수준의 설명으로 읽어 주세요. 이 고지는 그동안 [전체 진행 상황](/progress)에만 있었습니다.)*

- 낚시 지도 관련 변경이 합쳐졌습니다: 빅토리아주의 잘 알려진 육상 낚시 포인트 31곳을 더하는 변경(#282), 스팟 핀을 낚시 구조물 위치로 옮기는 변경(#281), 포인트 두 곳의 이름을 바꾸는 변경(#283: McCrae Pier → McCrae Beach, Pioneer Bay Pier → Grantville Jetty), Tonight 화면이 열려 있는 동안 Spots 지도를 미리 불러 두고 캐시에서 열도록 하는 변경(#279). *(정정 2026-12-23, 2026-12-24, 2026-12-25, 2026-12-26, 2026-12-27: 자동으로 만든 요약에는 "모든 스팟 핀을 실제 낚시 구조물 위치에 맞췄으며", "성능을 개선했습니다"처럼 적혀 있었습니다. 네 변경 모두 제목만 보았습니다. 핀 위치를 하나씩 확인하지는 않았고, 지도가 얼마나 빨리 열리는지는 재지 않았습니다. 2026-12-24, 2026-12-25, 2026-12-26, 2026-12-27 자동 갱신이 이 정정을 지워 다시 넣었습니다.)*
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
- ⬜ 결제(Pro 구독) 미연동, 마이그레이션 045 미적용 *(2026-12-18 추가: 이 항목은 2026-12-14 점검 때 적은 것이고, 그 뒤 첫 출시 범위를 "유료 프로 없음"으로 정했습니다. 그래서 결제 연동은 첫 출시를 막는 일이 아닙니다. 이슈가 아직 열려 있어 목록과 9건 숫자에 그대로 남아 있습니다.)*
- ⬜ develop push CI가 11-25 이후 3초 만에 실패
- ⬜ 데이터·이미지 라이선스 (Open-Meteo 무료는 비상업 전용, BOM 조석 서면 허락, 사진은 CC0/CC BY만)

## 지금 화면

2026-12-21에 개발 버전을 테스트용 가짜 데이터로 실행해서 찍은 화면입니다. *(정정 2026-12-23, 2026-12-24, 2026-12-25, 2026-12-26, 2026-12-27: 자동 갱신이 이 문장을 "오늘 … 찍은 화면"으로 되돌렸지만, 다섯 날 모두 글만 바뀌었고 그림은 2026-12-21에 찍은 그대로여서 찍은 날짜로 다시 고쳤습니다.)*

화면에는 12월 재디자인이 들어가 있습니다. 예를 들어 아래 Tonight에는 사진과 조수 곡선이 있고, 아래 탭 이름은 Community입니다. 스팟 지도 화면 그림은 없습니다. 그래서 위 "이번 주"에 적은 지도 변경(포인트 추가, 핀 위치, 지도 미리 불러 두기)은 아래 그림에 보이지 않습니다.

Community(예전 이름 Feed) 화면 2장은 2026-12-21 촬영 때 찍히지 않아 빠져 있습니다. 일부러 뺀 것이 아니라, 자동 캡처가 그 탭을 누르지 못하고 10초 뒤 시간 초과로 실패했습니다(10장 중 8장 성공). 2026-12-14에 찍은 Feed 그림은 지금 화면과 달라 다시 넣지 않았습니다.

**Tonight: the best fishing windows for a chosen spot and target, scored from swell, tide and light**

![Tonight: the best fishing windows for a chosen spot and target, scored from swell, tide and light](/img/progress/fisherman/tonight-mobile.webp)

**Log & Share: post a catch or record a whole session, with your recent catches**

![Log & Share: post a catch or record a whole session, with your recent catches](/img/progress/fisherman/log-mobile.webp)

**You: your level, catch history and fishing sessions**

![You: your level, catch history and fishing sessions](/img/progress/fisherman/profile-mobile.webp)

**Leaderboard: anglers ranked by points**

![Leaderboard: anglers ranked by points](/img/progress/fisherman/leaderboard-mobile.webp)
