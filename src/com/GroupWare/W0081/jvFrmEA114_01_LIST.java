package com.GroupWare.W0081;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.sql.DataSource;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/GroupWare/W0081/jvFrmEA114_01_LIST")
public class jvFrmEA114_01_LIST extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;

			String strMsg		=	"";
			String strSuccess	=	"true";
			
			JSONArray itemList = new JSONArray();
			JSONObject returnObject = new JSONObject(); // 리턴
			
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
            
			conn = ds.getConnection();
			
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.

			String ACT_CODE = "";
			if (request.getParameter("ACT_CODE") != null) {
				ACT_CODE = request.getParameter("ACT_CODE").trim().replace("'", "''");
			}

			
			String sql = "EXEC SP_WEB_FrmEA114_01_LIST"
			+ "\r\n"  + "@FACTORY_CODE='" 	+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@EMPLOYEE_NO='" 	+ (String)request.getParameter("EMPLOYEE_NO").toString().trim().replace("'", "''") 			+ "',"
			+ "\r\n"  + "@REG_EMP='" 		+ (String)request.getParameter("REG_EMP").toString().trim().replace("'", "''") 				+ "'," 
			+ "\r\n"  + "@DATE1='" 			+ (String)request.getParameter("DATE1").toString().trim().replace("'", "''") 				+ "'," 
			+ "\r\n"  + "@DATE2='" 			+ (String)request.getParameter("DATE2").toString().trim().replace("'", "''") 				+ "'," 
			+ "\r\n"  + "@EMP_NAME='" 		+ (String)request.getParameter("EMP_NAME").toString().trim().replace("'", "''") 			+ "'," 
//			+ "\r\n"  + "@DATE3='" 			+ (String)request.getParameter("DATE3").toString().trim().replace("'", "''") 				+ "'," 
//			+ "\r\n"  + "@DATE4='" 			+ (String)request.getParameter("DATE4").toString().trim().replace("'", "''") 				+ "'," 
			+ "\r\n"  + "@REG_DEPT='" 		+ (String)request.getParameter("REG_DEPT").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@EA_EXE_ID='" 		+ (String)request.getParameter("EA_EXE_ID").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@DEPT_NAME='" 		+ (String)request.getParameter("DEPT_NAME").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@AMT='" 			+ (String)request.getParameter("AMT").toString().trim().replace("'", "''") 					+ "'," 
			+ "\r\n"  + "@CUSTOMER_NAME='" 	+ (String)request.getParameter("CUSTOMER_NAME").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@BIGO='" 			+ (String)request.getParameter("BIGO").toString().trim().replace("'", "''") 				+ "'," 
			+ "\r\n"  + "@TITLE='" 			+ (String)request.getParameter("TITLE").toString().trim().replace("'", "''") 				+ "'," 
			+ "\r\n"  + "@CNT='" 			+ (String)request.getParameter("CNT").toString().trim().replace("'", "''") 					+ "'," 
			+ "\r\n"  + "@PROJECT='" 		+ (String)request.getParameter("PROJECT").toString().trim().replace("'", "''") 				+ "'," 
			+ "\r\n"  + "@SKIP='" 			+ (String)request.getParameter("SKIP").toString().trim().replace("'", "''") 				+ "'," 
			+ "\r\n"  + "@GBN_CODE1='" 		+ (String)request.getParameter("GBN_CODE1").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@GBN_CODE2='" 		+ (String)request.getParameter("GBN_CODE2").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@GBN_CODE3='" 		+ (String)request.getParameter("GBN_CODE3").toString().trim().replace("'", "''") 			+ "',"
			+ "\r\n"  + "@ACT_CODE='" 		+ ACT_CODE			+ "'"
			;

			log.info(sql);

			stmtRead = conn.createStatement();
			rs = stmtRead.executeQuery(sql);
			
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
		returnObject.put("data", itemList);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();

	}
}
