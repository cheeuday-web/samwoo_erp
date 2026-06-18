package com.GroupWare.W0004;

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

import com.etc.Mail_TRAN_ERP;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/GroupWare/W0004/jvFrmEA104_05_IUD")
public class jvFrmEA104_05_IUD extends HttpServlet {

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
			
			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
			conn = ds.getConnection();
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false); 
			
			if (request.getParameter("TAT401VO") != null) {
				String TAT401VO = (String) request.getParameter("TAT401VO");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TAT401VO);
				JSONObject jsonObject = (JSONObject) object;
				
				String sql = "EXEC SP_WEB_STORE_FUNCTION_TAT401_U"
				+ "\r\n"  + "@FACTORY_CODE='" 				+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@PAYNO='" 						+ (String)jsonObject.get("EA_EXE_ID").toString().trim().replace("'", "''") 				+ "'," 
				+ "\r\n"  + "@PAYAMT=" 						+ jsonObject.get("PAYAMT") 																+ ","
				+ "\r\n"  + "@OPMAN_CODE='" 				+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "',"
				+ "\r\n"  + "@IUD='" 						+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''")					+ "'"
				;

				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
			}

			if (request.getParameter("TAT402VO") != null) {
				String TAT402VO = (String) request.getParameter("TAT402VO");
				
				JSONArray array = null;
				if (TAT402VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TAT402VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TAT402VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TAT402VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();

					String sql  = "EXEC SP_WEB_STORE_FUNCTION_TAT402_IUD" 
					+ "\r\n"  + "@FACTORY_CODE='" 				+ (String)jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@PAYNO='" 						+ (String)jsonobj.get("EA_EXE_ID").toString().trim().replace("'", "''")					+ "'," 
					+ "\r\n"  + "@PAYSEQ ='" 					+ (String) jsonobj.get("PAYSEQ").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@USEDATE='" 					+ (String) jsonobj.get("USEDATE").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@ACT_CODE='" 					+ (String) jsonobj.get("ACT_CODE").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@AMOUNT =" 					+ jsonobj.get("AMOUNT") 																+ "," 
					+ "\r\n"  + "@JUKYO='" 						+ (String) jsonobj.get("JUKYO").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@CURRENCY_CODE='" 				+ (String) jsonobj.get("CURRENCY_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@FOR_AMOUNT =" 				+ jsonobj.get("FOR_AMOUNT") 															+ "," 
					+ "\r\n"  + "@CURRENCY_RATE =" 				+ jsonobj.get("CURRENCY_RATE") 															+ "," 
					+ "\r\n"  + "@COPORATE_CARD_FLAG ='" 		+ ((Boolean.valueOf((boolean) jsonobj.get("COPORATE_CARD_FLAG"))) ? "1" : "0")			+ "'," 
					+ "\r\n"  + "@USE_EMP_CODE='" 				+ (String) jsonobj.get("USE_EMP_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@USE_DEPT_CODE='" 				+ (String) jsonobj.get("USE_DEPT_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@PLANT_CODE='" 				+ (String) jsonobj.get("PLANT_CODE").toString().trim().replace("'", "''") 				+ "'," 
					
					+ "\r\n"  + "@SEQNO =" 						+ jsonobj.get("SEQNO") 																	+ "," 
					+ "\r\n"  + "@COL_SEQ =" 					+ jsonobj.get("COL_SEQ") 																+ "," 
							
					+ "\r\n"  + "@OPMAN_CODE='" 				+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@IUD='" 						+ (String) jsonobj.get("IUD").toString().trim().replace("'", "''") 						+ "'" 
					;

					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
//			throw new ServletException(e);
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

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();

	}
}
