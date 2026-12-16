---
title: SingK (가왕각) 진행 상황
slug: /progress/singk
description: 노래를 녹음하면 실력 티어와 닮은 음색을 알려 주는 앱. 매일 자동으로 갱신됩니다.
---

# SingK (가왕각)

노래를 녹음하면 실력 티어와 닮은 음색을 알려 주는 앱.

마지막 갱신: **2026-12-17** · [앱 소개](/singk) · [문서 사이트](https://kakwak123.github.io/gawanggak-docs/) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **4건**, 검토를 기다리는 변경 **3건**.

- 가왕각 기획 단계에서 쓰는 명세 작성 도구가 새로 생겼습니다. 이슈에서 명세를 만들어 주는 기능(/spec-from-issue)과 아이디어를 정리해 주는 기능(/idea)이 추가되었습니다.
- 화면이 바뀌는 작업은 명세에 목표 화면 시안을 함께 넣도록 규칙을 보강했습니다.
- 'SingRing 자동 작업' PR이 두 건(12월 14일, 16일) 합쳐졌습니다.

*(정정 2026-12-17: 이 목록에 "새 기능을 구상하고 정리하는 속도가 빨라졌습니다", "출시 전 화면 품질을 챙기는 데 도움이 됩니다"라고 적혀 있었지만 잰 값이 없어 뺐습니다. "그 외 내부 문서와 작업 흐름 정리"라는 항목도 있었지만, 이번 주에 합쳐진 4건은 위 세 항목이 전부라 뺐습니다.)*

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

2026-12-14에 개발 버전을 테스트용 가짜 데이터로 실행해서 찍은 화면입니다. *(정정 2026-12-17: "오늘" 찍었다고 적혀 있었지만, 이 그림들은 2026-12-14에 한 번 올린 뒤로 바뀌지 않았습니다.)*

**Home: upload a singing recording; your songs and best scores so far**

![Home: upload a singing recording; your songs and best scores so far](/img/progress/singk/home-mobile.png)

**Analysing: the recording is being measured (pitch, vibrato, breath support)**

![Analysing: the recording is being measured (pitch, vibrato, breath support)](/img/progress/singk/analyzing-mobile.png)

**Result: overall score and tier with per-skill scores for the take**

![Result: overall score and tier with per-skill scores for the take](/img/progress/singk/results-mobile.png)

**Report: the sung pitch curve against the target notes, then the high-note report**

![Report: the sung pitch curve against the target notes, then the high-note report](/img/progress/singk/report-mobile.png)
