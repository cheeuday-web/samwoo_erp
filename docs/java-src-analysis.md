# iPlusERP_v7 Java 소스 분석

> 분석 기준일: 2026-06-17  
> 대상 경로: `src/com/`  
> 총 파일 수: **1,517개**

---

## 1. 패키지/폴더 구조

```
com/
├── AC/                     (회계/자산 관리)
│   ├── P0001/
│   ├── P0002/
│   └── WAC410/
├── CO/                     (기본정보/시스템설정)
│   ├── WCO100/
│   ├── WCO200/
│   ├── WCO300/
│   ├── WCO310/
│   ├── WCO320/
│   ├── WCO400/
│   ├── WCO500/
│   ├── WCO600/
│   ├── WCO700/
│   └── WCO800/
├── MA/                     (자재관리)
│   ├── Cmn/
│   ├── WMA100/
│   ├── WMA200/
│   ├── WMA230/
│   ├── WMA300/
│   ├── WMA330/
│   ├── WMA360/
│   ├── WMA380/
│   ├── WMA500/
│   ├── WMA510/
│   ├── WMA530/
│   ├── WMA600/
│   ├── WMA620/
│   └── WMA680/
├── SA/                     (영업/판매)
│   ├── WSA300/
│   ├── WSA320/
│   ├── WSA330/
│   ├── WSA400/
│   ├── WSA410/
│   ├── WSA420/
│   ├── WSA500/
│   ├── WSA510/
│   ├── WSA520/
│   └── WSA530/
├── PR/                     (생산계획)
│   ├── WPR100/
│   ├── WPR110/
│   ├── WPR150/
│   ├── WPR200/
│   ├── WPR300/
│   ├── WPR500/
│   ├── WPR530/
│   ├── WPR600/
│   └── WPR910/
├── HR/                     (인사관리)
│   ├── E0001/
│   ├── WHR100/
│   ├── WHR200/
│   ├── WHR300/
│   ├── WHR400/
│   └── WHR900/
├── QC/                     (품질관리)
│   ├── WQC200/
│   ├── WQC300/
│   ├── WQC320/
│   ├── WQC330/
│   ├── WQC400/
│   └── WQC500/
├── EIS/                    (경영정보시스템)
│   ├── WEIS100/
│   ├── WEIS300/
│   ├── WEIS310/
│   ├── WEIS410/
│   ├── WEIS511/
│   └── WEIS610/
├── CS/                     (고객서비스)
│   └── WCS500/
├── GroupWare/              (그룹웨어)
│   ├── Cmn/
│   ├── W0001/
│   ├── W0004/
│   ├── W0012/
│   ├── W0014/
│   ├── W0017/
│   ├── W0045/
│   ├── W0081/
│   └── W0115/
├── common/                 (공통모듈)
│   ├── jvStoreFunction_*
│   ├── jvStoreCombo_*
│   ├── jvStoreMax_*
│   └── window/
├── util/                   (유틸리티)
│   ├── domain/
│   └── session/
├── etc/                    (보조 유틸)
├── report/                 (보고서)
│   ├── model/
│   └── service/
├── froala/                 (에디터)
├── api/                    (외부 API)
├── Scheduler/              (스케줄러)
├── login/                  (로그인)
├── manual/                 (매뉴얼)
├── navigation/             (네비게이션)
├── DashBoard/              (대시보드)
└── VO/                     (Value Object)
```

---

## 2. 모듈별 파일 수

| 모듈 | 설명 | 파일 수 |
|------|------|--------|
| CO | 기본정보/시스템설정 | 249 |
| PR | 생산계획 | 232 |
| MA | 자재관리 | 228 |
| SA | 영업/판매 | 193 |
| GroupWare | 그룹웨어 | 151 |
| common | 공통모듈 | 106 |
| HR | 인사관리 | 102 |
| QC | 품질관리 | 68 |
| report | 보고서 | 58 |
| EIS | 경영정보시스템 | 40 |
| etc | 보조 유틸 | 35 |
| AC | 회계/자산 | 21 |
| froala/api/login 등 | 기타 | 37 |
| **합계** | | **1,517** |

### CO (기본정보) 세부

| 패키지 | 파일 수 |
|--------|--------|
| WCO100 | 31 |
| WCO200 | 51 |
| WCO300 | 58 |
| WCO310 | 27 |
| WCO320 | 16 |
| WCO400 | 17 |
| WCO500 | 19 |
| WCO600 | 4 |
| WCO700 | 14 |
| WCO800 | 12 |

### MA (자재관리) 세부

