package com.SA.WSA300;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/SA/WSA300/jvWSA312_LAST_CONSIGNEE_INFO")
public class jvWSA312_LAST_CONSIGNEE_INFO extends HttpServlet { 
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
	
			JSONArray itemList = new JSONArray();
		    JSONObject returnObject = new JSONObject(); // 리턴
			
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			
			request.setCharacterEncoding("UTF-8"); 
			
			String GBN_CODE = "1";
			if (request.getParameter("GBN_CODE") != null) {
				GBN_CODE = (String)request.getParameter("GBN_CODE").toString().trim().replace("'", "''");
			}
			
			String sql = "";
			if (GBN_CODE.equals("1") || GBN_CODE == "1") {
				sql = "EXEC SP_WSA312_LAST_CONSIGNEE_INFO"
					+ "\r\n"  + "@FACTORY_CODE='"	+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "'," // 사업장
					+ "\r\n"  + "@CUSTOMER_CODE='"	+ (String)request.getParameter("CUSTOMER_CODE").toString().trim().replace("'", "''") 		+ "'" //바이어 거래처코드 
				;
			} else {
				sql = "EXEC SP_WSA312_LAST_CONSIGNEE_INFO2"
					+ "\r\n"  + "@FACTORY_CODE='"	+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "'," // 사업장
					+ "\r\n"  + "@CUSTOMER_CODE='"	+ (String)request.getParameter("CUSTOMER_CODE").toString().trim().replace("'", "''") 		+ "'" //바이어 거래처코드 
				;
			}
			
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
