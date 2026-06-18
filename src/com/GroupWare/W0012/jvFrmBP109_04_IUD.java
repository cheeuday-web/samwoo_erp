package com.GroupWare.W0012;

import java.sql.*;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Iterator;

import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.Base64ToImgDecoder;

import org.json.simple.JSONArray;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

@WebServlet("/com/GroupWare/W0012/jvFrmBP109_04_IUD")
public class jvFrmBP109_04_IUD extends GenericServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			ResultSet rs = null;
	
			String query = "";
			String data;
			String base64Image = "";
			String imgCode = "";
	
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
				
				imgCode = (String)jsonobj.get("IMAGE_CODE").toString().trim().replace("'", "''");
				
				if (jsonobj.get("IMAGE_NAME") == null || jsonobj.get("IMAGE_NAME").equals(null)) {
					base64Image = "";
				} else {
					base64Image = (String)jsonobj.get("IMAGE_NAME");
				}
				
				query = "EXEC SP_WEB_FrmBP109_04_IUD "
  				+ "'"  + (String)jsonobj.get("REG_DATE") 	+ 	"'"
  				+ ",'" + (String)jsonobj.get("REGMAN_CODE") 	+ 	"'"
  				+ ","  + jsonobj.get("COL_SEQ") 	+ 	""
  				+ ","  + jsonobj.get("IMAGE_SEQ") 	+ 	""
  				+ ", " + jsonobj.get("VIEW_SEQ") 	+ 	""
				+ ",'" + (String)jsonobj.get("EMPLOYEE_NO")			+	"'"
				+ ",'" + (String)jsonobj.get("IUD")			+	"'";
								
				System.out.println(query);		
				
				stmt = conn.prepareStatement(query);
				
				stmt.execute();				
			}
			
			String target = "D:\\IIS_FTP\\wf_ftp_134-81-52265\\image\\crmImage\\";

			if (!base64Image.equals("")) {
				Base64ToImgDecoder.decoder(base64Image, target, imgCode, "02");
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
