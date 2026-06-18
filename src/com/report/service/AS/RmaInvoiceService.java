package com.report.service.AS;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletRequest;

import com.report.model.AS.RmaInvoiceModel;
import com.util.DBClose;
import com.util.DBConnect;

public class RmaInvoiceService {	
	DBConnect dbconnect = null;
	String sql = "";

	public RmaInvoiceService() {
		dbconnect = new DBConnect();
	}
	
	public RmaInvoiceModel RmaInvoiceMainService(ServletRequest request) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		RmaInvoiceModel model = new RmaInvoiceModel();
		
		try {
			sql = "EXEC SP_WAS408_01_LIST2 '" 
					+ request.getParameter("SYS_ID") + "','"  
					+ request.getParameter("LANG_CD") + "','" 
					+ request.getParameter("COMP_CD") + "','" 
					+ request.getParameter("INV_NO") + "','" 
					+ request.getParameter("OPMAN_CODE") + "'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				model.setShipper(rs.getString("V085_BB_NM"));
				model.setShipperAddress(rs.getString("V085_BB_ADDR3"));
				model.setForAccount(rs.getString("VD_NM"));
				model.setAccountAddress(rs.getString("DLVR_VD_ADDR"));
				model.setNotifyParty(rs.getString("NOTI_VD_ADDR"));
				model.setPortLoading(rs.getString("POL"));
				model.setFinalDestination(rs.getString("POD"));
				model.setCarrier(rs.getString("TRANS_TYPE2"));
				model.setSalingAbout(rs.getString("SAIL_ON_DT"));
				model.setInvoiceNo(rs.getString("INV_NO"));
				model.setInvoiceDate(rs.getString("INV_DT"));
				model.setPiNo(rs.getString("PI_NO"));
				model.setCountryOrgin(rs.getString("ORGIN"));
//				model.setPaymentTerms(rs.getString("V085_BB_NM"));
//				model.setDeliveryTerms(rs.getString("V085_BB_NM"));
				model.setTrackingNo(rs.getString("TRACKING_NO"));
				model.setRemarks(rs.getString("REM"));
//				model.setNumberPkgs(rs.getString("V085_BB_NM"));
//				model.setDescGoods(rs.getString("V085_BB_NM"));
//				model.setBillNo(rs.getString("V085_BB_NM"));
				model.setCtn(rs.getString("CTN"));
				model.setKg(rs.getString("KG"));
			}
		} catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		
		return model;
	}
	
//	public ArrayList<RmaInvoiceModel> RmaInvoiceSubService1(ServletRequest request) {
//		Connection con = dbconnect.getConnection();
//		PreparedStatement pstmt = null;
//		ResultSet rs = null;
//
//		ArrayList<RmaInvoiceModel> alist = new ArrayList<RmaInvoiceModel>();
//		
//		try {
//			sql = "EXEC SP_WAS408_02_LIST '" 
//					+ request.getParameter("SYS_ID") + "','"  
//					+ request.getParameter("LANG_CD") + "','" 
//					+ request.getParameter("COMP_CD") + "','" 
//					+ request.getParameter("INV_NO") + "','" 
//					+ request.getParameter("OPMAN_CODE") + "'";
//			
//			System.out.println(sql); 
//			pstmt = con.prepareStatement(sql);
//			rs = pstmt.executeQuery();
//			
//			while (rs.next()) {
//				RmaInvoiceModel model = new RmaInvoiceModel();
//				model.setProdNm(rs.getString("PROD_NM"));
//				model.setProdSn(rs.getString("PROD_SN"));
//				model.setCur(rs.getString("CUR"));
//				model.setHsCode(rs.getString("HS_NAME"));
//				model.setUnitPrice(rs.getString("PRICE"));
//				model.setTotAmt(rs.getString("CI_AMOUNT"));
//				alist.add(model);
//			}
//		} catch (Exception e) {
//			System.out.println(e.getMessage());
//		} finally {
//			DBClose.close(con, pstmt, rs);
//		}
//		
//		return alist;
//	}
}