| 패키지 | 파일 수 |
|--------|--------|
| WMA100 | 34 |
| WMA200 | 16 |
| WMA230 | 3 |
| WMA300 | 20 |
| WMA330 | 2 |
| WMA360 | 37 |
| WMA380 | 3 |
| WMA500 | 20 |
| WMA510 | 9 |
| WMA530 | 6 |
| WMA600 | 28 |
| WMA620 | 23 |
| WMA680 | 3 |
| Cmn | 4 |

### SA (영업/판매) 세부

| 패키지 | 파일 수 |
|--------|--------|
| WSA300 | 62 |
| WSA320 | 15 |
| WSA330 | 1 |
| WSA400 | 24 |
| WSA410 | 9 |
| WSA420 | 14 |
| WSA500 | 31 |
| WSA510 | 12 |
| WSA520 | 17 |
| WSA530 | 8 |

### PR (생산계획) 세부

| 패키지 | 파일 수 |
|--------|--------|
| WPR100 | 29 |
| WPR110 | 20 |
| WPR150 | 77 |
| WPR200 | 25 |
| WPR300 | 28 |
| WPR500 | 29 |
| WPR530 | 2 |
| WPR600 | 7 |
| WPR910 | 15 |

### HR (인사관리) 세부

| 패키지 | 파일 수 |
|--------|--------|
| WHR100 | 21 |
| WHR200 | 2 |
| WHR300 | 57 |
| WHR400 | 2 |
| WHR900 | 8 |
| E0001 | 12 |

### QC (품질관리) 세부

| 패키지 | 파일 수 |
|--------|--------|
| WQC200 | 20 |
| WQC300 | 19 |
| WQC320 | 10 |
| WQC330 | 11 |
| WQC400 | 6 |
| WQC500 | 2 |

### GroupWare (그룹웨어) 세부

| 패키지 | 파일 수 |
|--------|--------|
| Cmn | 27 |
| W0001 | 10 |
| W0004 | 10 |
| W0012 | 35 |
| W0014 | 9 |
| W0017 | 6 |
| W0045 | 17 |
| W0081 | 10 |
| W0115 | 27 |

---

## 3. 파일 타입 분포

| 타입 | 개수 | 비율 | 설명 |
|------|------|------|------|
| LIST | 758 | 49.9% | 조회/목록 화면 |
| IUD | 379 | 24.9% | 입력/수정/삭제 |
| 기타 | 327 | 21.5% | 유틸리티, 공통함수 등 |
| COMBO | 41 | 2.7% | 콤보박스 데이터 로딩 |
| HDSET | 5 | 0.3% | 헤더/세트 처리 |
| DELETE | 3 | 0.2% | 삭제 처리 |
| EXCEL | 2 | 0.1% | 엑셀 내보내기 |
| CALC | 2 | 0.1% | 계산 처리 |

---

## 4. 모듈별 주요 기능

### CO (기본정보/구성관리)
- **WCO100**: 조직 관리 (부서, 사원, 직책)
- **WCO200**: 상품 관리 (제품, 카테고리, 가격정책)
- **WCO300**: 창고 관리 (위치, 보관장소, 권한)
- **WCO310**: 환율/통화 관리
- **WCO320**: 매장/창고별 기본정보
- **WCO400**: 부서별 원가배분
- **WCO500**: 예산관리
- **WCO600**: 배송관련 설정
- **WCO700**: 문서관리/첨부파일
- **WCO800**: 시스템설정

### MA (자재관리)
- **WMA100**: 자재코드 및 기본정보 관리
- **WMA200**: BOM(제조 구성표) 관리
- **WMA300**: 입고/원자재 관리
- **WMA360**: 재고이동 및 조정
- **WMA500**: 출고 관리
- **WMA600**: LOT 추적 및 바코드
- **WMA620**: 재고현황 조회

### SA (영업/판매)
- **WSA300**: 견적서 관리 (고객별, 상품별)
- **WSA400**: 수주 및 주문
- **WSA500**: 송장/배송 (전자세금계산서 포함)
- **WSA520**: 반품 관리

### PR (생산계획)
- **WPR100**: 작업지시 관리
- **WPR150**: 생산계획/MPS (Master Production Schedule)
- **WPR200**: 생산실적 관리
- **WPR300**: 작업지시 상세정보
- **WPR500**: 생산현황 조회

### HR (인사관리)
- **WHR100**: 인사정보 관리 (직원, 급여, 자격증)
- **WHR300**: 근태관리 (출결, 휴가)
- **WHR900**: 조직도 및 인사이동

### QC (품질관리)
- **WQC200**: 입고검사
- **WQC300**: 공정검사
- **WQC330**: 최종검사
- **WQC400**: 부적합 관리

### GroupWare (그룹웨어)
- **W0001**: 전자결재 (전표)
- **W0012**: CRM (고객관계)
- **W0045**: 문서관리
- **W0081**: 일정관리
- **W0115**: 권한/인증관리

