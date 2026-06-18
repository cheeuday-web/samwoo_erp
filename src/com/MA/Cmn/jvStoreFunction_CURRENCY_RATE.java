package com.MA.Cmn;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.io.Reader;
import java.net.URL;
import java.net.URLConnection;
import java.nio.charset.Charset;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

import org.json.JSONObject;
import org.json.simple.JSONArray;

@WebServlet("/com/MA/Cmn/jvStoreFunction_CURRENCY_RATE")
public class jvStoreFunction_CURRENCY_RATE extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
			ResultSet rs = null;
			BufferedReader in = null;

			JSONArray itemList = new JSONArray();
			org.json.JSONArray json = null;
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

			URL url = new URL(request.getParameter("url") + "?authkey=" + request.getParameter("authkey") + "&searchdate=" + request.getParameter("searchdate") + "&data=" + request.getParameter("data"));
			
			URLConnection connection = url.openConnection();
			
			InputStream is = url.openStream();
			
			BufferedReader rd = new BufferedReader(new InputStreamReader(is, Charset.forName("UTF-8")));
		    String jsonText = jsonReadAll(rd);

		    json = new org.json.JSONArray(jsonText);
		} catch (Exception e) {
			throw new ServletException(e);
			
		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
			try {if (in != null) in.close();} catch(Exception e) {}
		}
		PrintWriter out = response.getWriter();
		out.print(json);
		out.flush();

	}
	
	private String jsonReadAll(Reader reader) throws IOException {

		StringBuilder sb = new StringBuilder();

		int cp;

		while ((cp = reader.read()) != -1) {
			sb.append((char) cp);

		}
		return sb.toString();

	}
}
