package com.PR.WPR600;

import java.sql.*; 
import java.util.Iterator;

import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.ResponseCode;
import com.login.jvLogin02;

import lombok.extern.log4j.Log4j2;

import org.json.simple.JSONArray;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

@Log4j2
@WebServlet("/com/PR/WPR600/jvWPR601_01_IUD")
public class jvWPR601_01_IUD extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;
	
			String data; 
			
			String strMsg		=	"";
			String strSuccess	=	"true";

			JSONArray itemList = new JSONArray();
		    JSONObject returnObject = new JSONObject(); // 리턴
		    
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), 		//JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.
			
			data = (String) request.getParameter("items");
			if (data != null) {
				JSONArray array = null;
				if (data.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(data);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (data.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(data);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {

					JSONObject jsonObject = (JSONObject) iterator.next();		

					String sql = "EXEC SP_WPR601_01_IUD"
					+ "\r\n"  + "@PALLET_CODE='" 			+ (String)jsonObject.get("PALLET_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@PALLET_TYPE='" 			+ (String)jsonObject.get("PALLET_TYPE_CODE").toString().trim().replace("'", "''") 		+ "',"     
					+ "\r\n"  + "@INPUT_DATE='" 			+ (String)jsonObject.get("INPUT_DATE2").toString().trim().replace("'", "''") 			+ "',"
					+ "\r\n"  + "@OPMAN_CODE='" 			+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "',"
					+ "\r\n"  + "@IUD='" 					+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 					+ "',"
					+ "\r\n"  + "@FACTORY_CODE='" 			+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "',"
					+ "\r\n"  + "@STATUS_GBN='" 			+ (String)jsonObject.get("STATUS_GBN").toString().trim().replace("'", "''") 			+ "',"
					+ "\r\n"  + "@PLANT_CODE='" 		 	+ (String)jsonObject.get("PLANT_CODE").toString().trim().replace("'", "''") 			+ "',"   
					+ "\r\n"  + "@STATUS_CHANGE_DATE='" 	+ (String)jsonObject.get("STATUS_CHANGE_DATE2").toString().trim().replace("'", "''") 	+ "'"   
					;
					
		
					log.info(sql);
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
			
				}
				
			}
			conn.commit();
			
		} catch (Exception e) {
//			throw new ServletException(e);
		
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
		returnObject.put("data", itemList);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}