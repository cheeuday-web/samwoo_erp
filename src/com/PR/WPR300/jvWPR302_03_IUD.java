/***************************************************************************
 * 프로그램명 : 생산관리 > 생산지시관리 > 생산계획등록
 * 파  일  명 : jvWPR302_01_IUD.java
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.09.18
 * 수정이력 
 *    1. 2019.09.18
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 생산계획등록 저장하는 SP 실행
 ***************************************************************************/
package com.PR.WPR300;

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

@WebServlet("/com/PR/WPR300/jvWPR302_03_IUD")
public class jvWPR302_03_IUD extends HttpServlet {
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
					
					String FACTORY_CODE = "";
					if (jsonobj.get("FACTORY_CODE") != null) {
						FACTORY_CODE = (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''");
					}
					
					String ORDER_NO = "";
					if (jsonobj.get("ORDER_NO") != null) {
						ORDER_NO = (String)jsonobj.get("ORDER_NO").toString().replace("'", "''");
					}
					
					String ORDER_HISTNO = "";
					if (jsonobj.get("ORDER_HISTNO") != null) {
						ORDER_HISTNO = (String)jsonobj.get("ORDER_HISTNO").toString().replace("'", "''");
					}
					
					String ORDER_SEQNO = "";
					if (jsonobj.get("ORDER_SEQNO") != null) {
						ORDER_SEQNO = (String)jsonobj.get("ORDER_SEQNO").toString().replace("'", "''");
					}
					
					String CANCEL_FLAG = "0";
					if (jsonobj.get("CANCEL_FLAG") != null) {
						CANCEL_FLAG = (String)jsonobj.get("CANCEL_FLAG").toString().replace("'", "''");
					}

					
					query = "EXEC SP_WPR302_03_IUD " 
							+ "'" +  FACTORY_CODE	+	"'"
							+ ",'" + ORDER_NO	+	"'"
							+ ",'" + ORDER_HISTNO	+	"'"
							+ ",'" + ORDER_SEQNO	+	"'"
							+ ",'" + CANCEL_FLAG	+	"'"
			  				;
							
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
