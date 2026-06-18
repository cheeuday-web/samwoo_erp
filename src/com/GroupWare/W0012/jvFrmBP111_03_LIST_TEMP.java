package com.GroupWare.W0012;

import java.sql.*;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;

import org.json.simple.JSONObject;
import org.json.simple.JSONArray;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

@WebServlet("/com/GroupWare/W0012/jvFrmBP111_03_LIST_TEMP")
public class jvFrmBP111_03_LIST_TEMP extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		Statement stmt = null;
		ResultSet rs = null;

		JSONArray jsondeptArr = new JSONArray();
		JSONObject returnJson = new JSONObject();

		try {

			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC
																			// URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호
			stmt = conn.createStatement();

			response.setContentType("text/html; charset=UTF-8");

			String  EMPLOYEE_NO = request.getParameter("EMPLOYEE_NO");

			String sql = "EXEC SP_WEB_FrmBP111_03_LIST '" + EMPLOYEE_NO + "'" ;
			
			System.out.println(sql);

			rs = stmt.executeQuery(sql);

			int levelOld = 1;
			
			String nParentID1 = "";
			String nParentID2 = "";
			String nParentID3 = ""; 

			String nID1 = "";
			String nID2 = "";
			String nID3 = ""; 

			String nUrl1 = "";
			String nUrl2 = "";
			String nUrl3 = "";

			String nExpanded1 = "";
			String nExpanded2 = "";
			String nExpanded3 = "";
			
			JSONArray jsondeptArr2 = new JSONArray();
			JSONArray jsondeptArr3 = new JSONArray();
			JSONArray jsondeptArr4 = new JSONArray();

			while(rs.next())
			{				
				JSONObject tempJson = new JSONObject();
				tempJson.put("parentId", rs.getString("parentId"));
				tempJson.put("id", rs.getString("id"));
				tempJson.put("url", rs.getString("url"));
				tempJson.put("expanded", rs.getString("expanded"));
				
				if(rs.getInt("treelevel") == 1)
				{	
					if(levelOld > rs.getInt("treelevel")) // 이전레벨이 1일 아니었으면 1인 레벨이 넣어줌
					{
						if(levelOld == 3) // 이전레벨이 3이었으면 일단 2에 넣어줌
						{
							JSONObject jsonObj = new JSONObject();
							jsonObj.put("parentId",nParentID2);
							jsonObj.put("id",nID2);
							jsonObj.put("url",nUrl2);
							jsonObj.put("expanded",nExpanded2);
							jsonObj.put("children",jsondeptArr3);
							jsondeptArr2.add(jsonObj);
							jsondeptArr3 = new JSONArray();
						}
						// 이전레벨에 2인것을 넣어줌
						JSONObject jsonObj = new JSONObject();
						jsonObj.put("parentId",nParentID1);
						jsonObj.put("id",nID1);
						jsonObj.put("url",nUrl1);
						jsonObj.put("expanded",nExpanded1);
						jsonObj.put("children",jsondeptArr2);
						jsondeptArr.add(jsonObj);
						jsondeptArr2 = new JSONArray();
					}
					
//					jsondeptArr.add(tempJson);
					nParentID1 = rs.getString("parentId");
					nID1 = rs.getString("id");
					nUrl1 = rs.getString("url");
					nExpanded1 = rs.getString("expanded");		
					
				}
				else if(rs.getInt("treelevel") == 2)
				{
					if(levelOld > rs.getInt("treelevel"))
					{
						JSONObject jsonObj = new JSONObject();
						jsonObj.put("parentId",nParentID2);
						jsonObj.put("id",nID2);
						jsonObj.put("url",nUrl2);
						jsonObj.put("expanded",nExpanded2);
						jsonObj.put("children",jsondeptArr3);
						jsondeptArr2.add(jsonObj);
						jsondeptArr3 = new JSONArray();
					}

//					jsondeptArr2.add(tempJson);
					nParentID2 = rs.getString("parentId");
					nID2 = rs.getString("id");
					nUrl2 = rs.getString("url");
					nExpanded2 = rs.getString("expanded");
				}
				else if(rs.getInt("treelevel") == 3)
				{
					if(levelOld > rs.getInt("treelevel"))
					{
						JSONObject jsonObj = new JSONObject();
						jsonObj.put("parentId",nParentID3);
						jsonObj.put("id",nID3);
						jsonObj.put("url",nUrl3);
						jsonObj.put("expanded",nExpanded3);
						jsonObj.put("children",jsondeptArr4);
						jsondeptArr3.add(jsonObj);
						jsondeptArr4 = new JSONArray();
					}

					jsondeptArr3.add(tempJson);
					nParentID3 = rs.getString("parentId");
					nID3 = rs.getString("id");
					nUrl3 = rs.getString("url");
					nExpanded3 = rs.getString("expanded");
				}
				else if(rs.getInt("treelevel") == 4)
				{
					jsondeptArr4.add(tempJson);
				}
				
				levelOld = rs.getInt("treelevel");		// 이전레벨을 임시저장

			}
			
			if(levelOld != 1) // 마지막 레코드가 1레벨이 아니면 최근1레벨에 이후 레코드를 입력
			{
				if(levelOld == 3)
				{
					JSONObject jsonObj = new JSONObject();
					jsonObj.put("parentId",nParentID2);
					jsonObj.put("id",nID2);
					jsonObj.put("url",nUrl2);
					jsonObj.put("expanded",nExpanded2);
					jsonObj.put("children",jsondeptArr3);
					jsondeptArr2.add(jsonObj);
				}
				
				JSONObject jsonObj = new JSONObject();
				jsonObj.put("parentId",nParentID1);
				jsonObj.put("id",nID1);
				jsonObj.put("url",nUrl1);
				jsonObj.put("expanded",nExpanded1);
				jsonObj.put("children",jsondeptArr2);
				jsondeptArr.add(jsonObj);
			}
			
			returnJson.put("children",jsondeptArr);
		} catch (Exception e) {
			throw new ServletException(e);
			
		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}
		
		PrintWriter out = response.getWriter();
		out.print(returnJson);
		out.flush();

	}
}
