package com.report.service.SRM;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.report.model.SRM.SrmDealModel;
import com.util.DBClose;
import com.util.DBConnect;

public class SrmDealService {	
	DBConnect dbconnect = null;
	String sql = "";

	public SrmDealService() {
		dbconnect = new DBConnect();
	}
	
	public SrmDealModel SrmDealMainService(ServletRequest request, ServletContext sc) {
		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		SrmDealModel model = new SrmDealModel();
		
		try {
			sql = "EXEC SP_WMA305_01_LIST '" 
					+ request.getParameter("SYS_ID") + "','"  
					+ request.getParameter("COMP_CD") + "','" 
					+ request.getParameter("LANG_CD") + "','" 
					+ "19000101" + "','" 
					+ "25001231" + "','"
					+ "" + "','" 
					+ "" + "','" 
					+ "" + "','" 
					+ request.getParameter("AR_NO") + "'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				model.setSysId(rs.getString("SYS_ID"));
				model.setCompCd(rs.getString("COMP_CD"));
				model.setArNo(rs.getString("AR_NO"));
				model.setBizRegNo(rs.getString("BIZ_REG_NO"));
				model.setVdNm(rs.getString("VD_NM"));
				model.setReqNm(rs.getString("REP_NM"));
				model.setPostNo(rs.getString("POST_NO"));
				model.setDtlAddr1(rs.getString("DTL_ADDR_1"));
				model.setDtlAdd2(rs.getString("DTL_ADDR_2")); 
				model.setBos(rs.getString("BOS"));
				model.setTob(rs.getString("TOB"));
				model.setPhoneNo(rs.getString("PHONE_NO"));
				model.setFaxNo(rs.getString("FAX_NO"));
				model.setVdCd(rs.getString("SAP_VD_CD"));
				model.setArDate(rs.getString("AR_DATE"));
				model.setCur(rs.getString("CUR"));

				model.setOrgNm(rs.getString("NAME"));
				model.setOrgBusNo(rs.getString("BUS_NO"));
				model.setOrgRepNm(rs.getString("ORG_REP_NM"));
				model.setOrgRepAddr(rs.getString("ORG_REP_ADDRESS"));
				model.setOrgRepBos(rs.getString("ORG_REP_BOS"));
				model.setOrgRepTob(rs.getString("ORG_REP_TOB"));
				model.setOrgRepTel(rs.getString("ORG_REP_TEL"));
				model.setOrgRepFax(rs.getString("ORG_REP_FAX"));
			}
		} catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		
		return model;
	}
	
	public ArrayList<SrmDealModel> SrmDealSubService1(ServletRequest request, ServletContext sc) {
		Connection con = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<SrmDealModel> alist = new ArrayList<SrmDealModel>();
		
		try {
			sql = "EXEC SP_WMA305_01_REPORT '" 
					+ request.getParameter("SYS_ID") + "','"  
					+ request.getParameter("COMP_CD") + "','" 
					+ request.getParameter("LANG_CD") + "','" 
					+ request.getParameter("AR_NO") + "','" 
					+ request.getParameter("LIST") + "'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				SrmDealModel model = new SrmDealModel();
				model.setSapPoNo(rs.getString("SAP_PO_NO"));
				model.setSapPoLNo(rs.getString("SAP_PO_LNO"));
				model.setCodeNo(rs.getString("CODE_NO"));
				model.setItemNm(rs.getString("ITEM_NM"));
				model.setSpec(rs.getString("SPEC"));
				model.setReqArQty(rs.getString("REQ_AR_QTY"));
				model.setItemPrice(rs.getString("ITEM_PRICE"));
				model.setReqItemAmt(rs.getString("REQ_ITEM_AMT"));
				model.setRdDate(rs.getString("RD_DATE"));

				model.setEmatn(rs.getString("EMATN"));
				model.setUnitCd(rs.getString("UNIT_CD"));

				model.setIdnlfFalg(rs.getString("IDNLF_VIEW_FLAG"));

				model.setEknam(rs.getString("EKNAM"));
				model.setAfnam(rs.getString("AFNAM"));
				model.setKnttp(rs.getString("KNTTP"));
				model.setLgort(rs.getString("LGORT"));
				
				alist.add(model);
			}
		} catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		
		return alist;
	}
}