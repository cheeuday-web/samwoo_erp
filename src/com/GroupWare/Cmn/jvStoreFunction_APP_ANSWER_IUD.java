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
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;

import com.etc.Mail_TRAN_ERP;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/GroupWare/Cmn/jvStoreFunction_APP_ANSWER_IUD")
public class jvStoreFunction_APP_ANSWER_IUD extends HttpServlet {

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

			JSONArray itemList = new JSONArray();
		    JSONObject returnObject = new JSONObject(); // 리턴
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
			conn = ds.getConnection();

			conn.setAutoCommit(false); 

			if (request.getParameter("TEA132ANSWERVO") != null) {
				String TEA132ANSWERVO = (String) request.getParameter("TEA132ANSWERVO");

				JSONParser parser = new JSONParser();
				Object object = parser.parse(TEA132ANSWERVO);
				JSONObject jsonObject = (JSONObject) object;
				
				String sql = "EXEC SP_WEB_STORE_FUNCTION_CHK_NOT_CNFRM"
				+ "\r\n"  + "@EA_EXE_ID='" 			+ (String)jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''") 		+ "'," // 기안번호
				+ "\r\n"  + "@EABUS_NO='" 			+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 		+ "'," // 기안서 구분(001:기안, 004: 지출결의서, 008: 업무연락, 031: 근태신청)
				+ "\r\n"  + "@GBN_CODE='" 			+ (String)jsonObject.get("GBN_CODE").toString().trim().replace("'", "''") 		+ "'," // 기안(1), 조치(2) 구분
				+ "\r\n"  + "@EXE_SEQ='" 			+ (String)jsonObject.get("EXE_SEQ").toString().trim().replace("'", "''") 		+ "'," // 결재순번
				+ "\r\n"  + "@USER_ID='" 			+ (String)jsonObject.get("USER_ID").toString().trim().replace("'", "''") 		+ "'"
				;

				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);

				int cnt = 0;
				while(rs.next())
				{
					cnt = cnt + 1;
				}
				
				if (cnt == 0) {

					try {if(conn != null){conn.rollback();}} catch (Exception exConn) {}
					
					strSuccess = "false";
					strMsg = "해당 건은 결재가 종결된 상태입니다.<br>결재처리 할 수 없습니다.";
					
					log.info(strMsg);
					
					returnObject.put("success", strSuccess);
					returnObject.put("message", strMsg);

					response.setContentType("text/html; charset=UTF-8");
			        PrintWriter out = response.getWriter();
					out.print(returnObject);
					out.flush();
					out.close();
					return;
				}
				
