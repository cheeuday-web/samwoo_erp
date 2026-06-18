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

@WebServlet("/com/HR/WHR300/jvWHR314_01_IUD")
public class jvWHR314_01_IUD extends HttpServlet {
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
		
		String FACTORY_CODE;
		String OPMAN_CODE;
		String MAX_DS_CODE;
		String IRU;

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
			
			FACTORY_CODE = (String) request.getParameter("FACTORY_CODE");
			OPMAN_CODE = (String) request.getParameter("OPMAN_CODE");
			MAX_DS_CODE= (String) request.getParameter("MAX_DS_CODE");
			IRU = (String) request.getParameter("IRU");
			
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
					String SELECT_FLAG = (String)jsonobj.get("SELECT_FLAG").toString().replace("'", "''");
					System.out.println(SELECT_FLAG);
					if(SELECT_FLAG.equals("true")) {
					if(IRU.equals("IU")){
						String query1 = " EXEC SP_WHR314_01_IUD "
								+ "\r\n" + "'" +  FACTORY_CODE + "'" 
								+ "\r\n" + ",'" +  (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") + "'" 
								+ "\r\n" + ",'" +  (String)jsonobj.get("DU_YMD").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" +  (String)jsonobj.get("WG_ATTEND_GBN").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" +  (String)jsonobj.get("WG_CODE").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" +  (String)jsonobj.get("WG_PRDFROM").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",'" +  (String)jsonobj.get("WG_PRDTO").toString().replace("'", "''") + "'" 
								+ "\r\n" + ","  + jsonobj.get("WG_LTIME").toString().replace(",", "") + "" 
								+ "\r\n" + ",'" +  OPMAN_CODE + "'" 
								+ "\r\n" + ",'" +  IRU + "'" 
								+ "\r\n" + ",'" +  (String)jsonobj.get("REMARK").toString().replace("'", "''") + "'" ;
						
						System.out.println(query1);
						stmt = conn.prepareStatement(query1);
						stmt.executeUpdate();
						
						String nParam1 = "";
						String nParam2 = "";
	
						int DsCnt = Integer.parseInt(MAX_DS_CODE);
						
						for(int rcnt = 1 ; rcnt<=DsCnt ;rcnt++){
							nParam1 = "" + rcnt ;
							nParam1 = "0" + nParam1;
							nParam1 = nParam1.substring(nParam1.length()-2, nParam1.length());
							nParam2 = "DS" + nParam1;
							
							if(jsonobj.get(nParam2) != null ) {
								String query2 = " EXEC SP_WHR314_02_IUD "
										+ "\r\n" + "'" +  FACTORY_CODE + "'" 
										+ "\r\n" + ",'" +  (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") + "'" 
										+ "\r\n" + ",'" +  (String)jsonobj.get("DU_YMD").toString().replace("'", "''") + "'" 
										+ "\r\n" + ",'" +  nParam1 + "'" 
										+ "\r\n" + ",'" +  jsonobj.get(nParam2) + "'"
										+ "\r\n" + ",'" +  OPMAN_CODE + "'" 
										+ "\r\n" + ",'" +  IRU + "'" ;
//								query += "' '";
//								query += "EXEC SP_WHR314_02_IUD ";
//								query += "'" + FACTORY_CODE +	"'";
//								query += ",'" + (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") +	"'";
//								query += ",'" + (String)jsonobj.get("DU_YMD").toString().replace("'", "''") +	"'";
//								query += ",'" + nParam1 + "'" ;
//								query += "," + jsonobj.get(nParam2) + "";
//								query += ",'" + OPMAN_CODE 	+ "'" ;							
//								query += ",'" + IRU +	"'";

								System.out.println(query2);
								stmt = null;
								stmt = conn.prepareStatement(query2);
								stmt.executeUpdate();
								
								String query3 = " EXEC SP_WHR314_03_IUD "
										+ "\r\n" + "'" +  FACTORY_CODE + "'" 
										+ "\r\n" + ",'" +  (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") + "'" 
										+ "\r\n" + ",'" +  (String)jsonobj.get("BASE_NAME").toString().trim().replace("'", "''") + "'" 
										+ "\r\n" + ",'" +  nParam1 + "'" 
										+ "\r\n" + ",'" +  (String)jsonobj.get("DU_YMD").toString().replace("'", "''") + "'" 
										+ "\r\n" + ",'" +  jsonobj.get(nParam2) + "'"
										+ "\r\n" + ",'" +  OPMAN_CODE + "'" 
										+ "\r\n" + ",'" +  IRU + "'" ;
//								query += "' '";
//								query += "EXEC SP_WHR314_03_IUD ";
//								query += "'" + FACTORY_CODE +	"'";
//								query += ",'" + (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") +	"'";
//								query += ",'" + (String)jsonobj.get("BASE_NAME").toString().replace("'", "''") +	"'";
//								query += ",'" + nParam1 + "'" ;
//								query += ",'" + (String)jsonobj.get("DU_YMD").toString().replace("'", "''") +	"'";
//								query += "," + jsonobj.get(nParam2) + "";
//								query += ",'" + OPMAN_CODE 	+ "'" ;							
//								query += ",'" + IRU +	"'";

								System.out.println(query3);
								stmt = null;
								stmt = conn.prepareStatement(query3);
								stmt.executeUpdate();
												
							}
						}
					}
					else{

						
						String query4 = " EXEC SP_WHR314_01_IUD "
								+ "\r\n" + "'" +  FACTORY_CODE + "'" 
								+ "\r\n" + ",'" +  (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") + "'" 
								+ "\r\n" + ",'" +  (String)jsonobj.get("DU_YMD").toString().replace("'", "''") + "'" 
								+ "\r\n" + ",''" 
								+ "\r\n" + ",''" 
								+ "\r\n" + ",''" 
								+ "\r\n" + ",''" 
								+ "\r\n" + ",0"   
								+ "\r\n" + ",'" +  OPMAN_CODE + "'" 
								+ "\r\n" + ",'" +  IRU + "'" ;
						
						System.out.println(query4);
						
						stmt = conn.prepareStatement(query4);
						stmt.executeUpdate();
					}
					String query5 = " EXEC SP_EIS002_SAVE "
							+ "\r\n" + "'" +  FACTORY_CODE + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("EMPLOYEE_NO").toString().trim().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("DU_YMD").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  OPMAN_CODE + "'" 
							+ "\r\n" + ",'" +  IRU + "'" ;
					
					System.out.println(query5);
					stmt = conn.prepareStatement(query5);
					stmt.executeUpdate();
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
