/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 - 매뉴얼/취급설명서 탭 수정
 * 파  일  명 : jvWPR152_11_IUD.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.03.02
 * 수정이력 
 *    1. 2020.03.02
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 - 매뉴얼/취급설명서 탭 수정 SP
 ***************************************************************************/
package com.PR.WPR150;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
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

import com.CO.WCO100.jvWCO_101_01_IUD;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;
@Log4j2
@WebServlet("/com/PR/WPR150/jvWPR152_11_IUD")
public class jvWPR152_11_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		String query = "";
		String data;
		
		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

		String strMsg			=	"";
		String systemMsg		=	"";
		String strSuccess		=	"true";
	    JSONObject returnObject = new JSONObject(); // 리턴
		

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

				System.out.println(array);
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {
					JSONObject jsonobj = (JSONObject) iterator.next();
					

					System.out.println(jsonobj);
					
					
					String DOCU_NAME = "";
					if (jsonobj.get("DOCU_NAME") != null) {
						DOCU_NAME = (String)jsonobj.get("DOCU_NAME").toString().replace("'", "''");
					}
					
					String FILE_SIZE = "";
					if (jsonobj.get("FILE_SIZE") != null) {
						FILE_SIZE = (String)jsonobj.get("FILE_SIZE").toString().replace("'", "''");
					}
					
					String FILE_TYPE = "";
					if (jsonobj.get("FILE_TYPE") != null) {
						FILE_TYPE = (String)jsonobj.get("FILE_TYPE").toString().replace("'", "''");
					}
					
					query = "EXEC SP_WPR152_11_IUD " 
							+ "'"  +  (String) jsonobj.get("EQUIP_SYS_CD").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  (String) jsonobj.get("DOCU_CODE").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  DOCU_NAME				+ "'"
							+ ",'" +  FILE_SIZE				+ "'"
							+ ",'" +  FILE_TYPE				+ "'"
							+ ",'" +  (String)jsonobj.get("IUD").toString().replace("'", "''").trim()	 			+ "'"
	  						+ ",'" +  (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''").trim() 		+ "'";
				
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
					
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
//			throw new ServletException(e);
			
			try {if(conn != null){conn.rollback();}} 
			catch (Exception exConn) {}
			
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}
			
			strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			
		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(stmtRead != null){stmtRead.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}

		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}
