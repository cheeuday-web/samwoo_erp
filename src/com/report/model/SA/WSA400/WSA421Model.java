package com.report.model.SA.WSA400;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor 
public class WSA421Model {
	
	private String	SHIP_ORDER_NO; //출고의뢰번호
	private String	CI_NO; 
	private String	SHIP_ORDER_DATE_K; // 의뢰일
	private String	SHIP_ORDER_DATE; // 의뢰일
	private String 	SHIP_REQ_DATE; // 출고요청일
	private String 	PI_NO; // 출고요청일
	
	private String 	ORDER_GBN; // 수주 구분
	
	private String	INCOTERMS; // INCOTERMS(INCOTERMS
	private String	INCOTERMS_DL; // INCOTERMS(INCOTERMS + DELIVERY_LOCATION)
	private String	PAYMENT; // PAYMENT(PAYMENT1 + PAYMENT2)
	
	private String 	CUSTOMER_ENG_NAME; //BUYER 거래처
	private String 	CUSTOMER_CODE; //BUYER 거래처코드
	private String 	CUSTOMER_ENG_ADDRESS; // BUYER 거래처 주소
	private String 	CUSTOMER_CHARGE; // BUYER 담당자
	private String 	CUSTOMER_TEL; // BUYER TEL
	private String 	CUSTOMER_FAX; // BUYER FAX
	private String 	CUSTOMER_MAIL; // BUYER MAIL
	private String  BANK; // 은행정보ㄴ
	//private boolean  CUSTOMER_EQ;
	
	private String 	CONSIGNEE_ENG_NAME; //CONSIGNEE 거래처
	private String 	CONSIGNEE_CODE; //CONSIGNEE 거래처코드
	private String 	CONSIGNEE_ENG_ADDRESS; // CONSIGNEE 거래처 주소
	private String 	CONSIGNEE_CHARGE; // CONSIGNEE 담당자
	private String 	CONSIGNEE_TEL; // CONSIGNEE TEL
	private String 	CONSIGNEE_FAX; // CONSIGNEE FAX
	private String 	CONSIGNEE_MAIL; // CONSIGNEE MAIL

	private String 	DESC1; // CUSTOMER P/N
	private String 	QTY_NAME; // CUSTOMER P/N
	

	private String  CARRIAGE_ITEM; //선적방법 (Ship Via)
	private String  LOADING; //From 
	private String  DESTINATION; //to
	
	
	private String 	BIGO; // Shipping marks No. & kind of pkgs
	private String  CUST_ORDER_NO; //(PO number) 고객 발주번호 
	private String  CONSIGNEE_ORDER_NO; //(PO number) 고객 발주번호 
	private String 	MATERIAL_NAME; // Part Name
	
	private String  ORDER_NO; // 수주번호
	private String  ORDER_HISTNO; // 수주이력번호
	private String  ORDER_SEQNO; // 수주순번
	
	
	private String  CURRENCY_NAME; // 통화
	
	private int ORDER_QTY; // Quantity
	private float F_UPRICE; // Buyer 외화단가
	private float F_AMOUNT; // Buyer 외화금액
	

	private float F_UPRICE2; // Consignee 외화단가
	private float F_AMOUNT2; // Consignee 외화금액
	
	private int SUM_ORDER_QTY; // Buyer 총 Quantity
	private float SUM_F_AMOUNT;// Buyer 총 외화금액
	
	private float SUM_F_AMOUNT2;// Consignee 총 외화금액
	
	private String HS_CD;
	private int HS_CD_CNT;
	
	private String ITEM_PLANT_CODE;
	
	// PackignList
	private String SHIP_PACKING_SEQNO; // 패킹 고유 순번
	private String CT_NO; // C/T No
	private String PACK_PO_NO; // Packing List P/O NO
	private String PACK_MATERIAL_NAME; // Packing List Part NAme
	
	private int PACK_BOX_QTY; // Quantity(PCS)
	private float PACK_QTY; // Quantity (C/Box EA)
	private float PACK_KG; // Weight (Kgs)
	private String BOX_SIZE; //Box Size(cm2/box)
	private String PACKING_DESC1_FALG; //Box Size(cm2/box)
	
	private int SUM_PACK_BOX_QTY; // 총 Quantity (C/Box EA)
	private float SUM_PACK_KG; // 총 Weight (Kgs)
	
	private String MIN_CT_NO; // MIN_C/T No
	private String MAX_CT_NO; // MAX_C/T No

	private String TODAYDATE;
	
	
}
