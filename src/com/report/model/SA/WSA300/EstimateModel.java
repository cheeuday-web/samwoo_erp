package com.report.model.SA.WSA300;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class EstimateModel {
	private String	ESTIMATE_NO;
	private String	SALE_CHARGE_NAME; // 담당자
	private String	SALE_CHARGE_ENG_SNAME; // 담당자
	private String	CUST_CHARGE; //참조
	private String 	PAY_METHOD;
	private String 	VALID_TERM;
	private String 	EST_APP_DATE;
	private String 	CUSTOMER_NAME;
	private String 	CUR_SYMBOL;
	private String 	CUR_NAME;
	
	private String 	E_MAIL;
	private String 	VAT_INC_FLAG;
	private String 	FOR_FLAG;
	private String 	TOTAL_AMT;
	private String 	INCORMS;
	
	private String 	ITEM_NAME;
	private String 	ITEM_SPEC;
	private String 	ITEM_UNIT;
	
	private String 	ESTIMATE_QTY;
	private String 	ESTIMATE_UPRICE;
	private String 	ESTIMATE_AMOUNT;
	private String 	BIGO1;
	private String 	BIGO2;
	
	private String 	MYCOMPANY_NAME;
	private String 	MYCOMPANY_NAME_ENG;
	private String 	MYCOMPANY_PRESIDENT;
	private String 	MYCOMPANY_PRESIDENT_ENG;
	private String 	MYCOMPANY_ADDRESS;
	private String 	MYCOMPANY_ADDRESS_ENG;
	private String 	MYCOMPANY_TELEPHONE;
	private String 	MYCOMPANY_TELEPHONE_ENG;
	private String 	MYCOMPANY_FACSIMILE;
	private String 	MYCOMPANY_FACSIMILE_ENG;
	private String 	MYCOMPANY_HOMEPAGE;
	
}
