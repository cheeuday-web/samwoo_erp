package  com.PR.WPR530;

import java.io.IOException;  
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;
import java.util.Iterator;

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

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/PR/WPR530/jvWPR538_01_IUD")
public class jvWPR538_01_IUD extends HttpServlet {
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
			
			
			if (request.getParameter("TSA308VO") != null) {
				String TSA308VO = (String) request.getParameter("TSA308VO");
				JSONArray array = null;
				if (TSA308VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TSA308VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TSA308VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TSA308VO);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String NOTIFY_FLAG = ""; 
					if (jsonobj.get("NOTIFY_FLAG") != null) {
						NOTIFY_FLAG = (String)jsonobj.get("NOTIFY_FLAG").toString().trim().replace("'", "''");
					}
					
					
					String sql  = "EXEC SP_WPR538_01_IUD" 
					+ "\r\n"  + "@PROD_PLAN_END_DATE='" 	+ (String) jsonobj.get("PROD_PLAN_END_DATE_1").toString().trim().replace("'", "''")		+ "'," 
					+ "\r\n"  + "@PROD_PLAN_END_DATE2='" 	+ (String) jsonobj.get("PROD_PLAN_END_DATE2_1").toString().trim().replace("'", "''")	+ "'," 
					+ "\r\n"  + "@PROD_OPINION='" 			+ (String) jsonobj.get("PROD_OPINION").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@PROD_OPINION2='" 			+ (String) jsonobj.get("PROD_OPINION2").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@DELIVERY_LATE_CODE='" 	+ (String) jsonobj.get("DELIVERY_LATE_CODE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@NOTIFY_FLAG='" 			+ NOTIFY_FLAG																			+ "'," 
					+ "\r\n"  + "@ORDER_NO='" 				+ (String) jsonobj.get("ORDER_NO").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@ORDER_SEQNO='" 			+ (String) jsonobj.get("ORDER_SEQNO").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@IUD='" 					+ (String) jsonobj.get("IUD").toString().trim().replace("'", "''") 						+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 			+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 				+ "'"
					;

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