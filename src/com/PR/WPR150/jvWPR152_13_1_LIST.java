/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 - PLC정보
 * 파  일  명 : jvWPR152_13_LIST.java
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.03.09
 * 수정이력 
 *    1. 0000.00.00
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 자산등록 - PLC정보 탭을 보여주는 SP 실행
 ***************************************************************************/
package com.PR.WPR150;

import java.sql.*;
import java.util.Iterator;

import org.json.simple.JSONObject;

import com.CO.WCO100.jvWCO_101_01_IUD;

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
@WebServlet("/com/PR/WPR150/jvWPR152_13_1_LIST")
public class jvWPR152_13_1_LIST extends GenericServlet {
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
			
			String FACTORY_CODE = "";
			if (request.getParameter("FACTORY_CODE") != null) {
				FACTORY_CODE = request.getParameter("FACTORY_CODE");
			}
			
			String PLANT_CODE = "";
			if (request.getParameter("PLANT_CODE") != null) {
				PLANT_CODE = request.getParameter("PLANT_CODE");
			}
			
			String EQUIP_SYS_CD = "";
			if (request.getParameter("EQUIP_SYS_CD") != null) {
				EQUIP_SYS_CD = request.getParameter("EQUIP_SYS_CD");
			}
			
			String SEQ = "";
			if (request.getParameter("SEQ") != null) {
				SEQ = request.getParameter("SEQ");
			}
			
			String sql = "EXEC SP_WPR152_13_1_LIST "
						 + "'"  +     FACTORY_CODE	+	"'"
						 + ",'" +     PLANT_CODE	+	"'"
						 + ",'" +     EQUIP_SYS_CD	+	"'"
						 + ",'" +     SEQ	+	"'"
						 + ",'" + 	 request.getParameter("OPMAN_CODE")		+	"'";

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
