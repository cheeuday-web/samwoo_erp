/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>PLC정보 등록 
 * 파  일  명 : jvWPR153_01_LIST.java
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.03.09
 * 수정이력 
 *    1. 0000.00.00
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : PLC정보 등록을 보여주는 SP 실행
 ***************************************************************************/
package com.PR.WPR150;

import java.sql.*;
import java.util.Iterator;

import org.json.simple.JSONObject;
import org.json.simple.JSONArray;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

@WebServlet("/com/PR/WPR150/jvWPR153_01_LIST")
public class jvWPR153_01_LIST extends GenericServlet {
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
			
			String EQUIP_KIND = "";
			if (request.getParameter("EQUIP_KIND") != null) {
				EQUIP_KIND = request.getParameter("EQUIP_KIND");
			}
			
			String EQUIP_KIND2 = "";
			if (request.getParameter("EQUIP_KIND2") != null) {
				EQUIP_KIND2 = request.getParameter("EQUIP_KIND2");
			}
			
			String EQUIP_KIND3 = "";
			if (request.getParameter("EQUIP_KIND3") != null) {
				EQUIP_KIND2 = request.getParameter("EQUIP_KIND3");
			}
			
			String MNG_DEPT = "";
			if (request.getParameter("MNG_DEPT") != null) {
				MNG_DEPT = request.getParameter("MNG_DEPT");
			}
			
			String USE_DEPT = "";
			if (request.getParameter("USE_DEPT") != null) {
				USE_DEPT = request.getParameter("USE_DEPT");
			}
			
			String EQUIP_CD = "";
			if (request.getParameter("EQUIP_CD") != null) {
				EQUIP_CD = request.getParameter("EQUIP_CD");
			}
			
			String EQUIP_NM = "";
			if (request.getParameter("EQUIP_NM") != null) {
				EQUIP_NM = request.getParameter("EQUIP_NM");
			}
			
			String SEARCH_NAME = "";
			if (request.getParameter("SEARCH_NAME") != null) {
				SEARCH_NAME = request.getParameter("SEARCH_NAME");
			}
			
			String sql = "EXEC SP_WPR153_01_LIST "
						 + "'" +	request.getParameter("FACTORY_CODE") + "'"
						 + ",'" +	EQUIP_KIND		+	"'"
						 + ",'" +	EQUIP_KIND2		+	"'"
						 + ",'" +	EQUIP_KIND3		+	"'"
						 + ",'" +	MNG_DEPT		+	"'"
						 + ",'" +	USE_DEPT		+	"'"
						 + ",'" +	EQUIP_CD		+	"'"
						 + ",'" +	EQUIP_NM		+	"'"
						 + ",'" +	SEARCH_NAME		+	"'"
						 + ",'" +	request.getParameter("OPMAN_CODE") + "'";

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
