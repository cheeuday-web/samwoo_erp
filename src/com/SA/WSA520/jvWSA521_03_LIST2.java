package com.SA.WSA520;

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
@WebServlet("/com/SA/WSA520/jvWSA521_03_LIST2")
public class jvWSA521_03_LIST2 extends HttpServlet { 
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

			String InspectNo_c = (String)request.getParameter("ISPECT_NO_C").toString().trim().replace("'", "''") ;
			
			String sql = "EXEC SP_WSA521_03_LIST"
			+ "\r\n"  + "@FACTORY_CODE='" 	+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") + "'," 
			+ "\r\n"  + "@ORDER_NO='" 		+ (String)request.getParameter("ORDER_NO").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@ORDER_SEQNO='" 	+ (String)request.getParameter("ORDER_SEQNO").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@ITEM_CODE='" 		+ (String)request.getParameter("ITEM_CODE").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@PACKING_NO='" 	+ (String)request.getParameter("PACKING_NO").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@PACKING_SEQNO='" 	+ (String)request.getParameter("PACKING_SEQNO").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@INSPECT_NO='" 		+ (String)request.getParameter("INSPECT_NO").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@INSPECT_SEQNO='" 		+ (String)request.getParameter("INSPECT_SEQNO").toString().trim().replace("'", "''") 	+ "'" 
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
					tempJson.put("INSPECT_NO_C",InspectNo_c);
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));

				}
				itemList.add(tempJson);
//				returnObject.put("data", tempJson);
			}
			
		} catch (Exception e) {
//			throw new ServletException(e);
			 log.info("Error occurred: ", e);
			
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
//		returnObject.put("data", itemList);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}
