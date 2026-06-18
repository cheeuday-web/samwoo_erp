package com.MA.WMA100;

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
@WebServlet("/com/MA/WMA100/jvWMA103_IUD")
public class jvWMA103_IUD extends HttpServlet {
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
			
			if (request.getParameter("TMA103VO") != null) {
				String TMA103VO = (String) request.getParameter("TMA103VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TMA103VO);
				JSONObject jsonObject = (JSONObject) object;
				
				String FACTORY_CODE = "";
				if (jsonObject.get("FACTORY_CODE") != null) {
					FACTORY_CODE = (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''");
				}
				
				String REQ_DATE = "";
				if (jsonObject.get("REQ_DATE") != null) {
					REQ_DATE = (String)jsonObject.get("REQ_DATE").toString().trim().replace("'", "''");
				}
				
				String REQ_EMP_CODE = "";
				if (jsonObject.get("REQ_EMP_CODE") != null) {
					REQ_EMP_CODE = (String)jsonObject.get("REQ_EMP_CODE").toString().trim().replace("'", "''") ;
				}
				
				String REQ_DEPT_CODE = "";
				if (jsonObject.get("REQ_DEPT_CODE") != null) {
					REQ_DEPT_CODE = (String)jsonObject.get("REQ_DEPT_CODE").toString().trim().replace("'", "''") ;
				}
				
				String PLANT_CODE = "";
				if (jsonObject.get("PLANT_CODE") != null) {
					PLANT_CODE = (String)jsonObject.get("PLANT_CODE").toString().trim().replace("'", "''") ;
				}
				
				String OPMAN_CODE = "";
				if (jsonObject.get("OPMAN_CODE") != null) {
					OPMAN_CODE = (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") ;
				}
				
				String IRU = "";
				if (jsonObject.get("IRU") != null) {
					IRU = (String)jsonObject.get("IRU");
				}
				
				String sql = "EXEC SP_WMA103_02_IUD"
				+ "\r\n"  + "@FACTORY_CODE='" 					+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@PURCHASE_REQ_NO='" 					+ (String)jsonObject.get("PURCHASE_REQ_NO").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@REQ_DATE='" 					+ (String)jsonObject.get("REQ_DATE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@REQ_EMP_CODE='" 					+ (String)jsonObject.get("REQ_EMP_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@REQ_DEPT_CODE='" 					+ (String)jsonObject.get("REQ_DEPT_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@PLANT_CODE='" 				+ (String)jsonObject.get("PLANT_CODE").toString().trim().replace("'", "''") 			+ "'," 	
				+ "\r\n"  + "@OPMAN_CODE='" 				+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "'," 		
				+ "\r\n"  + "@IRU='" 						+ IRU 																					+ "'"
				;
				
				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("PURCHASE_REQ_NO", rs.getString("PURCHASE_REQ_NO"));
				}
				
			}

			//2.디테일 
			if (request.getParameter("TMA104VO") != null) {
				String TMA104VO = (String) request.getParameter("TMA104VO");
				
				System.out.println("TMA104VO");
				System.out.println(request.getParameter("TMA104VO"));
				
				JSONArray array = null;
				
				if (TMA104VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TMA104VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				}else if (TMA104VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TMA104VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {
					
				   JSONObject jsonobj = (JSONObject) iterator.next();

				   String DELETE_FLAG = "0";
					
	               if ((String)jsonobj.get("DELETE_FLAG").toString().replace("'", "''") == "true"){
	            	   DELETE_FLAG = "1";
	               }
		           
	               String EMERGENCY_FLAG = "0";
	               if ((String)jsonobj.get("EMERGENCY_FLAG").toString().replace("'", "''") == "true"){
	            	   EMERGENCY_FLAG = "1";
	               }
	               
	              String PURCHASE_REQ_NO = (String) returnObject.get("PURCHASE_REQ_NO");
	              

//	              System.out.println((String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''"));
//	              System.out.println(PURCHASE_REQ_NO);
//	              System.out.println((String) jsonobj.get("PURCHASE_SEQNO").toString().trim().replace("'", "''"));
//	              System.out.println((String) jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''"));
//	              System.out.println((String) jsonobj.get("REQ_QTY").toString().trim().replace("'", "''"));
//	              log.info("**1**");
//	              System.out.println((String) jsonobj.get("DELIVERY_DATE").toString().trim().replace("'", "''"));
//	              System.out.println((String) jsonobj.get("REFERENCE").toString().trim().replace("'", "''"));
//	              System.out.println((String) jsonobj.get("USE_CODE").toString().trim().replace("'", "''"));
//	              System.out.println((String) jsonobj.get("SAVE_TIME_STOCK_QTY").toString().trim().replace("'", "''"));
//	              System.out.println((String) jsonobj.get("ESTIMATE_COMPANY").toString().trim().replace("'", "''"));
//	              log.info("**2**");
//	              System.out.println((String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''"));
//	              System.out.println((String) jsonobj.get("PLANT_CODE").toString().trim().replace("'", "''"));
//	              System.out.println((String) jsonobj.get("REQ_DATE").toString().trim().replace("'", "''"));
//	              System.out.println((String) jsonobj.get("IRU").toString().trim().replace("'", "''"));
//	              log.info("**3**");
//	              System.out.println((String) jsonobj.get("T_ORDER_NO").toString().trim().replace("'", "''"));
//	              System.out.println((String) jsonobj.get("T_ORDER_HISTNO").toString().trim().replace("'", "''"));
//	              System.out.println((String) jsonobj.get("T_ORDER_SEQNO").toString().trim().replace("'", "''"));
//	              System.out.println((String) jsonobj.get("T_ITEM_CODE").toString().trim().replace("'", "''"));
//	              System.out.println((String) jsonobj.get("DRAWING_NO").toString().trim().replace("'", "''"));
//	              log.info("**4**");
	              
	              String sql = "EXEC SP_WMA103_03_IUD " 	
	            		  + "\r\n"  + "@FACTORY_CODE='" 				+ (String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "',"
	            		  + "\r\n"  + "@PURCHASE_REQ_NO='" 			+  PURCHASE_REQ_NO																		+ "',"
	            		  + "\r\n"  + "@PURCHASE_SEQNO ='" 			+ (String) jsonobj.get("PURCHASE_SEQNO").toString().trim().replace("'", "''") 				+ "',"
	            		  + "\r\n"  + "@MATERIAL_CODE ='" 			+ (String) jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''") 				+ "',"
	            		  + "\r\n"  + "@REQ_QTY ='" 					+ (String) jsonobj.get("REQ_QTY").toString().trim().replace("'", "''") + "',"
	            		  + "\r\n"  + "@DELIVERY_DATE='" 				+ (String) jsonobj.get("DELIVERY_DATE").toString().trim().replace("'", "''") + "'," 
	            		  + "\r\n"  + "@REFERENCE='" 					+ (String) jsonobj.get("REFERENCE").toString().trim().replace("'", "''") + "'," 
	            		  + "\r\n"  + "@USE_CODE='" 					+ (String) jsonobj.get("USE_CODE").toString().trim().replace("'", "''") + "'," 
	            		  + "\r\n"  + "@DELETE_FLAG='" 				+ DELETE_FLAG 				+ "'," 
	    					+ "\r\n"  + "@CF_FLAG='" 					+	""	+ "'," 
	    					+ "\r\n"  + "@CF_DEPT='" 					+	""	+ "'," 
	    					+ "\r\n"  + "@CF_CHARGE='" 					+	""	+ "',"  
	    					+ "\r\n"  + "@CF_DATE='" 					+	""	+ "',"  
	    					+ "\r\n"  + "@SAVE_TIME_STOCK_QTY='" 		+ (String) jsonobj.get("SAVE_TIME_STOCK_QTY").toString().trim().replace("'", "''") + "'," 
	    					+ "\r\n"  + "@T_ORDER_NO='" 				+ (String) jsonobj.get("T_ORDER_NO").toString().trim().replace("'", "''") + "',"  
	    					+ "\r\n"  + "@T_ORDER_HISTNO='" 			+ (String) jsonobj.get("T_ORDER_HISTNO").toString().trim().replace("'", "''") + "',"  
	    					+ "\r\n"  + "@T_ORDER_SEQNO='" 				+ (String) jsonobj.get("T_ORDER_SEQNO").toString().trim().replace("'", "''") + "',"  
	    					+ "\r\n"  + "@T_ITEM_CODE='" 				+ (String) jsonobj.get("T_ITEM_CODE").toString().trim().replace("'", "''") + "',"  
	    					+ "\r\n"  + "@DRAWING_NO='" 				+ (String) jsonobj.get("DRAWING_NO").toString().trim().replace("'", "''") + "',"  
	    					+ "\r\n"  + "@ESTIMATE_COMPANY='" 			+ (String) jsonobj.get("ESTIMATE_COMPANY").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@BOMAUTO_GBN='" 				+	"0"	+ "',"   
	    					+ "\r\n"  + "@OPMAN_CODE='" 				+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@PURCHASE_QTY='" 				+	"0"	+ "',"   
	    					+ "\r\n"  + "@PURCHASE_UPRICE='" 			+	"0"	+ "',"   
	    					+ "\r\n"  + "@CNFRM_REFERENCE='" 			+	""	+ "',"  
	    					+ "\r\n"  + "@FLOWINOUT='" 					+	"0"	+ "',"   
	    					+ "\r\n"  + "@CUSTOMER_CODE='" 				+	""	+ "',"  
	    					+ "\r\n"  + "@WAREHOUSE_CODE='" 			+	""	+ "',"   
	    					+ "\r\n"  + "@CNFRM_TIME_STOCK_QTY='" 		+	"0"	+ "',"   
	    					+ "\r\n"  + "@ESTIMATE_UPRICE='" 			+	"0"	+ "',"   
	    					+ "\r\n"  + "@PLANT_CODE='" 				+ (String) jsonobj.get("PLANT_CODE").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@CNFRM_DELIVERY_DATE='" 		+	""	+ "',"  
	    					+ "\r\n"  + "@CURRENCY_CODE='" 				+	""	+ "',"  
	    					+ "\r\n"  + "@FOR_UPRICE='" 				+	"0"	+ "',"   
	    					+ "\r\n"  + "@PURCHASE_CNFRM_NO='" 			+	""	+ "',"   
	    					+ "\r\n"  + "@PURCHASE_CNFRM_SEQNO='" 		+	""	+ "',"    
	    					+ "\r\n"  + "@CLOSING_FLAG='" 				+	"0"	+ "',"   
	    					+ "\r\n"  + "@ORDER_CLOSING_FLAG='" 		+	"0"	+ "',"   
	    					+ "\r\n"  + "@PURCHASE_FUPRICE	='" 		+	"0"	+ "',"   
	    					+ "\r\n"  + "@PURCHASE_FAMt='" 				+	"0"	+ "',"   
	    					+ "\r\n"  + "@FIRST_ARTICLE	='" 			+	"0"	+ "'," 
	    					+ "\r\n"  + "@REQ_DATE='" 					+ (String) jsonobj.get("REQ_DATE").toString().trim().replace("'", "''") 		+ "'," 
	    					+ "\r\n"  + "@IRU='" 					    + (String) jsonobj.get("IRU").toString().trim().replace("'", "''") 				+ "',"  
	    					+ "\r\n"  + "@EMERGENCY_FLAG='" 			+  EMERGENCY_FLAG	+ "'"
	    					;

					System.out.println(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}

			conn.commit(); 

		} catch (Exception e) {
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
