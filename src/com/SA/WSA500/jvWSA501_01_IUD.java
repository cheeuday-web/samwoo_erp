/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>세금계산서발행
 * 파  일  명 : jvWSA501_01_IUD.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.02.26
 * 수정이력 
 *    1. 2019.02.26
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 세금계산서발행을 저장하는 SP 실행
 ***************************************************************************/
package com.SA.WSA500;

import java.io.IOException; 
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
import java.util.Iterator;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/SA/WSA500/jvWSA501_01_IUD")
public class jvWSA501_01_IUD extends HttpServlet {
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
			
			conn.setAutoCommit(false); 
			
			if (request.getParameter("TSA501VO") != null) {

				String TSA501VO = (String) request.getParameter("TSA501VO");

				JSONParser parser = new JSONParser();
				Object object = parser.parse(TSA501VO);
				JSONObject jsonObject = (JSONObject) object;
				
				String COLLECTION_FLAG = "0"; 
				if (jsonObject.get("COLLECTION_FLAG") != null) {
					COLLECTION_FLAG = (String)jsonObject.get("COLLECTION_FLAG").toString().trim().replace("'", "''");
				}
				
				String ORDER_FLAG = "0"; 
				if (jsonObject.get("ORDER_FLAG") != null) {
					ORDER_FLAG = (String)jsonObject.get("ORDER_FLAG").toString().trim().replace("'", "''");
				}
				
				String ADD_DIVISION = "0"; 
				if (jsonObject.get("ADD_DIVISION") != null) {
					ADD_DIVISION = (String)jsonObject.get("ADD_DIVISION").toString().trim().replace("'", "''");
				}
				
				String sql = "EXEC SP_WSA501_01_IUD"
				+ "\r\n"  + "@FACTORY_CODE='" 			+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@TAXBILL_NO='" 			+ (String)jsonObject.get("TAXBILL_NO").toString().trim().replace("'", "''") 		+ "',"     
				+ "\r\n"  + "@CUSTOMER_CODE='" 			+ (String)jsonObject.get("CUSTOMER_CODE").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@ISSUE_DATE='" 			+ (String)jsonObject.get("ISSUE_DATE").toString().trim().replace("'", "''") 		+ "',"     
				+ "\r\n"  + "@ISSUE_CHARGE='" 			+ (String)jsonObject.get("ISSUE_CHARGE").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@ISSUE_DEPT_CODE='" 		+ (String)jsonObject.get("ISSUE_DEPT_CODE").toString().trim().replace("'", "''") 	+ "',"     
				+ "\r\n"  + "@ISSUE_AMOUNT='" 			+ (String)jsonObject.get("ISSUE_AMOUNT").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@ADD_DIVISION='" 			+ ADD_DIVISION	 																	+ "',"     					
				+ "\r\n"  + "@ADD_AMOUNT='" 			+ (String)jsonObject.get("ADD_AMOUNT").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@TOTAL_AMOUNT='" 			+ (String)jsonObject.get("TOTAL_AMOUNT").toString().trim().replace("'", "''") 		+ "',"     
				+ "\r\n"  + "@COLLECTION_FLAG='" 		+ COLLECTION_FLAG																	+ "'," 
				+ "\r\n"  + "@ACC_FORE_DATE='" 			+ (String)jsonObject.get("ACC_FORE_DATE").toString().trim().replace("'", "''") 		+ "',"     
				+ "\r\n"  + "@ORDER_FLAG='" 			+ ORDER_FLAG																		+ "',"     
				+ "\r\n"  + "@BIGO='" 					+ (String)jsonObject.get("BIGO").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@OPMAN_CODE='" 			+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 		+ "',"     
				+ "\r\n"  + "@VAT_FLAG='" 				+ (String)jsonObject.get("VAT_FLAG").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@IUD='" 					+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 				+ "'"     
				;
				
				log.info(sql);
				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();
				
				while(rs.next())
				{
					returnObject.put("TAXBILL_NO", rs.getString("TAXBILL_NO"));
				}
				
			}
			
