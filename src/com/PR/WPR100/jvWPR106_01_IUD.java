/***************************************************************************
 * 프로그램명 : 생산관리>기초>검사항목코드 등록 
 * 파  일  명 : jvWPR103_01_IUD.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.01.31
 * 수정이력 
 *    1. 2019.01.31
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 검사항목코드를 저장하는 SP 실행
 ***************************************************************************/
package com.PR.WPR100;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Iterator;
import java.util.Locale;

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

@WebServlet("/com/PR/WPR100/jvWPR106_01_IUD")
public class jvWPR106_01_IUD extends HttpServlet {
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
			//System.out.println("data" + data);
			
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
					
				//System.out.println("array" + array);
				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					System.out.println("array" + array);
					
					String FACTORY_CODE = "";
					if (jsonobj.get("FACTORY_CODE") != null) {
						FACTORY_CODE = (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''");
					}
					
					String WORKCENTER_CODE = "";
					if (jsonobj.get("WORKCENTER_CODE") != null) {
						WORKCENTER_CODE = (String)jsonobj.get("WORKCENTER_CODE").toString().replace("'", "''");
					}
					
					String PROD_DEPT_CODE = "";
					if (jsonobj.get("PROD_DEPT_CODE") != null) {
						PROD_DEPT_CODE = (String)jsonobj.get("PROD_DEPT_CODE").toString().replace("'", "''");
					}
					
					String WORKER_CODE = "";
					if (jsonobj.get("WORKER_CODE") != null) {
						WORKER_CODE = (String)jsonobj.get("WORKER_CODE").toString().trim().replace("'", "''");
					}
					
					String TEAM_LEADER_FLAG = "";
					if (jsonobj.get("TEAM_LEADER_FLAG") != null) {
						TEAM_LEADER_FLAG = (String)jsonobj.get("TEAM_LEADER_FLAG").toString().replace("'", "''");
					}
					
					String DAYNIGHT_GBN = "";
					if (jsonobj.get("DAYNIGHT_GBN") != null) {
						DAYNIGHT_GBN = (String)jsonobj.get("DAYNIGHT_GBN").toString().replace("'", "''");
					}
					
					String OPMAN_CODE = "";
					if (jsonobj.get("OPMAN_CODE") != null) {
						OPMAN_CODE = (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''");
					}
					
					String IRU = "IU";
					if (jsonobj.get("IUD") != null) {
						IRU = (String)jsonobj.get("IUD").toString().replace("'", "''");
					}
					
					
					query = " EXEC SP_WPR106_01_IUD "
							+ "\r\n" + " @FACTORY_CODE='" +  FACTORY_CODE + "'" 
							+ "\r\n" + ",@WORKCENTER_CODE='" +  WORKCENTER_CODE + "'" 
							+ "\r\n" + ",@PROD_DEPT='" +  PROD_DEPT_CODE + "'" 
							+ "\r\n" + ",@WORKER_CODE='" +  WORKER_CODE + "'"
							+ "\r\n" + ",@TEAM_LEADER_FLAG='" +  TEAM_LEADER_FLAG + "'"
							+ "\r\n" + ",@DAYNIGHT_GBN='" +  DAYNIGHT_GBN + "'"
							+ "\r\n" + ",@OPMAN_CODE='" +  OPMAN_CODE + "'"
							+ "\r\n" + ",@IRU='" +  IRU + "'" ;
							
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
			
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
