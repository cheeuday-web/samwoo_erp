/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>설비등록
 * 파  일  명 : jvWPR151_01_LIST.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.04.08
 * 수정이력 
 *    1. 2019.04.08
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 설비등록을 보여주는 SP 실행
 ***************************************************************************/
package com.PR.WPR150;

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

import com.CO.WCO100.jvWCO_101_01_IUD;

import lombok.extern.log4j.Log4j2;
@Log4j2
@WebServlet("/com/PR/WPR150/jvWPR151_01_LIST")
public class jvWPR151_01_LIST extends HttpServlet {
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
			
			String PLANT_CODE = "";
			if (request.getParameter("PLANT_CODE") != null) {
				PLANT_CODE = request.getParameter("PLANT_CODE");
			}
			
			String EQUIP_KIND2 = "";
			if (request.getParameter("EQUIP_KIND2") != null) {
				EQUIP_KIND2 = request.getParameter("EQUIP_KIND2");
			}
			
			String EQUIP_KIND3 = "";
			if (request.getParameter("EQUIP_KIND3") != null) {
				EQUIP_KIND3 = request.getParameter("EQUIP_KIND3");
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
			
			String SEARCH_EQUIP_CD = "";
			if (request.getParameter("SEARCH_EQUIP_CD") != null) {
				SEARCH_EQUIP_CD = request.getParameter("SEARCH_EQUIP_CD");
			}
			
			String SEARCH_EQUIP_NM = "";
			if (request.getParameter("SEARCH_EQUIP_NM") != null) {
				SEARCH_EQUIP_NM = request.getParameter("SEARCH_EQUIP_NM");
			}
			
			String SEARCH_PROD_NO = "";
			if (request.getParameter("SEARCH_PROD_NO") != null) {
				SEARCH_PROD_NO = request.getParameter("SEARCH_PROD_NO");
			}
			
			String SEARCH_EQUIP_SPEC = "";
			if (request.getParameter("SEARCH_EQUIP_SPEC") != null) {
				SEARCH_EQUIP_SPEC = request.getParameter("SEARCH_EQUIP_SPEC");
			}
			
			String SEARCH_CUSTOMER_NAME = "";
			if (request.getParameter("SEARCH_CUSTOMER_NAME") != null) {
				SEARCH_CUSTOMER_NAME = request.getParameter("SEARCH_CUSTOMER_NAME");
			}
			
			String SEARCH_BIGO = "";
			if (request.getParameter("SEARCH_BIGO") != null) {
				SEARCH_BIGO = request.getParameter("SEARCH_BIGO");
			}
			
			String SEARCH_FROM_DATE1 = "";
			if (request.getParameter("SEARCH_FROM_DATE1") != null) {
				SEARCH_FROM_DATE1 = request.getParameter("SEARCH_FROM_DATE1");
			}
			
			String SEARCH_TO_DATE1 = "";
			if (request.getParameter("SEARCH_TO_DATE1") != null) {
				SEARCH_TO_DATE1 = request.getParameter("SEARCH_TO_DATE1");
			}
			
			String SEARCH_FROM_DATE2 = "";
			if (request.getParameter("SEARCH_FROM_DATE2") != null) {
				SEARCH_FROM_DATE2 = request.getParameter("SEARCH_FROM_DATE2");
			}
			
			String SEARCH_TO_DATE2 = "";
			if (request.getParameter("SEARCH_TO_DATE2") != null) {
				SEARCH_TO_DATE2 = request.getParameter("SEARCH_TO_DATE2");
			}
			
			String SEARCH_EQUIP_KIND01 = "";
			if (request.getParameter("SEARCH_EQUIP_KIND01") != null) {
				SEARCH_EQUIP_KIND01 = request.getParameter("SEARCH_EQUIP_KIND01");
			}
			
			String SEARCH_EQUIP_KIND02 = "";
			if (request.getParameter("SEARCH_EQUIP_KIND02") != null) {
				SEARCH_EQUIP_KIND02 = request.getParameter("SEARCH_EQUIP_KIND02");
			}
			
			String USE_FLAG = "";
			if (request.getParameter("USE_FLAG") != null) {
				USE_FLAG = request.getParameter("USE_FLAG");
			}
			
			String sql = "EXEC SP_WPR151_01_LIST"
			           + "\r\n" + "@FACTORY_CODE           = '" + request.getParameter("FACTORY_CODE") + "',"
			           + "\r\n" + "@PLANT_CODE             = '" + PLANT_CODE + "',"
			           + "\r\n" + "@EQUIP_KIND             = '" + EQUIP_KIND + "',"
			           + "\r\n" + "@EQUIP_KIND2            = '" + EQUIP_KIND2 + "',"
			           + "\r\n" + "@EQUIP_KIND3            = '" + EQUIP_KIND3 + "',"
			           + "\r\n" + "@MNG_DEPT               = '" + MNG_DEPT + "',"
			           + "\r\n" + "@USE_DEPT               = '" + USE_DEPT + "',"
			           + "\r\n" + "@EQUIP_CD               = '" + EQUIP_CD + "',"
			           + "\r\n" + "@EQUIP_NM               = '" + EQUIP_NM + "',"
			           + "\r\n" + "@OPMAN_CODE             = '" + request.getParameter("OPMAN_CODE") + "',"
			           + "\r\n" + "@MANAGER_CODE           = '" + request.getParameter("MANAGER_CODE") + "',"			           
			           + "\r\n" + "@SEARCH_EQUIP_CD        = '" + SEARCH_EQUIP_CD + "',"
			           + "\r\n" + "@SEARCH_EQUIP_NM        = '" + SEARCH_EQUIP_NM + "',"
			           + "\r\n" + "@SEARCH_PROD_NO         = '" + SEARCH_PROD_NO + "',"
			           + "\r\n" + "@SEARCH_EQUIP_SPEC      = '" + SEARCH_EQUIP_SPEC + "',"
					   + "\r\n" + "@SEARCH_CUSTOMER_NAME   = '" + SEARCH_CUSTOMER_NAME + "',"
			           + "\r\n" + "@SEARCH_BIGO            = '" + SEARCH_BIGO + "',"
			           + "\r\n" + "@SEARCH_FROM_DATE1      = '" + SEARCH_FROM_DATE1 + "',"
			           + "\r\n" + "@SEARCH_TO_DATE1        = '" + SEARCH_TO_DATE1 + "',"
			           + "\r\n" + "@SEARCH_FROM_DATE2      = '" + SEARCH_FROM_DATE2 + "',"
			           + "\r\n" + "@SEARCH_TO_DATE2        = '" + SEARCH_TO_DATE2 + "',"
			           + "\r\n" + "@SEARCH_EQUIP_KIND01    = '" + SEARCH_EQUIP_KIND01 + "',"
			           + "\r\n" + "@SEARCH_EQUIP_KIND02    = '" + SEARCH_EQUIP_KIND02 + "',"
			           + "\r\n" + "@USE_FLAG               = '" + USE_FLAG + "'"
			           ;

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
