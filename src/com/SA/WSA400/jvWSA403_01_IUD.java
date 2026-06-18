/***************************************************************************
 * 프로그램명 : 영업관리>출고관리>택배배송등록
 * 파  일  명 : jvWSA403_01_IUD.java
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.02.19
 * 수정이력 
 *    1. 2019.02.19
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 택배배송등록을 저장하는 SP 실행
 ***************************************************************************/
package com.SA.WSA400;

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

@WebServlet("/com/SA/WSA400/jvWSA403_01_IUD")
public class jvWSA403_01_IUD extends HttpServlet {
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
					
					String SEND_DATE = "";
					if (jsonobj.get("SEND_DATE") != null) {
						SEND_DATE = (String)jsonobj.get("SEND_DATE").toString().replace("'", "''");
					}
					String RECIEVE_DATE = "";
					if (jsonobj.get("RECIEVE_DATE") != null) {
						RECIEVE_DATE = (String)jsonobj.get("RECIEVE_DATE").toString().replace("'", "''");
					}
									
					query = " EXEC SP_WSA403_01_IUD "
							+ "\r\n" + "'" +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("SHIPPING_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("SHIPPING_SEQNO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("PARCEL_MNG_NO").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("PARCEL_COMPANY_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("PARCEL_NO").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("PACEL_VEHICLE_NO").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("PACEL_CHARGE_NAME").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("PACEL_CHAGE_TELNO").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  SEND_DATE + "'" 
							+ "\r\n" + ",'" +  RECIEVE_DATE + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("PARCEL_MEMO").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("RECIEVE_CHARGE_NAME").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("RECIEVE_CHAGE_TELNO").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'" 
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
