package com.report.service.SA.WSA500;

import java.sql.Connection; 
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.report.model.SA.WSA500.WSA501Model;
import com.util.DBClose;
import com.util.DBConnect;

import lombok.extern.log4j.Log4j2;
 
@Log4j2
public class WSA501Service {
	DBConnect dbconnect = null;
	String sql = "";

	public WSA501Service() {
		dbconnect = new DBConnect();
	}
	
	public WSA501Model WSA501_01_MainService(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;
		WSA501Model model = new WSA501Model();
		try {
			
			sql = "EXEC SP_WSA501_01_LIST" 
			+ "\r\n"  + "@TAXBILL_NO='"   + (String)request.getParameter("TAXBILL_NO").toString().trim().replace("'", "''") 		+ "'" 	  
			;
			
			log.info(sql);
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				model.setCUSTOMER_NAME(rs.getString("CUSTOMER_NAME"));
				model.setBUSINESS_ITEM(rs.getString("BUSINESS_ITEM_1"));
				model.setBUSINESS_STATUS(rs.getString("BUSINESS_STATUS_1"));
				model.setBUSINESS_NO(rs.getString("BUSINESS_NO"));
				model.setADDRESS(rs.getString("ADDRESS"));
				model.setPRESIDENT_NAME(rs.getString("PRESIDENT_NAME"));
				model.setTAXBILL_NO(rs.getString("TAXBILL_NO"));
				model.setISSUE_DATE(rs.getString("ISSUE_DATE"));
//				model.setBIGO1(rs.getString("BIGO1"));  
				model.setCOUNT(11-(int)(Math.log10( rs.getInt("ISSUE_AMOUNT"))+1));
				model.setISSUE_AMOUNT(String.format("%11s",rs.getInt("ISSUE_AMOUNT")).replace(" ", " "));
				model.setADD_AMOUNT(String.format("%10s",rs.getInt("ADD_AMOUNT")).replace(" ", " "));
				model.setTOTAL_AMOUNT(rs.getInt("TOTAL_AMOUNT"));
				
				model.setBUSINESS_NO_2(rs.getString("BUSINESS_NO_2"));	 		//사업자 번호
				model.setPRESIDENT_NAME_2(rs.getString("PRESIDENT_NAME_2")); 	//대표자
				model.setADDRESS_2(rs.getString("ADDRESS_2")); 					//주소
				model.setBUSINESS_STATUS_2(rs.getString("BUSINESS_STATUS_2"));  //업태
				model.setBUSINESS_ITEM_2(rs.getString("BUSINESS_ITEM_2")); 		//종목
				model.setCUSTOMER_NAME_2(rs.getString("CUSTOMER_NAME_2"));		//법인명
				


			}
		}
		catch (Exception e) {
			System.out.println(e.getMessage());
			
		} finally {
			DBClose.close(conn, pstmt, rs);
		}
		return model;
	}

	public ArrayList<WSA501Model> WSA501_02_DetailList(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;

		ArrayList<WSA501Model> alist = new ArrayList<WSA501Model>();

		
		try {
			
			sql = "EXEC SP_WSA501_03_LIST"
			+ "\r\n"  + "@TAXBILL_NO='"   + (String)request.getParameter("TAXBILL_NO").toString().trim().replace("'", "''") 		+ "'" 	  
			;
			log.info(sql);
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			
			while (rs.next()) {	
				WSA501Model model = new WSA501Model();		
				
				model.setITEM_NAME(rs.getString("ITEM_NAME"));
				model.setITEM_SPEC(rs.getString("ITEM_SPEC"));
				model.setSALES_QTY(rs.getInt("SALES_QTY"));
				model.setSALES_UNIT_UPRICE(rs.getInt("SALES_UNIT_UPRICE"));
				model.setSALES_SUP_AMOUNT(rs.getInt("SALES_SUP_AMOUNT"));
				model.setSALES_VAT_AMOUNT(rs.getInt("SALES_VAT_AMOUNT"));
				model.setBIGO(rs.getString("BIGO"));
				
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
