---
title: SingK (가왕각) 진행 상황
slug: /progress/singk
description: 노래를 녹음하면 실력 티어와 닮은 음색을 알려 주는 앱. 매일 자동으로 갱신됩니다.
---

# SingK (가왕각)

노래를 녹음하면 실력 티어와 닮은 음색을 알려 주는 앱.

마지막 갱신: **2027-01-01** · [앱 소개](/singk) · [문서 사이트](https://kakwak123.github.io/gawanggak-docs/) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **88건**, 검토를 기다리는 변경 **10건**.

*(추가 2026-12-28: 아래 글머리표는 합쳐진 변경의 제목만 보고 AI가 요약한 것입니다. 바뀐 내용을 읽고 쓴 것이 아니므로, "고쳤습니다", "개선했습니다", "강화했습니다" 같은 결과 표현은 이 페이지에서 확인한 것이 아닙니다. "정정" 메모가 붙지 않은 줄은 제목 수준의 설명으로 읽어 주세요.)* *(추가 2026-12-29: 2026-12-29 자동 갱신이 이 고지를 다시 지우고 "고쳤습니다", "바로잡았습니다", "강화했습니다" 같은 결과 표현을 되돌려, 고지를 다시 넣고 해당 줄을 "…변경이 합쳐졌습니다" 형태로 바꿔 적었습니다.)* *(추가 2026-12-30: 2026-12-30 자동 갱신 때도 같은 일이 있어 고지를 다시 넣고, 새 글머리표를 같은 형태로 바꿔 적었습니다.)* *(추가 2026-12-31: 2026-12-31 자동 갱신 때도 같은 일이 있어 고지를 다시 넣고, 새 글머리표를 같은 형태로 바꿔 적었습니다.)* *(추가 2027-01-01: 2027-01-01 자동 갱신 때도 같은 일이 있어 고지를 다시 넣고, 새 글머리표를 같은 형태로 바꿔 적었습니다.)*

- SingK(가왕각) 관련 내부 자동 작업 변경이 여러 건 합쳐졌습니다.
- 자동 작업은 제목만으로 세부 내용을 알 수 없어, 사용자 체감 변화나 새 기능은 이번 요약에 따로 적지 않았습니다.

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

2026-12-21에 개발 버전을 테스트용 가짜 데이터로 실행해서 찍은 화면입니다. *(정정 2026-12-28: 자동 갱신이 이 문장을 "오늘 … 찍은 화면"으로 되돌렸지만, 2026-12-28 갱신에서 SingK 그림 파일은 하나도 바뀌지 않았고 2026-12-21에 올린 그대로여서 찍은 날짜로 다시 고쳤습니다.)* *(추가 2026-12-31: 2026-12-31 자동 갱신 때도 같은 문장으로 되돌아가 다시 고쳤습니다. 2026-12-31 갱신에서도 그림 파일은 바뀌지 않았습니다.)* *(추가 2027-01-01: 2027-01-01 자동 갱신 때도 같은 문장으로 되돌아가 다시 고쳤습니다. 2027-01-01 갱신에서도 그림 파일은 하나도 바뀌지 않았습니다.)*

**Home: upload a singing recording; your songs and best scores so far**

![Home: upload a singing recording; your songs and best scores so far](/img/progress/singk/home-mobile.webp)

**Analysing: the recording is being measured (pitch, vibrato, breath support)**

![Analysing: the recording is being measured (pitch, vibrato, breath support)](/img/progress/singk/analyzing-mobile.webp)

**Result: overall score and tier with per-skill scores for the take**

![Result: overall score and tier with per-skill scores for the take](/img/progress/singk/results-mobile.webp)

**Report: the sung pitch curve against the target notes, then the high-note report**

![Report: the sung pitch curve against the target notes, then the high-note report](/img/progress/singk/report-mobile.webp)
