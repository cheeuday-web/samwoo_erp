package com.MA.WMA510;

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
@WebServlet("/com/MA/WMA510/jvWMA511_02_IUD")
public class jvWMA511_02_IUD extends HttpServlet {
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
			if (request.getParameter("MAIN") != null) {
				String MAIN = (String) request.getParameter("MAIN");
				JSONParser parser = new JSONParser();
				Object object = parser.parse(MAIN);
				JSONObject jsonObject = (JSONObject) object;
				

				
				String FACTORY_CODE = "";
				if (jsonObject.get("FACTORY_CODE") != null) {
					FACTORY_CODE = (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''");
				}
				
				
				String IRU = "";
				if (jsonObject.get("IRU") != null) {
					IRU = (String)jsonObject.get("IRU");
				}
				
//				log.info( (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''"));
//				log.info( (String)jsonObject.get("OUTPUT_REQ_NO").toString().trim().replace("'", "''"));
//				log.info( (String)jsonObject.get("REG_DATE").toString().trim().replace("'", "''"));
//				log.info( (String)jsonObject.get("PLANT_CODE").toString().trim().replace("'", "''"));
//				log.info( (String)jsonObject.get("DEPT_CODE").toString().trim().replace("'", "''"));
//				log.info( (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''"));
//				log.info( (String)jsonObject.get("IRU").toString().trim().replace("'", "''"));
				
				String sql = "EXEC SP_WMA511_01_IUD"
				+ "\r\n"  + "@FACTORY_CODE='"	+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''")		+ "'," 
				+ "\r\n"  + "@OUTPUT_REQ_NO='"	+ (String)jsonObject.get("OUTPUT_REQ_NO").toString().trim().replace("'", "''")	+ "'," 
				+ "\r\n"  + "@REG_DATE='"		+ (String)jsonObject.get("REG_DATE").toString().trim().replace("'", "''")			+ "',"
				+ "\r\n"  + "@PLANT_CODE='"		+ (String)jsonObject.get("PLANT_CODE").toString().trim().replace("'", "''")			+ "',"
				+ "\r\n"  + "@DEPT_CODE='"		+ (String)jsonObject.get("DEPT_CODE").toString().trim().replace("'", "''")			+ "',"				
				+ "\r\n"  + "@OPMAN_CODE='"		+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''")			+ "'," 		
				+ "\r\n"  + "@IRU='"			+ IRU 																				+ "'"
				;
				
				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("OUTPUT_REQ_NO", rs.getString("OUTPUT_REQ_NO"));
				}
				
			}
			
