package com.CO.WCO700;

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
@WebServlet("/com/CO/WCO700/jvWCO702_01_LIST")
public class jvWCO702_01_LIST extends HttpServlet {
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
					sc.getInitParameter("url"), 		//JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.

			String sql = "EXEC SP_WCO702_01_LIST" 
			+ "\r\n"  + "@ITEM_CODE='" 		+ (String)request.getParameter("ITEM_CODE").toString().trim().replace("'", "''") 		+ "'," // 품목코드
			+ "\r\n"  + "@MATERIAL_NAME='" 	+ (String)request.getParameter("MATERIAL_NAME").toString().trim().replace("'", "''") 	+ "'," // 품목명
			+ "\r\n"  + "@MATERIAL_SPEC='" 	+ (String)request.getParameter("MATERIAL_SPEC").toString().trim().replace("'", "''") 	+ "'," // 규격
			+ "\r\n"  + "@CHILD_CODE='" 	+ (String)request.getParameter("CHILD_CODE").toString().trim().replace("'", "''") 		+ "'," // 구성품코드
			+ "\r\n"  + "@CHILD_NAME='" 	+ (String)request.getParameter("CHILD_NAME").toString().trim().replace("'", "''") 		+ "'," // 구성품명
			+ "\r\n"  + "@CHILD_SPEC='" 	+ (String)request.getParameter("CHILD_SPEC").toString().trim().replace("'", "''") 		+ "'," // 구성품규격
			+ "\r\n"  + "@MNG_FOLDER_NAME='" + (String)request.getParameter("MNG_FOLDER_NAME").toString().trim().replace("'", "''") + "'," // 관리폴더명
			+ "\r\n"  + "@DOCU_NAME='" 		+ (String)request.getParameter("DOCU_NAME").toString().trim().replace("'", "''") 		+ "'," // 관리문서명
			+ "\r\n"  + "@PLANT_CODE='" 	+ (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''") 		+ "'," // 사업장
			+ "\r\n"  + "@USE_TYPE='" 		+ (String)request.getParameter("USE_TYPE").toString().trim().replace("'", "''") 		+ "'," // 용도 
			+ "\r\n"  + "@BOM_FLAG='" 		+ (String)request.getParameter("BOM_FLAG").toString().trim().replace("'", "''") 		+ "'"  // 파일구분
			;
			
			log.info(sql);

			stmtRead = conn.createStatement();
			stmtRead.setQueryTimeout(30); // 30초 제한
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
