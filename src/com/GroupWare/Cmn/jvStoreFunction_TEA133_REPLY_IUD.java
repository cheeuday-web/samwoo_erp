package com.GroupWare.Cmn;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.sql.DataSource;

import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/GroupWare/Cmn/jvStoreFunction_TEA133_REPLY_IUD")
public class jvStoreFunction_TEA133_REPLY_IUD extends GenericServlet {

	private static final long serialVersionUID = 1L;

	@SuppressWarnings("unchecked")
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
			
			if (request.getParameter("TEA133VO") != null) {
				String TEA133VO = (String) request.getParameter("TEA133VO");

				JSONParser parser = new JSONParser();
				Object object = parser.parse(TEA133VO);
				JSONObject jsonObject = (JSONObject) object;
				
				String sql = "EXEC SP_WEB_FUNCTION_CHK_REPLY_AUTH"
				+ "\r\n"  + "@EA_EXE_ID='" 			+ (String)jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@EABUS_NO='" 			+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@GBN_CODE='" 			+ (String)jsonObject.get("GBN_CODE").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@USER_ID='" 			+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 	+ "'"
				;

				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
					{
						returnObject.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
					}
				}
				
				if (returnObject.get("EXE_SEQ") == null) {
					
					try {if(conn != null){conn.rollback();}} 
					catch (Exception exConn) {}
					
					strSuccess = "false";
					strMsg = "해당 문서에 결재자 또는 참조자로 선정되어 있지 않아 댓글을 작성할 수 없습니다.";
					
					returnObject.put("success", strSuccess);
					returnObject.put("message", strMsg);

					response.setContentType("text/html; charset=UTF-8");
			        PrintWriter out = response.getWriter();
					out.print(returnObject);
					out.flush();
					out.close();
					return;
				}

				String MAIN_VIEW_FLAG = "0";
				if (jsonObject.get("MAIN_VIEW_FLAG") != null) {
					MAIN_VIEW_FLAG = (String)jsonObject.get("MAIN_VIEW_FLAG");
				}
				String TOP_VIEW_FLAG = "0";
				if (jsonObject.get("TOP_VIEW_FLAG") != null) {
					TOP_VIEW_FLAG = ((Boolean.valueOf((boolean) jsonObject.get("TOP_VIEW_FLAG"))) ? "1" : "0");
				}
				
				if (jsonObject.get("IUD").equals("U2")) {
					returnObject.put("EXE_SEQ", jsonObject.get("EXE_SEQ"));
				}
				
				sql = "EXEC SP_WEB_FUNCTION_GET_REPLY_IUD"
				+ "\r\n"  + "@EABUS_NO='" 							+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 					+ "'," 
				+ "\r\n"  + "@EA_EXE_ID='" 							+ (String)jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''") 					+ "'," 
				+ "\r\n"  + "@GBN_CODE =" 							+ jsonObject.get("GBN_CODE") 																+ "," 
				+ "\r\n"  + "@EXE_SEQ =" 							+ returnObject.get("EXE_SEQ") 																+ "," 
				+ "\r\n"  + "@ANSWER_SEQ =" 						+ jsonObject.get("ANSWER_SEQ") 																+ "," 
				+ "\r\n"  + "@ANSWER_GBN_NAME='" 					+ (String)jsonObject.get("ANSWER_GBN_NAME").toString().trim().replace("'", "''") 			+ "',"
				+ "\r\n"  + "@ANSWER_CNT=N'" 						+ (String)jsonObject.get("ANSWER_CNT").toString().trim().replace("'", "''") 				+ "',"
				+ "\r\n"  + "@MAIN_VIEW_FLAG='" 					+ MAIN_VIEW_FLAG 																			+ "',"
				+ "\r\n"  + "@TOP_VIEW_FLAG='" 						+ TOP_VIEW_FLAG 																			+ "',"
				+ "\r\n"  + "@OPMAN_CODE='" 						+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 				+ "',"
				+ "\r\n"  + "@IUD='" 								+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 						+ "'"
				;

				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
			}

			conn.commit(); 
			
		} catch (Exception e) {
//			throw new ServletException(e);
			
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
