package  com.MA.WMA100;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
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
@WebServlet("/com/MA/WMA100/jvWMA105_01_LIST")
public class jvWMA105_01_LIST extends HttpServlet {

	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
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
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			 String sql = "EXEC SP_WMA105_01_LIST"
			+ "\r\n"  + "@FACTORY_CODE='" 			+ (String)request.getParameter("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "',"
			+ "\r\n"  + "@FROM_DATE='" 				+ (String)request.getParameter("FROM_DATE").toString().trim().replace("'", "''") 		+ "',"
			+ "\r\n"  + "@TO_DATE='" 				+ (String)request.getParameter("TO_DATE").toString().trim().replace("'", "''") 			+ "'," 
			+ "\r\n"  + "@FROM_DELIVERY='" 			+ (String)request.getParameter("FROM_DELIVERY").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@TO_DELIVERY='" 			+ (String)request.getParameter("TO_DELIVERY").toString().trim().replace("'", "''") 		+ "',"
			+ "\r\n"  + "@MATERIAL_CODE='" 			+ (String)request.getParameter("MATERIAL_CODE").toString().trim().replace("'", "''") 	+ "'," 
		    + "\r\n"  + "@MATERIAL_NAME='" 			+ (String)request.getParameter("MATERIAL_NAME").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@MATERIAL_SPEC='" 			+ (String)request.getParameter("MATERIAL_SPEC").toString().trim().replace("'", "''") 	+ "'," 
			+ "\r\n"  + "@ORDER_NO='" 				+ (String)request.getParameter("ORDER_NO").toString().trim().replace("'", "''") 		+ "'," 
		    + "\r\n"  + "@CUSTOMER_CODE='" 			+ (String)request.getParameter("CUSTOMER_CODE").toString().trim().replace("'", "''") 	+ "'," 
		    + "\r\n"  + "@SEARCH_ITEM='" 			+ (String)request.getParameter("SEARCH_ITEM").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@PLANT_CODE='" 			+ (String)request.getParameter("PLANT_CODE").toString().trim().replace("'", "''") 		+ "'," 
			+ "\r\n"  + "@OPMAN_CODE='" 		    + (String)request.getParameter("OPMAN_CODE").toString().trim().replace("'", "''") 		+ "'"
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