				sql = "EXEC SP_WEB_FUNCTION_CHK_APP_AUTH"
				+ "\r\n"  + "@EA_EXE_ID='" 			+ (String)jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''") 		+ "'," // 기안번호
				+ "\r\n"  + "@EABUS_NO='" 			+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 		+ "'," // 기안서 구분(001:기안, 004: 지출결의서, 008: 업무연락, 031: 근태신청)
				+ "\r\n"  + "@GBN_CODE='" 			+ (String)jsonObject.get("GBN_CODE").toString().trim().replace("'", "''") 		+ "'," // 결재순번
				+ "\r\n"  + "@MULDEC_FLAG='" 		+ (String)jsonObject.get("MULDEC_FLAG").toString().trim().replace("'", "''") 	+ "'," 
				+ "\r\n"  + "@EXE_SEQ='" 			+ (String)jsonObject.get("EXE_SEQ").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@USER_ID='" 			+ (String)jsonObject.get("USER_ID").toString().trim().replace("'", "''") 		+ "'"
				;

				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);

				cnt = 0;
				while(rs.next())
				{
					cnt = cnt + 1;

					returnObject.put("EXE_SEQ", 			rs.getString("EXE_SEQ"));
					returnObject.put("ORDER_SEQ", 			rs.getString("ORDER_SEQ"));
					returnObject.put("LAST_CNFRMER_FLAG", 	rs.getString("LAST_CNFRMER_FLAG"));
					returnObject.put("LAST_OWNER_FLAG", 	rs.getString("LAST_OWNER_FLAG"));
				}
				
				if (cnt == 0) {
					
					try {if(conn != null){conn.rollback();}} catch (Exception exConn) {}
					
					strSuccess = "false";
					strMsg = "해당건에 결재자로 선정되어 있지 않아 결재 처리할 수 없습니다.";
					
					log.info(strMsg);
					
					returnObject.put("success", strSuccess);
					returnObject.put("message", strMsg);

					response.setContentType("text/html; charset=UTF-8");
			        PrintWriter out = response.getWriter();
					out.print(returnObject);
					out.flush();
					out.close();
					return;
				}
				
				if (jsonObject.get("APP_FLAG").equals("3")) {
					
					sql = "EXEC SP_WEB_STORE_FUNCTION_CHK_ANSWER_IUD2"
					+ "\r\n"  + "@MULDEC_FLAG='" 						+ (String)jsonObject.get("MULDEC_FLAG").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@LAST_CNFRMER_FLAG='" 					+ (String)returnObject.get("LAST_CNFRMER_FLAG").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@LAST_OWNER_FLAG='" 					+ (String)returnObject.get("LAST_OWNER_FLAG").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@EA_EXE_ID='" 							+ (String)jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@EABUS_NO='" 							+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@GBN_CODE =" 							+ jsonObject.get("GBN_CODE") 																+ "," 
					+ "\r\n"  + "@EXE_SEQ =" 							+ returnObject.get("EXE_SEQ") 																+ "," 
					+ "\r\n"  + "@ORDER_SEQ =" 							+ returnObject.get("ORDER_SEQ") 															+ "," 
					+ "\r\n"  + "@OPTION_NAME='" 						+ (String)jsonObject.get("OPTION_NAME").toString().trim().replace("'", "''") 				+ "',"
					+ "\r\n"  + "@EMPLOYEE_NO='" 						+ (String)jsonObject.get("USER_ID").toString().trim().replace("'", "''") 					+ "'"
					;
					
				} else {
					
					sql = "EXEC SP_WEB_STORE_FUNCTION_CHK_ANSWER_IUD"
					+ "\r\n"  + "@MULDEC_FLAG='" 						+ (String)jsonObject.get("MULDEC_FLAG").toString().trim().replace("'", "''") 				+ "'," // 결재구분 플래그(1:결재자, 2:참조자, 4:합의자) 
					+ "\r\n"  + "@LAST_CNFRMER_FLAG='" 					+ (String)returnObject.get("LAST_CNFRMER_FLAG").toString().trim().replace("'", "''") 		+ "'," // 최종결재자 플래그
					+ "\r\n"  + "@LAST_OWNER_FLAG='" 					+ (String)returnObject.get("LAST_OWNER_FLAG").toString().trim().replace("'", "''") 			+ "'," // 최종소유자 플래그
					+ "\r\n"  + "@EA_EXE_ID='" 							+ (String)jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''") 					+ "'," // 기안번호
					+ "\r\n"  + "@EABUS_NO='" 							+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 					+ "'," // 기안서 구분
					+ "\r\n"  + "@GBN_CODE =" 							+ jsonObject.get("GBN_CODE") 																+ ","  // 기안, 조치 구분
					+ "\r\n"  + "@EXE_SEQ =" 							+ returnObject.get("EXE_SEQ") 																+ ","  // 결재 순번
					+ "\r\n"  + "@ORDER_SEQ =" 							+ returnObject.get("ORDER_SEQ") 															+ ","  // 결재 순번
					+ "\r\n"  + "@OPTION_NAME='" 						+ (String)jsonObject.get("OPTION_NAME").toString().trim().replace("'", "''") 				+ "'," // 결재시 플래그말고 명칭(승인, 확인, 반송 등)
					+ "\r\n"  + "@APP_FLAG='" 							+ (String)jsonObject.get("APP_FLAG").toString().trim().replace("'", "''") 					+ "'"  // 결재 플래그(1:결재,2:확인,3:반송 등)
					;
				}

				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
				
				if (!jsonObject.get("MULDEC_FLAG").equals("2")) {

					sql = "EXEC SP_WEB_STORE_FUNCTION_TEA132_GET_SEND_MAIL_USER_AFTER"
					+ "\r\n"  + "@EA_EXE_ID='" 					+ (String)jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@EABUS_NO='" 					+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 				+ "'" 
					;

					log.info(sql);

					stmtRead = conn.createStatement();
					rs = stmtRead.executeQuery(sql);
					
					ResultSetMetaData rm = rs.getMetaData();

			        JSONArray arrayList = new JSONArray();
					while(rs.next())
					{
						JSONObject tempJson = new JSONObject();
						for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
						{
							tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
						}
						arrayList.add(tempJson);
					}
					
					if (arrayList.size() > 0) {
						
						Mail_TRAN_ERP mailTranErp = new Mail_TRAN_ERP();
						mailTranErp.UPDATE_Mail_TRAN_ERP(arrayList, conn, rs, stmt, stmtRead, sc);
					}
				}
			}
			
			if (request.getParameter("TEA132ANSWERVO_DECIDE") != null) {
				String TEA132ANSWERVO = (String) request.getParameter("TEA132ANSWERVO_DECIDE");

				JSONParser parser = new JSONParser();
				Object object = parser.parse(TEA132ANSWERVO);
				JSONObject jsonObject = (JSONObject) object;
				
				String sql = "EXEC SP_WEB_FUNCTION_CHK_APP_AUTH"
				+ "\r\n"  + "@EA_EXE_ID='" 			+ (String)jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''") 		+ "'," // 기안번호
				+ "\r\n"  + "@EABUS_NO='" 			+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 		+ "'," // 기안서 구분(001:기안, 004: 지출결의서, 008: 업무연락, 031: 근태신청)
				+ "\r\n"  + "@GBN_CODE='" 			+ (String)jsonObject.get("GBN_CODE").toString().trim().replace("'", "''") 		+ "'," // 결재순번
				+ "\r\n"  + "@MULDEC_FLAG='" 		+ (String)jsonObject.get("MULDEC_FLAG").toString().trim().replace("'", "''") 	+ "'," 
				+ "\r\n"  + "@USER_ID='" 			+ (String)jsonObject.get("USER_ID").toString().trim().replace("'", "''") 		+ "'"
				;

				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);

				int cnt = 0;
				while(rs.next())
				{
					cnt = cnt + 1;

					returnObject.put("EXE_SEQ", 			rs.getString("EXE_SEQ"));
					returnObject.put("ORDER_SEQ", 			rs.getString("ORDER_SEQ"));
					returnObject.put("LAST_CNFRMER_FLAG", 	rs.getString("LAST_CNFRMER_FLAG"));
					returnObject.put("LAST_OWNER_FLAG", 	rs.getString("LAST_OWNER_FLAG"));
				}
				
				if (cnt == 0) {
					throw new ServletException("해당 문서에 결재자로 선정되어 있지 않아 결재 처리할 수 없습니다.");
				}
				
				sql  = "EXEC SP_WEB_STORE_FUNCTION_CHK_ANSWER_DECIDE_IUD"
				+ "\r\n"  + "@MULDEC_FLAG='" 						+ (String)jsonObject.get("MULDEC_FLAG").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@LAST_CNFRMER_FLAG='" 					+ (String)returnObject.get("LAST_CNFRMER_FLAG").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@LAST_OWNER_FLAG='" 					+ (String)returnObject.get("LAST_OWNER_FLAG").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@EA_EXE_ID='" 							+ (String)jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''") 					+ "'," 
				+ "\r\n"  + "@EABUS_NO='" 							+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 					+ "'," 
				+ "\r\n"  + "@GBN_CODE =" 							+ jsonObject.get("GBN_CODE") 																+ "," 
				+ "\r\n"  + "@EXE_SEQ =" 							+ returnObject.get("EXE_SEQ") 																+ "," 
				+ "\r\n"  + "@ORDER_SEQ =" 							+ returnObject.get("ORDER_SEQ") 															+ "," 
				+ "\r\n"  + "@OPTION_NAME='" 						+ (String)jsonObject.get("OPTION_NAME").toString().trim().replace("'", "''") 				+ "',"
				+ "\r\n"  + "@APP_FLAG='" 							+ (String)jsonObject.get("APP_FLAG").toString().trim().replace("'", "''") 					+ "',"
				+ "\r\n"  + "@EMPLOYEE_NO='" 						+ (String)jsonObject.get("USER_ID").toString().trim().replace("'", "''") 					+ "'"
				;

				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();

				sql = "EXEC SP_WEB_STORE_FUNCTION_TEA132_GET_SEND_MAIL_USER_AFTER"
				+ "\r\n"  + "@EA_EXE_ID='" 					+ (String)jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@EABUS_NO='" 					+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 				+ "'" 
				;

				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

		        JSONArray arrayList = new JSONArray();
				while(rs.next())
				{
					JSONObject tempJson = new JSONObject();
					for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
					{
						tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
					}
					arrayList.add(tempJson);
				}
				
				if (arrayList.size() > 0) {
					
					Mail_TRAN_ERP mailTranErp = new Mail_TRAN_ERP();
					mailTranErp.UPDATE_Mail_TRAN_ERP(arrayList, conn, rs, stmt, stmtRead, sc);
				}
			}
			
			if (request.getParameter("TEA133ANSWERVO") != null) {
				String TEA133ANSWERVO = (String) request.getParameter("TEA133ANSWERVO");

				JSONParser parser = new JSONParser();
				Object object = parser.parse(TEA133ANSWERVO);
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

				int cnt = 0;
				while(rs.next())
				{
					cnt = cnt + 1;
				}

				if (cnt == 0) {
					throw new ServletException("해당 문서에 결재자 또는 참조자로 선정되어 있지 않아 댓글을 작성할 수 없습니다.");
				}

				String MAIN_VIEW_FLAG = "0";
				if (jsonObject.get("MAIN_VIEW_FLAG") != null) {
					MAIN_VIEW_FLAG = (String)jsonObject.get("MAIN_VIEW_FLAG");
				}
				String TOP_VIEW_FLAG = "0";
				if (jsonObject.get("TOP_VIEW_FLAG") != null) {
					TOP_VIEW_FLAG = ((Boolean.valueOf((boolean) jsonObject.get("TOP_VIEW_FLAG"))) ? "1" : "0");
				}
				
				sql = "EXEC SP_WEB_FUNCTION_GET_REPLY_IUD"
				+ "\r\n"  + "@EABUS_NO='" 							+ (String)jsonObject.get("EABUS_NO").toString().trim().replace("'", "''") 					+ "'," // 기안구분
				+ "\r\n"  + "@EA_EXE_ID='" 							+ (String)jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''") 					+ "'," // 기안번호
				+ "\r\n"  + "@GBN_CODE =" 							+ jsonObject.get("GBN_CODE") 																+ ","  // 기안, 조치 구분
				+ "\r\n"  + "@EXE_SEQ =" 							+ returnObject.get("EXE_SEQ") 																+ ","  // 결재순번(0으로 세팅)
				+ "\r\n"  + "@ANSWER_SEQ =" 						+ jsonObject.get("ANSWER_SEQ") 																+ ","  // 댓글순번(0으로 세팅)
				+ "\r\n"  + "@ANSWER_GBN_NAME='" 					+ (String)jsonObject.get("ANSWER_GBN_NAME").toString().trim().replace("'", "''") 			+ "'," // 승인, 확인, 반송일 경우만(해당 명칭을 세팅)
				+ "\r\n"  + "@ANSWER_CNT='" 						+ (String)jsonObject.get("ANSWER_CNT").toString().trim().replace("'", "''") 				+ "'," // 댓글 내용
				+ "\r\n"  + "@MAIN_VIEW_FLAG='" 					+ MAIN_VIEW_FLAG 																			+ "'," // 메인노출 플래그
				+ "\r\n"  + "@TOP_VIEW_FLAG='" 						+ TOP_VIEW_FLAG 																			+ "'," // 댓글 상단 고정 플래그
				+ "\r\n"  + "@OPMAN_CODE='" 						+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@IUD='" 								+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 						+ "'"
				;

				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
			}

			conn.commit(); 
			
		} catch (Exception e) {
            log.error("Error occurred: ", e);
			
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
		returnObject.put("data", itemList);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();

	}
}
