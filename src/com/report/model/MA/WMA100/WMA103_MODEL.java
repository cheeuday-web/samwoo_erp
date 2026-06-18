package com.report.model.MA.WMA100;

public class WMA103_MODEL {
	private String 	PURCHASE_REQ_NO;
	private String 	MATERIAL_CODE;
	private String 	MATERIAL_NAME;
	private String 	MATERIAL_SPEC;
	private String 	PART_NO;
	private String 	MANUFACTORY;
	private String 	UNIT_NAME;
	private String 	REQ_QTY;
	private String 	DELIVERY_DATE;
	private String 	REFERENCE;
	private String	PLANT_NAME;			//사업장이름
	private String	REQ_EMP_NAME;		//등록자
	private String	CHANGE_MAN_NAME;	//변경자
	private String	OPTIME;				//변경자
	private String	OPTIME2;			//변경자
	
	public String getPURCHASE_REQ_NO() {
		return PURCHASE_REQ_NO;
	}
	public void setPURCHASE_REQ_NO(String pURCHASE_REQ_NO) {
		PURCHASE_REQ_NO = pURCHASE_REQ_NO;
	}
	public String getPLANT_NAME() {
		return PLANT_NAME;
	}
	public String getCHANGE_MAN_NAME() {
		return CHANGE_MAN_NAME;
	}
	public String getOPTIME() {
		return OPTIME;
	}
	public String getOPTIME2() {
		return OPTIME2;
	}
	public void setPLANT_NAME(String pLANT_NAME) {
		PLANT_NAME = pLANT_NAME;
	}
	public void setCHANGE_MAN_NAME(String cHANGE_MAN_NAME) {
		CHANGE_MAN_NAME = cHANGE_MAN_NAME;
	}
	public void setOPTIME(String oPTIME) {
		OPTIME = oPTIME;
	}
	public void setOPTIME2(String oPTIME2) {
		OPTIME2 = oPTIME2;
	}
	public String getREFERENCE() {
		return REFERENCE;
	}
	public void setREFERENCE(String rEFERENCE) {
		REFERENCE = rEFERENCE;
	}
	public String getMATERIAL_CODE() {
		return MATERIAL_CODE;
	}
	public String getMATERIAL_NAME() {
		return MATERIAL_NAME;
	}
	public String getMATERIAL_SPEC() {
		return MATERIAL_SPEC;
	}
	public String getPART_NO() {
		return PART_NO;
	}
	public String getMANUFACTORY() {
		return MANUFACTORY;
	}
	public String getUNIT_NAME() {
		return UNIT_NAME;
	}
	public String getREQ_EMP_NAME() {
		return REQ_EMP_NAME;
	}
	public String getREQ_QTY() {
		return REQ_QTY;
	}
	public String getDELIVERY_DATE() {
		return DELIVERY_DATE;
	}
	public void setMATERIAL_CODE(String mATERIAL_CODE) {
		MATERIAL_CODE = mATERIAL_CODE;
	}
	public void setMATERIAL_NAME(String mATERIAL_NAME) {
		MATERIAL_NAME = mATERIAL_NAME;
	}
	public void setMATERIAL_SPEC(String mATERIAL_SPEC) {
		MATERIAL_SPEC = mATERIAL_SPEC;
	}
	public void setPART_NO(String pART_NO) {
		PART_NO = pART_NO;
	}
	public void setMANUFACTORY(String mANUFACTORY) {
		MANUFACTORY = mANUFACTORY;
	}
	public void setUNIT_NAME(String uNIT_NAME) {
		UNIT_NAME = uNIT_NAME;
	}
	public void setREQ_EMP_NAME(String rEQ_EMP_NAME) {
		REQ_EMP_NAME = rEQ_EMP_NAME;
	}
	public void setREQ_QTY(String rEQ_QTY) {
		REQ_QTY = rEQ_QTY;
	}
	public void setDELIVERY_DATE(String dELIVERY_DATE) {
		DELIVERY_DATE = dELIVERY_DATE;
	}
	@Override
	public String toString() {
		return "WMA103_MODEL [PURCHASE_REQ_NO=" + PURCHASE_REQ_NO + ", MATERIAL_CODE=" + MATERIAL_CODE
				+ ", MATERIAL_NAME=" + MATERIAL_NAME + ", MATERIAL_SPEC=" + MATERIAL_SPEC + ", PART_NO=" + PART_NO
				+ ", MANUFACTORY=" + MANUFACTORY + ", UNIT_NAME=" + UNIT_NAME + ", REQ_QTY=" + REQ_QTY
				+ ", DELIVERY_DATE=" + DELIVERY_DATE + ", REFERENCE=" + REFERENCE + ", PLANT_NAME=" + PLANT_NAME
				+ ", REQ_EMP_NAME=" + REQ_EMP_NAME + ", CHANGE_MAN_NAME=" + CHANGE_MAN_NAME + ", OPTIME=" + OPTIME
				+ ", OPTIME2=" + OPTIME2 + "]";
	}


	
}
