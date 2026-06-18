package  com.SA.WSA300;

import java.io.IOException;  
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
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
@WebServlet("/com/SA/WSA300/jvWSA312_WIN01_02_IUD")
public class jvWSA312_WIN01_02_IUD extends HttpServlet {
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
			
			if (request.getParameter("TSA308AVO_D") != null) {
				String TSA308AVO_D = (String) request.getParameter("TSA308AVO_D");
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TSA308AVO_D);
				JSONObject jsonObject = (JSONObject) object;
				
				String sql = "DELETE FROM TSA308A "
				+ "\r\n"  + "WHERE FACTORY_CODE = '" 	+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") + "' "
				+ "\r\n"  + "AND   ORDER_NO = '"  		+ (String)jsonObject.get("ORDER_NO").toString().trim().replace("'", "''")     + "' "
				+ "\r\n"  + "AND   ORDER_HISTNO = '" 	+ (String)jsonObject.get("ORDER_HISTNO").toString().trim().replace("'", "''") + "' "
				+ "\r\n"  + "AND   ORDER_SEQNO = '"  	+ (String)jsonObject.get("ORDER_SEQNO").toString().trim().replace("'", "''")  + "' "
				
				+ "\r\n"  +	"DELETE TCO202 "
				+ "\r\n"  + "WHERE CUSTOMER_CODE = '" 	+ (String)jsonObject.get("CUSTOMER_CODE").toString().trim().replace("'", "''") + "' "
				+ "\r\n"  + "AND   ITEM_CODE = '"  		+ (String)jsonObject.get("ITEM_CODE").toString().trim().replace("'", "''")     + "' "
				;
				
				log.info(sql);
				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
				
			}
			
			if (request.getParameter("TSA308AVO_I") != null) {
				String TSA308AVO_I = (String) request.getParameter("TSA308AVO_I");
				JSONArray array = null;
				if (TSA308AVO_I.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TSA308AVO_I);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TSA308AVO_I.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TSA308AVO_I);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String ORDER_HISTNO = "1";  // 수주이력번호
					
					String MAT_CODE = ""; 
					if (jsonobj.get("MAT_CODE") != null) {
						MAT_CODE = (String)jsonobj.get("MAT_CODE").toString().trim().replace("'", "''");
					}
					
					// 단위소요량
					String MAT_QTY = ""; 
					if (jsonobj.get("MAT_QTY") != null) {
						MAT_QTY = (String)jsonobj.get("MAT_QTY").toString().trim().replace("'", "''");
					}
					
					String VIEW_SEQ = ""; 
					if (jsonobj.get("VIEW_SEQ") != null) {
						VIEW_SEQ = (String)jsonobj.get("VIEW_SEQ").toString().trim().replace("'", "''");
					}
					
					String sql = "EXEC SP_WSA312_WIN02_IUD " 	
					+ "\r\n"  + "@FACTORY_CODE='" 			+ (String)jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@ORDER_NO='" 				+ (String)jsonobj.get("ORDER_NO").toString().trim().replace("'", "''") 		+ "',"     
					+ "\r\n"  + "@ORDER_HISTNO='" 			+ ORDER_HISTNO 																+ "',"
					+ "\r\n"  + "@ORDER_SEQNO='" 			+ (String)jsonobj.get("ORDER_SEQNO").toString().trim().replace("'", "''") 	+ "',"  
					+ "\r\n"  + "@MAT_CODE='" 				+ MAT_CODE																	+ "',"  
					+ "\r\n"  + "@ITEM_CODE='" 				+ (String)jsonobj.get("ITEM_CODE").toString().trim().replace("'", "''") 	+ "',"  
					+ "\r\n"  + "@MAT_QTY='" 				+ MAT_QTY 																	+ "',"  
					+ "\r\n"  + "@VIEW_SEQ='" 				+ VIEW_SEQ 																	+ "',"  
					+ "\r\n"  + "@CUSTOMER_CODE='" 			+ (String)jsonobj.get("CUSTOMER_CODE").toString().trim().replace("'", "''") + "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 			+ (String)jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@IUD='" 					+ (String)jsonobj.get("IUD").toString().trim().replace("'", "''") 			+ "'"   
					;

					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			if (request.getParameter("TSA308VO") != null) {
				String TSA308VO = (String) request.getParameter("TSA308VO"); 
				
				JSONParser parser = new JSONParser();
				Object object = parser.parse(TSA308VO);
				JSONObject jsonObject = (JSONObject) object;
				
				String sql = "UPDATE TSA308 "
				+ "\r\n"  + "SET DIVIDED = '1'"
				+ "\r\n"  + "WHERE FACTORY_CODE = " 	+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 
				+ "\r\n"  + "AND   ORDER_NO = "  		+ (String)jsonObject.get("ORDER_NO").toString().trim().replace("'", "''") 
				+ "\r\n"  + "AND   ORDER_HISTNO = " 	+ (String)jsonObject.get("ORDER_HISTNO").toString().trim().replace("'", "''") 
				+ "\r\n"  + "AND   ORDER_SEQNO = "  	+ (String)jsonObject.get("ORDER_SEQNO").toString().trim().replace("'", "''") 
				;
				
				log.info(sql);
				stmt = conn.prepareStatement(sql);
				stmt.executeUpdate();
				
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
//				throw new ServletException(e);
		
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