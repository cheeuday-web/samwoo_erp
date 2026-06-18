package com.MA.WMA300;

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
@WebServlet("/com/MA/WMA300/jvWMA103_IUD")
public class jvWMA301_IUD extends HttpServlet {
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
			
			if (request.getParameter("TMA203VO") != null) {
				String TMA203VO = (String) request.getParameter("TMA203VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TMA203VO);
				JSONObject jsonObject = (JSONObject) object;
				
				
				String sql = "EXEC SP_WMA301_03_IUD "
						+ " '" + (String)request.getParameter("FACTORY_CODE").trim().replace("'", "''")	+	"'"
		  				+ ",'" + (String)request.getParameter("FAKE_INPUT_NO").trim().replace("'", "''") 	+ 	"'"
						+ ",'" + (String)request.getParameter("CUSTOMER_CODE").trim().replace("'", "''")	+	"'"
						+ ",'" + (String)request.getParameter("FAKE_INPUT_DATE").trim().replace("-", "")	+	"'"
						+ ",'" + (String)request.getParameter("OPMAN_CODE").trim().replace("'", "''")	+	"'"
						+ ",'" + (String)request.getParameter("OPMAN_CODE").trim().replace("'", "''")	+	"'"
						+ ",'" + (String)request.getParameter("DEPT_CODE").trim().replace("'", "''")	+	"'"
						+ ",'" + (String)request.getParameter("IUD").trim().replace("'", "''")	+	"'"; 
				
				
				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
//					returnObject.put("PURCHASE_REQ_NO", rs.getString("PURCHASE_REQ_NO"));
					returnObject.put("FAKE_INPUT_NO", rs.getObject("FAKE_INPUT_NO"));
				}
				
			}

			//2.디테일 
			if (request.getParameter("TMA204VO") != null) {
				String TMA204VO = (String) request.getParameter("TMA204VO");
				
				System.out.println("TMA204VO");
				System.out.println(request.getParameter("TMA204VO"));
				
				JSONArray array = null;
				
				if (TMA204VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TMA204VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				}else if (TMA204VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TMA204VO);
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
	              
	              System.out.println((String) jsonobj.get("DELIVERY_DATE").toString().trim().replace("'", "''"));
	              
	              String sql = "EXEC SP_WMA103_03_IUD "
	            		  + "\r\n"  + "@FACTORY_CODE='" 				+ (String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "',"
	            		  + "\r\n"  + "@PURCHASE_REQ_NO='" 			+  PURCHASE_REQ_NO																		+ "',"
	            		  + "\r\n"  + "@PURCHASE_SEQNO ='" 			+ (String) jsonobj.get("PURCHASE_SEQNO").toString().trim().replace("'", "''") 				+ "',"
	            		  + "\r\n"  + "@MATERIAL_CODE ='" 			+ (String) jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@REQ_QTY ='" 					+ (String) jsonobj.get("REQ_QTY").toString().trim().replace("'", "''") 				+ "',"
	    					+ "\r\n"  + "@DELIVERY_DATE='" 				+ (String) jsonobj.get("DELIVERY_DATE").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@REFERENCE='" 					+ (String) jsonobj.get("REFERENCE").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@USE_CODE='" 					+ (String) jsonobj.get("USE_CODE").toString().trim().replace("'", "''") 				+ "'," 
	    					+ "\r\n"  + "@DELETE_FLAG='" 				+ DELETE_FLAG 				+ "'," 
	    					+ "\r\n"  + "@CF_FLAG='" 					+	""	+ "'," 
	    					+ "\r\n"  + "@CF_DEPT='" 					+	""	+ "'," 
	    					+ "\r\n"  + "@CF_CHARGE='" 					+	""	+ "',"  
	    					+ "\r\n"  + "@CF_DATE='" 					+	""	+ "',"  
	    					+ "\r\n"  + "@SAVE_TIME_STOCK_QTY='" 		+ (String) jsonobj.get("SAVE_TIME_STOCK_QTY").toString().trim().replace("'", "''") 		+ "'," 
	    					+ "\r\n"  + "@T_ORDER_NO='" 				+	""	+ "',"  
	    					+ "\r\n"  + "@T_ORDER_HISTNO='" 			+	""	+ "',"  
	    					+ "\r\n"  + "@T_ORDER_SEQNO='" 				+	""	+ "',"  
	    					+ "\r\n"  + "@T_ITEM_CODE='" 				+	""	+ "',"  
	    					+ "\r\n"  + "@DRAWING_NO='" 				+	""	+ "',"  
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
	    					+ "\r\n"  + "@PLANT_CODE='" 				+ (String) jsonobj.get("ESTIMATE_COMPANY").toString().trim().replace("'", "''") 				+ "',"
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