### EIS (경영정보시스템)
- **WEIS100**: 대시보드
- **WEIS300/310**: 영업 현황
- **WEIS410**: 생산 현황
- **WEIS610**: 경영지표

---

## 5. 공통모듈 (common/)

### jvStoreFunction_* (65개) — 공통 비즈니스 로직
| 분류 | 함수명 예시 | 설명 |
|------|------------|------|
| 권한 검증 | isCheckAuthView, isSuperUser, isAbsolutSuperUser | 화면 접근 권한 |
| 데이터 조회 | GetUser, GetCustomer, GetMaterial, GetWareHouse | 마스터 데이터 |
| 통화/환율 | GetProcUnitPrice, CURRENCY_RATE | 가격/환율 계산 |
| 검증 | ValidBizRegNo, Valid_Serial, CHECK_OVERLAP_MATERIAL | 유효성 검사 |

### jvStoreMax_* (12개) — 시퀀스/최대값
- 각 화면별 자동번호 채번 (문서번호, 전표번호 등)

### window/ (26개) — 공통 팝업 윈도우

---

## 6. 유틸리티 (etc/)

| 분류 | 파일 | 설명 |
|------|------|------|
| 파일 관리 | FtpClient, jvFileDownload(1-5), jvFileUpload(1-5) | 파일 업로드/다운로드 |
| 암호화 | AESCipher, AesUtil | AES 암호화 |
| 메일 | Mail, Mail_TRAN_ERP, VelocityMail | 메일 발송 |
| 변환 | OfficeToPdfConverter, ReadAndCreatePasswordProtectedExcel/PDF | 문서 변환 |
| 보안 | AllowedMimeTypeChecker, FileExtensionValidator, FileNameSanitizer | 파일 보안 |
| 기타 | Base64ToImgDecoder, IPScope, Zip, ZlibCompression | 압축/인코딩 |

---

## 7. 서블릿 명명 규칙

```
jv[모듈코드][화면번호]_[탭번호]_[타입].java

예시:
  jvWMA301_01_LIST.java   → 자재관리 301화면 1탭 조회
  jvWMA301_01_IUD.java    → 자재관리 301화면 1탭 입력/수정/삭제
  jvWSA304_COMBO.java     → 영업 304화면 콤보박스 데이터
```

### 변형 패턴
- **LIST 변형**: LIST, LIST2, LIST3 (페이징, 서브폼, 필터링)
- **IUD 변형**: IUD, IUD1, IUD2 (다중입력 형식)
- **BARCODE**: `_BARCODE_IUD`, `_BARCODE2_IUD` (바코드 스캔 입력)
- **Window**: `_WIN01_IUD` (팝업 윈도우 전용)
- **특수처리**: `_Electronic_TAX` (전자세금계산서), `_DESTROY` (폐기처리)
- **엑셀**: `_EXCEL_LIST` (엑셀 다운로드)
- **MAX_NO**: `_MAX_NO` (자동번호 채번)

---

## 8. URL 패턴

```
@WebServlet("/com/{MODULE}/{GROUP}/{ServletClassName}")

예시:
  /com/MA/WMA100/jvWMA105_01_LIST
  /com/SA/WSA300/jvWSA304_01_IUD
  /com/CO/WCO200/jvWCO201_COMBO
```

---

## 9. 아키텍처 패턴

### 요청 처리 흐름
```
ExtJS 화면 → Ext.Ajax.request / Store.load()
  → Java Servlet (service() 메서드)
    → JDBC Connection (DBConnect 또는 DriverManager)
      → EXEC SP_{MODULE}{SCREEN}_{TYPE} @PARAM='value'
        → ResultSet → JSONArray
          → {"success": "true", "message": "...", "data": [...]}
```

### DB 연결 방식 (2가지)
1. **구형**: `DriverManager.getConnection()` — web.xml context params 사용
2. **신형**: `new DBConnect().getConnection()` — JNDI `java:comp/env/jdbc/iPlusERP` 사용

### 화면 구성 패턴
- **Master-Detail**: LIST(메인) → Window_LIST(상세) → IUD(입력)
- **다중 탭**: `_01_LIST`, `_02_LIST`, `_03_LIST`...
- **보고서 레이어**: `report/model/` (데이터 모델) + `report/service/` (조회 로직)

---

## 10. 외부 연동

| 구분 | 설명 |
|------|------|
| Froala Editor | HTML 에디터 (파일/이미지 업로드 포함) |
| Velocity Template | 메일 템플릿 엔진 |
| Scheduler | BOM, 환율, 휴일정보, 메일 자동화 |
| 전자세금계산서 | jvWSA501_Electronic_TAX |
| 로그인 | jvLogin01/02/03 (3가지 버전) |
