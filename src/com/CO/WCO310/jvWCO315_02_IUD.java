package com.CO.WCO310;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.text.SimpleDateFormat;
import java.util.Iterator;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import org.json.simple.JSONObject;
import java.time.format.DateTimeFormatter;
import java.time.LocalDateTime;

@WebServlet("/com/CO/WCO310/jvWCO315_02_IUD")
public class jvWCO315_02_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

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
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC  URL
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
					
					String DEFAULT_CUST = "0";
					if ((String)jsonobj.get("DEFAULT_CUST").toString().replace("'", "''") == "true"){
						DEFAULT_CUST = "1";
		            }
					String AF_FLAG = "0";
					if ((String)jsonobj.get("AF_FLAG").toString().replace("'", "''") == "true"){
						AF_FLAG = "1";
		            }
					String APPLY_DATE = "";
					if (jsonobj.get("APPLY_DATE") == null){
						APPLY_DATE = "";
		            }else {
		            	APPLY_DATE = (String)jsonobj.get("APPLY_DATE").toString().replace("'", "''");
		            }
					System.out.println(jsonobj.get("VAT_FLAG"));
					
					query = " EXEC SP_WCO315_02_IUD "
							+ "'" +  (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''") + "'" 
							+ ",'" +  (String)jsonobj.get("CUSTOMER_CODE").toString().replace("'", "''") + "'" 
							+ ",'" +  DEFAULT_CUST + "'" 
							+ ",'" +  (String)jsonobj.get("VAT_FLAG").toString().replace("'", "''") + "'"
							+ ",'" +  (String)jsonobj.get("VAT_IN_FLAG").toString().replace("'", "''") + "'"
							+ ",'" +  (String)jsonobj.get("INPUT_UPRICE").toString().replace("'", "''") + "'"
							+ ",'" +  (String)jsonobj.get("FOR_UPRICE").toString().replace("'", "''") + "'"
							+ ",'" +  (String)jsonobj.get("INPUT_UPRICE2").toString().replace("'", "''") + "'"
							+ ",'" +  (String)jsonobj.get("FOR_UPRICE2").toString().replace("'", "''") + "'"
							+ ",'" +  (String)jsonobj.get("CURRENCY_CODE").toString().replace("'", "''") + "'"
							+ ",'" +  (String)jsonobj.get("UPRICE_UNIT").toString().replace("'", "''") + "'"
//							+ ",'" +  (String)jsonobj.get("APPLY_DATE").toString().replace("'", "''") + "'"
							+ ",'" +  APPLY_DATE + "'"
							+ ",'" +  (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'"
							+ ",'" +  (String)jsonobj.get("ORDER_GBN_CODE").toString().replace("'", "''") + "'"
							+ ",'" +  (String)jsonobj.get("IRU").toString().replace("'", "''") + "'" ;
							
					System.out.println(query);					
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
					
					LocalDateTime now = LocalDateTime.now();
					DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMddHHmm");
					String formattedNow = now.format(formatter);

					if(AF_FLAG == "1") {
						query = " UPDATE TMA820 SET "
								+ "\r\n" + "CUSTOMER_CODE = '" + (String)jsonobj.get("CUSTOMER_CODE").toString().replace("'", "''") + "'"
								+ "\r\n" + ", MN_UPRICE = '" + (String)jsonobj.get("INPUT_UPRICE").toString().replace("'", "''") + "'"
								+ "\r\n" + ", OPMAN_CODE = '" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'"
								+ "\r\n" + ", OPTIME = '" + formattedNow + "'"
								+ "\r\n" + "WHERE FACTORY_CODE = '000001'"
								+ "\r\n" + "AND AF_MATERIAL_CODE = '" + (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''") + "'"
						;
						System.out.println(query);	
						stmt = conn.prepareStatement(query);
						stmt.executeUpdate();
					}
				}
			}
			
			conn.commit(); 

		} catch (Exception e) {
			throw new ServletException(e);

		} finally {
			try {
				if (rs != null)
					rs.close();
			} catch (Exception e) {
			}
			try {
				if (stmt != null)
					stmt.close();
			} catch (Exception e) {
			}
			try {
				if (conn != null)
					conn.close();
			} catch (Exception e) {
			}
			
			PrintWriter out = response.getWriter();
			response.setContentType("text/html");

			JSONObject tempJson = new JSONObject();
			tempJson.put("success", true);
			tempJson.put("total", 1);
			tempJson.put("errors", "");
			out.println(tempJson.toString());
			out.close();
		}
	}
}
