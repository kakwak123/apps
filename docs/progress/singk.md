---
title: SingK (가왕각) 진행 상황
slug: /progress/singk
description: 노래를 녹음하면 실력 티어와 닮은 음색을 알려 주는 앱. 매일 자동으로 갱신됩니다.
---

# SingK (가왕각)

노래를 녹음하면 실력 티어와 닮은 음색을 알려 주는 앱.

마지막 갱신: **2026-12-18** · [앱 소개](/singk) · [문서 사이트](https://kakwak123.github.io/gawanggak-docs/) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **7건**, 검토를 기다리는 변경 **3건**.

- 홈 화면을 '미니멀 에디토리얼' 스타일로 새롭게 바꾸는 작업의 1단계를 마쳤습니다.
- 'SingRing 자동 작업'이라는 제목의 자동 작업 변경 4건이 합쳐졌습니다(SingRing은 그 변경들의 제목에 적힌 이름입니다). *(정정 2026-12-19: "꾸준히 이어져 개선이 계속 반영되었습니다"라고 적혀 있었지만, 무엇이 나아졌는지 잰 값이나 구체적인 내용이 이 페이지에 없어 건수만 남겼습니다.)*
- 기능 기획 과정을 정리해, UI 변경에는 목표 목업(시안)을 먼저 정하도록 개발 절차를 다듬었습니다.
- 이슈에서 명세를 만드는 도구(/spec-from-issue)와 아이디어 정리 도구(/idea)를 도입했습니다. *(정정 2026-12-17: 작업이 빨라졌다는 문구가 있었지만 잰 값이 없어 뺐습니다.)*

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
