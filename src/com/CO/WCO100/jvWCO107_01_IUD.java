package com.CO.WCO100;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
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
@WebServlet("/com/CO/WCO100/jvWCO107_01_IUD")
public class jvWCO107_01_IUD extends HttpServlet {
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
			
			//1.조회명치 메인
			if (request.getParameter("WCO107_MAIN") != null) {
				
				String WCO107_MAIN = (String) request.getParameter("WCO107_MAIN");
				
				JSONArray array = null;
				if (WCO107_MAIN.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(WCO107_MAIN);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (WCO107_MAIN.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(WCO107_MAIN);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {
					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String MNG_CODE = "";
					if (jsonobj.get("MNG_CODE") != null) {
						MNG_CODE = (String)jsonobj.get("MNG_CODE").toString().replace("'", "''");
					}
					
					
					String sql = "EXEC SP_WCO107_01_IUD " 
							+ "'"  +  MNG_CODE	+	"'"
							+ ",'" + (String)jsonobj.get("MNG_NAME").toString().replace("'", "''")	+	"'"
							+ ",'" + (String)jsonobj.get("SEARCH_TABLE_NAME").toString().replace("'", "''")	+	"'"	
	  		  		  		+ ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'"							
			  				+ ",'" + (String)jsonobj.get("IRU")	+	"'";
					

					
					log.info(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
				
			}

			
			//2.디테일 공통코드 등록
			if (request.getParameter("WCO107_DETAIL") != null) {
				String WCO107_DETAIL = (String) request.getParameter("WCO107_DETAIL");
				
				JSONArray array = null;
				
				if (WCO107_DETAIL.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(WCO107_DETAIL);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				}else if (WCO107_DETAIL.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(WCO107_DETAIL);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {
					JSONObject jsonobj = (JSONObject) iterator.next();

					String MNG_SEQ = "0";
					if (jsonobj.get("MNG_SEQ") != null){
						MNG_SEQ = jsonobj.get("MNG_SEQ").toString().replace(",", "");
		            }

					String IDEN_CHAR_BEGIN = "";
					if (jsonobj.get("IDEN_CHAR_BEGIN") != null){
						IDEN_CHAR_BEGIN = jsonobj.get("IDEN_CHAR_BEGIN").toString().replace(",", "");
		            }
					String IDEN_CHAR_END = "";
					if (jsonobj.get("IDEN_CHAR_END") != null){
						IDEN_CHAR_END = jsonobj.get("IDEN_CHAR_END").toString().replace(",", "");
		            }

					String VIEW_SEQ = "";
					if (jsonobj.get("VIEW_SEQ") != null){
						VIEW_SEQ = jsonobj.get("VIEW_SEQ").toString().replace(",", "");
		            }
					
					String sql = " EXEC SP_WCO107_02_IUD "
					+ "\r\n" + "'" +  (String)jsonobj.get("MNG_CODE").toString().replace("'", "''") 			+ "'" 
					+ "\r\n" + " ," + MNG_SEQ 																	+ "" 
					+ "\r\n" + ",'" +  (String)jsonobj.get("MNG_COLUMN_NM").toString().replace("'", "''") 		+ "'" 
					+ "\r\n" + ",'" +  ((Boolean.valueOf((boolean) jsonobj.get("SEARCH_COLUMN_VIEW_FLAG"))) ? "1" : "0") 		+ "'"
					+ "\r\n" + ",'" +  (String)jsonobj.get("SEARCH_COLUMN_NM").toString().replace("'", "''") 	+ "'" 
					+ "\r\n" + ",'" +  IDEN_CHAR_BEGIN 															+ "'" 
					+ "\r\n" + ",'" +  IDEN_CHAR_END 															+ "'"
					+ "\r\n" + ",'"  + VIEW_SEQ 																+ "'"
					+ "\r\n" + ",'" +  ((Boolean.valueOf((boolean) jsonobj.get("USE_FLAG"))) ? "1" : "0") 		+ "'"
					+ "\r\n" + ",'" +  (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") 			+ "'" 
					+ "\r\n" + ",'" +  (String)jsonobj.get("IRU").toString().replace("'", "''")	 				+ "'" 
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
