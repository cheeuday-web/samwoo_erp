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
@WebServlet("/com/MA/WMA100/jvWMA104_IUD")
public class jvWMA104_IUD extends HttpServlet {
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
				
				String PURCHASE_CNFRM_NO = "";
				if (jsonObject.get("PURCHASE_CNFRM_NO") != null) {
					PURCHASE_CNFRM_NO = (String)jsonObject.get("PURCHASE_CNFRM_NO").toString().trim().replace("'", "''");
				}
				
				String CNFRM_EMP_CODE = "";
				if (jsonObject.get("CNFRM_EMP_CODE") != null) {
					CNFRM_EMP_CODE = (String)jsonObject.get("CNFRM_EMP_CODE").toString().trim().replace("'", "''") ;
				}
				
				String CNFRM_DEPT_CODE = "";
				if (jsonObject.get("CNFRM_DEPT_CODE") != null) {
					CNFRM_DEPT_CODE = (String)jsonObject.get("CNFRM_DEPT_CODE").toString().trim().replace("'", "''") ;
				}
				
				String CNFRM_DATE = "";
				if (jsonObject.get("CNFRM_DATE") != null) {
					CNFRM_DATE = (String)jsonObject.get("CNFRM_DATE").toString().trim().replace("'", "''") ;
				}
				
				String OPMAN_CODE = "";
				if (jsonObject.get("OPMAN_CODE") != null) {
					OPMAN_CODE = (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") ;
				}
				
				String IRU = "";
				if (jsonObject.get("IRU") != null) {
					IRU = (String)jsonObject.get("IRU");
				}
				
				String sql = "EXEC SP_WMA104_02_IUD"
				+ "\r\n"  + "@FACTORY_CODE='" 				+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@PURCHASE_CNFRM_NO='" 			+ (String)jsonObject.get("PURCHASE_CNFRM_NO").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@CNFRM_EMP_CODE='" 			+ (String)jsonObject.get("CNFRM_EMP_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@CNFRM_DEPT_CODE='" 			+ (String)jsonObject.get("CNFRM_DEPT_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@CNFRM_DATE='" 				+ (String)jsonObject.get("CNFRM_DATE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@OPMAN_CODE='" 				+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "'," 		
				+ "\r\n"  + "@IRU='" 						+ IRU 																					+ "'"
				;
				
				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("PURCHASE_CNFRM_NO", rs.getString("PURCHASE_CNFRM_NO"));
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
	               
	              String PURCHASE_CNFRM_NO = (String) returnObject.get("PURCHASE_CNFRM_NO");
	              
	                String sql = "EXEC SP_WMA104_03_IUD " 	
	    			+ "\r\n"  + "@FACTORY_CODE			= '" + (String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@PURCHASE_REQ_NO		= '" + (String) jsonobj.get("PURCHASE_REQ_NO").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@PURCHASE_SEQNO 		= '" + (String) jsonobj.get("PURCHASE_SEQNO").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@PURCHASE_QTY 			= '" + (String) jsonobj.get("PURCHASE_QTY").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@PURCHASE_UPRICE 		= '" + (String) jsonobj.get("PURCHASE_UPRICE").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@PURCHASE_FUPRICE		= '"  + (String) jsonobj.get("PURCHASE_FUPRICE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@PURCHASE_FAMT			= '"  + (String) jsonobj.get("PURCHASE_FAMT").toString().trim().replace("'", "''") 				+ "'," 
					
					+ "\r\n"  + "@CURRENCY_CODE				= '" + (String) jsonobj.get("CURRENCY_CODE").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@CNFRM_DELIVERY_DATE	= '" + (String) jsonobj.get("CNFRM_DELIVERY_DATE").toString().trim().replace("'", "''") 			+ "',"
					+ "\r\n"  + "@CUSTOMER_CODE	= '"	+ (String) jsonobj.get("CUSTOMER_CODE").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@CNFRM_REFERENCE = '"	+ (String) jsonobj.get("CNFRM_REFERENCE").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@USE_CODE				= '"	+ (String) jsonobj.get("USE_CODE").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@WAREHOUSE_CODE	= '"	+ (String) jsonobj.get("WAREHOUSE_CODE").toString().trim().replace("'", "''") 				+ "'," 
					
					+ "\r\n"  + "@T_ORDER_NO='" 				+ (String) jsonobj.get("T_ORDER_NO").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@T_ORDER_HISTNO ='" 			+ (String) jsonobj.get("T_ORDER_HISTNO").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@T_ORDER_SEQNO='" 				+ (String) jsonobj.get("T_ORDER_SEQNO").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@T_ITEM_CODE='" 				+ (String) jsonobj.get("T_ITEM_CODE").toString().trim().replace("'", "''") 					+ "'," 
	    					
					+ "\r\n"  + "@DRAWING_NO	= '" 				+ (String) jsonobj.get("DRAWING_NO").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@ESTIMATE_COMPANY			= '" + (String) jsonobj.get("ESTIMATE_COMPANY").toString().trim().replace("'", "''") 			+ "',"
					+ "\r\n"  + "@PLANT_CODE						= '" + (String) jsonobj.get("PLANT_CODE").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@ESTIMATE_UPRICE				= '" + (String) jsonobj.get("ESTIMATE_UPRICE").toString().trim().replace("'", "''") 				+ "'," 
	
					+ "\r\n"  + "@PURCHASE_CNFRM_NO		= '" + PURCHASE_CNFRM_NO 																		+ "'," 
					+ "\r\n"  + "@PURCHASE_CNFRM_SEQNO	= '" + (String) jsonobj.get("PURCHASE_CNFRM_SEQNO").toString().trim().replace("'", "''") 		+ "',"
//					+ "\r\n"  + "@ORDER_GBN_CODE='" 			+ (String) jsonobj.get("ORDER_GBN_CODE").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@ORDER_GBN_CODE				= '',"  //발주구분
				
					+ "\r\n"  + "@OPMAN_CODE3						= '" + (String) jsonobj.get("OPMAN_CODE3").toString().trim().replace("'", "''") 					+ "'," 
		
					+ "\r\n"  + "@IRU='" 						+ (String) jsonobj.get("IRU").toString().trim().replace("'", "''") 							+ "'"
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
//			
//			throw new ServletException(e);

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
