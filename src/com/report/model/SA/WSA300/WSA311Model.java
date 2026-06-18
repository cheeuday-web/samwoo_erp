package com.report.model.SA.WSA300;


import java.math.BigDecimal;

import lombok.AllArgsConstructor; 
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class WSA311Model {
	
	private String	CUSTOMER_NAME;
	private String	BUSINESS_NO; // 사업자번호
	private String	TRANS_DATE; // 거래일자
	
	
	private String 	ITEM_CODE; 
	private String 	MATERIAL_NAME;
	private String 	DIVIDED;
	
	private int 	ORDER_QTY;
	private int 	ORDER_PRICE;
//	private int 	ORDER_AMOUNT;
	private long  	ORDER_AMOUNT;
	private long 	VAT_AMOUNT;
	private int 	TOTAL_AMOUNT;
	
	private int SUM_ORDER_QTY;
	private long SUM_ORDER_TOTAL_AMOUNT;
	
	private long SUM; // 총 합계
}
 