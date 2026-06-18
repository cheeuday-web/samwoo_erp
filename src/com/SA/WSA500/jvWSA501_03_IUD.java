/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>세금계산서
 * 파  일  명 : jvWSA501_03_IUD.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.03.18
 * 수정이력 
 *    1. 2019.03.18
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 매출전표처리를 저장하는 SP 실행
 ***************************************************************************/
package com.SA.WSA500;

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

@WebServlet("/com/SA/WSA500/jvWSA501_03_IUD")
public class jvWSA501_03_IUD extends HttpServlet {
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
					
					System.out.println(jsonobj);
									
					query = " EXEC SP_FI_ADOCU_SAVE "
							+ "\r\n" + "'" +  (String)jsonobj.get("CD_COMPANY").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("ROW_ID").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("TACNO").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("TACCODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + " ," + jsonobj.get("ROW_NO") + "" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("CD_WDEPT").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("ID_WRITE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("CD_DOCU").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("DT_ACCT").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("TP_DRCR").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("CD_ACCT").toString().replace("'", "''") + "'" 
							+ "\r\n" + " ," + jsonobj.get("AMT") + "" 
							+ "\r\n" + " ," + jsonobj.get("AMT_TOTAL") + "" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("CD_PARTNER").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("NM_PARTNER").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("NO_PARTNER").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("DT_START").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("DT_END").toString().replace("'", "''") + "'" 
							+ "\r\n" + " ," + jsonobj.get("AM_TAXSTD") + "" 
							+ "\r\n" + " ," + jsonobj.get("AM_ADDTAX") + "" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("TP_TAX").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("NM_NOTE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("CD_DEPT").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("CD_CC").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("NO_CHECK").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("NO_CHECK1").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("CD_EXCH").toString().replace("'", "''") + "'" 
							+ "\r\n" + " ," + jsonobj.get("RT_EXCH").toString().replace(",", "") + "" 
							+ "\r\n" + " ," + jsonobj.get("AM_EX").toString().replace(",", "") + "" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("NO_TO").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("DT_SHIPPING").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("TP_GUBUN").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("IRU").toString().replace("'", "''") + "'" ;

							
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
