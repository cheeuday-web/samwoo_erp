package com.HR.WHR300;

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

@WebServlet("/com/HR/WHR300/jvWHR308_01_IUD")
public class jvWHR308_01_IUD extends HttpServlet {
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
		
		String MAX_PAY_CODE;
		String GUBUN;
	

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
			
//			MAX_PAY_CODE = (String) request.getParameter("MAX_PAY_CODE");
//			System.out.println("MAX_PAY_CODE1 : " + (String) request.getParameter("MAX_PAY_CODE"));
//			System.out.println("MAX_PAY_CODE2 : " + MAX_PAY_CODE);
			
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

				GUBUN = (String) request.getParameter("GUBUN");
				
				System.out.println("구분값 : " + (String) request.getParameter("GUBUN"));
				
				while (iterator.hasNext()) {
					JSONObject jsonobj = (JSONObject) iterator.next();
					
					if(GUBUN.equals("1")){
						
						System.out.println((String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''"));
						System.out.println((String)jsonobj.get("PAY_TYPE_CODE").toString().replace("'", "''"));
						System.out.println((String)jsonobj.get("JI_GROUP_CODE").toString().replace("'", "''"));
						System.out.println((String)jsonobj.get("MDU_YM").toString().replace("'", "''"));
						System.out.println((String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''"));
						System.out.println((String)jsonobj.get("EMPLOYEE_NO").toString().replace("'", "''"));
						
	 					query = " EXEC SP_WHR308_02_IUD "
								+ "\r\n" + "'" +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" +  (String)jsonobj.get("PAY_TYPE_CODE").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" +  (String)jsonobj.get("JI_GROUP_CODE").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" +  (String)jsonobj.get("MDU_YM").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" +  (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'" 
	 							+ "\r\n" + ",'" +  (String)jsonobj.get("EMPLOYEE_NO").toString().replace("'", "''") + "'" 
	 							+ "\r\n" + ",'" +  (String)jsonobj.get("MDU_FROM_SUB").toString().replace("'", "''") + "'" 
	 							+ "\r\n" + ",'" +  (String)jsonobj.get("MDU_TO_SUB").toString().replace("'", "''") + "'" ;
						
						System.out.println(query);
						stmt = conn.prepareStatement(query);
						stmt.executeUpdate();
						
					}else{
						System.out.println("구분값3 : " + (String) request.getParameter("GUBUN"));
						
						String MAX_DS_CODE = (String) request.getParameter("MAX_DS_CODE");
						String MDU_YM = (String) request.getParameter("MAX_DS_CODE");
						
						String nParam1 = "";
						String nParam2 = "";

						int DsCnt = Integer.parseInt(MAX_DS_CODE);
						
						for(int rcnt = 1 ; rcnt <= DsCnt ; rcnt++){
							nParam1 = "" + rcnt ;
							
							nParam1 = "0" + nParam1;
							nParam1 = nParam1.substring(nParam1.length()-2, nParam1.length());
							nParam2 = "DS" + nParam1;
							
							if(jsonobj.get(nParam2) != null ) {
								query = " EXEC SP_WHR304_01_IUD "
										+ "\r\n" + "'" +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
										+ "\r\n" + ",'" +  (String)jsonobj.get("EMPLOYEE_NO").toString().replace("'", "''") + "'" 
										+ "\r\n" + ",'" +  (String)jsonobj.get("BASE_NAME").toString().replace("'", "''") + "'" 
										+ "\r\n" + ",'" +  (String)jsonobj.get("MDU_YM").toString().replace("'", "''") + "'" 
										+ "\r\n" + ",'" +  (String)jsonobj.get("MDU_FROM").toString().replace("'", "''") + "'" 
										+ "\r\n" + ",'" +  (String)jsonobj.get("MDU_TO").toString().replace("'", "''") + "'" 
										+ "\r\n" + ",'" +  nParam1 + "'" 
										+ "\r\n" + " ," + jsonobj.get(nParam2).toString().replace(",", "") + "" 
										+ "\r\n" + ",'" +  (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'" 
										+ "\r\n" + ",'" +  (String)jsonobj.get("IRU").toString().replace("'", "''") + "'" ;

								
								System.out.println(query);
								stmt = conn.prepareStatement(query);
								stmt.executeUpdate();
							}
						}
					}
					
					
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
