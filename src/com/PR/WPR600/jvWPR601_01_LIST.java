package com.PR.WPR600;

import java.sql.*; 
import org.json.simple.JSONObject;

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
@WebServlet("/com/PR/WPR600/jvWPR601_01_LIST")
public class jvWPR601_01_LIST extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;
	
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

			String sql = "EXEC SP_WPR601_01_LIST"
			+ "\r\n"  + "@USER_ID='" 			+ (String)request.getParameter("USER_ID").toString().trim().replace("'", "''") 			+ "',"  
			+ "\r\n"  + "@PALLET_TYPE='" 		+ (String)request.getParameter("PALLET_TYPE").toString().trim().replace("'", "''") 		+ "',"   // 파렛트 유형
			+ "\r\n"  + "@REG_NAME='" 			+ (String)request.getParameter("REG_NAME").toString().trim().replace("'", "''") 		+ "',"   // 등록자
			+ "\r\n"  + "@FROMDATE='" 			+ (String)request.getParameter("FROMDATE").toString().trim().replace("'", "''") 		+ "',"   // 등록일1
			+ "\r\n"  + "@TODATE='" 			+ (String)request.getParameter("TODATE").toString().trim().replace("'", "''") 			+ "',"   // 등록일2
			+ "\r\n"  + "@PLANT_CODE='" 		+ (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''") 		+ "',"   // 사업장
			+ "\r\n"  + "@STATUS_GBN='" 		+ (String)request.getParameter("STATUS_GBN").toString().trim().replace("'", "''") 		+ "'"    // 파렛트상태
			;

			log.info(sql);

			stmtRead = conn.createStatement();
			rs = stmtRead.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();

			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
				}
				itemList.add(tempJson);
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