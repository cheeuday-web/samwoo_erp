/***************************************************************************
 * 프로그램명 : 영업관리>영업기준정보>거래처품목 매칭등록�
 * 파  일  명 : jvWSA311_01_IUD.java
 * 작  성  자 : 최종윤
 * 작  성  일 : 2018.1.3
 * 수정이력 
 *    1. 2018.1.3
 *       - 수정자   : 최종윤
 *       - 수정내역 : 

* 설      명 : 수주메인테이블  저장하는 SP 실행
 ***************************************************************************/
package com.SA.WSA300;

import java.io.IOException; 
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/SA/WSA300/jvWSA311_01_IUD")
public class jvWSA311_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

		String strMsg			=	"";
		String systemMsg		=	"";
		String strSuccess		=	"true";

		JSONObject returnObject = new JSONObject(); // 리턴
		
		try {
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), 		//JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.
			
			
			
			String SHIPMENT_DATE = "";
			if (request.getParameter("SHIPMENT_DATE") != null) {
				SHIPMENT_DATE = (String)request.getParameter("SHIPMENT_DATE").toString().trim().replace("-", ""); 
			} 
			String SHIPPING_PLAN_DATE = "";
			if (request.getParameter("SHIPPING_PLAN_DATE") != null) {
				SHIPPING_PLAN_DATE = (String)request.getParameter("SHIPPING_PLAN_DATE").toString().trim().replace("-", ""); 
			} 
			String DEPT_CODE = "";
			if (request.getParameter("DEPT_CODE") != null) {
				DEPT_CODE = (String)request.getParameter("DEPT_CODE").toString().trim().replace("-", ""); 
			}
			String M_SALE_CHARGE_DEPT = "";
			if (request.getParameter("M_SALE_CHARGE_DEPT") != null) {
				M_SALE_CHARGE_DEPT = (String)request.getParameter("M_SALE_CHARGE_DEPT").toString().trim().replace("-", "");
			}

			//메인테이블 저장
			String sql  = "EXEC SP_WSA311_02_IUD " 
			+ "\r\n"  + " @FACTORY_CODE = '"  		+ (String)request.getParameter("FACTORY_CODE") 													+ "'"	
			+ "\r\n"  + ",@ORDER_NO =  '" 			+ (String)request.getParameter("M_ORDER_NO").toString().trim().replace("'", "''")	 			+ "'"	
			+ "\r\n"  + ",@ORDER_HISTNO = 1"	
			+ "\r\n"  + ",@ORDER_GBN =  '" 			+ (String)request.getParameter("M_ORDER_GBN").toString().trim().replace("'", "''")	 			+ "'"	
			+ "\r\n"  + ",@SHIP_GBN =  '" 			+ (String)request.getParameter("M_SHIP_GBN").toString().trim().replace("'", "''")	 			+ "'"	
			+ "\r\n"  + ",@RECEIVE_TYPE =  ''" 	//@RECEIVE_TYPE
			+ "\r\n"  + ",@ESTIMATE_NO =  ''"	//@ESTIMATE_NO
			+ "\r\n"  + ",@ESTIMATE_HISTNO =  1"		//@ESTIMATE_HISTNO
			+ "\r\n"  + ",@CUST_ORDER_NO =  '" 		+ (String)request.getParameter("M_CUST_ORDER_NO").toString().trim().replace("'", "''")	 		+ "'"	
			+ "\r\n"  + ",@PO_DATE =  '" 			+ (String)request.getParameter("PO_DATE").toString().trim().replace("-", "")			 		+ "'"	
			+ "\r\n"  + ",@ORDER_DATE =  '" 		+ (String)request.getParameter("M_ORDER_DATE").toString().trim().replace("-", "")	 			+ "'"	
			+ "\r\n"  + ",@VAT_TYPE = '" 			+ (String)request.getParameter("M_VAT_GBN").toString().trim().replace("'", "''")	 			+ "'"	
			+ "\r\n"  + ",@VAT_INC_FLAG =  '" 		+ (String)request.getParameter("M_VAT_INC_FLAG").toString().trim().replace("'", "''")	 		+ "'"	
			+ "\r\n"  + ",@VAT_FLAG =  '" 			+ (String)request.getParameter("M_VAT_FLAG").toString().trim().replace("'", "''")	 			+ "'"	
			+ "\r\n"  + ",@CUSTOMER_CODE =  '" 		+ (String)request.getParameter("M_CUSTOMER_CODE").toString().trim().replace("'", "''")	 		+ "'"
			+ "\r\n"  + ",@DELIVERY_CUSTOMER_CODE =  '" 	+ (String)request.getParameter("M_DEL_CUST_CODE").toString().trim().replace("'", "''")	+ "'"
			+ "\r\n"  + ",@OUTPUT_CUST_CODE =  '"	 + (String)request.getParameter("M_OUTPUT_CUST_CODE").toString().trim().replace("'", "''")	 	+ "'"
			+ "\r\n"  + ",@SALES_CUSTOMER_CODE =  '" 		+ (String)request.getParameter("M_SAL_CUST_CODE").toString().trim().replace("'", "''")	+ "'"		  				
			+ "\r\n"  + ",@CURRENCY_CODE =  '" 		+ (String)request.getParameter("CURRENCY_CODE").toString().trim().replace("'", "''")	 		+ "'"	
			+ "\r\n"  + ",@CURRENCY_RATE =  0" //+ request.getParameter("CURRENCY_RATE").replace(",", "")	
			
			+ "\r\n"  + ",@ORDER_AMOUNT =  " 		+ request.getParameter("M_ORDER_AMOUNT").replace(",", "")	
			+ "\r\n"  + ",@ORDER_FOR_AMOUNT =  0" //+ request.getParameter("M_ORDER_FOR_AMOUNT")	
			+ "\r\n"  + ",@VAT_AMOUNT =  " 			+ request.getParameter("M_VAT_AMOUNT").replace(",", "")	
			+ "\r\n"  + ",@TOTAL_AMOUNT =  " 		+ request.getParameter("M_TOTAL_AMOUNT").replace(",", "")	
			+ "\r\n"  + ",@ORDER_STATUS =  '0'"	//ORDER_STATUS 수주진행상태
			+ "\r\n"  + ",@APP_METHOD =  ''"	//APP_METHOD 결제방식
			+ "\r\n"  + ",@SALE_CHARGE =  '" 		+ (String)request.getParameter("M_SALE_CHARGE").toString().trim().replace("'", "''")	 		+ "'"	
			+ "\r\n"  + ",@DEPT_CODE =  '" 			+ M_SALE_CHARGE_DEPT	 																					+ "'"
			+ "\r\n"  + ",@DELIVERY_LOCATE =  ''"	//DELIVERY_LOCATE 
			+ "\r\n"  + ",@APPROVE_FLAG =  '0'"	//APPROVE_FLAG 
			+ "\r\n"  + ",@CLOSE_FLAG =  '0'"	//CLOSE_FLAG 
			+ "\r\n"  + ",@PROD_REQ_FLAG =  '0'"	//PROD_REQ_FLAG
			+ "\r\n"  + ",@LAST_FLAG =  '0'"	//LAST_FLAG 
			+ "\r\n"  + ",@CANCEL_FLAG =  '0'"	//CANCLE_FLAG 
			+ "\r\n"  + ",@CANCEL_DATE =  ''"	//CANCEL_DATE 
			+ "\r\n"  + ",@CANCEL_MEMO =  ''"	//CANCEL_MEMO 
			+ "\r\n"  + ",@CANCEL_CHARGE =  ''"	//CANCEL_CHARGE 
			+ "\r\n"  + ",@CANCEL_REG_TIME =  ''"	//CANCEL_REG_TIME 
			+ "\r\n"  + ",@BIGO =  '"				+ (String)request.getParameter("M_BIGO").toString().trim().replace("'", "''")	 			+ "'"	
			+ "\r\n"  + ",@CUST_CHARGE_NAME =  '" 	+ (String)request.getParameter("M_CUST_CHARGE_NAME").toString().trim().replace("'", "''")	+ "'"	
			+ "\r\n"  + ",@CUST_CHARGE_TEL_NO =  '" + (String)request.getParameter("M_CUST_CHARGE_TEL_NO").toString().trim().replace("'", "''")	+ "'"	
			+ "\r\n"  + ",@CUST_CHARGE_MP_NO =  '" 	+ (String)request.getParameter("M_CUST_CHARGE_MP_NO").toString().trim().replace("'", "''")	+ "'"
			+ "\r\n"  + ",@CUST_CHARGE_EMAIL =  ''" //+ (String)request.getParameter("M_CUST_CHARGE_EMAIL").toString().trim().replace("'", "''")	+ "'"	
			+ "\r\n"  + ",@CUST_CHARGE_MEMO =  '" 	+ (String)request.getParameter("M_CUST_CHARGE_MEMO").toString().trim().replace("'", "''")	+ "'"	
	  		+ "\r\n"  + ",@DELIVERY_DATE =  '" 		+ (String)request.getParameter("M_DELIVERY_DATE").toString().trim().replace("-", "")	 	+ "'"	
	  		+ "\r\n"  + ",@PLANT_CODE =  '" 		+ (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''")	 		+ "'"	
	  		+ "\r\n"  + ",@ORDER_FILE_TYPE =  '" 	+ (String)request.getParameter("ORDER_FILE_TYPE").toString().trim().replace("'", "''")	 	+ "'"	
	  		+ "\r\n"  + ",@ORDER_GUBUN1 =  '" 		+ (String)request.getParameter("ORDER_GUBUN1").toString().trim().replace("'", "''")	 		+ "'"	
	  		+ "\r\n"  + ",@ORDER_GUBUN2 =  '" 		+ (String)request.getParameter("ORDER_GUBUN2").toString().trim().replace("'", "''")	 		+ "'"	
	  		+ "\r\n"  + ",@ORDER_GUBUN3 =  '" 		+ (String)request.getParameter("ORDER_GUBUN3").toString().trim().replace("'", "''")		 	+ "'"	
	  		+ "\r\n"  + ",@SHIPMENT_DATE =  '" 		+ SHIPMENT_DATE	 																			+ "'"	
	  		+ "\r\n"  + ",@SHIPPING_PLAN_DATE =  '" + SHIPPING_PLAN_DATE	 																	+ "'"	
			+ "\r\n"  + ",@CUST_ITEM_CODE =  '" 	+ (String)request.getParameter("CUST_ITEM_CODE").toString().trim().replace("'", "''")	 	+ "'"		  		  		
			+ "\r\n"  + ",@OPMAN_CODE =  '" 		+ (String)request.getParameter("OPMAN_CODE").toString().trim().replace("'", "''")	 		+ "'"		  		  		
			+ "\r\n"  + ",@IRU = '" 				+ (String)request.getParameter("IUD")														+ "'"
			;
					
			
			log.info(sql);

			stmt = conn.prepareStatement(sql);
			stmt.executeUpdate();

		} catch (Exception e) {
//			throw new ServletException(e);

			try {if(conn != null){conn.rollback();}} 
			catch (Exception exConn) {}
			
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}
			
			strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			
		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(stmtRead != null){stmtRead.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}

		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}
