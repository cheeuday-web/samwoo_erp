package com.report.model.AS;

public class PartInvoiceModel {
	//main
	private String podNo; //POD_NO
	private String piIssuDt; //Issuing Date
	private String piIssuDtYear; //Issuing Date
	private String piIssuDtMonthEng; //Issuing Date
	private String piIssuDtDayEng; //Issuing Date
	private String vdNm; //Customer
	private String piNo; //PI No.
	private String poNo; //PO No.
	private String origin; //
	private String shipDt; //Time of Shipment
	private String dlvrNatNm; //Delivery to (1)
	private String dlvrDtlAddr1; //Delivery to (2)
	private String dlvrDtlAddr2; //Delivery to (3)
	private String incoCd; //Terms of Price
	private String reqUsrNm; //Purchaser
	private String pymtTermNm; //Terms of Payment
	private String validity; //Validity
	private String validityYear; //validity
	private String validityMonthEng; //validity
	private String validityDayEng; //validity
	private String packing; //Packing
	private String cur; //Packing
	
	//detail
	private String reqItemCd; //META Code
	private String itemCd; //Part No
	private String itemNm; //Description of Goods
	private String qty; //qty
	private String price; //price
	private String amt; //Amount
	private String total; //Total
	
	
	public String getCur() {
		return cur;
	}
	public void setCur(String cur) {
		this.cur = cur;
	}
	public String getPiIssuDtYear() {
		return piIssuDtYear;
	}
	public String getValidityYear() {
		return validityYear;
	}
	public String getValidityMonthEng() {
		return validityMonthEng;
	}
	public String getValidityDayEng() {
		return validityDayEng;
	}
	public void setPiIssuDtYear(String piIssuDtYear) {
		this.piIssuDtYear = piIssuDtYear;
	}
	public void setValidityYear(String validityYear) {
		this.validityYear = validityYear;
	}
	public void setValidityMonthEng(String validityMonthEng) {
		this.validityMonthEng = validityMonthEng;
	}
	public void setValidityDayEng(String validityDayEng) {
		this.validityDayEng = validityDayEng;
	}
	public String getPiIssuDtMonthEng() {
		return piIssuDtMonthEng;
	}
	public String getPiIssuDtDayEng() {
		return piIssuDtDayEng;
	}
	public void setPiIssuDtMonthEng(String piIssuDtMonthEng) {
		this.piIssuDtMonthEng = piIssuDtMonthEng;
	}
	public void setPiIssuDtDayEng(String piIssuDtDayEng) {
		this.piIssuDtDayEng = piIssuDtDayEng;
	}
	public String getPiIssuDt() {
		return piIssuDt;
	}
	public void setPiIssuDt(String piIssuDt) {
		this.piIssuDt = piIssuDt;
	}
	public String getPodNo() {
		return podNo;
	}
	public void setPodNo(String podNo) {
		this.podNo = podNo;
	}
	public String getVdNm() {
		return vdNm;
	}
	public String getPiNo() {
		return piNo;
	}
	public String getPoNo() {
		return poNo;
	}
	public String getOrigin() {
		return origin;
	}
	public String getShipDt() {
		return shipDt;
	}
	public String getDlvrNatNm() {
		return dlvrNatNm;
	}
	public String getDlvrDtlAddr1() {
		return dlvrDtlAddr1;
	}
	public String getDlvrDtlAddr2() {
		return dlvrDtlAddr2;
	}
	public String getIncoCd() {
		return incoCd;
	}
	public String getReqUsrNm() {
		return reqUsrNm;
	}
	public String getPymtTermNm() {
		return pymtTermNm;
	}
	public String getValidity() {
		return validity;
	}
	public String getPacking() {
		return packing;
	}
	public String getReqItemCd() {
		return reqItemCd;
	}
	public String getItemCd() {
		return itemCd;
	}
	public String getItemNm() {
		return itemNm;
	}
	public String getQty() {
		return qty;
	}
	public String getPrice() {
		return price;
	}
	public String getAmt() {
		return amt;
	}
	public void setVdNm(String vdNm) {
		this.vdNm = vdNm;
	}
	public void setPiNo(String piNo) {
		this.piNo = piNo;
	}
	public void setPoNo(String poNo) {
		this.poNo = poNo;
	}
	public void setOrigin(String origin) {
		this.origin = origin;
	}
	public void setShipDt(String shipDt) {
		this.shipDt = shipDt;
	}
	public void setDlvrNatNm(String dlvrNatNm) {
		this.dlvrNatNm = dlvrNatNm;
	}
	public void setDlvrDtlAddr1(String dlvrDtlAddr1) {
		this.dlvrDtlAddr1 = dlvrDtlAddr1;
	}
	public void setDlvrDtlAddr2(String dlvrDtlAddr2) {
		this.dlvrDtlAddr2 = dlvrDtlAddr2;
	}
	public void setIncoCd(String incoCd) {
		this.incoCd = incoCd;
	}
	public void setReqUsrNm(String reqUsrNm) {
		this.reqUsrNm = reqUsrNm;
	}
	public void setPymtTermNm(String pymtTermNm) {
		this.pymtTermNm = pymtTermNm;
	}
	public void setValidity(String validity) {
		this.validity = validity;
	}
	public void setPacking(String packing) {
		this.packing = packing;
	}
	public void setReqItemCd(String reqItemCd) {
		this.reqItemCd = reqItemCd;
	}
	public void setItemCd(String itemCd) {
		this.itemCd = itemCd;
	}
	public void setItemNm(String itemNm) {
		this.itemNm = itemNm;
	}
	public void setQty(String qty) {
		this.qty = qty;
	}
	public void setPrice(String price) {
		this.price = price;
	}
	public void setAmt(String amt) {
		this.amt = amt;
	}
	public String getTotal() {
		return total;
	}
	public void setTotal(String total) {
		this.total = total;
	}
	@Override
	public String toString() {
		return "PartInvoiceModel [podNo=" + podNo + ", piIssuDt=" + piIssuDt + ", piIssuDtYear=" + piIssuDtYear
				+ ", piIssuDtMonthEng=" + piIssuDtMonthEng + ", piIssuDtDayEng=" + piIssuDtDayEng + ", vdNm=" + vdNm
				+ ", piNo=" + piNo + ", poNo=" + poNo + ", origin=" + origin + ", shipDt=" + shipDt + ", dlvrNatNm="
				+ dlvrNatNm + ", dlvrDtlAddr1=" + dlvrDtlAddr1 + ", dlvrDtlAddr2=" + dlvrDtlAddr2 + ", incoCd=" + incoCd
				+ ", reqUsrNm=" + reqUsrNm + ", pymtTermNm=" + pymtTermNm + ", validity=" + validity + ", validityYear="
				+ validityYear + ", validityMonthEng=" + validityMonthEng + ", validityDayEng=" + validityDayEng
				+ ", packing=" + packing + ", cur=" + cur + ", reqItemCd=" + reqItemCd + ", itemCd=" + itemCd
				+ ", itemNm=" + itemNm + ", qty=" + qty + ", price=" + price + ", amt=" + amt + ", total=" + total
				+ "]";
	}
}