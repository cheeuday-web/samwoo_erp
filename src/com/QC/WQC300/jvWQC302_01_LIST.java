/***************************************************************************
 * 프로그램명 : 품질관리>자재검사>수입검사등록
 * 파  일  명 : jvWQC302_01_LIST.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.01.13
 * 수정이력 
 *    1. 2020.01.13
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 수입검사등록
 ***************************************************************************/
package com.QC.WQC300;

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

@WebServlet("/com/QC/WQC300/jvWQC302_01_LIST")
public class jvWQC302_01_LIST extends GenericServlet {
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
			
			String FAKE_INPUT_FROM = "";
			if (request.getParameter("FAKE_INPUT_FROM") != null) {
				FAKE_INPUT_FROM = request.getParameter("FAKE_INPUT_FROM").trim().replace("'", "''");
			}
			
			String FAKE_INPUT_TO = "";
			if (request.getParameter("FAKE_INPUT_TO") != null) {
				FAKE_INPUT_TO = request.getParameter("FAKE_INPUT_TO").trim().replace("'", "''");
			}
			
			String ORDER_DATE_FROM = "";
			if (request.getParameter("ORDER_DATE_FROM") != null) {
				ORDER_DATE_FROM = request.getParameter("ORDER_DATE_FROM").trim().replace("'", "''");
			}
			
			String ORDER_DATE_TO = "";
			if (request.getParameter("ORDER_DATE_TO") != null) {
				ORDER_DATE_TO = request.getParameter("ORDER_DATE_TO").trim().replace("'", "''");
			}
			
			String SEARCH_CUST_NAME = "";
			if (request.getParameter("SEARCH_CUST_NAME") != null) {
				SEARCH_CUST_NAME = request.getParameter("SEARCH_CUST_NAME").trim().replace("'", "''");
			}
			
			String SEARCH_ITEM_NAME = "";
			if (request.getParameter("SEARCH_ITEM_NAME") != null) {
				SEARCH_ITEM_NAME = request.getParameter("SEARCH_ITEM_NAME").trim().replace("'", "''");
			}
			
			String ORDER_NO = "";
			if (request.getParameter("ORDER_NO") != null) {
				ORDER_NO = request.getParameter("ORDER_NO").trim().replace("'", "''");
			}
			
			String STATE_GBN = "2";
			if (request.getParameter("STATE_GBN") != null) {
				STATE_GBN = request.getParameter("STATE_GBN").trim().replace("'", "''");
			}

			String PLANT_CODE = "";
			if (request.getParameter("PLANT_CODE") != null) {
				PLANT_CODE = request.getParameter("PLANT_CODE").trim().replace("'", "''");
			}

			String SEARCH_NAME = "";
			if (request.getParameter("SEARCH_NAME") != null) {
				SEARCH_NAME = request.getParameter("SEARCH_NAME").trim().replace("'", "''");
			}
			
			String sql = "EXEC SP_WQC302_01_LIST "
						 + "'" +     request.getParameter("FACTORY_CODE")	+	"'"
						 + ",'" + 	 FAKE_INPUT_FROM		+	"'"
						 + ",'" + 	 FAKE_INPUT_TO			+	"'"
						 + ",'" + 	 ORDER_DATE_FROM		+	"'"
						 + ",'" + 	 ORDER_DATE_TO			+	"'"
						 + ",'" + 	 SEARCH_CUST_NAME		+	"'"
						 + ",'" + 	 SEARCH_ITEM_NAME		+	"'"
						 + ",'" + 	 ORDER_NO				+	"'"
			 			 + ",'" + 	 STATE_GBN				+	"'"
			 			 + ",'" + 	 PLANT_CODE				+	"'"
			 			 + ",'" + 	 SEARCH_NAME			+	"'";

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
			
//			String mCode = "";
//			String gFlag = "";
//			String gFlagName = "";
//			JSONObject detailList = new JSONObject();
//			int cnt = 1;
//			
//			JSONObject customRecord = new JSONObject();
//			JSONArray customStore = new JSONArray();
//			
//			for (int i=0; i<itemList.size(); i++) {
//				JSONObject rec = (JSONObject)itemList.get(i);
//				
//				String ST_ITEMCD = (String)rec.get("ST_ITEMCD").toString();
//				String MATERIAL_CODE = (String)rec.get("MATERIAL_CODE").toString();
//				String GR_FLAG = (String)rec.get("GR_FLAG").toString();
//				
//				if (mCode.equals("")) {
//					mCode = MATERIAL_CODE;
//				}
//				
//				if (gFlag.equals("")) {
//					gFlag = GR_FLAG;
//				}
//				
//				if (gFlagName.equals("")) {
//					gFlagName = (String)rec.get("GR_NAME").toString();
//				}
//				
//				
//				
//				String titleN = "INS_" + ST_ITEMCD + "_NAME";
//				String titleC = "INS_" + ST_ITEMCD;
//				String titleD = "INS_CODE" + cnt;
//				
//				if (GR_FLAG.equals("2")) {
//					detailList.put(titleD, ST_ITEMCD);
//				}
//				
//				if ((mCode.equals(MATERIAL_CODE) == true) && (gFlag.equals(GR_FLAG) == true)) {
//					
//				}
//			}
			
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
