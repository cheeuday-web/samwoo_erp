package com.report.model.AS;

import lombok.Data;

@Data
public class PartPurchaseModel {
	//main
	private String podNo;
	private String poNo; //P.O. No.
	private String poDt; //Date
	private String poDtYear; //Date
	private String poDtMonthEng; //Date
	private String poDtDayEng; //Date
	private String pymtTermNm; //Payment Terms
	private String incoNm; //Delivery Terms
	private String reqDlvrVdNm; //Main Info (1)
	private String reqDlvrDtlAddr1; //Main Info (2)
	private String reqDlvrDtlAddr2; //Main Info (3)
	private String reqDlvrDtlAddr3; //Main Info (4)
	private String reqPostNo; //Main Info (5)
	private String reqUsrNm; //Main Info (6)
	private String reqDlvrPhoneNo; //Main Info (7)
	private String dlvrVdNm; //Ship To (1)
	private String dlvrDtlAddr1; //Ship To (2)
	private String dlvrDtlAddr2; //Ship To (3)
	private String dlvrDtlAddr3; //Ship To (4)
	private String dlvrPostNo; //Ship To (5)
	private String dlvrRecvNm; //Ship To (6)
	private String dlvrPhoneNo; //Ship To (7)
	
	//추가됨. Bill To Infomation 란 추가됨에 따라 컬럼 추가 저장.
	private String toUseYn;
	private String toDlvrVdNm;
	private String toDlvrDtlAddr1;
	private String toDlvrDtlAddr2;
	private String toDlvrDtlAddr3;
	private String toDlvrNatCd;
	private String toDlvrNatNm;
	private String toDlvrPostNo;
	private String toDlvrHpNo;
	private String toDlvrRecvNm;
	private String toDlvrLocCd;
	private String toDlvrLocNm;
	private String toDlvrPhoneNo;
	private String toDlvrEmail;
	
	//detail
	private String reqItemCd;
	private String itemCd; 
	private String itemNm;
	private String qty;
	private String discPrice;
	private String amt;
	private String cur;
}