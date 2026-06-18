/***************************************************************************
 * 프로그램명 : 품질관리>제품검사>성적서등록 - 서류구비
 * 파  일  명 : jvWQC203_WIN01_LIST.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.03.20
 * 수정이력 
 *    1. 2019.03.20
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 서류구비를 보여주는 SP 실행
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

@WebServlet("/com/QC/WQC200/jvWQC203_WIN01_LIST")
public class jvWQC203_WIN01_LIST extends GenericServlet {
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
				
			String sql = "EXEC SP_WQC203_WIN01_LIST "
						 + "'" +     request.getParameter("FACTORY_CODE")	+	"'"
						 + ",'" + 	 request.getParameter("INSPECT_SHEET_NO")		+	"'"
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
