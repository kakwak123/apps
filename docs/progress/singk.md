---
title: SingK (가왕각) 진행 상황
slug: /progress/singk
description: 노래를 녹음하면 실력 티어와 닮은 음색을 알려 주는 앱. 매일 자동으로 갱신됩니다.
---

# SingK (가왕각)

노래를 녹음하면 실력 티어와 닮은 음색을 알려 주는 앱.

마지막 갱신: **2026-12-22** · [앱 소개](/singk) · [문서 사이트](https://kakwak123.github.io/gawanggak-docs/) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **19건**, 검토를 기다리는 변경 **12건**.

- 홈 화면을 '미니멀 에디토리얼' 시안 기준으로 새로 단장하는 작업의 1단계를 마쳤습니다.
- UI 변경은 목표 시안(목업)을 먼저 정한 뒤 작업하도록 개발 절차를 보강해, 화면 개선의 방향이 더 분명해졌습니다.
- 출시 준비를 위해 사양 문서(spec) 단계의 변경 사항을 검토 가능한 상태로 정리했습니다.
- 자동 점검으로 테스트를 더 믿을 만하게 보강했습니다(엔진·음정 관련 테스트 강화, 실제 동작을 확인하는 테스트로 교체).
- 그 밖에 매일 이어진 자동 작업과 기록 정리 등 내부 정비를 함께 진행했습니다.

## 출시까지 남은 일

**0 / 7** 완료

- ⬜ 클라우드 서버 배포 (지금은 PC 서버에서만 동작)
- ⬜ Play Console 개발자 계정 만들기
- ⬜ 실제 폰에서 녹음 → 전송 → 결과까지 처음부터 끝까지 확인
- ⬜ 스토어용 AAB 서명 빌드
- ⬜ CI와 크래시 리포팅 없음
- ⬜ Google 로그인, 개인정보처리방침 빈칸
- ⬜ 점수 7b 반영, 녹음 보관 기간, 출시 전 법률 확인

## 지금 화면

오늘 개발 버전을 테스트용 가짜 데이터로 실행해서 찍은 화면입니다.

**Home: upload a singing recording; your songs and best scores so far**

![Home: upload a singing recording; your songs and best scores so far](/img/progress/singk/home-mobile.webp)

**Analysing: the recording is being measured (pitch, vibrato, breath support)**

![Analysing: the recording is being measured (pitch, vibrato, breath support)](/img/progress/singk/analyzing-mobile.webp)

**Result: overall score and tier with per-skill scores for the take**

![Result: overall score and tier with per-skill scores for the take](/img/progress/singk/results-mobile.webp)

**Report: the sung pitch curve against the target notes, then the high-note report**

![Report: the sung pitch curve against the target notes, then the high-note report](/img/progress/singk/report-mobile.webp)
