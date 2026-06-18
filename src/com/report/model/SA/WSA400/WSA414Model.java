package com.report.model.SA.WSA400;


import lombok.AllArgsConstructor; 
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class WSA414Model {
	
	private String	CUSTOMER_NAME;
	private String	BUSINESS_NO; // 사업자번호
	private String	TRANS_DATE; // 거래일자
	
	
	private String 	ITEM_CODE;
	private String 	MATERIAL_NAME;
	private String 	DIVIDED;
	private String 	SHIPPING_NO;
	
	private int 	SHIPPING_QTY;
	private int 	SHIPPING_UPRICE;
	private int 	SHIPPING_AMOUNT;
	private int 	SHIPPING_TAX_AMOUNT;
	private int 	SHIPPING_TOTAL_AMOUNT;
	
	private int SUM_SHIPPING_QTY;
	private int SUM_SHIPPING_TOTAL_AMOUNT;
	
	private int SUM; // 총 합계 
}
