---
title: SingK (가왕각) 진행 상황
slug: /progress/singk
description: 노래를 녹음하면 실력 티어와 닮은 음색을 알려 주는 앱. 매일 자동으로 갱신됩니다.
---

# SingK (가왕각)

노래를 녹음하면 실력 티어와 닮은 음색을 알려 주는 앱.

마지막 갱신: **2026-12-21** · [앱 소개](/singk) · [문서 사이트](https://kakwak123.github.io/gawanggak-docs/) · [전체 진행 상황](/progress)

## 이번 주

지난 7일 동안 합쳐진 변경 **19건**, 검토를 기다리는 변경 **12건**.

- 홈 화면 디자인을 "미니멀 에디토리얼" 시안으로 새롭게 다듬는 1단계 작업을 진행했습니다.
- 'SingRing 자동 작업'이라는 제목의 자동 작업 변경이 2026-12-19까지 6건 합쳐졌습니다(SingRing은 그 변경들의 제목에 적힌 이름입니다). *(정정 2026-12-19: "꾸준히 이어져 개선이 계속 반영되었습니다"라고 적혀 있었지만, 무엇이 나아졌는지 잰 값이나 구체적인 내용이 이 페이지에 없어 건수만 남겼습니다.)* *(추가 2026-12-20: 이 6건은 SingK 저장소의 변경 #127, #131, #134, #135, #136, #137입니다. 그중 #131, #134, #136, #137 4건은 조사 보고서와 체크리스트 문서만 더했고 앱 코드는 바꾸지 않았습니다(#131은 `.gitignore` 수정 포함). #135는 거기에 백엔드 CI 설정 파일 하나를 고쳤습니다(수동 실행의 제한 시간을 60분에서 120분으로 늘리고, 느린 테스트 25개를 출력하는 옵션을 더함). 앱 코드가 바뀐 것은 #127 하나로, CI 설정 파일 3개를 새로 넣고, 백엔드 테스트 파일 1개를 새로 더하고, 기존 백엔드 테스트 파일 2개에는 Windows가 아닌 곳에서 일부 테스트를 건너뛰는 표시를 달고, 업로드 화면에서 접어 둔 '녹음 설정' 줄이 지금 고른 설정을 보여 주도록 고쳤습니다(그 문구를 확인하는 테스트 1개 포함). 2026-12-20에 GitHub에서 각 변경의 바뀐 파일 목록을 보았고(`gh pr view <번호> -R kakwak123/SingTutor-AI --json files`), #127과 #135는 바뀐 내용(diff)도 읽고 적었습니다(`gh pr diff <번호> -R kakwak123/SingTutor-AI`). 나머지 4건은 파일 목록만 보았습니다. 앱을 실행해 화면을 확인하지는 않았습니다.)*
- 2026-12-19~20에 변경 3건이 더 합쳐졌습니다(SingK 저장소 #138, #139, #140). #138과 #139는 모바일 엔진 테스트 파일(`mobile/src/engine/analyze.test.ts`)과 문서만 바꿨습니다. #139는 경계 입력 테스트가 결과 값을 정확히 확인하도록 고치고 체크리스트의 틀린 기록을 정정했습니다. #140은 백엔드가 만드는 노래 판정 거절 문구의 퍼센트 표시를 소수 0자리에서 1자리로 바꾸고(`backend/app/pipeline/singing.py`) 관련 테스트를 고쳤습니다. *(추가 2026-12-20: #138과 #140은 'SingRing 자동 작업' 제목의 변경입니다. 세 변경 모두 GitHub에서 바뀐 파일 목록을 보았고, #139는 diff 일부를, #140은 변경 설명을 읽고 적었습니다. 앱을 실행해 확인하지는 않았습니다.)* *(추가 2026-12-21: #140의 diff를 읽어 확인했습니다. `singing.py`의 거절 문구에서 퍼센트 네 곳이 `:.0f`에서 `:.1f`로 바뀌었고, 테스트 파일 두 개의 기대 문구가 거기에 맞춰 바뀌었습니다.)*
- UI가 바뀌는 작업은 명세에 목표 목업(시안)을 먼저 정해 두도록 개발 절차 문서를 고쳤습니다(변경 1건).
- 그 뒤 변경 8건이 더 합쳐졌습니다(SingK 저장소 #128, #130, #132, #142, #143, #144, #145, #146). 제목으로 보면 'SingRing 자동 작업' 제목의 변경이 5건(#128, #130, #142, #143, #146), 테스트를 고치고 틀린 기록을 정정하는 변경이 2건(#132, #145), 개발 절차 문서 변경이 1건(#144)입니다. *(추가 2026-12-21: 이 8건은 제목만 보았고, 바뀐 파일과 내용은 읽지 않았습니다. 자동으로 만든 요약의 "더 엄격하게 고치고", "꾸준히 이어 갔습니다"는 확인한 내용이 없어 쓰지 않았습니다.)*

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

2026-12-21에 개발 버전을 테스트용 가짜 데이터로 실행해서 찍은 화면입니다. *(추가 2026-12-21: 2026-12-14에 찍은 그림을 2026-12-21에 새로 찍은 그림으로 바꿨습니다. 자동으로 만든 문장은 "오늘" 찍었다고 쓰는데, 2026-12-17 정정과 같은 기준으로 찍은 날짜를 적었습니다.)*

**Home: upload a singing recording; your songs and best scores so far**

![Home: upload a singing recording; your songs and best scores so far](/img/progress/singk/home-mobile.webp)

**Analysing: the recording is being measured (pitch, vibrato, breath support)**

![Analysing: the recording is being measured (pitch, vibrato, breath support)](/img/progress/singk/analyzing-mobile.webp)

**Result: overall score and tier with per-skill scores for the take**

![Result: overall score and tier with per-skill scores for the take](/img/progress/singk/results-mobile.webp)

**Report: the sung pitch curve against the target notes, then the high-note report**

![Report: the sung pitch curve against the target notes, then the high-note report](/img/progress/singk/report-mobile.webp)
