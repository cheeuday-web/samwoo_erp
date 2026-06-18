package com.report.model.AS;

import lombok.Data;

@Data
public class RmaRcptModel {
	/* 메인 모델 */
	String sysId;
	String rmaNo; 
	String rmaLNo; 
	String recpNm; // 입고담당자
	String asEngiNm; // AS담당자
	String recvNm; // 접수구분
	String custNm; // 고객정보
	String usrNm; // 고객명
	String vdNm; // 기업명
	String transPayNm; // 택배요금
//	String rsltAppDt; // 구매일/구매처
	String wtNm; // 보증구분
	String rsltAppDt; // 처리약속일
	String prodNm; // 고객제품종류
	String prodSn; // 시리얼번호
	String dlvrPhoneNo; // 받는이 전화번호
	String dlvrHpNo; // 받는이 핸드폰번호
	String dlvrAddr; // 배송주소지
//	String wtNm; // 입고일
	String accyNm; // 액세서리
	String inRem; // 입고특이사항
	String handleRem; // 처리내용
//	String wtNm; // 처리지연
//	String wtNm; // 처리지연 특이사항
	String sendNm; // 발송 및 비용구분
	String trackingNo; // 송장번호 / 등록시간호 / 등록시간
	String costCd; // 유상 / 무상
	String costNm; // 유상 / 무상
//	String wtNm; // 결제수단
	String costRem; // 유상건 특이사항
	String taxBillFlag; // 세금계산서
	String lvlAmt; // 레벨수리비 / 상품비
	String totAmt; // 수리금액 / 청구금액
	String reqAmt;
	String partAmt; // 부품비
	String handleNm; // 처리형태
	String badNm; // 불량구분
	String partUseFlag; // 부품여부
	String specialLNm; // 예외특별처리
	
	String delayNm; // 처리지연
	String delayRem; // 처리지연특이사항

	String dmdBank; // 입금은행
	String dmdUsr; // 입금자
	String dmdAmt; // 입금액
	String dmdDt; // 입금일
	String dmdRem; // 입금특이사항

	String rmaRcptDt; // 입고일
	String cur; // 통화
	

	/* 서브1 모델 */
	String mfNm;
	String mfNm1;
	String rem;

	
	/* 서브2 모델 */
	String dfNm;
	String dfNm1;
	String rsltNm;
	String itemCd;
	String itemAmt;

}