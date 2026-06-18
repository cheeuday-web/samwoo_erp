package com.report.model.MA.WMA200;

import lombok.AllArgsConstructor; 
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class WMA202_MODEL {
	
	//메인항목
	private String ORDER_NO ;
	private String ORDER_DATE ;
	private String ORDER_DEPT_CODE;
	private String ORDER_DEPT_NAME;
	private String ORDER_EMP_CODE;
	private String ORDER_EMP_NAME;
	private String CUSTOMER_CODE ;
	private String CUSTOMER_NAME ;
	private String CUST_CHARGE_NAME;
	private String BIOCONTRACT ;
	private String BIOCONTRACT_NAME ;
	private String SETTLE_COND_NAME;
	private String TEL;
	private String FAX;
	private String ADDRESS;
	private String FACTORY_NAME;
	private double ORDER_AMT_MAIN;
	private double ORDER_FAMT_MAIN;
	private double ORDER_VAT_AMT_MAIN;
	private double ORDER_TOTAL_AMT ;
	private String ORDER_TOTAL_AMT_KOR;
	private String REFERENCE;
	
	//세부항목
	private String 	MATERIAL_CODE;
	private String 	MATERIAL_NAME;
	private String 	MATERIAL_SPEC;
	private String 	UNIT_NAME;
	private String 	ROHS_FLAG_NAME;
	private double ORDER_AMOUNT;
	private double ORDER_VAT_AMT;	
	private float ORDER_QTY;
	private double ORDER_UPRICE;	
	

}
