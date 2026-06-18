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
@WebServlet("/com/CO/WCO100/jvWCO_101_01_IUD")
public class jvWCO_101_01_IUD extends HttpServlet {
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
			
			//1. 메인 공통코드 등록
			if (request.getParameter("TCO101VO_MAIN") != null) {
				
				String TCO101VO_MAIN = (String) request.getParameter("TCO101VO_MAIN");
				
				JSONArray array = null;
				if (TCO101VO_MAIN.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TCO101VO_MAIN);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TCO101VO_MAIN.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TCO101VO_MAIN);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {
					JSONObject jsonobj = (JSONObject) iterator.next();
					
					
					String sql = "EXEC SP_WEB_F_CO_101_01_IUD"		
					+ "\r\n"+ "@CODE_ID1='" +  (String)jsonobj.get("CODE_ID1").toString().replace("'", "''")	+	"'"
					+ "\r\n"+ ",@CODE_ID2='" + (String)jsonobj.get("CODE_ID2").toString().replace("'", "''")	+	"'"	
					+ "\r\n"+ ",@CODE_NAME_ABBR='" + (String)jsonobj.get("CODE_NAME_ABBR").toString().replace("'", "''")	+	"'"
					+ "\r\n"+ ",@CODE_NAME_FULL='" + (String)jsonobj.get("CODE_NAME_FULL").toString().replace("'", "''") + "'"
					+ "\r\n"+ ",@UP_LEVEL_CODE='" + (String)jsonobj.get("UP_LEVEL_CODE1").toString().replace("'", "''") + "'"
					+ "\r\n"+ ",@UP_LEVEL_FLAG='" + (String)jsonobj.get("UP_LEVEL_FLAG").toString().replace("'", "''") + "'"
					+ "\r\n"+ ",@ETC='" + (String)jsonobj.get("ETC").toString().replace("'", "''") + "'"
					+ "\r\n"+ ",@VIEW_SEQ=" +  jsonobj.get("VIEW_SEQ")	+	""	
					+ "\r\n"+ ",@OPMAN_CODE='" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'"
					+ "\r\n"+ ",@PROCESS_FLAG='" + (String)jsonobj.get("IUD")	+	"'"
					;
					
					System.out.println(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
				
			}

			//2.디테일 공통코드 등록
			if (request.getParameter("TCO101VO_DETAIL") != null) {
				String TCO101VO_DETAIL = (String) request.getParameter("TCO101VO_DETAIL");
				
				System.out.println("TCO101VO_DETAIL__");
				System.out.println(request.getParameter("TCO101VO_DETAIL"));
				
				JSONArray array = null;
				
				if (TCO101VO_DETAIL.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TCO101VO_DETAIL);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				}else if (TCO101VO_DETAIL.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TCO101VO_DETAIL);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {
					JSONObject jsonobj = (JSONObject) iterator.next();
					
					System.out.println((String)jsonobj.get("CODE_ID1").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("CODE_ID2").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("ORGIN_CODE_ID2").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("CODE_NAME_ABBR").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("CODE_NAME_FULL").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("UP_LEVEL_CODE2").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("UP_LEVEL_FLAG").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("ETC").toString().replace("'", "''"));
					
					System.out.println((String)jsonobj.get("VIEW_SEQ").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("IUD").toString().replace("'", "''"));
					//쿼리실행
					String sql = "EXEC SP_WEB_F_CO_101_02_IUD " 

					+ "\r\n"+ "@CODE_ID1='" +(String)jsonobj.get("CODE_ID1").toString().replace("'", "''")+"'"
					+ "\r\n"+ ",@CODE_ID2='" +(String)jsonobj.get("CODE_ID2").toString().replace("'", "''")+"'"								
					+ "\r\n"+ ",@ORGIN_CODE_ID2='" + (String)jsonobj.get("ORGIN_CODE_ID2").toString().replace("'", "''")	+	"'"	
					+ "\r\n"+ ",@CODE_NAME_ABBR='" + (String)jsonobj.get("CODE_NAME_ABBR").toString().replace("'", "''")	+	"'"
					+ "\r\n"+ ",@CODE_NAME_FULL='" + (String)jsonobj.get("CODE_NAME_FULL").toString().replace("'", "''") + "'"
					+ "\r\n"+ ",@UP_LEVEL_CODE='" + (String)jsonobj.get("UP_LEVEL_CODE2").toString().replace("'", "''") + "'"
					+ "\r\n"+ ",@UP_LEVEL_FLAG='" + (String)jsonobj.get("UP_LEVEL_FLAG").toString().replace("'", "''") + "'"
					+ "\r\n"+ ",@ETC='" + (String)jsonobj.get("ETC").toString().replace("'", "''") + "'"
					+ "\r\n"+ ",@VIEW_SEQ=" +  jsonobj.get("VIEW_SEQ")	+	""	
					+ "\r\n"+ ",@OPMAN_CODE='" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'"
					+ "\r\n"+ ",@PROCESS_FLAG='" + (String)jsonobj.get("IUD").toString().replace("'", "''") + "'";
					System.out.println(sql);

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
