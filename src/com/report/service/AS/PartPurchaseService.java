package com.report.service.AS;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletRequest;

import com.report.model.AS.PartPurchaseModel;
import com.util.DBClose;
import com.util.DBConnect;

public class PartPurchaseService {	
	DBConnect dbconnect = null;
	String sql = "";

	public PartPurchaseService() {
		dbconnect = new DBConnect();
	}
	
	public PartPurchaseModel PartPurchaseMainService(ServletRequest request) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		PartPurchaseModel model = new PartPurchaseModel();
		
		try {
			sql = "EXEC SP_WAS422_01_REPORT '" 
					+ request.getParameter("SYS_ID") + "','"  
					+ request.getParameter("COMP_CD") + "','" 
					+ request.getParameter("LANG_CD") + "','" 
					+ request.getParameter("POD_NO") + "'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				model.setPodNo(rs.getString("POD_NO"));
				model.setPoNo(rs.getString("PO_NO"));
				model.setPoDt(rs.getString("PO_DT"));
				model.setPoDtYear(rs.getString("PO_DT_YEAR"));
				model.setPoDtMonthEng(rs.getString("PO_DT_MONTH_ENG"));
				model.setPoDtDayEng(rs.getString("PO_DT_DAY_ENG"));
				model.setPymtTermNm(rs.getString("PYMT_TERM_NM"));
				model.setIncoNm(rs.getString("INCO_NM"));
				model.setReqDlvrVdNm(rs.getString("REQ_DLVR_VD_NM"));
				model.setReqDlvrDtlAddr1(rs.getString("REQ_DLVR_DTL_ADDR_1"));
				model.setReqDlvrDtlAddr2(rs.getString("REQ_DLVR_DTL_ADDR_2"));
				model.setReqDlvrDtlAddr3(rs.getString("REQ_DLVR_DTL_ADDR_3"));
				model.setReqPostNo(rs.getString("REQ_POST_NO"));
				model.setReqUsrNm(rs.getString("REQ_USR_NM"));
				model.setReqDlvrPhoneNo(rs.getString("REQ_DLVR_PHONE_NO"));
				model.setDlvrVdNm(rs.getString("DLVR_VD_NM"));
				model.setDlvrDtlAddr1(rs.getString("DLVR_DTL_ADDR_1_LOC"));
				model.setDlvrDtlAddr2(rs.getString("DLVR_DTL_ADDR_2_LOC"));
				model.setDlvrDtlAddr3(rs.getString("DLVR_DTL_ADDR_3_LOC"));
				model.setDlvrPostNo(rs.getString("DLVR_POST_NO"));
				model.setDlvrRecvNm(rs.getString("DLVR_RECV_NM"));
				model.setDlvrPhoneNo(rs.getString("DLVR_PHONE_NO"));
				model.setCur(rs.getString("CUR"));
				
				//추가됨. Bill To Infomation 란 추가됨에 따라 컬럼 추가 저장.
				model.setToUseYn(rs.getString("TO_USE_YN"));
				model.setToDlvrVdNm(rs.getString("TO_DLVR_VD_NM"));
				model.setToDlvrDtlAddr1(rs.getString("TO_DLVR_DTL_ADDR_1_LOC"));
				model.setToDlvrDtlAddr2(rs.getString("TO_DLVR_DTL_ADDR_2_LOC"));
				model.setToDlvrDtlAddr3(rs.getString("TO_DLVR_DTL_ADDR_3_LOC"));
				model.setToDlvrNatCd(rs.getString("TO_DLVR_NAT_CD"));
				model.setToDlvrNatNm(rs.getString("TO_DLVR_NAT_NM"));
				model.setToDlvrPostNo(rs.getString("TO_DLVR_POST_NO"));
				model.setToDlvrHpNo(rs.getString("TO_DLVR_HP_NO"));
				model.setToDlvrRecvNm(rs.getString("TO_DLVR_RECV_NM"));
				model.setToDlvrLocCd(rs.getString("TO_DLVR_LOC_CD"));
				model.setToDlvrLocNm(rs.getString("TO_DLVR_LOC_NM"));
				model.setToDlvrPhoneNo(rs.getString("TO_DLVR_PHONE_NO"));
				model.setToDlvrEmail(rs.getString("TO_DLVR_EMAIL"));
				
			}
		} catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		
		return model;
	}
	
	public ArrayList<PartPurchaseModel> PartPurchaseSubService1(ServletRequest request) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<PartPurchaseModel> alist = new ArrayList<PartPurchaseModel>();
		
		try {
			sql = "EXEC SP_WAS422_02_REPORT '" 
					+ request.getParameter("SYS_ID") + "','"  
					+ request.getParameter("COMP_CD") + "','" 
					+ request.getParameter("LANG_CD") + "','" 
					+ request.getParameter("POD_NO") + "'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				PartPurchaseModel model = new PartPurchaseModel();
				model.setReqItemCd(rs.getString("REQ_ITEM_CD"));
				model.setItemCd(rs.getString("ITEM_CD"));
				model.setItemNm(rs.getString("ITEM_NM"));
				model.setQty(rs.getString("QTY"));
				model.setDiscPrice(rs.getString("DISC_PRICE"));
				model.setAmt(rs.getString("AMT"));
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