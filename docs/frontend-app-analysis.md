# iPlusERP_v7 프론트엔드 (ExtJS) 소스 분석

> 분석 기준일: 2026-06-17  
> 대상 경로: `WebContent/app/`  
> 총 파일 수: **1,237개** (JS) + 20개 (SCSS)

---

## 1. 디렉토리 구조

```
WebContent/app/
├── Application.js                    (메인 애플리케이션 구성)
├── view/                             (UI 화면 컴포넌트 — 639개)
│   ├── main/                         (메인 레이아웃)
│   │   ├── Main.js                   (뷰포트 — 3구역 border 레이아웃)
│   │   ├── ContentPanel.js           (중앙 탭 패널)
│   │   ├── EastPanel.js              (우측 패널)
│   │   └── EastPanelController.js
│   ├── navigation/                   (네비게이션 트리)
│   │   ├── Tree.js
│   │   ├── Tree2.js
│   │   └── Tree3.js
│   ├── Login/
│   │   └── LoginView.js
│   ├── common/                       (공통 컴포넌트 — 45개)
│   │   ├── window/                   (공통 팝업 윈도우 — 40개)
│   │   │   ├── AddMaterial.js        (품목 선택 팝업)
│   │   │   ├── AddCustomer.js        (거래처 선택 팝업)
│   │   │   ├── AddUsers.js           (사용자 선택 팝업)
│   │   │   └── FrmSY102~114_Window.js
│   │   └── ContextMenu/              (우클릭 메뉴 — 4개)
│   │       ├── CommonMenu.js
│   │       ├── CommonFileMenu.js
│   │       └── Tree_ContextMenu.js
│   ├── SA/   (영업관리 — 88개)
│   ├── MA/   (자재관리 — 91개)
│   ├── PR/   (생산관리 — 116개)
│   ├── CO/   (회계관리 — 119개)
│   ├── HR/   (인사급여 — 43개)
│   ├── QC/   (품질관리 — 29개)
│   ├── EIS/  (경영정보 — 34개)
│   ├── GW/   (그룹웨어 — 56개)
│   └── AC/   (자산회계 — 10개)
├── controller/                       (컨트롤러 — 191개)
│   ├── Root.js                       (메인 컨트롤러)
│   ├── SA/ (24), MA/ (47), PR/ (24)
│   ├── CO/ (42), HR/ (18), QC/ (11)
│   ├── EIS/ (1), GW/ (14)
│   └── common/window/ (9)
├── store/                            (데이터 스토어 — 388개)
│   ├── Config.js                     (사용자 세션/설정 스토어)
│   ├── SA/ (53), MA/ (66), PR/ (69)
│   ├── CO/ (73), HR/ (31), QC/ (19)
│   ├── EIS/ (17), GW/ (31), AC/ (5)
│   └── common/window/ (23)
├── ux/                               (공통 유틸리티 — 17개)
│   ├── gVar.js                       (전역 변수)
│   ├── function.js                   (전역 함수)
│   ├── override.js                   (ExtJS 확장)
│   ├── replaceLocale.js              (다국어)
│   ├── SessionChecker.js             (세션 관리)
│   ├── button/                       (커스텀 버튼 — 5개)
│   ├── component/                    (커스텀 컴포넌트 — 3개)
│   ├── contextMenu/                  (우클릭 플러그인 — 3개)
│   └── plugin/                       (ExtJS 플러그인 — 1개)
└── model/
    └── EIS/WEIS510/LotTraceModel.js  (단 1개)
```

---

## 2. 파일 수 통계

### 전체 요약

| 카테고리 | 파일 수 | 비율 |
|---------|--------|------|
| View (화면) | 639 | 51.7% |
| Store (데이터) | 388 | 31.4% |
| Controller (로직) | 191 | 15.4% |
| UX (유틸) | 17 | 1.4% |
| Model | 1 | 0.1% |
| Application.js | 1 | 0.1% |
| **합계** | **1,237** | **100%** |

### 모듈별 파일 수

| 모듈 | 설명 | View | Store | Controller | 합계 |
|------|------|------|-------|-----------|------|
| CO | 회계관리 | 119 | 73 | 42 | 234 |
| PR | 생산관리 | 116 | 69 | 24 | 209 |
| MA | 자재관리 | 91 | 66 | 47 | 204 |
| SA | 영업관리 | 88 | 53 | 24 | 165 |
| GW | 그룹웨어 | 56 | 31 | 14 | 101 |
| HR | 인사급여 | 43 | 31 | 18 | 92 |
| EIS | 경영정보 | 34 | 17 | 1 | 52 |
| QC | 품질관리 | 29 | 19 | 11 | 59 |
| AC | 자산회계 | 10 | 5 | 0 | 15 |
| common | 공통 | 45 | 23 | 9 | 77 |
| main/기타 | 메인 | 8 | 1 | 1 | 10 |

