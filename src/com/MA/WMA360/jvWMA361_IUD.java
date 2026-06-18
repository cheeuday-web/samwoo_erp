package com.MA.WMA360;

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
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/MA/WMA360/jvWMA361_IUD")
public class jvWMA361_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

		String strMsg		=	"";
		String strSuccess	=	"true";

	    JSONObject returnObject = new JSONObject(); // 리턴

		try {
			
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), // JDBC URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false);
			
			if (request.getParameter("TMA601VO") != null) {
				String TMA601VO = (String) request.getParameter("TMA601VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TMA601VO);
				JSONObject jsonObject = (JSONObject) object;
				
				String FACTORY_CODE = "";
				if (jsonObject.get("FACTORY_CODE") != null) {
					FACTORY_CODE = (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''");
				}
		
				String INPUT_VC_NO = "";
				if (jsonObject.get("INPUT_VC_NO") != null) {
					INPUT_VC_NO = (String)jsonObject.get("INPUT_VC_NO").toString().trim().replace("'", "''") ;
				}
				
				String VC_REQ_DATE = "";
				if (jsonObject.get("VC_REQ_DATE") != null) {
					VC_REQ_DATE = (String)jsonObject.get("VC_REQ_DATE").toString().trim().replace("'", "''");
				}
				
				String ACCOUNT_DATE = "";
				if (jsonObject.get("ACCOUNT_DATE") != null) {
					ACCOUNT_DATE = (String)jsonObject.get("ACCOUNT_DATE").toString().trim().replace("'", "''") ;
				}
				
				String EXPDT_DATE = "";
				if (jsonObject.get("EXPDT_DATE") != null) {
					EXPDT_DATE = (String)jsonObject.get("EXPDT_DATE").toString().trim().replace("'", "''") ;
				}
				
				String CUSTOMER_CODE = "";
				if (jsonObject.get("CUSTOMER_CODE") != null) {
					CUSTOMER_CODE = (String)jsonObject.get("CUSTOMER_CODE").toString().trim().replace("'", "''") ;
				}
				
				String DEPT_CODE = "";
				if (jsonObject.get("DEPT_CODE") != null) {
					DEPT_CODE = (String)jsonObject.get("DEPT_CODE").toString().trim().replace("'", "''") ;
				}
				
				String OPMAN_CODE = "";
				if (jsonObject.get("OPMAN_CODE") != null) {
					OPMAN_CODE = (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") ;
				}
				
				String IRU = "";
				if (jsonObject.get("IRU") != null) {
					IRU = (String)jsonObject.get("IRU");
				}
				
				String sql = "EXEC SP_WMA361_01_IUD"
				+ "\r\n"  + "@FACTORY_CODE='" 			+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@INPUT_VC_NO='" 			+ (String)jsonObject.get("INPUT_VC_NO").toString().trim().replace("'", "''") 			+ "',"
				+ "\r\n"  + "@VC_REQ_DATE='" 			+ (String)jsonObject.get("VC_REQ_DATE").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@ACCOUNT_DATE='" 			+ (String)jsonObject.get("ACCOUNT_DATE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@EXPDT_DATE='" 			+ (String)jsonObject.get("EXPDT_DATE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@CUSTOMER_CODE='" 			+ (String)jsonObject.get("CUSTOMER_CODE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@DEPT_CODE='" 				+ (String)jsonObject.get("DEPT_CODE").toString().trim().replace("'", "''") 			+ "'," 	
				+ "\r\n"  + "@OPMAN_CODE='" 			+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "'," 		
				+ "\r\n"  + "@IRU='" 					+ IRU 																					+ "'"
				;
				
				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("INPUT_VC_NO", rs.getString("INPUT_VC_NO"));
				}
				
			}

			//2.디테일 
			if (request.getParameter("TMA602VO") != null) {
				String TMA602VO = (String) request.getParameter("TMA602VO");
				
				System.out.println("TMA602VO");
				System.out.println(request.getParameter("TMA602VO"));
				
				JSONArray array = null;
				
				if (TMA602VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TMA602VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				}else if (TMA602VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TMA602VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {
					
				   JSONObject jsonobj = (JSONObject) iterator.next();
		           
	               String CLOSING_FLAG = "0";
	               if ((String)jsonobj.get("CLOSING_FLAG").toString().replace("'", "''") == "true"){
	            	   CLOSING_FLAG = "1";
	               }
	               
	               String OUTPUT_FLAG = "0";
	               if ((String)jsonobj.get("OUTPUT_FLAG").toString().replace("'", "''") == "true"){
	            	   OUTPUT_FLAG = "1";
	               }
	               
	               String MINUS_FLAG = "0";
	               if ((String)jsonobj.get("MINUS_FLAG").toString().replace("'", "''") == "true"){
	            	   MINUS_FLAG = "1";
	               }
	               
	               String IMPORT_FLAG = "0";
	               if ((String)jsonobj.get("IMPORT_FLAG").toString().replace("'", "''") == "true"){
	            	   IMPORT_FLAG = "1";
	               }
	               
	              String INPUT_VC_NO = (String) returnObject.get("INPUT_VC_NO");
	              
	               String sql = "EXEC SP_WMA361_02_IUD " 	
	            			+ "\r\n"  + "@FACTORY_CODE='" 				+ (String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "',"
	    					+ "\r\n"  + "@INPUT_VC_NO='" 				+  INPUT_VC_NO																	+ "',"
	    					+ "\r\n"  + "@INPUT_VC_SEQNO='" 			+ (String) jsonobj.get("INPUT_VC_SEQNO").toString().trim().replace("'", "''") 	+ "',"
	    					+ "\r\n"  + "@MATERIAL_CODE='" 				+ (String) jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''") 	+ "',"
	    					+ "\r\n"  + "@INPUT_UPRICE='" 				+ (String) jsonobj.get("INPUT_UPRICE").toString().trim().replace("'", "''") 	+ "',"
	    					+ "\r\n"  + "@SETTLE_QTY='" 				+ (String) jsonobj.get("SETTLE_QTY").toString().trim().replace("'", "''") 		+ "'," 
	    					+ "\r\n"  + "@SETTLE_PRICE='" 				+ (String) jsonobj.get("SETTLE_PRICE").toString().trim().replace("'", "''") 	+ "'," 
	    					+ "\r\n"  + "@OUTPUT_QTY='" 				+ (String) jsonobj.get("OUTPUT_QTY").toString().trim().replace("'", "''") 		+ "'," 
	    					+ "\r\n"  + "@CLOSING_FLAG='" 				+ CLOSING_FLAG 																	+ "'," 
	    					+ "\r\n"  + "@OUTPUT_FLAG='" 				+ OUTPUT_FLAG 																	+ "',"
	    					+ "\r\n"  + "@ORDER_NO='" 					+ (String) jsonobj.get("ORDER_NO").toString().trim().replace("'", "''") 		+ "'," 
	    					+ "\r\n"  + "@ORDER_SEQNO='" 				+ (String) jsonobj.get("ORDER_SEQNO").toString().trim().replace("'", "''") 		+ "'," 
	    					+ "\r\n"  + "@MINUS_FLAG='" 				+ MINUS_FLAG 	 																+ "'," 
	    					+ "\r\n"  + "@USE_CODE='" 					+ (String) jsonobj.get("USE_CODE").toString().trim().replace("'", "''") 		+ "'," 
	    					+ "\r\n"  + "@SETTLE_VAT_PRICE='" 			+ (String) jsonobj.get("SETTLE_VAT_PRICE").toString().trim().replace("'", "''") + "',"  
	    					+ "\r\n"  + "@WONGA_CNFRM_YYMM='" 			+ (String) jsonobj.get("WONGA_CNFRM_YYMM").toString().trim().replace("'", "''") + "'," 
							+ "\r\n"  + "@WAREHOUSE_CODE='" 			+ (String) jsonobj.get("WAREHOUSE_CODE").toString().trim().replace("'", "''") 	+ "',"
	    					+ "\r\n"  + "@BIGO='" 						+ (String) jsonobj.get("BIGO").toString().trim().replace("'", "''") 			+ "',"
	    					+ "\r\n"  + "@DRAWING_NO='" 				+ (String) jsonobj.get("DRAWING_NO").toString().trim().replace("'", "''") 		+ "',"
	    					+ "\r\n"  + "@INPUT_NO='" 					+ (String) jsonobj.get("INPUT_NO").toString().trim().replace("'", "''") 		+ "'," 
	    					+ "\r\n"  + "@INPUT_SEQNO='" 				+ (String) jsonobj.get("INPUT_SEQNO").toString().trim().replace("'", "''") 		+ "'," 
	    					+ "\r\n"  + "@PAY_PLAN_DATE='" 				+ (String) jsonobj.get("PAY_PLAN_DATE").toString().trim().replace("'", "''") 	+ "'," 
	    					+ "\r\n"  + "@OPMAN_CODE='" 				+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 		+ "'," 
	    					+ "\r\n"  + "@IRU='" 					    + (String) jsonobj.get("IRU").toString().trim().replace("'", "''") 				+ "',"  
							+ "\r\n"  + "@PROJECT_NO='" 				+ (String) jsonobj.get("PROJECT_NO").toString().trim().replace("'", "''") 		+ "'," 
	    					+ "\r\n"  + "@ORDER_GBN_CODE='" 			+ (String) jsonobj.get("ORDER_GBN_CODE").toString().trim().replace("'", "''") 	+ "'," 
	    					+ "\r\n"  + "@IMPORT_FLAG='" 				+ IMPORT_FLAG 	 																+ "'," 
	    					+ "\r\n"  + "@REQ_EMP_CODE='" 				+ (String) jsonobj.get("REQ_EMP_CODE").toString().trim().replace("'", "''") 	+ "'," 
	    					+ "\r\n"  + "@REQ_DEPT_CODE='" 				+ (String) jsonobj.get("REQ_DEPT_CODE").toString().trim().replace("'", "''")	+ "'"
	    					;

					System.out.println(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}

			conn.commit(); 

		} catch (Exception e) {
			
			throw new ServletException(e);
			
//			try {if(conn != null){conn.rollback();}} 
//			catch (Exception exConn) {}
//			
//			strSuccess = "false";
//			strMsg =  e.toString() ;
//			if(strMsg.contains(":") == true){
//				String string[] = strMsg.split(":");
//				strMsg = string[1];
//			}
//			
//			strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;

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
