package com.SA.WSA300;

import com.etc.ResponseCode;
import lombok.extern.log4j.Log4j2;
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import java.io.IOException;
import java.io.PrintWriter;
import java.math.BigDecimal;
import java.sql.*;
import java.util.Iterator;

@Log4j2 
@WebServlet("/com/SA/WSA300/jvWSA312_01_D")
public class jvWSA312_01_D extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

			Connection conn = null;
			PreparedStatement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;
	
			String strMsg			=	"";
			String systemMsg		=	"";
			String strSuccess		=	"true";

		    JSONObject returnObject = new JSONObject(); // 리턴
		

		try {

			// 요청 파라미터 검증
			String TSA307VO = request.getParameter("TSA307VO");

			if (TSA307VO == null || TSA307VO.isEmpty()) {
				throw new IllegalArgumentException("TSA307VO is required");
			}

			// json 파싱
			JSONArray array = null;
			if (TSA307VO.startsWith("{")) {
				JSONParser parser = new JSONParser();
				JSONObject obj = (JSONObject) parser.parse(TSA307VO);
				array = new JSONArray();
				array.add(obj);
			} else if (TSA307VO.startsWith("[")) {
				array = (JSONArray) JSONValue.parse(TSA307VO);
			} else {
				throw new IllegalArgumentException("Invalid JSON format");
			}


			// DB 연결
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), 		//JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.
			
			conn.setAutoCommit(false);




			// 트랜잭션 처리
			Iterator<JSONObject> iterator = array.iterator();

			while (iterator.hasNext()) {

				JSONObject jsonobj = (JSONObject) iterator.next();

				String FACTORY_CODE  = getString(jsonobj, "FACTORY_CODE");
				String ORDER_NO      = getString(jsonobj, "ORDER_NO");
				String ORDER_HISTNO  = getString(jsonobj, "ORDER_HISTNO");
				String IUD           = getString(jsonobj, "IUD");
				String OPMAN_CODE    = getString(jsonobj, "OPMAN_CODE");


				String sql  = "EXEC SP_WSA312_01_D"
						+ "\r\n"  + "@FACTORY_CODE ='" 		  	+ FACTORY_CODE			+ "',"
						+ "\r\n"  + "@ORDER_NO ='" 				+ ORDER_NO				+ "',"
						+ "\r\n"  + "@ORDER_HISTNO ='" 			+ ORDER_HISTNO			+ "',"
						+ "\r\n"  + "@IUD='" 					+ IUD					+ "',"
						+ "\r\n"  + "@OPMAN_CODE='" 			+ OPMAN_CODE 			+ "'"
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
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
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

	public static String getString(JSONObject obj, String key) {
		if (obj == null || obj.get(key) == null) {
			return "";
		}
		return obj.get(key)
				.toString()
				.trim()
				.replace("'", "''");
	}

}