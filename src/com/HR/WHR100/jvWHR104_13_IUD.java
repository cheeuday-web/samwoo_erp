package com.HR.WHR100;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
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

import com.HR.E0001.jvF_IN_101_05_Window_IUD;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/HR/WHR100/jvWHR104_13_IUD")
public class jvWHR104_13_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

		String strMsg			=	"";
		String systemMsg		=	"";
		String strSuccess		=	"true";

	    JSONObject returnObject = new JSONObject(); // 리턴

		
	    try {
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), 		//JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.
			
			conn.setAutoCommit(false); 

			String data = (String) request.getParameter("data");
			
//			OPMAN_CODE = (String) request.getParameter("OPMAN_CODE");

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
					
					String FACTORY_CODE = "";
					if (jsonobj.get("FACTORY_CODE") != null) {
						FACTORY_CODE = (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''");
					}
					
					String EMPLOYEE_NO = "";
					if (jsonobj.get("EMPLOYEE_NO") != null) {
						EMPLOYEE_NO = (String)jsonobj.get("EMPLOYEE_NO").toString().replace("'", "''");
					}
					
					String COL_NAME = "";
					if (jsonobj.get("COL_NAME") != null) {
						COL_NAME = (String)jsonobj.get("COL_NAME").toString().replace("'", "''");
					}
					
					String BIGO = "";
					if (jsonobj.get("BIGO") != null) {
						BIGO = (String)jsonobj.get("BIGO").toString().replace("'", "''");
					}
					
					String DELETE_FLAG = "0";
					if (jsonobj.get("DELETE_FLAG") != null) {
						DELETE_FLAG = (String)jsonobj.get("DELETE_FLAG").toString().replace("'", "''");
					}
					
					String DOCU_NAME = "";
					if (jsonobj.get("DOCU_NAME") != null) {
						DOCU_NAME = (String)jsonobj.get("DOCU_NAME").toString().replace("'", "''");
					}
					
					String FILE_SIZE = "";
					if (jsonobj.get("FILE_SIZE") != null) {
						FILE_SIZE = (String)jsonobj.get("FILE_SIZE").toString().replace("'", "''");
					}
					
					String FILE_EXT = "";
					if (jsonobj.get("FILE_EXT") != null) {
						FILE_EXT = (String)jsonobj.get("FILE_EXT").toString().replace("'", "''");
					}
					
					String sql = "EXEC SP_WEB_WHR104_13_IUD " 
							+ "'" +  FACTORY_CODE	+	"'"
							+ ",'" + EMPLOYEE_NO + "'"
	  						+ ",'" + (String)jsonobj.get("DOCU_CODE").toString().replace("'", "''") + "'"
							+ ",'" + COL_NAME + "'"
							+ ",'" + BIGO + "'"
							+ ",'" + DELETE_FLAG + "'"
							+ ",'" + DOCU_NAME + "'"
							+ ",'" + FILE_SIZE + "'"
							+ ",'" + FILE_EXT + "'"
							+ ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'"
			  				+ ",'" + (String)jsonobj.get("IUD")	+	"'";
							
					log.info(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			conn.commit(); 

		} catch (Exception e) {
//			throw new ServletException(e);
			
			try {if(conn != null){conn.rollback();}} 
			catch (Exception exConn) {}
			
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}
			
			strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			
		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(stmtRead != null){stmtRead.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}
		}

		returnObject.put("success", strSuccess);
		returnObject.put("message", strMsg);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();
	}
}
