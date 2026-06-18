package com.report.service.AS;	

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletRequest;

import com.report.model.AS.RmaSheetModel;
import com.util.DBClose;
import com.util.DBConnect;

public class RmaSheetService {	
	DBConnect dbconnect = null;
	String sql = "";

	public RmaSheetService() {
		dbconnect = new DBConnect();
	}
	
	public RmaSheetModel RmaSheetMainService(ServletRequest request) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		RmaSheetModel model = new RmaSheetModel();
		
		try {
			sql = "EXEC SP_WAS402_01_REPORT '" 
					+ request.getParameter("SYS_ID") + "','"  
					+ request.getParameter("LANG_CD") + "','" 
					+ request.getParameter("COMP_CD") + "','" 
					+ request.getParameter("RMA_NO") + "'";
			
			System.out.println(sql);
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				model.setSysId(rs.getString("SYS_ID"));
				model.setRmaNo(rs.getString("RMA_NO"));
				model.setCounty(rs.getString("COUNTRY"));
				model.setCompanyName(rs.getString("VD_NM"));
				model.setAddressDelivery(rs.getString("DLVR_ADDR"));
				model.setContactPerson(rs.getString("USR_NM"));
				model.setEmail(rs.getString("DLVR_EMAIL"));
				model.setTelNumber(rs.getString("DLVR_PHONE_NO"));
				model.setCur(rs.getString("CUR"));
			}
		} catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		
		return model;
	}
	
	public ArrayList<RmaSheetModel> RmaSheetSubService1(ServletRequest request) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<RmaSheetModel> alist = new ArrayList<RmaSheetModel>();
		
		try {
			sql = "EXEC SP_WAS402_02_REPORT '" 
					+ request.getParameter("SYS_ID") + "','"  
					+ request.getParameter("LANG_CD") + "','" 
					+ request.getParameter("COMP_CD") + "','" 
					+ request.getParameter("RMA_NO") + "'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				RmaSheetModel model = new RmaSheetModel();
				model.setSysId(rs.getString("SYS_ID"));
				model.setRmaNo(rs.getString("RMA_NO"));
				model.setProdNm(rs.getString("PROD_NM"));
				model.setProdSn(rs.getString("PROD_SN"));
				model.setWtIo(rs.getString("WT_IO"));
				model.setOsLangNm(rs.getString("OS_LANG_NM"));
				model.setAccyNm(rs.getString("ACCY_NM"));
				model.setMfNm(rs.getString("MF_NM1"));
				model.setMfNm1(rs.getString("MF_NM1"));
				model.setRem(rs.getString("REM"));
				model.setRmaRcptDt(rs.getString("RMA_RCPT_DT"));
				model.setDefectivePart(rs.getString("DF_NM"));
				model.setRepairSolution(rs.getString("DF_NM1"));
				model.setRepairCost(rs.getString("REQ_AMT"));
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