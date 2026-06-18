package com.CO.WCO100;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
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

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/CO/WCO100/jvWCO103_01_LIST")
public class jvWCO103_01_LIST extends HttpServlet {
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
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 

			String FACTORY_CODE = request.getParameter("FACTORY_CODE");
			
			String PLANT_CODE = "";
			if (request.getParameter("PLANT_CODE") != null) {
				PLANT_CODE = request.getParameter("PLANT_CODE");
			}
			String TYPE_FLAG = "";
			if (request.getParameter("TYPE_FLAG") != null) {
				TYPE_FLAG = request.getParameter("TYPE_FLAG");
			}
			String NOW_QTY_FLAG  = "";
			if (request.getParameter("NOW_QTY_FLAG") != null) {
				NOW_QTY_FLAG = request.getParameter("NOW_QTY_FLAG");
			}		
			String GUBUN  = "0";
			if (request.getParameter("GUBUN") != null) {
				GUBUN = request.getParameter("GUBUN");
			}			
			String sql = "EXEC SP_WCO103_01_LIST "
					+ "'" + FACTORY_CODE + "'"
					+ ",'" + PLANT_CODE + "'"
					+ ",'" + TYPE_FLAG + "'"
					+ ",'" + NOW_QTY_FLAG + "'"
					+ ",'" + GUBUN + "'"
					;

			log.info(sql);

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
