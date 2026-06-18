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
@WebServlet("/com/PR/WPR200/jvWPR206_03_IUD")
public class jvWPR206_03_IUD extends HttpServlet {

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

			if (request.getParameter("TPR305VO") != null) {
				String TPR305VO = (String) request.getParameter("TPR305VO");
				
				JSONArray array = null;
				if (TPR305VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TPR305VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TPR305VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TPR305VO);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonObject = (JSONObject) iterator.next();
					
					String sql = "EXEC SP_WPR206_03_IUD"
					+ "\r\n"  + "@FACTORY_CODE='" 				+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ORDER_NO='" 					+ (String)jsonObject.get("ORDER_NO").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@ORDER_HISTNO='" 				+ (String)jsonObject.get("ORDER_HISTNO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ORDER_SEQNO='" 				+ (String)jsonObject.get("ORDER_SEQNO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@MODULE_REG_SEQ='" 			+ (String)jsonObject.get("MODULE_REG_SEQ").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@PROD_RESULT_SEQ='" 			+ (String)jsonObject.get("PROD_RESULT_SEQ").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@OUTPUT_SEQ='" 				+ (String)jsonObject.get("OUTPUT_SEQ").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@MATERIAL_CODE='" 				+ (String)jsonObject.get("CHILD_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@WAREHOUSE_CODE='" 			+ (String)jsonObject.get("WAREHOUSE_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@USE_QTY=" 					+ jsonObject.get("USE_QTY") 															+ "," 
					+ "\r\n"  + "@SYSTEM_LOT_NO='" 				+ (String)jsonObject.get("SYSTEM_LOT_NO").toString().trim().replace("'", "''") 			+ "',"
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
