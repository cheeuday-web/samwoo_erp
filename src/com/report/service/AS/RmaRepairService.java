package com.report.service.AS;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletRequest;

import com.report.model.AS.RmaRepairModel;
import com.util.DBClose;
import com.util.DBConnect;

public class RmaRepairService {	
	DBConnect dbconnect = null;
	String sql = "";

	public RmaRepairService() {
		dbconnect = new DBConnect();
	}
	
	public RmaRepairModel RmaRepairMainService(ServletRequest request) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		RmaRepairModel model = new RmaRepairModel();
		
		try {
			sql = "EXEC SP_WAS405_01_LIST2 '" 
					+ request.getParameter("SYS_ID") + "','"  
					+ request.getParameter("LANG_CD") + "','" 
					+ request.getParameter("COMP_CD") + "','" 
					+ request.getParameter("PI_NO") + "','" 
					+ "'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				model.setSysId(rs.getString("SYS_ID"));
				model.setPiNo(rs.getString("PI_NO"));
				model.setVdNm(rs.getString("VD_NM"));
				model.setUserName(rs.getString("PI_USR_NM"));
				model.setUserTelNo(rs.getString("PI_USR_TEL_NO"));
				model.setCompanyNm(rs.getString("V085_BB_NM"));
				model.setTelNo(rs.getString("V085_BB_TEL_AS"));
				model.setAddr1(rs.getString("V085_BB_ADDR1"));
				model.setFaxNo(rs.getString("V085_BB_FAX_AS"));
				model.setAddr2(rs.getString("V085_BB_ADDR2"));
				model.setJibul(rs.getString("V088_KR01"));
				model.setValidate(rs.getString("VALIDITY"));
				
				model.setShipmentDate(rs.getString("SHIPMENT_DATE"));	
				model.setEmail(rs.getString("MNFR_EMAIL"));	
				model.setDestination(rs.getString("GRP_CD_NM"));	
				model.setIncoNm(rs.getString("INCO_NM"));	
				model.setTransNm(rs.getString("TRANS_NM"));	
				model.setPacking(rs.getString("PACKING"));		

				model.setPiNo(rs.getString("PI_NO"));	
				model.setPoNo(rs.getString("PO_ITEMS"));	
				
				model.setPiDate(rs.getString("PI_DT"));	
				model.setCur(rs.getString("CUR"));	
			}
		} catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		
		return model;
	}
	
	public ArrayList<RmaRepairModel> RmaRepairSubService1(ServletRequest request) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<RmaRepairModel> alist = new ArrayList<RmaRepairModel>();
		
		try {
			sql = "EXEC SP_WAS405_01_REPORT '" 
					+ request.getParameter("SYS_ID") + "','"  
					+ request.getParameter("LANG_CD") + "','" 
					+ request.getParameter("COMP_CD") + "','" 
					+ request.getParameter("PI_NO") + "','" 
					+ "'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				RmaRepairModel model = new RmaRepairModel();
				model.setProdCd(rs.getString("PROD_CD"));
				model.setProdSn(rs.getString("PROD_SN"));
				model.setWtClsName(rs.getString("WT_CLS_NAME"));
				model.setDfNm(rs.getString("DF_NM"));
				model.setDfNm1(rs.getString("DF_NM1"));
				model.setRepairAmt(rs.getString("REPAIR_AMT"));
				model.setLvlAmt(rs.getString("LVL_AMT"));
				alist.add(model);
			}
		} catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		
		return alist;
	}
	
	public ArrayList<RmaRepairModel> RmaRepairSubService2(ServletRequest request) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<RmaRepairModel> alist = new ArrayList<RmaRepairModel>();
		
		try {
			sql = "EXEC SP_WAS405_01_REPORT '" 
					+ request.getParameter("SYS_ID") + "','"  
					+ request.getParameter("LANG_CD") + "','" 
					+ request.getParameter("COMP_CD") + "','" 
					+ request.getParameter("PI_NO") + "','" 
					+ "'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				RmaRepairModel model = new RmaRepairModel();
				model.setProdCd(rs.getString("PROD_CD"));
				model.setProdSn(rs.getString("PROD_SN"));
				model.setWtClsName(rs.getString("WT_CLS_NAME"));
				model.setDfNm(rs.getString("DF_NM"));
				model.setDfNm1(rs.getString("DF_NM1"));
				model.setRepairAmt(rs.getString("REPAIR_AMT2"));
				model.setLvlAmt(rs.getString("LVL_AMT"));
				alist.add(model);
			}
		} catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		
		return alist;
	}
	
	public RmaRepairModel RmaRepairMainService_Multi(String sysId, String langCd, String compCd, String piNo) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		RmaRepairModel model = new RmaRepairModel();
		
		try {
			sql = "EXEC SP_WAS405_01_LIST2 '" 
					+ sysId + "','"  
					+ langCd + "','" 
					+ compCd + "','" 
					+ piNo + "','" 
					+ "'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				model.setSysId(rs.getString("SYS_ID"));
				model.setPiNo(rs.getString("PI_NO"));
				model.setVdNm(rs.getString("VD_NM"));
				model.setUserName(rs.getString("PI_USR_NM"));
				model.setUserTelNo(rs.getString("PI_USR_TEL_NO"));
				model.setCompanyNm(rs.getString("V085_BB_NM"));
				model.setTelNo(rs.getString("V085_BB_TEL_AS"));
				model.setAddr1(rs.getString("V085_BB_ADDR1"));
				model.setFaxNo(rs.getString("V085_BB_FAX_AS"));
				model.setAddr2(rs.getString("V085_BB_ADDR2"));
				model.setJibul(rs.getString("V088_KR01"));
				model.setValidate(rs.getString("VALIDITY"));
				
				model.setShipmentDate(rs.getString("SHIPMENT_DATE"));	
				model.setEmail(rs.getString("MNFR_EMAIL"));	
				model.setDestination(rs.getString("GRP_CD_NM"));	
				model.setIncoNm(rs.getString("INCO_NM"));	
				model.setTransNm(rs.getString("TRANS_NM"));	
				model.setPacking(rs.getString("PACKING"));		

				model.setPiNo(rs.getString("PI_NO"));	
				model.setPoNo(rs.getString("PO_ITEMS"));	
				
				model.setPiDate(rs.getString("PI_DT"));	
				model.setCur(rs.getString("CUR"));	
			}
		} catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(con, pstmt, rs);
		}
		
		return model;
	}
	
	public ArrayList<RmaRepairModel> RmaRepairSubService2_Multi(String sysId, String langCd, String compCd, String piNo) {
		Connection con = dbconnect.getConnection();
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<RmaRepairModel> alist = new ArrayList<RmaRepairModel>();
		
		try {
			sql = "EXEC SP_WAS405_01_REPORT '" 
					+ sysId + "','"  
					+ langCd + "','" 
					+ compCd + "','" 
					+ piNo + "','" 
					+ "'";
			
			System.out.println(sql); 
			pstmt = con.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				RmaRepairModel model = new RmaRepairModel();
				model.setProdCd(rs.getString("PROD_CD"));
				model.setProdSn(rs.getString("PROD_SN"));
				model.setWtClsName(rs.getString("WT_CLS_NAME"));
				model.setDfNm(rs.getString("DF_NM"));
				model.setDfNm1(rs.getString("DF_NM1"));
				model.setRepairAmt(rs.getString("REPAIR_AMT2"));
				model.setLvlAmt(rs.getString("LVL_AMT"));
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