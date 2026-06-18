package com.SA.WSA300;

import com.etc.ResponseCode;
import lombok.extern.log4j.Log4j2;
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.sql.DataSource;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.*;

@Log4j2
@WebServlet("/com/SA/WSA310/jvWSA314_01_LIST")
public class jvWSA314_01_LIST extends HttpServlet {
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
			
			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
			conn = ds.getConnection();	
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			String sql = "";
			sql = "EXEC SP_WSA314_02_LIST_" + request.getParameter("TYPE")
					+ "\r\n"  + "@FACTORY_CODE='" 	+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''")	 	+ "',"
					+ "\r\n"  + "@SDATE='" 			+  request.getParameter("SDATE")			+ "',"
					+ "\r\n"  + "@EDATE='" 			+  request.getParameter("EDATE")			+ "',"
					+ "\r\n"  + "@SEARCH_MONTH='" 	+  request.getParameter("SEARCH_MONTH")	+ "',"
					+ "\r\n"  + "@PLANT_CODE='"		+  (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''")		+ "',"
					+ "\r\n"  + "@ORDER_GBN='"		+  (String)request.getParameter("ORDER_GUBUN").toString().trim().replace("'", "''")		+ "'"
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

			log.error("Error occurred: ", e);
			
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