---

## 3. 파일 명명 규칙

### View 파일 (639개)

| 패턴 | 역할 |
|------|------|
| `WXX###.js` | 메인 화면 (View + 초기화 로직 통합) |
| `WXX###Controller.js` | 화면 컨트롤러 (이벤트, 비즈니스 로직) |
| `WXX###_VW.js` | 순수 화면 정의 (레이아웃만) |
| `WXX###_WIN01.js` | 팝업 윈도우 (번호 순차 증가) |

### Store 파일 (388개)

| 패턴 | 역할 |
|------|------|
| `WXX###_ST.js` | 그리드/콤보 데이터 스토어 |
| `WXX###_WIN##_ST.js` | 팝업 윈도우 전용 스토어 |

### Controller 파일 (191개)

| 패턴 | 역할 |
|------|------|
| `WXX###_CT.js` | 화면 ViewController |
| `WXX###_WIN##_CT.js` | 팝업 전용 컨트롤러 |

### 모듈 코드 체계
```
W  +  모듈  +  화면번호
W     CO       201
│     │        └─ 화면 순번
│     └─ CO: 회계 / SA: 영업 / MA: 자재 / PR: 생산
│        HR: 인사 / QC: 품질 / EIS: 경영 / GW: 그룹웨어
└─ W: Web 화면
```

---

## 4. 모듈별 화면 목록

### SA — 영업관리
| 화면코드 | 화면명 |
|---------|--------|
| WSA200 | 영업기본정보 관리 |
| WSA300 | 거래처 수주관리 |
| WSA310 | 수주상세관리 |
| WSA320 | 수주변경관리 |
| WSA330 | 수주취소관리 |
| WSA400 | 배송관리 |
| WSA410 | 배송추적관리 |
| WSA420 | 청구서관리 |
| WSA500 | 매출통계 |
| WSA510 | 매출분석 |
| WSA520 | 매출일보 |
| WSA530 | 거래처현황 |

### MA — 자재관리
| 화면코드 | 화면명 |
|---------|--------|
| WMA100 | 품목기본정보 관리 |
| WMA200 | 입고관리 |
| WMA230 | 재고이동관리 |
| WMA300 | 출고관리 |
| WMA330 | 안전재고관리 |
| WMA360 | 부품소재관리 |
| WMA380 | 원가분석 |
| WMA500 | 수요계획관리 |
| WMA510 | 계획수정 |
| WMA530 | 자재소요계획 |
| WMA600 | 재고분석 |
| WMA620 | 로트추적 |
| WMA680 | 보고서 |

### PR — 생산관리
| 화면코드 | 화면명 |
|---------|--------|
| WPR100 | 수요계획/MPS |
| WPR110 | 총괄일정 |
| WPR150 | 상세일정 (팝업 최대 9개) |
| WPR160 | BOM 관리 |
| WPR200 | 작업지시 |
| WPR300 | 생산현황 |
| WPR500 | 계획변경 |
| WPR530 | 변경주문 |
| WPR600 | 생산분석 |
| WPR910 | 기준정보 |

### CO — 회계관리
| 화면코드 | 화면명 |
|---------|--------|
| WCO100 | 기본정보/거래처 |
| WCO200 | 일반전표 |
| WCO300 | 예산/비용관리 |
| WCO310 | 결산준비 |
| WCO320 | 결산 |
| WCO400 | 계정과목 |
| WCO500 | 부서별관리 |
| WCO600 | 신용관리 |
| WCO700 | 문서관리 |
| WCO800 | 보고서 |
| WCO900 | 기타 |

### HR — 인사급여
| 화면코드 | 화면명 |
|---------|--------|
| WHR100 | 사원관리 |
| WHR200 | 급여기본정보 |
| WHR300 | 급여계산/지급 |
| WHR310 | 급여변경 |
| WHR400 | 공제관리 |
| WHR900 | 기타 |

