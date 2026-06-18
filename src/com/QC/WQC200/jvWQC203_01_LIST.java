/***************************************************************************
 * �봽濡쒓렇�옩紐� : �뭹吏덇�由�>�젣�뭹寃��궗>�꽦�쟻�꽌�벑濡�
 * �뙆  �씪  紐� : jvWQC203_01_LIST.java
 * �옉  �꽦  �옄 : 源�李쎌쁺
 * �옉  �꽦  �씪 : 2020.08.07
 * �닔�젙�씠�젰 
 *    1. 2020.08.07
 *       - �닔�젙�옄   : 源�李쎌쁺
 *       - �닔�젙�궡�뿭 : 

 * �꽕      紐� : �꽦�쟻�꽌�벑濡앹쓣 蹂댁뿬二쇰뒗 SP �떎�뻾
 ***************************************************************************/
package com.QC.WQC200;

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

@WebServlet("/com/QC/WQC200/jvWQC203_01_LIST")
public class jvWQC203_01_LIST extends GenericServlet {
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
				
			String sql = "EXEC SP_WQC203_01_LIST "
						+ "'" +  	request.getParameter("FACTORY_CODE")	+	"'"
						+ ",'" + 	request.getParameter("PLANT_CODE")		+	"'"
						+ ",'" + 	request.getParameter("PROD_TO_DATE")		+	"'"
						+ ",'" + 	request.getParameter("PROD_FROM_DATE")		+	"'"
						+ ",'" + 	request.getParameter("ORDER_CHECK")		+	"'"
						+ ",'" + 	request.getParameter("ORDER_TO_DATE")		+	"'"
						+ ",'" + 	request.getParameter("ORDER_FROM_DATE")		+	"'"
						+ ",'" + 	request.getParameter("ITEM_NAME")		+	"'"
						+ ",'" + 	request.getParameter("CUSTOMER")		+	"'"
						+ ",'" + 	request.getParameter("ORDER_GUBUN2")		+	"'"
						+ ",'" + 	request.getParameter("INSPECT_GBN")		+	"'";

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
