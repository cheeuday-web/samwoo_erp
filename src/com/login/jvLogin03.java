package com.login;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.AesUtil;
import com.etc.IPScope;

@WebServlet("/com/login/jvLogin03")
public class jvLogin03 extends GenericServlet {
	private static final long serialVersionUID = 1L;
	
	private static final int KEY_SIZE = 128;
    private static final int ITERATION_COUNT = 10000;
    private static final String IV = "F27D5C9927726BCEFE7510B1BDD3D137";
    private static final String SALT = "3FF2EC019C627B945225DEBAD71A01B6985FE84C95A70EB132882F88C0A59A55";
    private static final String PASSPHRASE = "passPhrase passPhrase aes encoding algorithm";

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
			ResultSet rs = null;

			JSONArray itemList = new JSONArray();
			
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
			
			String ip = request.getRemoteAddr();
			if(IPScope.ipToInt(ip) == 2130706433L 
					|| (IPScope.ipToInt(ip) >= 3232235777L && IPScope.ipToInt(ip) <= 3232236252L) //192.168.1.1 ~ 192.168.2.220
			        || (IPScope.ipToInt(ip) >= 3232238081L && IPScope.ipToInt(ip) <= 3232240860L) //192.168.10.1 ~ 192.168.20.220
			        ) {
				AesUtil util = new AesUtil(KEY_SIZE, ITERATION_COUNT);

				String nUserID = request.getParameter("USERID").toString().replace("'", "''");
				String nUserPWD = request.getParameter("USERPASS").toString().replace("'", "''");
				
				String sql = "EXEC SP_WEB_LOGIN '" + nUserID + "','" + util.decrypt(SALT, IV, PASSPHRASE, nUserPWD) + "'";
				
				System.out.println(sql);

				rs = stmt.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();
				
				while(rs.next())
				{
					JSONObject tempJson = new JSONObject();
					for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
					{
						tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
					}
					itemList.add(tempJson);
				}
			} else {
				JSONObject tempJson = new JSONObject();
				tempJson.put("IP_CHECK", "2");
				itemList.add(tempJson);
			}
		} catch (Exception e) {
			throw new ServletException(e);
			
		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}
		
		PrintWriter out = response.getWriter();
		out.print(itemList);
		out.flush();

	}
}
