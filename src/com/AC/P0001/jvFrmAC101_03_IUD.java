package com.AC.P0001;

import java.sql.*;
import java.util.Iterator;

import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;
import org.json.simple.JSONArray;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

@WebServlet("/com/AC/P0001/jvFrmAC101_03_IUD")
public class jvFrmAC101_03_IUD extends GenericServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			ResultSet rs = null;
	
			String query = "";
			Integer nextYear = 0;
			String data;
	
			JSONArray itemList = new JSONArray();
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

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
				
				
				nextYear = Integer.parseInt(request.getParameter("YEAR"))	+1	;
				
				//전체삭제
//				query = "DELETE FROM TAT912FIX "	
//				+ " WHERE FACTORY_CODE = '" +  request.getParameter("FACTORY_CODE").trim().replace("'", "''")		+	"'"
//				+ " AND IYEAR        = '" +  request.getParameter("YEAR")	+	"'"
//				+ " AND IMONTH = '99' "
//				+ " AND LEFT(ACT_CODE,1) IN ('1', '2', '3')" ;
//
//				System.out.println(query);		
//
//				stmt = conn.prepareStatement(query);
//				
//				stmt.execute();				
//				
//				query = "DELETE FROM TAT912 "	
//				+ " WHERE FACTORY_CODE = '" +  request.getParameter("FACTORY_CODE").trim().replace("'", "''")		+	"'"
//				+ " AND IYEAR        = '" +  nextYear		+	"'"
//				+ " AND IMONTH = '00' "
//				+ " AND LEFT(ACT_CODE,1) IN ('1', '2', '3')" ;
//
//				System.out.println(query);		
//
//				stmt = conn.prepareStatement(query);
//				
//				stmt.execute();				
//				
//				query = "DELETE FROM TAT942 "	
//						+ " WHERE FACTORY_CODE = '" +  request.getParameter("FACTORY_CODE").trim().replace("'", "''")		+	"'"
//						+ " AND IYEAR        = '" + nextYear	+	"'"
//						+ " AND IMONTH = '00' "
//						+ " AND PLANT_CODE = '' " //DEPARTMENT_CODE
//						+ " AND LEFT(ACT_CODE,1) IN ('1', '2', '3')" ;
//
//						System.out.println(query);		
//
//						stmt = conn.prepareStatement(query);
//						
//						stmt.execute();				
			Iterator<JSONObject> iterator = array.iterator();			
			while (iterator.hasNext())
			{
				
				JSONObject jsonobj = (JSONObject) iterator.next();		
				
				query = "EXEC SP_TAT912FIX_IUD " 
				+ " '" + (String)jsonobj.get("FACTORY_CODE")			+	"'"
  				+ ",'" + (String)jsonobj.get("ACT_CODE") 	+ 	"'"
				+ ",'" +  Integer.parseInt((String)jsonobj.get("IYEAR"))				+	"'"
				+ ",'" + (String)jsonobj.get("IMONTH")			+	"'"
				+ "," + jsonobj.get("CASH_DR_AMT")			
				+ "," + jsonobj.get("CASH_CR_AMT")			
				+ "," + jsonobj.get("TRAN_DR_AMT")			
				+ "," + jsonobj.get("TRAN_CR_AMT")			
				+ ",'" + (String)jsonobj.get("OPMAN_CODE")			+	"'"
				+ ",'" + (String)jsonobj.get("IUD")			+	"'";
				

				query = query + " EXEC SP_TAT912_IUD " 
				+ " '" + (String)jsonobj.get("FACTORY_CODE")			+	"'"
  				+ ",'" + (String)jsonobj.get("ACT_CODE") 	+ 	"'"
				+ ",'" +  nextYear		+	"'"
				+ ",'00'"
				+ "," + jsonobj.get("CASH_DR_AMT")			
				+ "," + jsonobj.get("CASH_CR_AMT")			
				+ "," + jsonobj.get("TRAN_DR_AMT")			
				+ "," + jsonobj.get("TRAN_CR_AMT")			
				+ ",'" + (String)jsonobj.get("OPMAN_CODE")			+	"'"
				+ ",'" + (String)jsonobj.get("IUD")			+	"'";
				


				query = query + " EXEC SP_TAT942_IUD " 
				+ " '" + (String)jsonobj.get("FACTORY_CODE")			+	"'"
  				+ ",'" + (String)jsonobj.get("ACT_CODE") 	+ 	"'"
  		  		+ ",''" //" + (String)jsonobj.get("DEPARTMENT_CODE") 	+ 	"
				+ ",'" +  nextYear	+	"'"
				+ ",'00'"		
				+ "," + jsonobj.get("TRAN_DR_AMT")			
				+ "," + jsonobj.get("TRAN_CR_AMT")			
				+ ",'" + (String)jsonobj.get("OPMAN_CODE")			+	"'"
				+ ",'" + (String)jsonobj.get("IUD")			+	"'";
				
				System.out.println(query);		
				
				stmt = conn.prepareStatement(query);
				
				stmt.execute();				
			}
		}
			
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
			JSONObject tempJson = new JSONObject();
			tempJson.put("success", true);
			tempJson.put("message", "Error message goes here.");
			itemList.add(tempJson);
		}

		PrintWriter out = response.getWriter();
		out.print(itemList);
		out.flush();
		out.close();

	}
}
