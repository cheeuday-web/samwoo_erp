package com.report.service.SA.WSA510;

import java.sql.Connection; 
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.report.model.SA.WSA510.WSA519Model;
import com.util.DBClose;
import com.util.DBConnect;

import lombok.extern.log4j.Log4j2;
 
@Log4j2
public class WSA519Service {
	DBConnect dbconnect = null;
	String sql = "";

	public WSA519Service() {
		dbconnect = new DBConnect();
	}
	
	public WSA519Model WSA519_01_MainService(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;
		WSA519Model model = new WSA519Model();
		
		try {
		
			sql = "EXEC SP_WSA519_01_LIST"
					+ "\r\n"  + "@PLANT_CODe='" 		+ (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''") + "',"    
					+ "\r\n"  + "@FROM_DATE='" 		+ (String)request.getParameter("FROM_DATE").toString().trim().replace("'", "''") + "',"    
					+ "\r\n"  + "@TO_DATE='" 		+ (String)request.getParameter("TO_DATE").toString().trim().replace("'", "''") + "',"    
					+ "\r\n"  + "@CUSTOMER_CODE='" + (String)request.getParameter("CUSTOMER_CODE").toString().trim().replace("'", "''") + "'"
	;
			log.info(sql);
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
	//			model.setTAXBILL_NO(rs.getString("TAXBILL_NO"));
				model.setCUSTOMER_NAME(rs.getString("CUSTOMER_NAME"));
				model.setBUSINESS_NO(rs.getString("BUSINESS_NO"));
				model.setPRESIDENT_NAME(rs.getString("PRESIDENT_NAME"));
				model.setBUSINESS_STATUS_1(rs.getString("BUSINESS_STATUS_1"));
				model.setBUSINESS_ITEM_1(rs.getString("BUSINESS_ITEM_1"));
				model.setADDRESS(rs.getString("ADDRESS"));
				model.setTELEPHONE_NO(rs.getString("TELEPHONE_NO"));
				model.setFACSIMILE_NO(rs.getString("FACSIMILE_NO"));

				model.setCUSTOMER_CODE(rs.getString("CUSTOMER_CODE"));
				model.setITEM_CODE(rs.getString("ITEM_CODE"));
				model.setITEM_NAME(rs.getString("ITEM_NAME"));
				model.setUPRICE(rs.getInt("UPRICE"));
				model.setQTY(rs.getInt("QTY"));
				model.setTRDATE(rs.getString("TRDATE"));
				model.setGUBUN(rs.getString("GUBUN"));
				model.setMAECHUL(rs.getInt("MAECHUL"));
				model.setIPGEUM(rs.getInt("IPGEUM"));
				model.setAMT(rs.getInt("AMT"));
				model.setAMT(rs.getInt("BALANCE"));
			
				model.setREMARK(rs.getString("REMARK"));

				model.setTRYM(rs.getString("TRYM"));
			
			}
		}
		catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(conn, pstmt, rs);
		}
		return model;
	}

	public ArrayList<WSA519Model> WSA519_02_MainService(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		
		ArrayList<WSA519Model> alist = new ArrayList<WSA519Model>();
		try {
			
			sql = "EXEC SP_WSA519_01_LIST"
					+ "\r\n"  + "@PLANT_CODe='" 		+ (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''") + "',"    
					+ "\r\n"  + "@FROM_DATE='" 		+ (String)request.getParameter("FROM_DATE").toString().trim().replace("'", "''") + "',"    
					+ "\r\n"  + "@TO_DATE='" 		+ (String)request.getParameter("TO_DATE").toString().trim().replace("'", "''") + "',"    
					+ "\r\n"  + "@CUSTOMER_CODE='" + (String)request.getParameter("CUSTOMER_CODE").toString().trim().replace("'", "''") + "'"
	;
			log.info(sql);
			
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {	
				WSA519Model model = new WSA519Model();		
		//		model.setTAXBILL_NO(rs.getString("TAXBILL_NO"));
				model.setCUSTOMER_NAME(rs.getString("CUSTOMER_NAME"));
				model.setBUSINESS_NO(rs.getString("BUSINESS_NO"));
				model.setPRESIDENT_NAME(rs.getString("PRESIDENT_NAME"));
				model.setBUSINESS_STATUS_1(rs.getString("BUSINESS_STATUS_1"));
				model.setBUSINESS_ITEM_1(rs.getString("BUSINESS_ITEM_1"));
				model.setADDRESS(rs.getString("ADDRESS"));
				model.setTELEPHONE_NO(rs.getString("TELEPHONE_NO"));
				model.setFACSIMILE_NO(rs.getString("FACSIMILE_NO"));

				model.setCUSTOMER_CODE(rs.getString("CUSTOMER_CODE"));
				model.setITEM_CODE(rs.getString("ITEM_CODE"));
				model.setITEM_NAME(rs.getString("ITEM_NAME"));
				model.setUPRICE(rs.getInt("UPRICE"));
				model.setQTY(rs.getInt("QTY"));
				model.setTRDATE(rs.getString("TRDATE"));
				model.setGUBUN(rs.getString("GUBUN"));
				model.setMAECHUL(rs.getInt("MAECHUL"));
				model.setIPGEUM(rs.getInt("IPGEUM"));
				model.setAMT(rs.getInt("AMT"));
				model.setBALANCE(rs.getInt("BALANCE"));
				
				model.setREMARK(rs.getString("REMARK"));

				model.setTRYM(rs.getString("TRYM"));
				
				alist.add(model);
			}
		}
		catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(conn, pstmt, rs);
		}
		
		return alist;
	}
	
}
