/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 점검이력 탭 점검항목설정 도움화면
 * 파  일  명 : jvWPR152_WIN05_IUD.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.27
 * 수정이력 
 *    1. 2020.02.27
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 점검이력 탭 점검항목설정 도움화면 수정 SP
 ***************************************************************************/
package com.PR.WPR150;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.Iterator;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

@WebServlet("/com/PR/WPR150/jvWPR152_WIN05_IUD")
public class jvWPR152_WIN05_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;

		String query = "";
		String data;
		
		String strReturn 	=	"";
		String strMsg		=	"";
		String strSuccess	=	"true";
		

		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC
																			// URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			conn.setAutoCommit(false); 
			
			data = (String) request.getParameter("data");
			
			if (data != null) {
				JSONArray array = null;
				if (data.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(data);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
					
				} else if (data.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(data);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {
					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String COL_SEQ = "";
					if (jsonobj.get("COL_SEQ") != null) {
						COL_SEQ = (String) jsonobj.get("COL_SEQ").toString().replace("'", "''");
					}
					
					String INSPECT_SCOPE = "";
					if (jsonobj.get("INSPECT_SCOPE") != null) {
						INSPECT_SCOPE = (String) jsonobj.get("INSPECT_SCOPE").toString().replace("'", "''");
					}
					
					String INSPECT_NAME = "";
					if (jsonobj.get("INSPECT_NAME") != null) {
						INSPECT_NAME = (String) jsonobj.get("INSPECT_NAME").toString().replace("'", "''");
					}
					
					String VIEW_SEQ = "";
					if (jsonobj.get("VIEW_SEQ") != null) {
						VIEW_SEQ = (String) jsonobj.get("VIEW_SEQ").toString().replace("'", "''");
					}
					
					String SELECT_FLAG = "";
					if (jsonobj.get("SELECT_FLAG") != null) {
						SELECT_FLAG = ((Boolean.valueOf((boolean) jsonobj.get("SELECT_FLAG"))) ? "1" : "0");
					}
					
					// 선택된 경우에만 IUD 처리 !!
					if (SELECT_FLAG.equals("1")) {
						query = "EXEC SP_WPR152_WIN05_IUD " 
								+ "'"  +  (String) jsonobj.get("EQUIP_SYS_CD").toString().replace("'", "''")	+ "'"
								+ ",'" +  COL_SEQ	 		+ "'"
								+ ",'" +  INSPECT_SCOPE 	+ "'"
								+ ",'" +  INSPECT_NAME		+ "'"
								+ ",'" +  VIEW_SEQ			+ "'"
								+ ",'" + (String)jsonobj.get("IUD").toString().replace("'", "''")		 + "'"
		  						+ ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'";
					
						System.out.println(query);
						
						stmt = conn.prepareStatement(query);
						stmt.executeUpdate();
					}
				}
			}
			
			conn.commit(); 
			
		}  catch (Exception e) {
			
			try {
				if(conn != null){
					conn.rollback();
				}
			} 
			catch (Exception exConn) {
			}
			
			
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}

		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}
		
		response.setContentType("text/html; charset=EUC-KR");
		strMsg = strMsg.replace("'", " ");
		strReturn = "{'success':" + strSuccess + ",'data':'','message':'" + strMsg + "'}";
		
		PrintWriter out = response.getWriter();
		out.print(strReturn);
		out.flush();
		out.close();
	}
}
