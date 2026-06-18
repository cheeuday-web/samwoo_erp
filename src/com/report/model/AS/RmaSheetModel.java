package com.report.model.AS;

public class RmaSheetModel {
	String sysId;
	String rmaNo;
	String county;
	String companyName;
	String addressDelivery;
	String contactPerson;
	String email;
	String telNumber;
	String repairCost;
	String cur;
	
	public String getSysId() {
		return sysId;
	}
	public void setSysId(String sysId) {
		this.sysId = sysId;
	}
	public String getRmaNo() {
		return rmaNo;
	}
	public void setRmaNo(String rmaNo) {
		this.rmaNo = rmaNo;
	}
	public String getCounty() {
		return county;
	}
	public void setCounty(String county) {
		this.county = county;
	}
	public String getCompanyName() {
		return companyName;
	}
	public void setCompanyName(String companyName) {
		this.companyName = companyName;
	}
	public String getAddressDelivery() {
		return addressDelivery;
	}
	public void setAddressDelivery(String addressDelivery) {
		this.addressDelivery = addressDelivery;
	}
	public String getContactPerson() {
		return contactPerson;
	}
	public void setContactPerson(String contactPerson) {
		this.contactPerson = contactPerson;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public String getTelNumber() {
		return telNumber;
	}
	public void setTelNumber(String telNumber) {
		this.telNumber = telNumber;
	}
	public String getCur() {
		return cur;
	}
	public void setCur(String cur) {
		this.cur = cur;
	}


	// 서브1 모델
	String prodNm;
	String prodSn;
	String wtIo;
	String osLangNm;
	String accyNm;
	String mfNm;
	String mfNm1;
	String rem;
	String rmaRcptDt;
	String defectivePart;
	String repairSolution;

	public String getProdNm() {
		return prodNm;
	}
	public void setProdNm(String prodNm) {
		this.prodNm = prodNm;
	}
	public String getProdSn() {
		return prodSn;
	}
	public void setProdSn(String prodSn) {
		this.prodSn = prodSn;
	}
	public String getWtIo() {
		return wtIo;
	}
	public void setWtIo(String wtIo) {
		this.wtIo = wtIo;
	}
	public String getOsLangNm() {
		return osLangNm;
	}
	public void setOsLangNm(String osLangNm) {
		this.osLangNm = osLangNm;
	}
	public String getAccyNm() {
		return accyNm;
	}
	public void setAccyNm(String accyNm) {
		this.accyNm = accyNm;
	}
	public String getMfNm() {
		return mfNm;
	}
	public void setMfNm(String mfNm) {
		this.mfNm = mfNm;
	}
	public String getMfNm1() {
		return mfNm1;
	}
	public void setMfNm1(String mfNm1) {
		this.mfNm1 = mfNm1;
	}
	public String getRem() {
		return rem;
	}
	public void setRem(String rem) {
		this.rem = rem;
	}
	public String getRmaRcptDt() {
		return rmaRcptDt;
	}
	public void setRmaRcptDt(String rmaRcptDt) {
		this.rmaRcptDt = rmaRcptDt;
	}
	public String getDefectivePart() {
		return defectivePart;
	}
	public void setDefectivePart(String defectivePart) {
		this.defectivePart = defectivePart;
	}
	public String getRepairSolution() {
		return repairSolution;
	}
	public void setRepairSolution(String repairSolution) {
		this.repairSolution = repairSolution;
	}
	public String getRepairCost() {
		return repairCost;
	}
	public void setRepairCost(String repairCost) {
		this.repairCost = repairCost;
	}
}