			if (request.getParameter("TSA501AVO") != null) {
				String TSA501AVO = (String) request.getParameter("TSA501AVO");
				JSONArray array = null;
				if (TSA501AVO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TSA501AVO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TSA501AVO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TSA501AVO);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {

					JSONObject jsonObject = (JSONObject) iterator.next();
					

					
					String TAXBILL_SEQNO = "0"; 
					if (jsonObject.get("TAXBILL_SEQNO") != null) {
						TAXBILL_SEQNO = (String)jsonObject.get("TAXBILL_SEQNO").toString().trim().replace("'", "''");
					}
					
					String BIGO = ""; 
					if (jsonObject.get("BIGO") != null) {
						BIGO = (String)jsonObject.get("BIGO").toString().trim().replace("'", "''");
					}
					
					String SALES_SEQ = "0"; 
					if (jsonObject.get("SALES_SEQ") != null) {
						SALES_SEQ = (String)jsonObject.get("SALES_SEQ").toString().trim().replace("'", "''");
					}
					
					String VAT_GBN = ""; 
					if (jsonObject.get("VAT_GBN") != null) {
						VAT_GBN = (String)jsonObject.get("VAT_GBN").toString().trim().replace("'", "''");
					}
					
					String PLANT_CODE = ""; 
					if (jsonObject.get("PLANT_CODE") != null) {
						PLANT_CODE = (String)jsonObject.get("PLANT_CODE").toString().trim().replace("'", "''");
					}
					
					
					String sql = " EXEC SP_WSA501_02_IUD"
					+ "\r\n"  + "@FACTORY_CODE='" 			+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@TAXBILL_NO='" 			+ (String) returnObject.get("TAXBILL_NO")  											+ "',"     
					+ "\r\n"  + "@TAXBILL_SEQNO='" 			+ TAXBILL_SEQNO	 																	+ "'," 
					+ "\r\n"  + "@ITEM_NAME='" 				+ (String)jsonObject.get("ITEM_NAME").toString().trim().replace("'", "''") 			+ "',"     
					+ "\r\n"  + "@ITEM_SPEC='" 				+ (String)jsonObject.get("ITEM_SPEC").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ORDER_QTY='" 				+ (String)jsonObject.get("ORDER_QTY").toString().trim().replace("'", "''") 			+ "',"     
					+ "\r\n"  + "@ORDER_UPRICE='" 			+ (String)jsonObject.get("ORDER_UPRICE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@ORDER_AMOUNT='" 			+ (String)jsonObject.get("ORDER_AMOUNT").toString().trim().replace("'", "''") 		+ "',"     					
					+ "\r\n"  + "@ORDER_TAX='" 				+ (String)jsonObject.get("ORDER_TAX").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@BIGO='" 					+ BIGO																				+ "',"     
					+ "\r\n"  + "@ISSUE_DATE='" 			+ (String)jsonObject.get("ISSUE_DATE2").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 			+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 		+ "',"     
					+ "\r\n"  + "@ORDER_NO='" 				+ (String)jsonObject.get("ORDER_NO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ORDER_HISTNO='" 			+ (String)jsonObject.get("ORDER_HISTNO").toString().trim().replace("'", "''") 		+ "',"     
					+ "\r\n"  + "@ORDER_SEQNO='" 			+ (String)jsonObject.get("ORDER_SEQNO").toString().trim().replace("'", "''") 		+ "',"     
					+ "\r\n"  + "@ITEM_CODE='" 				+ (String)jsonObject.get("ITEM_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@SHIPPING_NO='" 			+ (String)jsonObject.get("SHIPPING_NO").toString().trim().replace("'", "''") 		+ "',"     
					+ "\r\n"  + "@SHIPPING_SEQNO='" 		+ (String)jsonObject.get("SHIPPING_SEQNO").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@SALES_SEQ='" 				+ SALES_SEQ																			+ "',"     
					+ "\r\n"  + "@ORDER_TOTAL_AMOUNT='" 	+ (String)jsonObject.get("TOTAL_ORDER_AMOUNT").toString().trim().replace("'", "''") + "'," 
					+ "\r\n"  + "@VAT_GBN='" 				+ VAT_GBN																			+ "',"     
					+ "\r\n"  + "@VAT_FLAG='" 				+ (String)jsonObject.get("VAT_FLAG").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@CUSTOMER_CODE='" 			+ (String)jsonObject.get("CUSTOMER_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@CREDIT_CODE='" 			+ (String)jsonObject.get("CREDIT_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@SHIPPING_DATE='" 			+ (String)jsonObject.get("SHIPPING_DATE2").toString().trim().replace("'", "''") 	+ "'," 

					+ "\r\n"  + "@PLANT_CODE='" 			+ PLANT_CODE																		+ "'," 
					
					+ "\r\n"  + "@IUD='" 					+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 				+ "'"     
					;		
							
					
					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			conn.commit(); 

		}  catch (Exception e) {
//			throw new ServletException(e);
			log.error("error" + e);
			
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