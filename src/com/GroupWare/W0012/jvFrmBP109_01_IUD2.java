package com.GroupWare.W0012;

import java.sql.*;
import java.text.SimpleDateFormat;
import java.util.Date;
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

@WebServlet("/com/GroupWare/W0012/jvFrmBP109_01_IUD2")
public class jvFrmBP109_01_IUD2 extends GenericServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			ResultSet rs = null;
	
			String query = "";
			String data;
			String allDay = "";
			String finishFlag = "0";
	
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
			Iterator<JSONObject> iterator = array.iterator();			
			while (iterator.hasNext())
			{
				JSONObject jsonobj = (JSONObject) iterator.next();	
				
				String startDateStr  = (String)jsonobj.get("startDate");
				String endDateStr  = (String)jsonobj.get("endDate");
				
				SimpleDateFormat dt;
				SimpleDateFormat transFormat;
				String sTime = "";
				String dTime = "";
				
				dt = new SimpleDateFormat("yyyy-MM-dd");
				transFormat = new SimpleDateFormat("yyyyMMdd");

				if (jsonobj.get("allDay").equals(true)) {
					allDay = "1";
				} else {
					allDay = "0";
					dt = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm");
					transFormat = new SimpleDateFormat("yyyyMMddHHmm");
					
					Date startTime = dt.parse(startDateStr);
					Date endTime = dt.parse(endDateStr);
					
					sTime = transFormat.format(startTime).substring(8, 12);
					dTime = transFormat.format(endTime).substring(8, 12);
				}
				
				Date startDate = dt.parse(startDateStr);
				Date endDate = dt.parse(endDateStr);
	
				String sDate = transFormat.format(startDate);
				String dDate = transFormat.format(endDate);
				
				String groupFlag = "0";
				String AllFlag = "0";
				String colSeq;
				
				String calendarId = "";
				if (jsonobj.get("calendarId") == null) {
					
				} else if (jsonobj.get("calendarId").equals("1")) {
					calendarId = (String) jsonobj.get("calendarId");
					groupFlag = "1";
					AllFlag = "0";
				} else if (jsonobj.get("calendarId").equals("2")) {
					calendarId = (String) jsonobj.get("calendarId");
					groupFlag = "0";
					AllFlag = "1";
				} else if (jsonobj.get("calendarId").equals("3")) {
					calendarId = (String) jsonobj.get("calendarId");
					groupFlag = "1";
					AllFlag = "1";
				} else if (jsonobj.get("calendarId").equals("0") || jsonobj.get("calendarId").equals("4")) {
					calendarId = (String) jsonobj.get("calendarId");
				}
				
				if (jsonobj.get("colSeq") == "" || jsonobj.get("colSeq").equals("")) {
					colSeq = "0";
				}  else {
					colSeq = (String)jsonobj.get("colSeq");
				}
				
				if (jsonobj.get("finishFlag").equals(true)) {
					finishFlag = "1";
				}
				
				String locationCust = "";
				if (jsonobj.get("locationCust") != null) {
					locationCust = (String)jsonobj.get("locationCust").toString().replace("'", "''");	
				}
				
				String locationCharge = "";
				if (jsonobj.get("locationCharge") != null) {
					locationCharge = (String)jsonobj.get("locationCharge").toString().replace("'", "''");	
				}
				
				String groupEmpText = "";
				if (jsonobj.get("groupEmpText") != null) {
					groupEmpText = (String)jsonobj.get("groupEmpText").toString().replace("'", "''");	
				}
				
				String ccrm = "";
				if (jsonobj.get("ccrm") != null) {
					ccrm = (String)jsonobj.get("ccrm").toString().replace("'", "''");	
				}
				
				query = "EXEC SP_WEB_FrmBP109_01_IUD2 " 
				+ " '" + (String)jsonobj.get("empNo")			+	"'"
  				+ ",'" + (String)jsonobj.get("deptNo")	+ 	"'"
  				+ ","  + jsonobj.get("categoryId")	+ 	""
				+ ",'" + (String)jsonobj.get("categoryName")			+	"'"
				+ ",'" + (String)jsonobj.get("title").toString().replace("'", "''")			+	"'"
				+ ",'" + (String)jsonobj.get("description").toString().replace("'", "''")			+	"'"
				+ "," +  Integer.parseInt(colSeq)			+	""
				+ ",'" + (String)jsonobj.get("regDate")			+	"'"
				+ ",'" + sDate			+	"'"
				+ ",'" + dDate			+	"'"
				+ ",'" + sTime			+	"'"
				+ ",'" + dTime			+	"'"
				+ ",'" + allDay			+	"'"
				+ ",'" + finishFlag			+	"'"
				+ ",'" + groupFlag			+	"'"
				+ ",'" + AllFlag			+	"'"
  				+ ",'" + (String)jsonobj.get("reminderId")	+ 	"'"
				+ ","  + jsonobj.get("repeatCode")			+	""
				+ ","  + jsonobj.get("seq")			+	""
  				+ ",'" + (String)jsonobj.get("tagsName")	+ 	"'"
  				+ ",'" + (String)jsonobj.get("categoryGubun")	+ 	"'"
  				+ ",'" + (String)jsonobj.get("locationGubun")	+ 	"'"
  				+ ",'" + (String)jsonobj.get("locationText")	+ 	"'"
  				+ ",'" + (String)jsonobj.get("relationViewText1")	+ 	"'"
  				+ ",'" + (String)jsonobj.get("relationViewText2")	+ 	"'"
  				+ ",'" + (String)jsonobj.get("relationViewText3")	+ 	"'"
  				+ ",'" + calendarId	+ 	"'"
  		  		+ ",'" + locationCust	+ 	"'"
  		  	  	+ ",'" + locationCharge	+ 	"'"
  		  	  	+ ",'" + groupEmpText	+ 	"'"
  		  	  	+ ",'" + ccrm	+ 	"'"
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
