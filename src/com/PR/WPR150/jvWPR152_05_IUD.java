/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 - 수리이력 탭 수정
 * 파  일  명 : jvWPR152_05_IUD.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.27
 * 수정이력 
 *    1. 2020.02.27
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 - 수리이력 탭 수정 SP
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

import com.CO.WCO100.jvWCO_101_01_IUD;

import lombok.extern.log4j.Log4j2;
@Log4j2
@WebServlet("/com/PR/WPR150/jvWPR152_05_IUD")
public class jvWPR152_05_IUD extends HttpServlet {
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
					
					String REPAIR_SEQ = "";
					if (jsonobj.get("REPAIR_SEQ") != null) {
						REPAIR_SEQ = (String) jsonobj.get("REPAIR_SEQ").toString().replace("'", "''");
					}
					
					String REPAIR_DATE = "";
					if (jsonobj.get("REPAIR_DATE") != null) {
						REPAIR_DATE = (String) jsonobj.get("REPAIR_DATE").toString().replace("'", "''");
					}
					
					String REPAIR_DATE_END = "";
					if (jsonobj.get("REPAIR_DATE_END") != null) {
						REPAIR_DATE_END = (String) jsonobj.get("REPAIR_DATE_END").toString().replace("'", "''");
					}
					
					String REPAIR_CNT = "";
					if (jsonobj.get("REPAIR_CNT") != null) {
						REPAIR_CNT = (String) jsonobj.get("REPAIR_CNT").toString().replace("'", "''");
					}
					
					String REPAIR_SPOT = "";
					if (jsonobj.get("REPAIR_SPOT") != null) {
						REPAIR_SPOT = (String) jsonobj.get("REPAIR_SPOT").toString().replace("'", "''");
					}
					
					String REPAIR_AMT = "";
					if (jsonobj.get("REPAIR_AMT") != null) {
						REPAIR_AMT = (String) jsonobj.get("REPAIR_AMT").toString().replace("'", "''");
					}
					
					String VIEW_SEQ = "";
					if (jsonobj.get("VIEW_SEQ") != null) {
						VIEW_SEQ = (String) jsonobj.get("VIEW_SEQ").toString().replace("'", "''");
					}
					
					String REQ_MAN_CODE = "";
					if (jsonobj.get("REQ_MAN_CODE") != null) {
						REQ_MAN_CODE = (String) jsonobj.get("REQ_MAN_CODE").toString().replace("'", "''");
					}
					
					String REQ_DEPT_CODE = "";
					if (jsonobj.get("REQ_DEPT_CODE") != null) {
						REQ_DEPT_CODE = (String) jsonobj.get("REQ_DEPT_CODE").toString().replace("'", "''");
					}
					
					String REPAIR_DEPT_CODE = "";
					if (jsonobj.get("REPAIR_DEPT_CODE") != null) {
						REPAIR_DEPT_CODE = (String) jsonobj.get("REPAIR_DEPT_CODE").toString().replace("'", "''");
					}
					
					query = "EXEC SP_WPR152_05_IUD " 
							+ "'"  +  (String) jsonobj.get("EQUIP_SYS_CD").toString().replace("'", "''").trim()		+ "'"
							+ ",'" +  REPAIR_SEQ			+ "'"
							+ ",'" +  REPAIR_DATE			+ "'"
							+ ",'" +  REPAIR_DATE_END		+ "'"
							+ ",'" +  REPAIR_CNT			+ "'"
							+ ",'" +  REPAIR_SPOT			+ "'"
							+ ",'" +  REPAIR_AMT			+ "'"
							+ ",'" +  VIEW_SEQ				+ "'"
							+ ",'" +  REQ_MAN_CODE			+ "'"
							+ ",'" +  REQ_DEPT_CODE			+ "'"
							+ ",'" +  REPAIR_DEPT_CODE		+ "'"
							+ ",'" +  (String)jsonobj.get("IUD").toString().replace("'", "''").trim()	 			+ "'"
	  						+ ",'" +  (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''").trim() 		+ "'";
				
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
					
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
