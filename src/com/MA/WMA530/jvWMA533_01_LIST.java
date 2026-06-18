package com.MA.WMA530;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/MA/WMA530/jvWMA533_01_LIST")
public class jvWMA533_01_LIST extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;

			String strMsg		=	"";
			String strSuccess	=	"true";

			JSONArray itemList = new JSONArray();
		    JSONObject returnObject = new JSONObject(); // 리턴
			
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); 

			
			String FACTORY_CODE = request.getParameter("FACTORY_CODE");
			String OUTPUT_DATE_FR = request.getParameter("OUTPUT_DATE_FR").trim().replace("'", "''");
			String OUTPUT_DATE_TO = request.getParameter("OUTPUT_DATE_TO").trim().replace("'", "''");
			String OUT_DATE_FR = request.getParameter("OUT_DATE_FR").trim().replace("'", "''");
			String OUT_DATE_TO = request.getParameter("OUT_DATE_TO").trim().replace("'", "''");
			String OUTPUT_NO = request.getParameter("OUTPUT_NO").trim().replace("'", "''");
			String OUTPUT_REQ_NO = request.getParameter("OUTPUT_REQ_NO").trim().replace("'", "''");
			String SEARCH_MAT_NAME = request.getParameter("SEARCH_MAT_NAME").trim().replace("'", "''");
			String LOT_NO = request.getParameter("LOT_NO").trim().replace("'", "''");
			String GUBUN1 = request.getParameter("GUBUN1").trim().replace("'", "''");
			String GUBUN2 = request.getParameter("GUBUN2").trim().replace("'", "''");
			String GUBUN3 = request.getParameter("GUBUN3").trim().replace("'", "''");
			String GUBUN4 = request.getParameter("GUBUN4").trim().replace("'", "''");
			String ITEM_NO = request.getParameter("ITEM_NO").trim().replace("'", "''");
			String ITEM_NAME = request.getParameter("ITEM_NAME").trim().replace("'", "''");
			String ITEM_SPEC = request.getParameter("ITEM_SPEC").trim().replace("'", "''");
			String ITEM_PART_NO = request.getParameter("ITEM_PART_NO").trim().replace("'", "''");
			String OUTPUT_STATUS = request.getParameter("OUTPUT_STATUS").trim().replace("'", "''");
			
			String sql = "EXEC SP_WMA533_01_LIST "
			+ "\r\n" + "'" + FACTORY_CODE + "'"
			+ "\r\n" + ",'" + OUTPUT_DATE_FR + "'"
			+ "\r\n" + ",'" + OUTPUT_DATE_TO + "'"
			+ "\r\n" + ",'" + OUT_DATE_FR + "'"
			+ "\r\n" + ",'" + OUT_DATE_TO + "'"
			+ "\r\n" + ",'" + SEARCH_MAT_NAME + "'"
			+ "\r\n" + ",'" + OUTPUT_NO + "'"
			+ "\r\n" + ",'" + OUTPUT_REQ_NO + "'"
			+ "\r\n" + ",'" + LOT_NO + "'"
			+ "\r\n" + ",'" + GUBUN1 + "'"
			+ "\r\n" + ",'" + GUBUN2 + "'"
			+ "\r\n" + ",'" + GUBUN3 + "'"
			+ "\r\n" + ",'" + GUBUN4 + "'"
			+ "\r\n" + ",'" + ITEM_NO + "'"
			+ "\r\n" + ",'" + ITEM_NAME + "'"
			+ "\r\n" + ",'" + ITEM_SPEC + "'"
			+ "\r\n" + ",'" + ITEM_PART_NO + "'"
			+ "\r\n" + ",'" + OUTPUT_STATUS + "'"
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
