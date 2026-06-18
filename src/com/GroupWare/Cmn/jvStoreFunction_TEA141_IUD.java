package com.GroupWare.Cmn;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.Iterator;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/GroupWare/Cmn/jvStoreFunction_TEA141_IUD")
public class jvStoreFunction_TEA141_IUD extends GenericServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;
	
			String strMsg		=	"";
			String strSuccess	=	"true";

		    JSONObject returnObject = new JSONObject(); // 리턴
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
			conn = ds.getConnection();
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false); 
			
			if (request.getParameter("TEA141VO") != null) {
				String TEA141VO = (String) request.getParameter("TEA141VO");
				
				JSONArray array = null;
				if (TEA141VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TEA141VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TEA141VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TEA141VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonObject = (JSONObject) iterator.next();
					
					String sql = "EXEC SP_WEB_STORE_FUNCTION_TEA141_IUD"
					+ "\r\n"  + "@EA_EXE_ID='" 							+ (String)jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@EABUS_NO='" 							+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@DOCU_CODE='" 							+ (String)jsonObject.get("DOCU_CODE").toString().trim().replace("'", "''") 					+ "',"
					+ "\r\n"  + "@SECURITY_ALL_OPEN_FLAG='" 			+ (String)jsonObject.get("SECURITY_ALL_OPEN_FLAG").toString().trim().replace("'", "''") 	+ "',"
					+ "\r\n"  + "@OPMAN_CODE='" 						+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@IUD='" 								+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 						+ "'"
					;

					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}

			if (request.getParameter("TEA133VO") != null) {
				String TEA133VO = (String) request.getParameter("TEA133VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TEA133VO);
				JSONObject jsonObject = (JSONObject) object;

				String MAIN_VIEW_FLAG = "0";
				if (jsonObject.get("MAIN_VIEW_FLAG") != null) {
					MAIN_VIEW_FLAG = (String)jsonObject.get("MAIN_VIEW_FLAG");
				}
				String TOP_VIEW_FLAG = "0";
				if (jsonObject.get("TOP_VIEW_FLAG") != null) {
					TOP_VIEW_FLAG = ((Boolean.valueOf((boolean) jsonObject.get("TOP_VIEW_FLAG"))) ? "1" : "0");
				}
				
				String sql = "EXEC SP_WEB_FUNCTION_GET_REPLY_IUD"
				+ "\r\n"  + "@EABUS_NO='" 			+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@EA_EXE_ID='" 			+ (String)jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@GBN_CODE =" 			+ jsonObject.get("GBN_CODE") 															+ "," 
				+ "\r\n"  + "@EXE_SEQ =" 			+ jsonObject.get("EXE_SEQ") 															+ "," 
				+ "\r\n"  + "@ANSWER_SEQ =" 		+ jsonObject.get("ANSWER_SEQ") 															+ "," 
				+ "\r\n"  + "@ANSWER_GBN_NAME='" 	+ (String)jsonObject.get("ANSWER_GBN_NAME").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@ANSWER_CNT='" 		+ (String)jsonObject.get("ANSWER_CNT").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@MAIN_VIEW_FLAG='" 	+ MAIN_VIEW_FLAG 																		+ "',"
				+ "\r\n"  + "@TOP_VIEW_FLAG='" 		+ TOP_VIEW_FLAG 																		+ "',"
				+ "\r\n"  + "@OPMAN_CODE='" 		+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@IUD='" 				+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 					+ "'"
				;

				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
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
