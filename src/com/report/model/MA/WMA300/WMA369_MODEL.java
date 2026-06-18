package com.report.model.MA.WMA300;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class WMA369_MODEL {
	
	private String ORDER_NO;
	private String MATERIAL_CODE;
	private String MATERIAL_NAME;
	private String MATERIAL_SPEC;
	private String CUSTOMER_CODE;
	private String CUSTOMER_NAME;
	private String INPUT_DATE;
	
	private double SETTLE_QTY;
	private double SETTLE_UNIT_QTY;
	private double INPUT_UPRICE;  
	private double SETTLE_PRICE;
	private double TOT_PRICE;
	private double VAT_PRICE; 
	      
	
//	private String	MATERIAL_CODE;
//	private String	MATERIAL_NAME;
//	private String 	MATERIAL_SPEC;
//	private Float 		FAKE_INPUT_QTY;
//	private String 	UNIT_NAME;
//	private String 	MANUFACTURE_DATE;
//	private String 	EXPIRE_DATE;
//	private String 	SYSTEM_LOT_NO;	

}
