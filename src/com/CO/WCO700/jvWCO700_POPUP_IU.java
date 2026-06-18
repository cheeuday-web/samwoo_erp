package com.CO.WCO700;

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
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.Mail_TRAN_ERP;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/CO/WCO700/jvWCO700_POPUP_IU")
public class jvWCO700_POPUP_IU extends HttpServlet {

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
			
			if (request.getParameter("data") != null) {
				String data = (String) request.getParameter("data");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(data);
				JSONObject jsonObject = (JSONObject) object;
				
				String sql = "";
				if (jsonObject.get("IUD") == "U" || jsonObject.get("IUD").equals("U")) {
					
					sql = "EXEC SP_WCO700_POPUP_UPDATE"
					+ "\r\n"  + "@MATERIAL_CODE='"	+ (String)jsonObject.get("MATERIAL_CODE").toString().trim().replace("'", "''")	+ "'," 
					+ "\r\n"  + "@DOCU_CODE='" 		+ (String)jsonObject.get("DOCU_CODE").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@DOCU_NAME='"		+ (String)jsonObject.get("DOCU_NAME").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@FILE_CODE='"		+ (String)jsonObject.get("FILE_CODE").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@FILE_EXT='"		+ (String)jsonObject.get("FILE_EXT").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@FILE_SIZE='"		+ (String)jsonObject.get("FILE_SIZE").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@CATA_GBN_CODE='" 	+ (String)jsonObject.get("CATA_GBN_CODE").toString().trim().replace("'", "''")	+ "',"
					+ "\r\n"  + "@BIGO='" 			+ (String)jsonObject.get("BIGO").toString().trim().replace("'", "''")			+ "',"
					+ "\r\n"  + "@FOLDER_CODE='"	+ (String)jsonObject.get("FOLDER_CODE").toString().trim().replace("'", "''") 	+ "',"
					+ "\r\n"  + "@DELETE_FLAG='"	+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''")		+ "',"
					+ "\r\n"  + "@OPMAN_CODE ='"	+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''")		+ "',"
					+ "\r\n"  + "@DOCU_GBN ='"		+ (String)jsonObject.get("DOCU_GBN").toString().trim().replace("'", "''")		+ "',"
					+ "\r\n"  + "@IUD ='"			+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''")			+ "'"
					;
					
				} else {
					
					sql = "EXEC SP_WCO700_POPUP_INSERT"
					+ "\r\n"  + "@MATERIAL_CODE='"	+ (String)jsonObject.get("MATERIAL_CODE").toString().trim().replace("'", "''")	+ "'," 
					+ "\r\n"  + "@DOCU_CODE='" 		+ (String)jsonObject.get("DOCU_CODE").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@DOCU_NAME='"		+ (String)jsonObject.get("DOCU_NAME").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@FILE_CODE='"		+ (String)jsonObject.get("FILE_CODE").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@FILE_EXT='"		+ (String)jsonObject.get("FILE_EXT").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@FILE_SIZE='"		+ (String)jsonObject.get("FILE_SIZE").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@CATA_GBN_CODE='" 	+ (String)jsonObject.get("CATA_GBN_CODE").toString().trim().replace("'", "''")	+ "',"
					+ "\r\n"  + "@BIGO='" 			+ (String)jsonObject.get("BIGO").toString().trim().replace("'", "''")			+ "',"
					+ "\r\n"  + "@FOLDER_CODE='"	+ (String)jsonObject.get("FOLDER_CODE").toString().trim().replace("'", "''") 	+ "',"
					+ "\r\n"  + "@DELETE_FLAG='"	+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''")		+ "',"
					+ "\r\n"  + "@OPMAN_CODE ='"	+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''")		+ "',"
					+ "\r\n"  + "@DOCU_GBN ='"		+ (String)jsonObject.get("DOCU_GBN").toString().trim().replace("'", "''")		+ "',"
					+ "\r\n"  + "@IUD ='"			+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''")			+ "'"
					;
				}

				log.info(sql);

				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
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