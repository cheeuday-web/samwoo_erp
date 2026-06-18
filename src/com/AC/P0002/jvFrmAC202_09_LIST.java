package com.AC.P0002;

import java.sql.*;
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

@WebServlet("/com/AC/P0002/jvFrmAC202_09_LIST")
public class jvFrmAC202_09_LIST extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
			ResultSet rs = null;

			JSONObject jsonObject = new JSONObject();
			JSONArray jsondeptArr = new JSONArray();
			
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 
			
			String ACT_CODE = request.getParameter("ACT_CODE").trim().replace("'", "''");
			String ACT_NAME = request.getParameter("ACT_NAME").trim().replace("'", "''");
			
			
			String USE_FLAG = (String)request.getParameter("USE_FLAG").trim().replace("'", "''");
			String ACT_USE_FLAG = (String)request.getParameter("ACT_USE_FLAG").trim().replace("'", "''");
			String VOTE_FLAG = (String)request.getParameter("VOTE_FLAG").trim().replace("'", "''");
			String BUDGET_CTRL_FLAG = (String)request.getParameter("BUDGET_CTRL_FLAG").trim().replace("'", "''");
			
			
		
			String sql = " EXEC SP_FrmAC202_09_LIST "
					+ "'" + ACT_CODE + "'"
					+ ",'" + ACT_NAME + "'"
					+ ",'" + USE_FLAG + "'"
					+ ",'" + ACT_USE_FLAG + "'"
					+ ",'" + VOTE_FLAG + "'"
					+ ",'" + BUDGET_CTRL_FLAG + "'"
					 ;
			
			System.out.println(sql);

			rs = stmt.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();
			
			Integer nLevel1 = 0;
			Integer nLevel2 = 0;
			Integer nLevel3 = 0;
			Integer nLevel4 = 0;
			Integer nLevel5 = 0;
			
			JSONArray jsondeptArr1 = new JSONArray();
			JSONArray jsondeptArr2 = new JSONArray();
			JSONArray jsondeptArr3 = new JSONArray();
			JSONArray jsondeptArr4 = new JSONArray();
			JSONArray jsondeptArr5 = new JSONArray();
						
			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
				}

				if(rs.getInt("TREE_ACT_LEVEL") == 1) 
				{	
					
					if(nLevel2.equals(1) ){
						tempJson.put("expanded", true);
						tempJson.put("children",jsondeptArr2);
						nLevel2 = 0;
						jsondeptArr2 = new JSONArray();						
						jsondeptArr.add(tempJson);
						
					}
					else{
						//tempJson.put("leaf",true);
						jsondeptArr.add(tempJson);					
					}
				}
				else if(rs.getInt("TREE_ACT_LEVEL") == 2) 
				{
					if(nLevel3.equals(1) ){
						tempJson.put("expanded", true);
						tempJson.put("children",jsondeptArr3);
						nLevel3 = 0;
						jsondeptArr3 = new JSONArray();						
						jsondeptArr2.add(tempJson);
						
					}
					else{
						
						//tempJson.put("leaf",true);
						jsondeptArr2.add(tempJson);					
					}			
					
					nLevel2 = 1 ;
					
				}
				else if(rs.getInt("TREE_ACT_LEVEL") == 3) 
				{
					if(nLevel4.equals(1) ){
						tempJson.put("expanded", true);
						tempJson.put("children",jsondeptArr4);
						nLevel4 = 0;
						jsondeptArr4 = new JSONArray();						
						jsondeptArr3.add(tempJson);
						
					}
					else{
						
						//tempJson.put("leaf",true);
						jsondeptArr3.add(tempJson);					
					}						
					
					nLevel3 = 1 ;
				}
				else if(rs.getInt("TREE_ACT_LEVEL") == 4) 
				{
					if(nLevel5.equals(1) ){
						tempJson.put("expanded", true);
						tempJson.put("children",jsondeptArr5);
						nLevel5 = 0;
						jsondeptArr5 = new JSONArray();						
						jsondeptArr4.add(tempJson);
						
					}
					else{
						
						//tempJson.put("leaf",true);
						jsondeptArr4.add(tempJson);					
					}		
					
					nLevel4 = 1 ;
					
				}
				else if(rs.getInt("TREE_ACT_LEVEL") == 5) 
				{
					nLevel5 = 1 ;
					tempJson.put("leaf",true);
					jsondeptArr5.add(tempJson);					
					
				}
				
			}
			
			jsonObject.put("success","true");
			jsonObject.put("children",jsondeptArr);
			
		} catch (Exception e) {
			throw new ServletException(e);
			
		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}
		PrintWriter out = response.getWriter();
		out.print(jsonObject);
		out.flush();

	}
}
