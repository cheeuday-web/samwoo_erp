package com.CO.WCO500;

import java.sql.*;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

import org.json.simple.JSONArray;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

@Log4j2
@WebServlet("/com/CO/WCO500/jvWCO506_01_LIST")
public class jvWCO506_01_LIST extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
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
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			String MATERIAL_FLAG = request.getParameter("MATERIAL_FLAG").trim().replace("'", "''");
			String MATERIAL_CODE = request.getParameter("MATERIAL_CODE").trim().replace("'", "''");
			String MATERIAL_NAME = request.getParameter("MATERIAL_NAME").trim().replace("'", "''");
			String MATERIAL_SPEC = request.getParameter("MATERIAL_SPEC").trim().replace("'", "''");
			String ITEM_KIND1 = request.getParameter("ITEM_KIND1").trim().replace("'", "''");
			String ITEM_KIND2 = request.getParameter("ITEM_KIND2").trim().replace("'", "''");
			String ITEM_KIND3 = request.getParameter("ITEM_KIND3").trim().replace("'", "''");
			String USE_FLAG = request.getParameter("USE_FLAG").trim().replace("'", "''");
			
			String PROD_DEPT = "";
			if (request.getParameter("PROD_DEPT") != null) {
				PROD_DEPT = request.getParameter("PROD_DEPT").trim().replace("'", "''");
			}
			
			String SEARCH_GUBUN = "";
			if (request.getParameter("SEARCH_GUBUN") != null) {
				SEARCH_GUBUN = request.getParameter("SEARCH_GUBUN").trim().replace("'", "''");
			}
	
			String sql = "EXEC SP_WCO506_01_LIST "
					+ "'" + MATERIAL_FLAG + "'"
					+ ",'" + ITEM_KIND1 + "'"
					+ ",'" + ITEM_KIND2 + "'"
					+ ",'" + ITEM_KIND3 + "'"
					+ ",'" + MATERIAL_CODE + "'"
					+ ",'" + MATERIAL_NAME + "'"
					+ ",'" + MATERIAL_SPEC + "'"
					+ ",'" + PROD_DEPT + "'"
					+ ",'" + USE_FLAG + "'"
					+ ",'" + SEARCH_GUBUN + "'";	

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
		returnObject.put("data",	itemList);	

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}
