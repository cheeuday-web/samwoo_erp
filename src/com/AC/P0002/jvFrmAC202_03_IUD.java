package com.AC.P0002;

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

@WebServlet("/com/AC/P0002/jvFrmAC202_03_IUD")
public class jvFrmAC202_03_IUD extends GenericServlet {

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
				
				String  ACT_USE_FLAG = "0";
				if(jsonobj.get("ACT_USE_FLAG").equals(true)) {
					ACT_USE_FLAG = "1";
				}
				
				String  USE_FLAG = "0";
				if(jsonobj.get("USE_FLAG").equals(true)) {
					USE_FLAG = "1";
				}
				String  CUST_MAND_FLAG = "0";
				if(jsonobj.get("CUST_MAND_FLAG").equals(true)) {
					CUST_MAND_FLAG = "1";
				}
				String  VOTE_FLAG = "0";
				if(jsonobj.get("VOTE_FLAG").equals(true)) {
					VOTE_FLAG = "1";
				}
				String  BUDGET_CTRL_FLAG = "0";
				if(jsonobj.get("BUDGET_CTRL_FLAG") 	.equals(true)) {
					BUDGET_CTRL_FLAG = "1";
				}
				String  PJT_FLAG = "0";
				if(jsonobj.get("PJT_FLAG").equals(true)) {
					PJT_FLAG = "1";
				}		

				String  COST_FLAG = "0";
				if(jsonobj.get("COST_FLAG").equals(true)) {
					COST_FLAG = "1";
				}	
				query = "EXEC SP_FrmAC202_03_IUD " 
				+ " '" + (String)jsonobj.get("ACT_CODE").toString().replace("'", "''")			+	"'"
  				+ ",'" + (String)jsonobj.get("CAP_CODE").toString().replace("'", "''") 	+ 	"'"
  				+ ",'" + (String)jsonobj.get("ACT_NAME").toString().replace("'", "''") 	+ 	"'"				
  				+ ",'" + (String)jsonobj.get("ACT_CNAME").toString().replace("'", "''") 	+ 	"'"				
  				+ ",'" + (String)jsonobj.get("ACT_ENAME").toString().replace("'", "''") 	+ 	"'"				
  				+ ",'" + (String)jsonobj.get("ACT_IFRS_NAME").toString().replace("'", "''") 	+ 	"'"				
  				+ ",'" + (String)jsonobj.get("ACT_IFRS_CNAME").toString().replace("'", "''") 	+ 	"'"				
  				+ ",'" + (String)jsonobj.get("ACT_DC_FLAG").toString().replace("'", "''") + 	"'"				
  				+ ",'" + (String)jsonobj.get("ACT_REP_CODE").toString().replace("'", "''") 	+ 	"'"	
				
  				+ ",'" + ACT_USE_FLAG 	+ 	"'"			
  				
  				+ ",'" + (String)jsonobj.get("ACT_KIND").toString().replace("'", "''") 	+ 	"'"				
  				+ ",'" + (String)jsonobj.get("COST_TYPE").toString().replace("'", "''") 	+ 	"'"				
				+ ",'" + USE_FLAG + 	"'"	
  				+ ",'" + COST_FLAG + 	"'"	
  				+ ",'" + CUST_MAND_FLAG 	+ 	"'"			
				+ ",'" + PJT_FLAG 	+ 	"'"					
				+ ",'" + VOTE_FLAG 	+ 	"'"				
  				+ ",'" + BUDGET_CTRL_FLAG + 	"'"				
  				+ ",'" + (String)jsonobj.get("BUDGET_GBN_FLAG").toString().replace("'", "''") 	+ 	"'"				
  				+ ",'" + (String)jsonobj.get("BUDGET_CONTROL").toString().replace("'", "''") 	+ 	"'"		
  		  		+ ",'" + (String)jsonobj.get("PARENT_CODE").toString().replace("'", "''") 	+ 	"'"				
  				+ ",''"		
  				+ ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''")	+	"'"
				+ ",'" + (String)jsonobj.get("IUD").toString().replace("'", "''")			+	"'"
				;
								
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