### QC — 품질관리
| 화면코드 | 화면명 |
|---------|--------|
| WQC200 | 검사관리 |
| WQC300 | 부적합관리 |
| WQC320 | 시정조치 |
| WQC330 | 개선요청 |
| WQC400 | 보고서 |
| WQC500 | 통계 |

### EIS — 경영정보시스템
| 화면코드 | 화면명 |
|---------|--------|
| WEIS100 | 대시보드 |
| WEIS310 | 분석보고 |
| WEIS410 | 매출현황 |
| WEIS510 | 재고현황 |
| WEIS610 | 생산현황 |

### GW — 그룹웨어
| 화면코드 | 화면명 |
|---------|--------|
| WGW000 | 사용설명서 |
| WGW100 | 알림/통지 |
| WGW200 | 결재관리 |
| WGW300 | 협력사관리 |
| WGW400 | 메신저 |

### AC — 자산회계
| 화면코드 | 화면명 |
|---------|--------|
| P0001 | 고정자산 |
| P0002 | 감가상각 |
| WAC410 | 자산현황 |

---

## 5. 주요 파일 상세

### Application.js
- `Ext.app.Application` 확장
- `Ext.state.LocalStorageProvider` 등록 (그리드 상태 저장용)
- `onAppUpdate`: 버전 업데이트 감지 및 알림

### gVar.js — 전역 변수

**사용자 정보**
```javascript
gUserId          // 사용자 ID
gBaseName        // 이름
gDeptCode        // 부서코드
gPlantCode       // 공장코드
gLevelCode       // 직급코드
gCompCd          // 회사코드
gSuperUser       // 슈퍼유저 권한
gAbsolutSuperUser // 절대권자 권한
```

**시스템 변수**
```javascript
gServerDate      // 서버 동기화 시간 (getServerDateSync()로 취득)
gMocode          // 현재 모듈 코드
gTree            // 네비게이션 트리 참조
```

**UI 설정**
```javascript
gCompanyName = '삼우전자정밀㈜'
gBrandColor  = '#3892D4'
gPointColor  = '#3867E8'
gChartColor  = ['#68b8f6', '#59df56', '#ff6767', '#ffffff']
```

**그리드 컬럼 기본 너비**
```javascript
gColdWidth_MaterialCode = 100
gColdWidth_MaterialName = 200
gColdWidth_CustomerName = 200
gColdWidth_Price        = 100
gColdWidth_Qty          = 100
```

### function.js — 전역 함수

| 함수명 | 설명 |
|--------|------|
| `Login()` | 로그인 처리 |
| `moduleOpen(btn)` | 모듈 열기 |
| `onCreateTap()` | 탭 생성 |
| `getServerDateSync()` | 서버 시간 동기화 (1분 주기) |
| `isSuperUser()` | 슈퍼유저 권한 확인 |
| `isCheckAuthView()` | 화면 권한 확인 |
| `openFormLog()` | 화면 접근 로그 기록 |
| `sendMail()` | 메일 발송 |
| `number_with_delimiter()` | 천단위 구분 포맷 |
| `formatRelativeTime()` | 상대적 시간 포맷 |

### Main.js — 메인 레이아웃
```
Ext.container.Viewport (border layout)
├── West:   Tree2 (네비게이션 트리)
├── Center: ContentPanel (멀티탭 패널)
└── East:   EastPanel (우측 패널)
```

### ContentPanel.js — 중앙 탭 패널
- 탭 목록을 localStorage에 저장/복원
- 저장 형식: `${formId}//${title}//${mocode}//${mycode}`
- 드래그 재정렬 지원
- 탭 컨텍스트 메뉴 (엑셀, 필터, 정렬, 그룹)
- `beforerender` 시 서버 시간 동기화

### Root.js — 메인 컨트롤러
- Tree `celldblclick` → 화면 탭 생성 (`onTreeDoublClick`)
- ContentPanel `tabchange` → 탭 전환 처리
- 히스토리(URL) 관리

### override.js — ExtJS 확장 목록

| 대상 | 확장 내용 |
|------|---------|
| VTypes | 주민번호, 생년월일, 시간 형식 검증 추가 |
| NumberField | 천단위 구분 포맷팅 자동 적용 |
| GridPanel | Ctrl+C/V 복사붙여넣기, 우클릭 메뉴 (엑셀/필터/정렬) |
| DateField | submitFormat `'Ymd'`, 서버 시간 동기화 |
| ComboBox | emptyText, forceSelection 기본값 설정 |
| Store | 로드 전 필터 자동 초기화 |

---

