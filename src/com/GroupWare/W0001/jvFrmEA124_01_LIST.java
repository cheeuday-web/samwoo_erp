package com.GroupWare.W0001;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

@WebServlet("/com/GroupWare/W0001/jvFrmEA124_01_LIST")
public class jvFrmEA124_01_LIST extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
			ResultSet rs = null;

			JSONArray itemList = new JSONArray();
			
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
			conn = ds.getConnection();
			
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 

			String EMPLOYEE_NO = request.getParameter("EMPLOYEE_NO").trim().replace("'", "''");		
			String EA_EXE_ID = request.getParameter("EA_EXE_ID").trim().replace("'", "''");
			String TODATE1 = request.getParameter("TODATE1").trim().replace("'", "''");
			String FROMDATE1 = request.getParameter("FROMDATE1").trim().replace("'", "''");
			String REG_NAME = request.getParameter("REG_NAME").trim().replace("'", "''");
			String TODATE2 = request.getParameter("TODATE2").trim().replace("'", "''");
			String FROMDATE2 = request.getParameter("FROMDATE2").trim();		
			String CUSTOMER_NAME = request.getParameter("CUSTOMER_NAME").trim().replace("'", "''");
			String MATERIAL_CODE = request.getParameter("MATERIAL_CODE").trim().replace("'", "''");
			String MATERIAL_NAME = request.getParameter("MATERIAL_NAME").trim().replace("'", "''");
			String EA_TITLE = request.getParameter("EA_TITLE").trim().replace("'", "''");
			String EABUS_NO = request.getParameter("EABUS_NO").trim().replace("'", "''");
			String STATUS = request.getParameter("STATUS").trim().replace("'", "''");
			String TIME = request.getParameter("TIME").trim().replace("'", "''");
	
			String sql = "EXEC SP_WEB_FrmEA124_01_LIST '"
					+ EMPLOYEE_NO + "','"
					+ EA_EXE_ID  + "','"
					+ TODATE1  + "','"
					+ FROMDATE1  + "','"
					+ REG_NAME  + "','"
					+ TODATE2  + "','"
					+ FROMDATE2  + "','"
					+ CUSTOMER_NAME  + "','"
					+ MATERIAL_CODE  + "','"
					+ MATERIAL_NAME  + "','"
					+ EA_TITLE  + "','"
					+ EABUS_NO  + "','"
					+ STATUS  + "','"
					+ TIME  + "'";

			System.out.println(sql);
			
			rs = stmt.executeQuery(sql);
			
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
			throw new ServletException(e);
			
		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}
		PrintWriter out = response.getWriter();
		out.print(itemList);
		out.flush();

	}
}
