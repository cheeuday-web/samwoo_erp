package com.MA.WMA620;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/MA/WMA620/jvWMA621_01_D")
public class jvWMA621_01_D extends HttpServlet {
	
	private static final long serialVersionUID = 1L;

	@SuppressWarnings("unchecked")
	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;
	
			String strMsg		=	"";
			String strSuccess	=	"true";
	
		    JSONObject returnObject = new JSONObject(); // 리턴
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			conn.setAutoCommit(false); 
			
			String FACTORY_CODE = "";
			if (request.getParameter("FACTORY_CODE") != null){
				FACTORY_CODE = request.getParameter("FACTORY_CODE").trim().replace("'", "''");
			}	
			String PLANT_CODE = "";
			if (request.getParameter("PLANT_CODE") != null){
				PLANT_CODE = request.getParameter("PLANT_CODE").trim().replace("'", "''");
			}	
			String WAREHOUSE_CODE = "";
			if (request.getParameter("WAREHOUSE_CODE") != null){
				WAREHOUSE_CODE = request.getParameter("WAREHOUSE_CODE").trim().replace("'", "''");
			}	
			String RACK_ID = "";
			if (request.getParameter("RACK_ID") != null){
				RACK_ID = request.getParameter("RACK_ID").trim().replace("'", "''");
			}	
			String COL_CHAR = "";
			if (request.getParameter("COL_CHAR") != null){
				COL_CHAR = request.getParameter("COL_CHAR").trim().replace("'", "''");
			}	
			String RACK_CNT = "0";
			if (request.getParameter("RACK_CNT") != null){
				RACK_CNT = request.getParameter("RACK_CNT").trim().replace("'", "''");
            }	
			String OPMAN_CODE = "";
			if (request.getParameter("OPMAN_CODE") != null){
				OPMAN_CODE = request.getParameter("OPMAN_CODE").trim().replace("'", "''");
			}	
			
			String sql = " EXEC SP_WMA621_01_D "
			+ "\r\n" + "@FACTORY_CODE		 	=  '" 	+  FACTORY_CODE 	+ "'" 
			+ "\r\n" + ",@PLANT_CODE	 		=  '" 	+  PLANT_CODE 		+ "'" 
			+ "\r\n" + ",@WAREHOUSE_CODE		=  '" 	+  WAREHOUSE_CODE 	+ "'" 
			+ "\r\n" + ",@RACK_ID		 		= '" 	+  RACK_ID 			+ "'" 
			+ "\r\n" + ",@COL_CHAR		 		= '" 	+  COL_CHAR 		+ "'" 
			+ "\r\n" + ",@RACK_CNT		 		= " 	+  RACK_CNT
			+ "\r\n" + ",@OPMAN_CODE	 		= '" 	+ OPMAN_CODE 		+ "'";

			log.info(sql);

			stmt = conn.prepareStatement(sql);
			stmt.executeUpdate();

			conn.commit(); 
			
		} catch (Exception e) {
			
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
