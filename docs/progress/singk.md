---
title: SingK (가왕각) 진행 상황
slug: /progress/singk
description: 노래를 녹음하면 실력 티어와 닮은 음색을 알려 주는 앱. 매일 자동으로 갱신됩니다.
---

# SingK (가왕각)

노래를 녹음하면 실력 티어와 닮은 음색을 알려 주는 앱.

마지막 갱신: **2026-12-14** · [앱 소개](/singk) · [문서 사이트](https://kakwak123.github.io/gawanggak-docs/) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **4건**, 검토를 기다리는 변경 **0건**.

- 웹 화면을 새롭게 단장했습니다. 남색 먹빛 색 구성, 보고서 형태의 레이아웃, 하나로 통일한 아이콘 세트를 적용했습니다.
- 출시 준비를 위해 아이디어나 이슈에서 명세를 만드는 작업 도구(/spec-from-issue, /idea)를 추가했습니다.
- 화면 테스트 6건이 실제로 동작을 검증하도록 보강했습니다.
- 내부 정리: 점검 후 남아 있던 문서 설명 두 곳을 바로잡았습니다.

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

![Home: upload a singing recording; your songs and best scores so far](/img/progress/singk/home-mobile.png)

**Analysing: the recording is being measured (pitch, vibrato, breath support)**

![Analysing: the recording is being measured (pitch, vibrato, breath support)](/img/progress/singk/analyzing-mobile.png)

**Result: overall score and tier with per-skill scores for the take**

![Result: overall score and tier with per-skill scores for the take](/img/progress/singk/results-mobile.png)

**Report: the sung pitch curve against the target notes, then the high-note report**

![Report: the sung pitch curve against the target notes, then the high-note report](/img/progress/singk/report-mobile.png)
