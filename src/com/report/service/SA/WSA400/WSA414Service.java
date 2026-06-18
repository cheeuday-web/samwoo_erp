package com.report.service.SA.WSA400;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;

import javax.servlet.ServletContext;
import javax.servlet.ServletRequest;

import com.report.model.SA.WSA400.WSA414Model;
import com.util.DBClose;
import com.util.DBConnect;

import lombok.extern.log4j.Log4j2;
 
@Log4j2
public class WSA414Service {
	DBConnect dbconnect = null;
	String sql = "";

	public WSA414Service() {
		dbconnect = new DBConnect();
	}
	
	public WSA414Model WSA414_01_MainService(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;
		WSA414Model model = new WSA414Model();
		
		try {
			sql = "EXEC SP_WSA404_03_LIST"
			+ "\r\n"  + "@FACTORY_CODE='" 			+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@SHIPPING_DATE_FROM='" 	+ (String)request.getParameter("SHIPPING_DATE_FROM").toString().trim().replace("'", "''") 	+ "',"   
			+ "\r\n"  + "@SHIPPING_DATE_TO='" 		+ (String)request.getParameter("SHIPPING_DATE_TO").toString().trim().replace("'", "''") 	+ "',"   
			+ "\r\n"  + "@DELIVERY_DATE_FROM='" 	+ (String)request.getParameter("DELIVERY_DATE_FROM").toString().trim().replace("'", "''") 	+ "',"   
			+ "\r\n"  + "@DELIVERY_DATE_TO='" 		+ (String)request.getParameter("DELIVERY_DATE_TO").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@ORDER_NO='" 				+ (String)request.getParameter("ORDER_NO").toString().trim().replace("'", "''") 			+ "',"   
			+ "\r\n"  + "@SHIPPING_NO='" 			+ (String)request.getParameter("SHIPPING_NO").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@SEARCH_CUST_NAME='" 		+ (String)request.getParameter("SEARCH_CUST_NAME").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@SEARCH_MAT_NAME='" 		+ (String)request.getParameter("SEARCH_MAT_NAME").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@ORDER_GUBUN1='" 			+ (String)request.getParameter("ORDER_GUBUN1").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@ORDER_GUBUN2='" 			+ (String)request.getParameter("ORDER_GUBUN2").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@ORDER_GUBUN3='" 			+ (String)request.getParameter("ORDER_GUBUN3").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@ORDER_GBN='" 				+ (String)request.getParameter("ORDER_GBN").toString().trim().replace("'", "''") 			+ "',"
			+ "\r\n"  + "@PLANT_CODE='" 			+ (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@SEARCH_NAME='" 			+ (String)request.getParameter("SEARCH_NAME").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@DELIVERY_WAY='" 			+ (String)request.getParameter("DELIVERY_WAY").toString().trim().replace("'", "''") 		+ "',"
			+ "\r\n"  + "@SERIAL_NO='" 				+ (String)request.getParameter("SERIAL_NO").toString().trim().replace("'", "''") 			+ "',"
			+ "\r\n"  + "@SALE_MAN_CODE='" 			+ (String)request.getParameter("SALE_MAN_CODE").toString().trim().replace("'", "''") 		+ "'" 
			;
			

			
			log.info(sql);
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			while (rs.next()) {
//				model.setCUSTOMER_NAME(rs.getString("M_CUSTOMER_NAME"));
				model.setBUSINESS_NO(rs.getString("BUSINESS_NO"));
//				model.setTRANS_DATE(rs.getString("PRINT_ORDER_DATE"));
			}
		}
		catch (Exception e) {
			System.out.println(e.getMessage());
		} finally {
			DBClose.close(conn, pstmt, rs);
		}
		return model;
	}

	public ArrayList<WSA414Model> WSA415_02_DetailList(ServletRequest request, ServletContext sc) {
		Connection conn = dbconnect.getConnection2(sc);
		PreparedStatement pstmt = null;
		ResultSet rs = null;
		// 
		int sumShippingQty = 0;
		int sumShippingTotal = 0;
		int sumTax= 0;
		// 
		ArrayList<WSA414Model> alist = new ArrayList<WSA414Model>();
		try {
			sql = "EXEC SP_WSA404_03_LIST"
			+ "\r\n"  + "@FACTORY_CODE='" 			+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@SHIPPING_DATE_FROM='" 	+ (String)request.getParameter("SHIPPING_DATE_FROM").toString().trim().replace("'", "''") 	+ "',"   
			+ "\r\n"  + "@SHIPPING_DATE_TO='" 		+ (String)request.getParameter("SHIPPING_DATE_TO").toString().trim().replace("'", "''") 	+ "',"   
			+ "\r\n"  + "@DELIVERY_DATE_FROM='" 	+ (String)request.getParameter("DELIVERY_DATE_FROM").toString().trim().replace("'", "''") 	+ "',"   
			+ "\r\n"  + "@DELIVERY_DATE_TO='" 		+ (String)request.getParameter("DELIVERY_DATE_TO").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@ORDER_NO='" 				+ (String)request.getParameter("ORDER_NO").toString().trim().replace("'", "''") 			+ "',"   
			+ "\r\n"  + "@SHIPPING_NO='" 			+ (String)request.getParameter("SHIPPING_NO").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@SEARCH_CUST_NAME='" 		+ (String)request.getParameter("SEARCH_CUST_NAME").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@SEARCH_MAT_NAME='" 		+ (String)request.getParameter("SEARCH_MAT_NAME").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@ORDER_GUBUN1='" 			+ (String)request.getParameter("ORDER_GUBUN1").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@ORDER_GUBUN2='" 			+ (String)request.getParameter("ORDER_GUBUN2").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@ORDER_GUBUN3='" 			+ (String)request.getParameter("ORDER_GUBUN3").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@ORDER_GBN='" 				+ (String)request.getParameter("ORDER_GBN").toString().trim().replace("'", "''") 			+ "',"
			+ "\r\n"  + "@PLANT_CODE='" 			+ (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@SEARCH_NAME='" 			+ (String)request.getParameter("SEARCH_NAME").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@DELIVERY_WAY='" 			+ (String)request.getParameter("DELIVERY_WAY").toString().trim().replace("'", "''") 		+ "',"
			+ "\r\n"  + "@SERIAL_NO='" 				+ (String)request.getParameter("SERIAL_NO").toString().trim().replace("'", "''") 			+ "',"
			+ "\r\n"  + "@SALE_MAN_CODE='" 			+ (String)request.getParameter("SALE_MAN_CODE").toString().trim().replace("'", "''") 		+ "'" 
			;
			log.info(sql);
			
			pstmt = conn.prepareStatement(sql);
			rs = pstmt.executeQuery();
			
			
			while (rs.next()) {	
				WSA414Model model = new WSA414Model();		
				
//				model.setITEM_CODE(rs.getString("MATERIAL_CODE"));
				model.setMATERIAL_NAME(rs.getString("MATERIAL_NAME"));
				model.setDIVIDED(rs.getString("PRINT_DIVIDED"));
//				model.setSHIPPING_QTY(rs.getInt("PRINT_SHIPPING_QTY"));  // 수량
//				model.setSHIPPING_UPRICE(rs.getInt("PRINT_SHIPPING_UPRICE")); // 단가
//				model.setSHIPPING_AMOUNT(rs.getInt("PRINT_SHIPPING_AMOUNT")); // 금액 
//				model.setSHIPPING_TOTAL_AMOUNT(rs.getInt("PRINT_SHIPPING_TOTAL_AMOUNT")); // 총금액
				
				sumShippingQty += rs.getInt("PRINT_SHIPPING_QTY"); // 총 수량
				sumShippingTotal +=  rs.getInt("PRINT_SHIPPING_AMOUNT"); // 총 금액
				sumTax += rs.getInt("PRINT_SHIPPING_TAX_AMOUNT");
				
				
				model.setSUM_SHIPPING_QTY(sumShippingQty);
				model.setSUM_SHIPPING_TOTAL_AMOUNT(sumShippingTotal);
				model.setSHIPPING_TAX_AMOUNT(sumTax); // 세액
				model.setSUM(sumTax+sumShippingTotal); // 하단 합계
				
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
