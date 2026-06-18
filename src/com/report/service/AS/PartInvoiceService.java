package com.report.service.AS;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletRequest;

import com.report.model.AS.PartInvoiceModel;
import com.util.DBClose;
import com.util.DBConnect;

public class PartInvoiceService {	
	DBConnect dbconnect = null;
	String sql = "";

	public PartInvoiceService() {
		dbconnect = new DBConnect();
	}
	
	public PartInvoiceModel PartInvoiceMainService(ServletRequest request) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		PartInvoiceModel model = new PartInvoiceModel();
		
		try {
			sql = "EXEC SP_WAS422_PI_01_LIST '" 
					+ request.getParameter("SYS_ID") + "','"  
					+ request.getParameter("COMP_CD") + "','" 
					+ request.getParameter("LANG_CD") + "','" 
					+ request.getParameter("POD_NO") + "'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				model.setPodNo(rs.getString("POD_NO"));
				model.setPiIssuDt(rs.getString("PI_ISSU_DT"));
				model.setPiIssuDtYear(rs.getString("PI_ISSU_DT_YEAR"));
				model.setPiIssuDtMonthEng(rs.getString("PI_ISSU_DT_MONTH_ENG"));
				model.setPiIssuDtDayEng(rs.getString("PI_ISSU_DT_DAY_ENG"));
				model.setVdNm(rs.getString("VD_NM"));
				model.setPiNo(rs.getString("PI_NO"));
				model.setPoNo(rs.getString("PO_NO"));
				model.setOrigin(rs.getString("ORIGIN"));
				model.setShipDt(rs.getString("SHIP_DT"));
				model.setDlvrNatNm(rs.getString("DLVR_NAT_NM"));
				model.setDlvrDtlAddr1(rs.getString("DLVR_DTL_ADDR_1_LOC"));
				model.setDlvrDtlAddr2(rs.getString("DLVR_DTL_ADDR_2_LOC"));
				model.setIncoCd(rs.getString("INCO_CD"));
				model.setReqUsrNm(rs.getString("REQ_USR_NM"));
				model.setPymtTermNm(rs.getString("PYMT_TERM_NM"));
				model.setValidity(rs.getString("VALIDITY"));
				model.setValidityYear(rs.getString("VALIDITY_YEAR"));
				model.setValidityMonthEng(rs.getString("VALIDITY_MONTH_ENG"));
				model.setValidityDayEng(rs.getString("VALIDITY_DAY_ENG"));
				model.setPacking(rs.getString("PACKING"));
				model.setCur(rs.getString("CUR"));
			}
		} catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		
		return model;
	}
	
	public ArrayList<PartInvoiceModel> PartInvoiceSubService1(ServletRequest request) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<PartInvoiceModel> alist = new ArrayList<PartInvoiceModel>();
		
		try {
			sql = "EXEC SP_WAS422_PI_02_LIST '" 
					+ request.getParameter("SYS_ID") + "','"  
					+ request.getParameter("COMP_CD") + "','" 
					+ request.getParameter("LANG_CD") + "','" 
					+ request.getParameter("POD_NO") + "'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				PartInvoiceModel model = new PartInvoiceModel();
				model.setReqItemCd(rs.getString("REQ_ITEM_CD"));
				model.setItemCd(rs.getString("ITEM_CD"));
				model.setItemNm(rs.getString("ITEM_NM"));
				model.setQty(rs.getString("QTY"));
				model.setPrice(rs.getString("PRICE"));
				model.setAmt(rs.getString("AMT"));
				model.setTotal(rs.getString("TOTAL"));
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