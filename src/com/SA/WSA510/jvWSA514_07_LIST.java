/***************************************************************************
 * 占쎈늄嚥≪뮄�젃占쎌삪筌륅옙 : 占쎌겫占쎈씜�꽴占썹뵳占�>筌띲끉�뀱�꽴占썹뵳占�>占쎌뜞/�겫袁㏓┛癰귨옙 筌띲끉�뀱 筌욌쵌��
 * 占쎈솁  占쎌뵬  筌륅옙 : jvWSA514_07_LIST.java
 * 占쎌삂  占쎄쉐  占쎌쁽 : 占쎈�占쎈뼄占쎈염
 * 占쎌삂  占쎄쉐  占쎌뵬 : 2019.04.29
 * 占쎈땾占쎌젟占쎌뵠占쎌젾 
 *    1. 2019.04.29
 *       - 占쎈땾占쎌젟占쎌쁽   : 占쎈�占쎈뼄占쎈염
 *       - 占쎈땾占쎌젟占쎄땀占쎈열 : 

 * 占쎄퐬      筌륅옙 : 占쎌뜞/�겫袁㏓┛癰귨옙 筌띲끉�뀱 筌욌쵌�� - 椰꾧퀡�삋筌ｌ꼶�� 占쎄틙 占쎌겱占쎌넺占쎌뱽 癰귣똻肉т틠�눖�뮉 SP 占쎈뼄占쎈뻬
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

@WebServlet("/com/SA/WSA510/jvWSA514_07_LIST")
public class jvWSA514_07_LIST extends GenericServlet {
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
					sc.getInitParameter("username"),	// DBMS 占쎄텢占쎌뒠占쎌쁽 占쎈툡占쎌뵠占쎈탵
					sc.getInitParameter("password"));	// DBMS 占쎄텢占쎌뒠占쎌쁽 占쎈릊占쎌깈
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
				
			String sql = "EXEC SP_WSA514_07_LIST "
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