			//2.상세정보저장
			if (request.getParameter("DETAIL") != null) {
				String DETAIL = (String) request.getParameter("DETAIL");

				JSONArray array = null;
				
				if (DETAIL.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(DETAIL);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				}else if (DETAIL.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(DETAIL);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {
					
					JSONObject jsonobj = (JSONObject) iterator.next();

//					log.info((String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''"));
//					log.info(returnObject.get("OUTPUT_REQ_NO"));
//					log.info((String) jsonobj.get("MAT_SEQ").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''"));
//					log.info("**1**");
//					log.info((String) jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("ORDER_UNIT_QTY").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("ORDER_QTY").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("REFE").toString().trim().replace("'", "''"));
//					log.info("**2**");
//					log.info((String) jsonobj.get("OUT_WAREHOUSE_CODE").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("IN_WAREHOUSE_CODE").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("T_ORDER_NO").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("T_ORDER_HISTNO").toString().trim().replace("'", "''"));
//					log.info("**3**");
//					log.info((String) jsonobj.get("T_ORDER_SEQNO").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("T_ITEM_CODE").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("USE_CODE").toString().trim().replace("'", "''"));
//					log.info("**33**");
//					log.info((String) jsonobj.get("SAVE_TIME_STOCK_QTY").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("DRAWING_NO").toString().trim().replace("'", "''"));
//					log.info("**4**");
//					log.info((String) jsonobj.get("CUSTOMER_CODE").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("LOT_INFO").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("IRU").toString().trim().replace("'", "''"));
//					log.info("**5**");
//					log.info((String) jsonobj.get("SERIAL_NO").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("OUT_WL_CODE").toString().trim().replace("'", "''"));
//					log.info("**6**");
					
					String  DRAWING_NO = "";
					if (jsonobj.get("DRAWING_NO").toString().trim().replace("'", "''") != null) {
						DRAWING_NO = (String) jsonobj.get("DRAWING_NO").toString().trim().replace("'", "''");
					}
					
					String  OUTPUT_REQ_NO = (String)returnObject.get("OUTPUT_REQ_NO");
					if (returnObject.get("OUTPUT_REQ_NO") != null) {
						OUTPUT_REQ_NO = (String) returnObject.get("OUTPUT_REQ_NO").toString().trim().replace("'", "''");
					}
					
//					System.out.println((String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''"));
//					System.out.println(returnObject.get("OUTPUT_REQ_NO"));
//					System.out.println((String) jsonobj.get("MAT_SEQ").toString().trim().replace("'", "''"));
//					System.out.println((String) jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''"));
//					System.out.println("**1**");
//					System.out.println((String) jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''"));
//					System.out.println((String) jsonobj.get("ORDER_UNIT_QTY").toString().trim().replace("'", "''"));
//					System.out.println((String) jsonobj.get("ORDER_QTY").toString().trim().replace("'", "''"));
//					System.out.println((String) jsonobj.get("REFE").toString().trim().replace("'", "''"));
//					System.out.println("**2**");
//					System.out.println((String) jsonobj.get("OUT_WAREHOUSE_CODE").toString().trim().replace("'", "''"));
//					System.out.println((String) jsonobj.get("IN_WAREHOUSE_CODE").toString().trim().replace("'", "''"));
//					System.out.println((String) jsonobj.get("T_ORDER_NO").toString().trim().replace("'", "''"));
//					System.out.println((String) jsonobj.get("T_ORDER_HISTNO").toString().trim().replace("'", "''"));
//					System.out.println("**3**");
//					System.out.println((String) jsonobj.get("T_ORDER_SEQNO").toString().trim().replace("'", "''"));
//					System.out.println("**33**");
//					System.out.println((String) jsonobj.get("T_ITEM_CODE").toString().trim().replace("'", "''"));
//					System.out.println("**333**");
//					System.out.println((String) jsonobj.get("USE_CODE").toString().trim().replace("'", "''"));
//					System.out.println("**3333**");
//					System.out.println((String) jsonobj.get("SAVE_TIME_STOCK_QTY").toString().trim().replace("'", "''"));
//					System.out.println("**33333**");
//					System.out.println(DRAWING_NO);
//					System.out.println("**4**");
//					System.out.println((String) jsonobj.get("CUSTOMER_CODE").toString().trim().replace("'", "''"));
//					System.out.println((String) jsonobj.get("LOT_INFO").toString().trim().replace("'", "''"));
//					System.out.println((String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''"));
//					System.out.println((String) jsonobj.get("IRU").toString().trim().replace("'", "''"));
//					System.out.println("**5**");
//					System.out.println((String) jsonobj.get("SERIAL_NO").toString().trim().replace("'", "''"));
//					System.out.println((String) jsonobj.get("OUT_WL_CODE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("IN_BOX_QTY") );
//					System.out.println("**6**");					
					

					String sql = "EXEC SP_WMA511_02_IUD "
	            		  
						+ "\r\n"  + "@FACTORY_CODE		='"	 + (String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "',"
	            		+ "\r\n"  + "@OUTPUT_REQ_NO		='" + OUTPUT_REQ_NO + "',"
	            		+ "\r\n"  + "@MAT_SEQ					='" + (String) jsonobj.get("MAT_SEQ").toString().trim().replace("'", "''") 				+ "',"
	            		+ "\r\n"  + "@MAT_CODE				='" + (String) jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''") 				+ "',"
	            		+ "\r\n"  + "@ORDER_UNIT_QTY		=" 	+ (String) jsonobj.get("ORDER_UNIT_QTY").toString().trim().replace("'", "''") 				+ ","
	            		+ "\r\n"  + "@ORDER_QTY				=" + (String) jsonobj.get("ORDER_QTY").toString().trim().replace("'", "''") 				+ ","
	            		+ "\r\n"  + "@REFE							='" + (String) jsonobj.get("REFE").toString().trim().replace("'", "''") 				+ "'," 
	            		+ "\r\n"  + "@OUT_WAREHOUSE_CODE	= '" + (String) jsonobj.get("OUT_WAREHOUSE_CODE").toString().trim().replace("'", "''") 				+ "'," 
	            		+ "\r\n"  + "@IN_WAREHOUSE_CODE	= '" +  (String) jsonobj.get("IN_WAREHOUSE_CODE").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@T_ORDER_NO			='" +  (String) jsonobj.get("T_ORDER_NO").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@T_ORDER_HISTNO		='" +  (String) jsonobj.get("T_ORDER_HISTNO").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@T_ORDER_SEQNO		='" +  (String) jsonobj.get("T_ORDER_SEQNO").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@T_ITEM_CODE			='" +  (String) jsonobj.get("T_ITEM_CODE").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@USE_CODE				='" +  (String) jsonobj.get("USE_CODE").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@SAVE_TIME_STOCK_QTY = '" +  (String) jsonobj.get("SAVE_TIME_STOCK_QTY").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@DRAWING_NO 			= '" + DRAWING_NO + "',"
	            		+ "\r\n"  + "@CUSTOMER_CODE	= '" +  (String) jsonobj.get("CUSTOMER_CODE").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@LOT_INFO 					= '" +  (String) jsonobj.get("LOT_INFO").toString().trim().replace("'", "''")	+ "',"
						+ "\r\n"  + "@OPMAN_CODE			= '" +  (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''")	+ "',"
						+ "\r\n"  + "@IRU							= '" +  (String) jsonobj.get("IRU").toString().trim().replace("'", "''")	+ "'"
						+ "\r\n"  + "," + "@SERIAL_NO			= '" +  (String) jsonobj.get("SERIAL_NO").toString().trim().replace("'", "''")  + "'"
						+ "\r\n"  + "," + "@OUT_WL_CODE	= '" +  (String) jsonobj.get("OUT_WL_CODE").toString().trim().replace("'", "''")  + "'"
						+ "\r\n"  + "," + "@OUT_DATE			= '" +  (String) jsonobj.get("OUT_DATE").toString().trim().replace("'", "''")  + "'"
						+ "\r\n"  + "," + "@IN_BOX_QTY		= " +  jsonobj.get("IN_BOX_QTY") 
						;

					log.info(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			// 3. 삭제
			if (request.getParameter("DELETE") != null) {
				String DELETE = (String) request.getParameter("DELETE");

				JSONArray array = null;
				
				if (DELETE.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(DELETE);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				}else if (DELETE.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(DELETE);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {
					
					JSONObject jsonobj = (JSONObject) iterator.next();

//					log.info((String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''"));
//					log.info(returnObject.get("MAT_SEQ"));
//					log.info((String) jsonobj.get("PURCHASE_SEQNO").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''"));
//					log.info("**1**");
//					log.info((String) jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("ORDER_UNIT_QTY").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("ORDER_QTY").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("REFE").toString().trim().replace("'", "''"));
//					log.info("**2**");
//					log.info((String) jsonobj.get("OUT_WAREHOUSE_CODE").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("IN_WAREHOUSE_CODE").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("T_ORDER_NO").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("T_ORDER_HISTNO").toString().trim().replace("'", "''"));
//					log.info("**3**");
//					log.info((String) jsonobj.get("T_ORDER_SEQNO").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("T_ITEM_CODE").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("USE_CODE").toString().trim().replace("'", "''"));
//					log.info("**33**");
//					log.info((String) jsonobj.get("SAVE_TIME_STOCK_QTY").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("DRAWING_NO").toString().trim().replace("'", "''"));
//					log.info("**4**");
//					log.info((String) jsonobj.get("CUSTOMER_CODE").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("LOT_INFO").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''"));
//					log.info((String) jsonobj.get("IRU").toString().trim().replace("'", "''"));

					String  OUTPUT_REQ_NO = (String)returnObject.get("OUTPUT_REQ_NO");
					if (jsonobj.get("OUTPUT_REQ_NO") != null) {
						OUTPUT_REQ_NO = (String) jsonobj.get("OUTPUT_REQ_NO").toString().trim().replace("'", "''");
					}
					
					String sql = "EXEC SP_WMA511_02_IUD "
	            		  
						+ "\r\n"  + "@FACTORY_CODE='"		+ (String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "',"
	            		+ "\r\n"  + "@OUTPUT_REQ_NO='" 		+ OUTPUT_REQ_NO + "',"
	            		+ "\r\n"  + "@MAT_SEQ ='" 			+ (String) jsonobj.get("MAT_SEQ").toString().trim().replace("'", "''") 				+ "',"
	            		+ "\r\n"  + "@MAT_CODE ='" 			+ (String) jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''") 				+ "',"
	            		+ "\r\n"  + "@ORDER_UNIT_QTY =" 	+ (String) jsonobj.get("ORDER_UNIT_QTY").toString().trim().replace("'", "''") 				+ ","
	            		+ "\r\n"  + "@ORDER_QTY="			+ (String) jsonobj.get("ORDER_QTY").toString().trim().replace("'", "''") 				+ ","
	            		+ "\r\n"  + "@REFE='" 				+ (String) jsonobj.get("REFE").toString().trim().replace("'", "''") 				+ "'," 
	            		+ "\r\n"  + "@OUT_WAREHOUSE_CODE='" 					+ (String) jsonobj.get("OUT_WAREHOUSE_CODE").toString().trim().replace("'", "''") 				+ "'," 
	            		+ "\r\n"  + "@IN_WAREHOUSE_CODE='" 			+  (String) jsonobj.get("IN_WAREHOUSE_CODE").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@T_ORDER_NO='" 			+  (String) jsonobj.get("T_ORDER_NO").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@T_ORDER_HISTNO='" 			+  (String) jsonobj.get("T_ORDER_HISTNO").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@T_ORDER_SEQNO='" 			+  (String) jsonobj.get("T_ORDER_SEQNO").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@T_ITEM_CODE='" 			+  (String) jsonobj.get("T_ITEM_CODE").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@USE_CODE='" 			+  (String) jsonobj.get("USE_CODE").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@SAVE_TIME_STOCK_QTY='" 			+  (String) jsonobj.get("SAVE_TIME_STOCK_QTY").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@DRAWING_NO='" 			+  (String) jsonobj.get("DRAWING_NO").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@CUSTOMER_CODE='" 			+  (String) jsonobj.get("CUSTOMER_CODE").toString().trim().replace("'", "''")	+ "',"
	            		+ "\r\n"  + "@LOT_INFO='" 			+  (String) jsonobj.get("LOT_INFO").toString().trim().replace("'", "''")	+ "',"
						+ "\r\n"  + "@OPMAN_CODE='" 			+  (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''")	+ "',"
						+ "\r\n"  + "@IRU='" 			+  (String) jsonobj.get("IRU").toString().trim().replace("'", "''")	+ "'"
						+ "\r\n"  + "," + "@OUT_DATE			= ''"
						+ "\r\n"  + "," + "@IN_BOX_QTY		= 0"
						+ "\r\n"  + "," + "@SERIAL_NO			= ''"
						+ "\r\n"  + "," + "@OUT_WL_CODE	= ''"
						;

					log.info(sql);
					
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
