/***************************************************************************
 * 프로그램명 : 영업관리>영업기준정보>거래처품목 매칭등록
 * 파  일  명 : jvWSA311_01_IUD.java
 * 작  성  자 : 최종윤
 * 작  성  일 : 2018.1.3
 * 수정이력 
 *    1. 2018.1.3
 *       - 수정자   : 최종윤
 *       - 수정내역 : 

 * 설      명 : 수주메인테이블  저장하는 SP 실행
 ***************************************************************************/
package com.SA.WSA300;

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

@WebServlet("/com/SA/WSA300/jvWSA311_05_IUD")
public class jvWSA311_05_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;


	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			ResultSet rs = null;
	
			String query = "";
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
			Iterator<JSONObject> iterator = array.iterator();			
			while (iterator.hasNext())
			{
				
				JSONObject jsonobj = (JSONObject) iterator.next();				

				
				query = "EXEC SP_WSA311_05_IUD " 
						+ " '"  +  (String)jsonobj.get("FACTORY_CODE") + "'"	
						+ ", '" + (String)jsonobj.get("ORDER_NO").toString().trim().replace("'", "''")	 + "'"	
						+ ",1"	
		  		  		+ ", " +  (String)jsonobj.get("ORDER_FILE_SEQ")	
		  				+ ", '" + (String)jsonobj.get("FILE_TYPE").toString().trim().replace("'", "''")	 + "'"	
		  				+ ", '" + (String)jsonobj.get("DOCU_CODE").toString().trim().replace("'", "''")	 + "'"	
		  		  		+ ", '" + (String)jsonobj.get("ATTACH_FILE_NAME").toString().trim().replace("'", "''")	 + "'"	
		  				+ ", '" + (String)jsonobj.get("FILE_EXTENTION").toString().trim().replace("'", "''")	 + "'"	
		  		  		+ ", '" + (String)jsonobj.get("SAVE_PATH").toString().trim().replace("'", "''")	 + "'"	
						+ ", '" + (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''")	 + "'"	
						+ ", '" + (String)jsonobj.get("IUD")	+	"'";
						

								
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
