package com.GroupWare.W0012;

import java.sql.*;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Iterator;

import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.ResponseCode;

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
@WebServlet("/com/GroupWare/W0012/jvFrmBP111_02_Window_IUD")
public class jvFrmBP111_02_Window_IUD extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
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
				
			while (iterator.hasNext())
			{
				JSONObject jsonObject = (JSONObject) iterator.next();
				
				String startDateStr  = (String)jsonObject.get("START_DATE");
				String endDateStr  = (String)jsonObject.get("END_DATE");
				SimpleDateFormat dt;
				SimpleDateFormat transFormat;
				
				dt = new SimpleDateFormat("yyyy-MM-dd");
				transFormat = new SimpleDateFormat("yyyyMMdd");
				
				Date startDate = dt.parse(startDateStr);
				Date endDate = dt.parse(endDateStr);
	
				String sDate = transFormat.format(startDate);
				String dDate = transFormat.format(endDate);
				
				String sql = "EXEC SP_WEB_FrmBP111_02_Window_IUD" 
				+ "\r\n"  + "@REG_DATE='" 			+ (String)jsonObject.get("REG_DATE").toString().trim().replace("'", "''") 		+ "'," 
				+ "\r\n"  + "@COL_SEQ='" 			+ (String)jsonObject.get("COL_SEQ").toString().trim().replace("'", "''") 		+ "',"     
				+ "\r\n"  + "@EMPLOYEE_NO='" 		+ (String)jsonObject.get("EMPLOYEE_NO").toString().trim().replace("'", "''") 	+ "',"
				+ "\r\n"  + "@DEPT_CODE='" 			+ (String)jsonObject.get("DEPT_CODE").toString().trim().replace("'", "''") 		+ "',"
				+ "\r\n"  + "@TITLE='" 				+ (String)jsonObject.get("TITLE").toString().trim().replace("'", "''") 			+ "',"
				+ "\r\n"  + "@DESCRIPTION='" 		+ (String)jsonObject.get("BIGO").toString().trim().replace("'", "''") 			+ "',"
				+ "\r\n"  + "@START_DATE='" 		+ sDate 																		+ "',"
				+ "\r\n"  + "@START_TIME='" 		+ (String)jsonObject.get("START_TIME").toString().trim().replace("'", "''") 	+ "',"   
				+ "\r\n"  + "@END_DATE='" 			+ dDate 																		+ "',"
				+ "\r\n"  + "@END_TIME='" 			+ (String)jsonObject.get("END_TIME").toString().trim().replace("'", "''") 		+ "',"
				+ "\r\n"  + "@IUD='" 		 		+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 			+ "'"   
				;	
							
				log.info(sql);
				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();			
			}
		}
			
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
