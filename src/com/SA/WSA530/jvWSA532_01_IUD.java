package com.SA.WSA530;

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

@WebServlet("/com/SA/WSA530/jvWSA532_01_IUD")
public class jvWSA532_01_IUD extends HttpServlet {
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
					
					String COLLECT_NO = "";
					if (jsonobj.get("COLLECT_NO") != null) {
						COLLECT_NO = jsonobj.get("COLLECT_NO").toString().replace(",", "");
					}
					
					String CASH_AMOUNT = "0";
					if (jsonobj.get("CASH_AMOUNT") != null) {
						CASH_AMOUNT = jsonobj.get("CASH_AMOUNT").toString().replace(",", "");
					}
					
					String BILL_AMOUNT = "0";
					if (jsonobj.get("BILL_AMOUNT") != null) {
						BILL_AMOUNT = jsonobj.get("BILL_AMOUNT").toString().replace(",", "");
					}
					
					String BLLBCNO = "";
					if (jsonobj.get("BLLBCNO") != null) {
						BLLBCNO = jsonobj.get("BLLBCNO").toString().replace(",", "").replace("'", "''");
					}
								
					String COLLECT_MEMO = "";
					if (jsonobj.get("COLLECT_MEMO") != null) {
					    COLLECT_MEMO = jsonobj.get("COLLECT_MEMO").toString().replace(",", "").replace("'", "''");
					}
					
					String TAXBILL_NO = "";
					if (jsonobj.get("TAXBILL_NO") != null) {
						TAXBILL_NO = jsonobj.get("TAXBILL_NO").toString().replace(",", "").replace("'", "''");
					}
					
					String ORDER_NO = "";
					if (jsonobj.get("ORDER_NO") != null) {
						ORDER_NO = jsonobj.get("ORDER_NO").toString().replace(",", "").replace("'", "''");
					}
					
					query = " EXEC SP_WSA532_01_IUD "
							+ "\r\n" + "@FACTORY_CODE    = '" +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ", @COLLECT_NO    = '" +  COLLECT_NO + "'" 
							+ "\r\n" + ",@REPAY_DATE     =  '" +  (String)jsonobj.get("REPAY_DATE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@CUSTOMER_CODE  =  '" +  (String)jsonobj.get("CUSTOMER_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@CASH_AMOUNT	 =  '" +  CASH_AMOUNT + "'"  
							+ "\r\n" + ",@BILL_AMOUNT	 =  '" +  BILL_AMOUNT + "'"  
							+ "\r\n" + ",@BLLBCNO		 =  '" +  BLLBCNO + "'" 
							+ "\r\n" + ",@COLLECT_MEMO	 =  '" +  COLLECT_MEMO + "'" 
							+ "\r\n" + ",@TAXBILL_NO	 =  '" +  TAXBILL_NO + "'" 
							+ "\r\n" + ",@ORDER_NO		 =  '" +  ORDER_NO + "'" 
							+ "\r\n" + ",@OPMAN_CODE	 =  '" +  (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",@IUD			 =  '" +  (String)jsonobj.get("IUD").toString().replace("'", "''") + "'" ;

							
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
