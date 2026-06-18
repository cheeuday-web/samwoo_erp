/***************************************************************************
 * �봽濡쒓렇�옩紐� : �쁺�뾽愿�由�>留ㅼ텧愿�由�>�썡/遺꾧린蹂� 留ㅼ텧 吏묎퀎
 * �뙆  �씪  紐� : jvWSA514_06_LIST.java
 * �옉  �꽦  �옄 : �넀�떎�뿰
 * �옉  �꽦  �씪 : 2019.04.29
 * �닔�젙�씠�젰 
 *    1. 2019.04.29
 *       - �닔�젙�옄   : �넀�떎�뿰
 *       - �닔�젙�궡�뿭 : 

 * �꽕      紐� : �썡/遺꾧린蹂� 留ㅼ텧 吏묎퀎 - 嫄곕옒泥섎퀎 �꺆 �쁽�솴�쓣 蹂댁뿬二쇰뒗 SP �떎�뻾
 ***************************************************************************/
package com.SA.WSA510;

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

@WebServlet("/com/SA/WSA510/jvWSA514_06_LIST")
public class jvWSA514_06_LIST extends GenericServlet {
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
					sc.getInitParameter("username"),	// DBMS �궗�슜�옄 �븘�씠�뵒
					sc.getInitParameter("password"));	// DBMS �궗�슜�옄 �븫�샇
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8");
				
			String FROM_DATE = request.getParameter("FROM_DATE").trim().replace("'", "''");
			String TO_DATE = request.getParameter("TO_DATE").trim().replace("'", "''");
			
			String CUSTOMER = "";
			if (request.getParameter("CUSTOMER") != null) {
				CUSTOMER = request.getParameter("CUSTOMER");
			}
			String PLANT_CODE = "";
			if (request.getParameter("PLANT_CODE") != null) {
				PLANT_CODE = request.getParameter("PLANT_CODE");
			}
			String SALE_CHARGE = "";
			if (request.getParameter("SALE_CHARGE") != null) {
				SALE_CHARGE = request.getParameter("SALE_CHARGE");
			}
			String SEARCH_ITEM_NAME = "";
			if (request.getParameter("SEARCH_ITEM_NAME") != null) {
				SEARCH_ITEM_NAME = request.getParameter("SEARCH_ITEM_NAME");
			}
			String DEPT_CODES = "";
			if (request.getParameter("DEPT_CODES") != null) {
				DEPT_CODES = request.getParameter("DEPT_CODES");
			}
				
			String sql = "EXEC SP_WSA514_06_LIST "
						 +  "'"  +  request.getParameter("FACTORY_CODE")	+	"'"
						 + ",'" + 	 PLANT_CODE	+	"'"
						 + ",'" + 	 FROM_DATE	+	"'"
						 + ",'" + 	 TO_DATE	+	"'"
						 + ",'" + 	 request.getParameter("UNIT")	+	"'"
						 + ",'" + 	 SALE_CHARGE	+	"'"
						 + ",'" + 	 SEARCH_ITEM_NAME	+	"'"
						 + ",'" + 	 DEPT_CODES	+	"'"
			 			+ ",'" + 	 request.getParameter("OPMAN_CODE")	+	"'";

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
