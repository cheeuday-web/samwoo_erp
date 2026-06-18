package com.PR.WPR200;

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

import com.etc.Mail_TRAN_ERP;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/PR/WPR200/jvWPR204_03_IUD")
public class jvWPR204_03_IUD extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@SuppressWarnings({ "resource", "unchecked" })
	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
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
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false); 

			if (request.getParameter("TCO102VO") != null) {
				String TCO102VO = (String) request.getParameter("TCO102VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TCO102VO);
				JSONObject jsonObject = (JSONObject) object;
				
				String sql = "EXEC SP_WPR204_03_WAREHOUSE_IUD"
				+ "\r\n"  + "@FACTORY_CODE='" 				+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@WAREHOUSE_CODE='" 			+ (String)jsonObject.get("WAREHOUSE_CODE").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@WAREHOUSE_NAME='" 			+ (String)jsonObject.get("WAREHOUSE_NAME").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@OPMAN_CODE='" 				+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "',"
				+ "\r\n"  + "@IUD='" 						+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 					+ "'";

				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
			}
			
			if (request.getParameter("TPR501VO") != null) {
				String TPR501VO = (String) request.getParameter("TPR501VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TPR501VO);
				JSONObject jsonObject = (JSONObject) object;
				
				String sql = "EXEC SP_WPR204_03_TPR501_IUD"
				+ "\r\n"  + "@FACTORY_CODE='" 				+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@OUTPUT_REQ_NO='" 				+ (String)jsonObject.get("OUTPUT_REQ_NO").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@OUT_DATE='" 					+ (String)jsonObject.get("OUT_DATE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@ORDER_CHARGE='" 				+ (String)jsonObject.get("ORDER_CHARGE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@ORDER_DEPT='" 				+ (String)jsonObject.get("ORDER_DEPT").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@PLANT_CODE='" 				+ (String)jsonObject.get("PLANT_CODE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@OPMAN_CODE='" 				+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "',"
				+ "\r\n"  + "@IUD='" 						+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 					+ "'";

				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("OUTPUT_REQ_NO", rs.getString("OUTPUT_REQ_NO"));
				}
			}
			
			if (request.getParameter("TPR502VO") != null) {
				String TPR502VO = (String) request.getParameter("TPR502VO");
				
				JSONArray array = null;
				if (TPR502VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TPR502VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TPR502VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TPR502VO);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonObject = (JSONObject) iterator.next();

					String OUTPUT_REQ_NO = (String) returnObject.get("OUTPUT_REQ_NO");
					if (jsonObject.get("OUTPUT_REQ_NO") != null) {
						OUTPUT_REQ_NO = (String) jsonObject.get("OUTPUT_REQ_NO").toString().trim().replace("'", "''");
					}
					
					String sql = "EXEC SP_WPR204_03_TPR502_IUD"
					+ "\r\n"  + "@FACTORY_CODE='" 				+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@OUTPUT_REQ_NO='" 				+ OUTPUT_REQ_NO 																		+ "'," 
					+ "\r\n"  + "@MAT_SEQ=" 					+ jsonObject.get("MAT_SEQ") 															+ "," 
					+ "\r\n"  + "@MAT_CODE='" 					+ (String)jsonObject.get("MAT_CODE").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@OUTPUT_REQ_DATE='" 			+ (String)jsonObject.get("OUTPUT_REQ_DATE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@OUTPUT_REQ_QTY=" 				+ jsonObject.get("OUTPUT_REQ_QTY") 														+ "," 
					+ "\r\n"  + "@BIGO='" 						+ (String)jsonObject.get("REMARK").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@WAREHOUSE_CODE='" 			+ (String)jsonObject.get("WAREHOUSE_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@ORDER_NO='" 					+ (String)jsonObject.get("ORDER_NO").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@ORDER_HISTNO='" 				+ (String)jsonObject.get("ORDER_HISTNO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ORDER_SEQNO='" 				+ (String)jsonObject.get("ORDER_SEQNO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@MATERIAL_CODE='" 				+ (String)jsonObject.get("SELECT_MATERIAL_CODE").toString().trim().replace("'", "''") 	+ "',"
					+ "\r\n"  + "@FROM_ORIGINAL_NO='" 			+ (String)jsonObject.get("FROM_ORIGINAL_NO").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@FROM_ORIGINAL_SEQNO='" 		+ (String)jsonObject.get("FROM_ORIGINAL_SEQNO").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 				+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "',"
					+ "\r\n"  + "@IUD='" 						+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 					+ "'";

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
			systemMsg =  e.toString();

			if(systemMsg.contains(":") == true){
				String string[] = systemMsg.split(":");
				strMsg = string[1];
			} else {
				strMsg = systemMsg;
			}
			
			if (systemMsg.contains("NullPointerException") == true) {
				strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			} else if (systemMsg.contains("SQLServerException") == true) {
				strMsg = ResponseCode.SQL_SERVER_ERROR.getMessage() + strMsg;
			}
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
