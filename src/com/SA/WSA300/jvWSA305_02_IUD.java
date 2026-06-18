package com.SA.WSA300;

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
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2
@WebServlet("/com/SA/WSA300/jvWSA305_02_IUD")
public class jvWSA305_02_IUD extends HttpServlet {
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

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC
																			// URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			conn.setAutoCommit(false); 
			
			if (request.getParameter("TSA302VO") != null) {
				String TSA302VO = (String) request.getParameter("TSA302VO");
				JSONArray array = null;
				if (TSA302VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TSA302VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TSA302VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TSA302VO);
					array = (JSONArray) obj;
				}

				Iterator<JSONObject> iterator = array.iterator();

				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();

					String FACTORY_CODE   = getString(jsonobj, "FACTORY_CODE");
					String ESTIMATE_NO    = getString(jsonobj, "ESTIMATE_NO");
					String ESTIMATE_HISTNO = getString(jsonobj, "ESTIMATE_HISTNO");
					String ESTIMATE_SEQNO = getString(jsonobj, "ESTIMATE_SEQNO");
					String ITEM_CODE      = getString(jsonobj, "ITEM_CODE");
					String ITEM_UNIT      = getString(jsonobj, "ITEM_UNIT");
					String ITEM_GBN       = getString(jsonobj, "ITEM_GBN");
					String ITEM_NAME      = getString(jsonobj, "ITEM_NAME");
					String ITEM_QUOTE     = getString(jsonobj, "ITEM_QUOTE");
					String ITEM_SPEC      = getString(jsonobj, "ITEM_SPEC");
					String ESTIMATE_QTY   = getString(jsonobj, "ESTIMATE_QTY");
					String ESTIMATE_UPRICE = getString(jsonobj, "ESTIMATE_UPRICE");
					String ESTIMATE_AMOUNT = getString(jsonobj, "ESTIMATE_AMOUNT");
					String BIGO           = getString(jsonobj, "BIGO");
					String OPMAN_CODE     = getString(jsonobj, "OPMAN_CODE");
					String IUD            = getString(jsonobj, "IUD");


					String sql  = "EXEC SP_WSA305_02_IUD" 
					+ "\r\n"  + "@FACTORY_CODE ='" 		+ FACTORY_CODE			+ "',"
					+ "\r\n"  + "@ESTIMATE_NO ='" 		+ ESTIMATE_NO			+ "',"
					+ "\r\n"  + "@ESTIMATE_HISTNO ='" 	+ ESTIMATE_HISTNO		+ "',"
					+ "\r\n"  + "@ESTIMATE_SEQNO='" 	+ ESTIMATE_SEQNO 		+ "',"
					+ "\r\n"  + "@ITEM_CODE='" 			+ ITEM_CODE 			+ "',"
					+ "\r\n"  + "@ITEM_UNIT='" 			+ ITEM_UNIT 			+ "',"
					+ "\r\n"  + "@ITEM_GBN='" 			+ ITEM_GBN 				+ "',"
					+ "\r\n"  + "@ITEM_NAME='" 			+ ITEM_NAME 			+ "',"
					+ "\r\n"  + "@ITEM_QUOTE='" 		+ ITEM_QUOTE 			+ "',"
					+ "\r\n"  + "@ITEM_SPEC='" 			+ ITEM_SPEC 			+ "',"
					+ "\r\n"  + "@ESTIMATE_QTY='" 		+ ESTIMATE_QTY 			+ "',"
					+ "\r\n"  + "@ESTIMATE_UPRICE='" 	+ ESTIMATE_UPRICE 		+ "',"
					+ "\r\n"  + "@ESTIMATE_AMOUNT='" 	+ ESTIMATE_AMOUNT 		+ "',"
					+ "\r\n"  + "@BIGO='" 				+ BIGO 					+ "',"
					+ "\r\n"  + "@OPMAN_CODE='" 		+ OPMAN_CODE			+ "',"
					+ "\r\n"  + "@IUD='" 				+ IUD 					+ "'"
					;
							
					log.info(sql);
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
            log.error("Error occurred: ", e);
		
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

	private String getString(JSONObject obj, String key) {
		Object val = obj.get(key);
		return val != null ? val.toString().trim().replace("'", "''") : "";
	}
}