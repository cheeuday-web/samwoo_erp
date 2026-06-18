package com.report.model.SA.WSA510;


import lombok.AllArgsConstructor; 
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class WSA519Model {
	
	private String  TAXBILL_NO;     // 세금계산서 번호
    private String CUSTOMER_NAME;       // 거래처명
    private String BUSINESS_NO;         // 사업자번호
    private String PRESIDENT_NAME;      // 대표자명
    private String BUSINESS_STATUS_1;   // 업태
    private String BUSINESS_ITEM_1;     // 종목
    private String ADDRESS;             // 주소
    private String TELEPHONE_NO;        // 전화번호
    private String FACSIMILE_NO;        // 팩스번호

    private String CUSTOMER_CODE;       // 거래처코드
    private String ITEM_CODE;           // 품목코드
    private String ITEM_NAME;           // 품목명
    private int UPRICE;                 // 단가 (또는 SHIPPING_UPRICE)
    private int QTY;                    // 수량 (또는 SHIPPING_QTY)
    private String TRDATE;              // 거래일자 (또는 ISSUE_DATE)
    private String GUBUN;               // 구분 (이월/수금/매출 등)
    private int MAECHUL;                // 매출액
    private int IPGEUM;                 // 입금액
    private int AMT;                    // 금액 (공급가액 등)
  //  private int JANACK;                 // 잔액
    private String REMARK;              // 비고
    private int BALANCE;              // 잔액

    private String TRYM;                // 거래월 (TRDATE의 앞 6자리)
}
