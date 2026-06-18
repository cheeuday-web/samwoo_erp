package com.report.service.AS;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletRequest;

import com.report.model.AS.RmaRcptModel;
import com.util.DBClose;
import com.util.DBConnect;

public class RmaRcptService {	
	DBConnect dbconnect = null;
	String sql = "";

	public RmaRcptService() {
		dbconnect = new DBConnect();
	}
	
	public RmaRcptModel RmaRcptMainService(ServletRequest request) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		RmaRcptModel model = new RmaRcptModel();
		
		try {
			sql = "EXEC SP_WAS401_01_REPORT '" 
					+ request.getParameter("SYS_ID") + "','"  
					+ request.getParameter("LANG_CD") + "','" 
					+ request.getParameter("COMP_CD") + "','" 
					+ request.getParameter("RMA_NO") + "','" 
					+ request.getParameter("RMA_LNO") + "'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				model.setSysId(rs.getString("SYS_ID"));
				model.setRmaNo(rs.getString("RMA_NO"));
				model.setRmaLNo(rs.getString("RMA_LNO"));
				model.setProdSn(rs.getString("PROD_SN"));
				model.setAsEngiNm(rs.getString("AS_ENGI_NM"));
				model.setRecvNm(rs.getString("RECV_NM"));
				model.setCustNm(rs.getString("CUST_NM"));
				model.setUsrNm(rs.getString("USR_NM"));
				model.setTransPayNm(rs.getString("TRANS_PAY_NM"));
				model.setWtNm(rs.getString("WT_NM"));
				model.setProdNm(rs.getString("PROD_NM"));
				model.setVdNm(rs.getString("VD_NM"));
				model.setRsltAppDt(rs.getString("RSLT_APP_DT"));
				model.setDlvrPhoneNo(rs.getString("DLVR_PHONE_NO"));
				model.setDlvrHpNo(rs.getString("DLVR_HP_NO"));
				model.setDlvrAddr(rs.getString("DLVR_DTL_ADDR"));
				model.setInRem(rs.getString("IN_REM"));
				model.setLvlAmt(rs.getString("LVL_AMT"));
				model.setPartAmt(rs.getString("PART_AMT"));
				model.setTotAmt(rs.getString("TOT_AMT"));
				model.setReqAmt(rs.getString("REQ_AMT"));
				model.setSpecialLNm(rs.getString("EXCEPT_SPECIAL_NM"));
				model.setCostCd(rs.getString("COST_CD"));
				model.setCostNm(rs.getString("COST_NM"));
				model.setCostRem(rs.getString("COST_REM"));
				model.setSendNm(rs.getString("SEND_NM"));
				model.setTrackingNo(rs.getString("TRACKING_NO"));
				model.setPartUseFlag(rs.getString("PART_USE_YN"));
				model.setHandleRem(rs.getString("HANDLE_REM"));
				model.setHandleNm(rs.getString("HANDLE_NM"));
				model.setBadNm(rs.getString("BAD_NM"));
				model.setAccyNm(rs.getString("ACCY_NM")); 
				
				model.setDelayNm(rs.getString("DELAY_CD_NM"));
				model.setDelayRem(rs.getString("DELAY_REM"));				
				model.setDmdBank(rs.getString("DMD_BANK"));
				model.setDmdUsr(rs.getString("DMD_USR"));
				model.setDmdAmt(rs.getString("DMD_AMT"));
				model.setDmdDt(rs.getString("DMD_DT"));
				model.setDmdRem(rs.getString("DMD_REM"));
				model.setTaxBillFlag(rs.getString("TAX_BILL_USE"));
				model.setRsltAppDt(rs.getString("RSLT_APP_DT"));  
				model.setRmaRcptDt(rs.getString("RMA_RCPT_DT"));  
				model.setCur(rs.getString("CUR"));  
				model.setRecpNm(rs.getString("RMA_RCPT_NM"));  
			}
		} catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		
		return model;
	}
	
	public ArrayList<RmaRcptModel> RmaRcptSubService1(ServletRequest request) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<RmaRcptModel> alist = new ArrayList<RmaRcptModel>();
		
		try {
			sql = "EXEC SP_WAS401_04_LIST '" 
					+ request.getParameter("SYS_ID") + "','"  
					+ request.getParameter("LANG_CD") + "','" 
					+ request.getParameter("RMA_NO") + "','" 
					+ request.getParameter("RMA_LNO") + "'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				RmaRcptModel model = new RmaRcptModel();
				model.setSysId(rs.getString("SYS_ID"));
				model.setRmaNo(rs.getString("RMA_NO"));
				model.setRmaLNo(rs.getString("RMA_LNO"));
				model.setMfNm(rs.getString("MF_NM"));
				model.setMfNm1(rs.getString("MF_NM1"));
				model.setRem(rs.getString("REM"));
				alist.add(model);
			}
		} catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		
		return alist;
	}
	
	public ArrayList<RmaRcptModel> RmaRcptSubService2(ServletRequest request) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<RmaRcptModel> alist = new ArrayList<RmaRcptModel>();
		
		try {
			sql = "EXEC SP_WAS401_02_REPORT '" 
					+ request.getParameter("SYS_ID") + "','"  
					+ request.getParameter("LANG_CD") + "','" 
					+ request.getParameter("COMP_CD") + "','" 
					+ request.getParameter("RMA_NO") + "','" 
					+ request.getParameter("RMA_LNO") + "'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				RmaRcptModel model = new RmaRcptModel();
				model.setSysId(rs.getString("SYS_ID"));
				model.setRmaNo(rs.getString("RMA_NO"));
				model.setRmaLNo(rs.getString("RMA_LNO"));
				model.setDfNm(rs.getString("DF_NM"));
				model.setDfNm1(rs.getString("DF_NM1"));
				model.setRsltNm(rs.getString("RSLT_NM"));
				model.setItemCd(rs.getString("ITEM_CD"));
				model.setItemAmt(rs.getString("TOTAL"));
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