## 6. 아키텍처 및 설계 패턴

### MVC 구조

```
사용자 액션
  └→ View (WXX###.js / _VW.js)
       └→ Controller (_CT.js)
            └→ Store (_ST.js)  →  Ajax Proxy
                                    └→ Servlet API
                                         └→ DB (Stored Procedure)
```

### 화면 구성 패턴

```
메인 화면 (WXX###.js)
├── commonToolbar2 (상단 버튼 툴바: 신규/조회/저장/삭제/인쇄/엑셀)
├── 검색 폼 (Ext.form.Panel)
├── 메인 그리드 (Ext.grid.Panel)
└── 팝업 (_WIN01.js) ← 상세 입력
```

### 상태 저장 방식

| 저장소 | 저장 내용 |
|--------|---------|
| `localStorage` | 탭 목록, 사용자 ID, 언어 설정, 안전재고 팝업 여부 |
| `sessionStorage` | 로그인 플래그 |
| `Ext.state.Manager` (LocalStorage) | 그리드 컬럼 너비/정렬/필터 상태 |

### API 통신 패턴
- 기본 URL: `Ext.manifest.api_url` (환경별로 `app.json`에서 설정)
- 응답 형식: `{"success": "true"/"false", "message": "...", "data": [...]}`
- 세션 만료: HTTP 상태코드 999 → 자동 로그아웃

### 보안
- 비밀번호 AES 암호화 (`calAES`, `passPhrase`)
- 화면별 권한 확인 (`isCheckAuthView`)
- 슈퍼유저 / 절대권자 2단계 권한 구분
- 화면 접근 로그 기록 (`openFormLog`)

### 다국어 처리
- 모든 UI 텍스트: `replaceLocale('한글')` 래핑
- 언어 설정: `localStorage['lang']` = `'ko_KR'` 또는 영문
- 미등록 한글은 자동으로 locale DB에 저장

---

## 7. 공통 컴포넌트 (ux/)

### 커스텀 버튼 (ux/button/)
| 파일 | xtype | 역할 |
|------|-------|------|
| AddButton.js | — | 신규 추가 버튼 |
| DeleteButton.js | — | 삭제 버튼 |
| CloseButton.js | — | 닫기 버튼 |
| GroupButton.js | — | 그룹화 버튼 |
| UploadButton.js | — | 파일 업로드 버튼 |

### 커스텀 컴포넌트 (ux/component/)
| 파일 | 설명 |
|------|------|
| ColorCombo.js | 색상 선택 콤보박스 |
| MonthField.js | 월 선택 필드 (YYYYMM) |
| DepthComponent.js | 상세보기 깊이 관리 |

### 플러그인 (ux/contextMenu/, ux/plugin/)
| 파일 | 설명 |
|------|------|
| contextMenu/Plugin.js | 그리드 우클릭 메뉴 플러그인 |
| contextMenu/Menu.js | 우클릭 메뉴 항목 정의 |
| contextMenu/TabPlacementMenu.js | 탭 위치 변경 메뉴 |
| plugin/ComboItemsDisableable.js | 콤보박스 항목 비활성화 플러그인 |

---

## 8. 공통 팝업 윈도우 (view/common/window/)

| 파일 | 설명 |
|------|------|
| AddMaterial.js | 품목 선택 팝업 |
| AddCustomer.js | 거래처 선택 팝업 |
| AddUsers.js | 사용자 선택 팝업 |
| FrmSY102_Window.js | 즐겨찾기 관리 |
| FrmSY103~114_Window.js | 각종 공통 팝업 |

---

## 9. 특이사항

### 혼합 파일 구조
- 단일 파일 방식: `WXX###.js` (View + 초기화 통합)
- 분리 방식: `WXX###_VW.js` + `WXX###Controller.js`
- 개발 시점 또는 복잡도에 따라 혼용됨

### 레거시 파일
- `FrmST105~111_CT.js`, `FrmBP602_CT.js` 등 `Frm` 접두사 파일 존재 (구형 네이밍)

### Model 최소화
- `model/` 하위에 `LotTraceModel.js` 단 1개
- 대부분 Store에서 inline 필드 정의로 처리

### 생산(PR) 모듈 특이사항
- `WPR150` 화면에 팝업이 최대 9개 (`_WIN01~WIN09`)

### 스케줄러
- `override.js`의 DateField에서 서버 시간 1분 주기 동기화
- `SessionChecker.js`에서 세션 만료 주기적 확인
