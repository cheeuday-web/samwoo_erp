package com.report.model.SA.WSA500;


import lombok.AllArgsConstructor; 
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class WSA501Model {
	
	private String  TAXBILL_NO;     // 세금계산서 번호
	private String	CUSTOMER_NAME;  // 상호(법인명)
	private String  PRESIDENT_NAME; // 성명(대표자)
	private String	BUSINESS_NO; // 사업자번호
	
	private String	ADDRESS; // 주소
	private String  BUSINESS_STATUS; // 업태
	private String  BUSINESS_ITEM; // 종목
	
	
	private String 	ISSUE_DATE; // 날짜 (발행일)
	private int COUNT; // 곤란수
	private int SALES_SUP_AMOUNT; // 공급가액
	private int SALES_VAT_AMOUNT; // 세액
	
	private String 	ITEM_NAME; // 품목명
	private String  ITEM_SPEC; // 규격
	private String  BIGO;  // TSA501A  비고
	private String  BIGO1; // TSA501 비고
	
	private int SALES_QTY; // 수량
	private int SALES_UNIT_UPRICE;// 단가
	
	private int TOTAL_AMOUNT; // 합계금액
	private String ISSUE_AMOUNT;// 공급가액 합계
	private String ADD_AMOUNT; // 부가세액 합
	
	
	//공급사
	private String	BUSINESS_NO_2;  	//사업자 번호
	private String  PRESIDENT_NAME_2; 	//대표자
	private String	ADDRESS_2; 			//주소
	private String	BUSINESS_STATUS_2; 	//업태
	private String  BUSINESS_ITEM_2; 	//종목
	private String  CUSTOMER_NAME_2; 	//법인명
	
	
	
	
}
