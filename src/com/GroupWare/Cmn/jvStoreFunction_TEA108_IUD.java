package com.GroupWare.Cmn;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
import java.util.Iterator;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/GroupWare/Cmn/jvStoreFunction_TEA108_IUD")
public class jvStoreFunction_TEA108_IUD extends HttpServlet {

	private static final long serialVersionUID = 1L;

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
			
			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
			conn = ds.getConnection();
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false); 
			
			if (request.getParameter("TEA108VO") != null) {
				String TEA108VO = (String) request.getParameter("TEA108VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TEA108VO);
				JSONObject jsonObject = (JSONObject) object;
				
				String sql = "EXEC SP_WEB_STORE_FUNCTION_TEA108_IUD"
				+ "\r\n"  + "@EABUS_NO='" 					+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@LINE_SEQ=" 					+ jsonObject.get("LINE_SEQ") 															+ "," 
				+ "\r\n"  + "@LINE_NAME='" 					+ (String)jsonObject.get("LINE_NAME").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@OPMAN_CODE='" 				+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "',"
				+ "\r\n"  + "@IUD='" 						+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 					+ "'"
				;

				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("LINE_SEQ", rs.getString("LINE_SEQ"));
				}
			}

			if (request.getParameter("TEA108DVO") != null) {
				String TEA108DVO = (String) request.getParameter("TEA108DVO");
				
				JSONArray array = null;
				if (TEA108DVO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TEA108DVO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TEA108DVO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TEA108DVO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonObject = (JSONObject) iterator.next();
					
					String LINE_SEQ = (String) returnObject.get("LINE_SEQ");
					
					String sql  = "EXEC SP_WEB_STORE_FUNCTION_TEA108D_IUD" 
					+ "\r\n"  + "@EABUS_NO='" 					+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@LINE_SEQ=" 					+ LINE_SEQ 																				+ "," 
					+ "\r\n"  + "@EXE_SEQ =" 					+ jsonObject.get("EXE_SEQ") 															+ "," 
					+ "\r\n"  + "@ORDER_SEQ =" 					+ jsonObject.get("ORDER_SEQ") 															+ "," 
					+ "\r\n"  + "@EMPLOYEE_NO='" 				+ (String) jsonObject.get("EMPLOYEE_NO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@MULDEC_FLAG='" 				+ (String) jsonObject.get("MULDEC_FLAG").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@REFERENCER_VIEW_FLAG='" 		+ (String) jsonObject.get("REFERENCER_VIEW_FLAG").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@CONN_OFFICIAL_FLAG='" 		+ (String) jsonObject.get("CONN_OFFICIAL_FLAG").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 				+ (String) jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@IUD='" 						+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 					+ "'"
					;

					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}

			if (request.getParameter("TEA108DELVO") != null) {
				String TEA108DELVO = (String) request.getParameter("TEA108DELVO");
				
				JSONArray array = null;
				if (TEA108DELVO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TEA108DELVO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TEA108DELVO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TEA108DELVO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonObject = (JSONObject) iterator.next();
					
					String sql = "EXEC SP_WEB_STORE_FUNCTION_TEA108_IUD"
					+ "\r\n"  + "@EABUS_NO='" 					+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@LINE_SEQ=" 					+ jsonObject.get("LINE_SEQ") 															+ "," 
					+ "\r\n"  + "@LINE_NAME='" 					+ (String)jsonObject.get("LINE_NAME").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 				+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "',"
					+ "\r\n"  + "@IUD='" 						+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 					+ "'"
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
