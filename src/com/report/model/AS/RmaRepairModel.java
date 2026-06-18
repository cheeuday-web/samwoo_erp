package com.report.model.AS;

public class RmaRepairModel {
	String sysId;
	String piNo; // 견적번호
	String piDate; // 견적일자
	String vdNm; // 업체명
	String userName; // 담당자
	String UserTelNo; // 담당자 전화번호
	String companyNm; // 발행회사명
	String telNo; // 대표번호
	String addr1; // 번지/호수
	String faxNo; // 대표팩스번호
	String addr2; // 주소
	String jibul; // 지불조건
	String validate; // 유효기간	

	String shipmentDate; 
	String email; 
	String destination; 
	String incoNm;
	String transNm; 
	String packing; 

	String PoNo; 
	String cur; 
	
	public String getSysId() {
		return sysId;
	}
	public void setSysId(String sysId) {
		this.sysId = sysId;
	}
	public String getPiNo() {
		return piNo;
	}
	public void setPiNo(String piNo) {
		this.piNo = piNo;
	}
	public String getPiDate() {
		return piDate;
	}
	public void setPiDate(String piDate) {
		this.piDate = piDate;
	}
	public String getVdNm() {
		return vdNm;
	}
	public void setVdNm(String vdNm) {
		this.vdNm = vdNm;
	}
	public String getUserName() {
		return userName;
	}
	public void setUserName(String userName) {
		this.userName = userName;
	}
	public String getUserTelNo() {
		return UserTelNo;
	}
	public void setUserTelNo(String userTelNo) {
		UserTelNo = userTelNo;
	}
	public String getCompanyNm() {
		return companyNm;
	}
	public void setCompanyNm(String companyNm) {
		this.companyNm = companyNm;
	}
	public String getTelNo() {
		return telNo;
	}
	public void setTelNo(String telNo) {
		this.telNo = telNo;
	}
	public String getAddr1() {
		return addr1;
	}
	public void setAddr1(String addr1) {
		this.addr1 = addr1;
	}
	public String getFaxNo() {
		return faxNo;
	}
	public void setFaxNo(String faxNo) {
		this.faxNo = faxNo;
	}
	public String getAddr2() {
		return addr2;
	}
	public void setAddr2(String addr2) {
		this.addr2 = addr2;
	}
	public String getJibul() {
		return jibul;
	}
	public void setJibul(String jibul) {
		this.jibul = jibul;
	}
	public String getValidate() {
		return validate;
	}
	public void setValidate(String validate) {
		this.validate = validate;
	}
	
	// 서브1 모델
	String prodCd;
	String prodSn;
	String wtClsName;
	String dfNm;
	String dfNm1;
	String repairAmt;
	String lvlAmt;

	public String getProdCd() {
		return prodCd;
	}
	public void setProdCd(String prodCd) {
		this.prodCd = prodCd;
	}
	public String getProdSn() {
		return prodSn;
	}
	public void setProdSn(String prodSn) {
		this.prodSn = prodSn;
	}
	public String getWtClsName() {
		return wtClsName;
	}
	public void setWtClsName(String wtClsName) {
		this.wtClsName = wtClsName;
	}
	public String getDfNm() {
		return dfNm;
	}
	public void setDfNm(String dfNm) {
		this.dfNm = dfNm;
	}
	public String getDfNm1() {
		return dfNm1;
	}
	public void setDfNm1(String dfNm1) {
		this.dfNm1 = dfNm1;
	}
	public String getRepairAmt() {
		return repairAmt;
	}
	public void setRepairAmt(String repairAmt) {
		this.repairAmt = repairAmt;
	}
	public String getLvlAmt() {
		return lvlAmt;
	}
	public void setLvlAmt(String lvlAmt) {
		this.lvlAmt = lvlAmt;
	}
	public String getShipmentDate() {
		return shipmentDate;
	}
	public void setShipmentDate(String shipmentDate) {
		this.shipmentDate = shipmentDate;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public String getDestination() {
		return destination;
	}
	public void setDestination(String destination) {
		this.destination = destination;
	}
	public String getIncoNm() {
		return incoNm;
	}
	public void setIncoNm(String incoNm) {
		this.incoNm = incoNm;
	}
	public String getTransNm() {
		return transNm;
	}
	public void setTransNm(String transNm) {
		this.transNm = transNm;
	}
	public String getPacking() {
		return packing;
	}
	public void setPacking(String packing) {
		this.packing = packing;
	}
	public String getPoNo() {
		return PoNo;
	}
	public void setPoNo(String poNo) {
		PoNo = poNo;
	}
	public String getCur() {
		return cur;
	}
	public void setCur(String cur) {
		this.cur = cur;
	}
}