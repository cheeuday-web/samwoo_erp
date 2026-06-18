package com.report.service.SA.WSA300;

import java.sql.Connection; 
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.report.model.SA.WSA300.WSA311Model;
import com.util.DBClose;
import com.util.DBConnect;

import lombok.extern.log4j.Log4j2;
 
@Log4j2
public class WSA311Service {
	DBConnect dbconnect = null;
	String sql = "";

	public WSA311Service() {
		dbconnect = new DBConnect();
	}
	
	public WSA311Model WSA311_01_MainService(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;
		WSA311Model model = new WSA311Model();
		
		try {
			String SUB_ASSY_FLAG = "0";
			if(request.getParameter("SUB_ASSY_FLAG") != null && request.getParameter("SUB_ASSY_FLAG").equals("true")) {
				SUB_ASSY_FLAG = "1";
			}
			
			 sql = "EXEC SP_WSA311_03_LIST"
			+ "\r\n"  + "@ORDER_NO='" 		+ (String)request.getParameter("ORDER_NO").toString().trim().replace("'", "''") + "',"    
			+ "\r\n"  + "@SUB_ASSY_FLAG='" 	+ (String)request.getParameter("SUB_ASSY_FLAG").toString().trim().replace("'", "''") + "'"  														 	   
			;
			
			log.info(sql);
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
				model.setCUSTOMER_NAME(rs.getString("PRINT_CUSTOMER_NAME"));
				model.setBUSINESS_NO(rs.getString("BUSINESS_NO"));
				model.setTRANS_DATE(rs.getString("PRINT_ORDER_DATE"));
			}
		}
		catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(conn, pstmt, rs);
		}
		return model;
	}

	public ArrayList<WSA311Model> WSA311_02_DetailList(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;
		int sumOrderQty = 0;
		long sumOrderTotal = 0;
		long sumVat= 0;
		// 
		ArrayList<WSA311Model> alist = new ArrayList<WSA311Model>();
		try {
			
			String SUB_ASSY_FLAG = "0";
			if(request.getParameter("SUB_ASSY_FLAG") != null && request.getParameter("SUB_ASSY_FLAG").equals("true")) {
				SUB_ASSY_FLAG = "1";
			}
			
			 sql = "EXEC SP_WSA311_03_LIST"
			+ "\r\n"  + "@ORDER_NO='" 		+ (String)request.getParameter("ORDER_NO").toString().trim().replace("'", "''") + "',"    
			+ "\r\n"  + "@SUB_ASSY_FLAG='" 	+ (String)request.getParameter("SUB_ASSY_FLAG").toString().trim().replace("'", "''") + "'" 															   															 	 
			;
			log.info(sql);
			
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {	
				WSA311Model model = new WSA311Model();		
				model.setITEM_CODE(rs.getString("MATERIAL_CODE"));
				model.setMATERIAL_NAME(rs.getString("MATERIAL_NAME"));
				model.setDIVIDED(rs.getString("PRINT_DIVIDED"));
				model.setORDER_QTY(rs.getInt("PRINT_ORDER_QTY"));  // 수량
				model.setORDER_PRICE(rs.getInt("PRINT_ORDER_PRICE")); // 단가
				model.setORDER_AMOUNT(rs.getLong("PRINT_ORDER_AMOUNT")); // 금액 
				model.setVAT_AMOUNT(rs.getLong("VAT_AMOUNT")); // 세액
				model.setCUSTOMER_NAME(rs.getString("PRINT_CUSTOMER_NAME"));
				model.setBUSINESS_NO(rs.getString("BUSINESS_NO"));
				model.setTRANS_DATE(rs.getString("PRINT_ORDER_DATE"));
				
				sumOrderQty += rs.getInt("PRINT_ORDER_QTY"); // 총 수량
				sumOrderTotal +=  rs.getLong("PRINT_ORDER_AMOUNT"); // 총 금액
				sumVat += rs.getInt("PRINT_VAT_AMOUNT");
			
				model.setSUM_ORDER_QTY(sumOrderQty);
				model.setSUM_ORDER_TOTAL_AMOUNT(sumOrderTotal);
				model.setVAT_AMOUNT(sumVat); // 세액
				model.setSUM(sumVat+sumOrderTotal); // 하단 합계
				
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
