Ext.define('iPlusERP.ux.gVar', {
  singleton: true,
  config: {},
  constructor: function (config) {
    this.initConfig(this.config);
  },
});

var keySize = 128;
var iterations = (iterationCount = 10000);
var iv = 'F27D5C9927726BCEFE7510B1BDD3D137';
var salt = '3FF2EC019C627B945225DEBAD71A01B6985FE84C95A70EB132882F88C0A59A55';
var passPhrase = 'passPhrase passPhrase aes encoding algorithm';
var plainText = 'AES ENCODING ALGORITHM PLAIN TEXT';

var Config; // 사용자 스토어
var gUserId,
  gUserPw,
  gUserPwChangeFlag,
  gBaseName,
  gBaseEnName,
  gDeptCode,
  gDeptName,
  gLevelCode,
  gLevelName,
  gDeptHeadFlag,
  gPlantCode,
  gPlantName,
  gHandPhoneNo,
  gFactoryCode,
  gNickName,
  gUserImage,
  gSignImage,
  gDefaultSignFlag,
  gMail,
  gMailPw,
  gBTMS,
  gVdSn, // 회사일련번호
  gVdCd, // 회사코드
  gPhoneNo,
  gFaxNo,
  gSysId, // 시스템번호
  gUsrCls, // 내/외부 구분
  gMolCls, // 사용자 구분
  gCompCd, // 회사코드
  gOrgCd, // 운영조직
  gBonsaFlag = false, // 수리업체 본사 여부
  gSuriCd = '', // 수리업체 코드
  gDeliveryMailFlag = '0', // 메일수신여부(납품)
  gCostCd, // 코스트센터
  gCostNm, // 코스트센터명
  gAnnualInfo, // 개인 연차 정보
  gFireBaseFlag = false, // 푸쉬사용여부
  gFireBaseToken,
  gSuperKey = 'f1soft@2025',
  gJumpFlag = false;

var gSuperUser,
  gAbsolutSuperUser,
  gMaxGroupSeq,
  gCreateGroupDate,
  gGroupFlag,
  gSocket = null,
  gConnected,
  gChatRoom,
  gTree,
  gServerDate = null,
  // ,	gHomePage = 'http://www.dongbangfood.com/'
  gSenderPhone = '0316382954',
  gMocode = 'ROOT',
  gCompanyImage = 'company_logo.png';

var gCompanyName = '삼우전자정밀㈜',
  gBrandColor = '#3892D4',
  gPointColor = '#3867E8',
  gPointColor2 = '#32404E',
  gPointColor3 = '#FF696A';

//차트 컬러
var gChartColor = ['#68b8f6', '#59df56', '#ff6767', '#ffffff'];

// 그리드 품목정보 컬럼 너비모음
var gColdWidth_MaterialCode = 100, //품목코드
  gColdWidth_MaterialName = 200, //품목명
  gColdWidth_MaterialSpec = 200, //품목규격
  gColdWidth_PartNo = 130, //Part No
  gColdWidth_Manufactory = 130, //제조사
  gColdWidth_Unit = 47; //단위

// 그리드 거래처정보 컬럼 너비모음
var gColdWidth_CustomerCode = 100, //거래처코드
  gColdWidth_BusinessNo = 100, //사업자번호
  gColdWidth_CustomerName = 200; //거래처명

//그리드 공통적용 컬럼 너비모음
var gColdWidth_RowNumber3 = 40, //행번호 백단위
  gColdWidth_RowNumber4 = 50, //행번호 천단위
  gColdWidth_MainKeyNo = 105, //메인키번호(날짜+순번12자리:201901010001)
  gColdWidth_Date = 85, //날짜(YYYY-MM-DD)
  gColdWidth_Time = 100, //날짜시간(YYYY-MM-DD-HH-MM)
  gColdWidth_Price = 100, //금액
  gColdWidth_Qty = 100, // 수량
  gColdWidth_Qty1 = 50, // 영업관리(발주량,수주량)
  gColdWidth_EmpNo = 70, // 사원번호
  gColdWidth_BaseNm = 60, // 사원성명
  gColdWidth_BaseNmHR = 100, // 사원성명(인사급여)
  gColdWidth_LevelNm = 60, // 직위
  gColdWidth_DeptNm = 100, //부서명
  gColdWidth_WareHouse = 100; //창고명

//그리드 회계관리
var gColdWidth_AccNo = 105, //전표번호
  gColdWidth_AccSeq = 60, //전표순번
  gColdWidth_AccAmount = 120; //회계금액

var TITLE_ERROR = '에러',
  TITLE_INFO = '알림',
  MESSAGE_ERROR =
    '시스템 내부 문제가 발생하였습니다.' +
    '<br>' +
    '계속 문제가 발생할 경우 관리자에게 문의하세요.',
  MESSAGE_REG = '저장 하였습니다.',
  MESSAGE_REG_QUESTION = '저장 하시겠습니까?',
  MESSAGE_DELETE_QUESTION = '삭제 하시겠습니까?',
  MESSAGE_MODIFY = '수정 하였습니다.',
  MESSAGE_DELETE = '삭제 하였습니다.',
  MESSAGE_FIELD_VALIDATION = '필수값을 입력해주세요.',
  MESSAGE_CHECK_STORE = '변경된 사항이 없습니다.',
  MESSAGE_CHECK_GRID = '필수값({0})을 입력해주세요.',
  MESSAGE_DELETE_GRID = '선택한 대상을 삭제할까요?',
  MESSAGE_SELECT_COUNT_GRID = '대상을 선택하세요.',
  MESSAGE_NO_COUNT_GRID = '대상이 없습니다.',
  MESSAGE_SYSTEM_SESSION =
    '시스템 사용이 만료 되었습니다.<br>로그인 페이지로 이동됩니다.',
  MESSAGE_APPROVE_FINISH =
    '해당건은 결재신청이 완료되었습니다.<br>결재선을 변경할 수 없습니다.',
  MESSAGE_DATA_PROCESS_LODING = '데이터 처리중..',
  MESSAGE_APPROVE_AUTH = '해당 문서에 대한 변경 권한이 없습니다.',
  MESSAGE_FILE_VALIDATION = '내용이 저장된 후 첨부문서 등록/조회가 가능합니다.',
  MESSAGE_CONN_EA_VALIDATION =
    '내용이 저장된 후 관련문서 등록/조회가 가능합니다.';
