package com.PR.WPR150;

import java.io.File;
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

import com.CO.WCO100.jvWCO_101_01_IUD;
import com.etc.Base64ToImgDecoder;
import com.etc.ResponseCode;
import com.etc.ZlibCompression;

import lombok.extern.log4j.Log4j2;
@Log4j2
@WebServlet("/com/PR/WPR150/jvWPR152_10_IUD")
public class jvWPR152_10_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;
	
	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		String query = "";
		String data;
//		
//		String strReturn 	=	"";
//		String strMsg		=	"";
//		String strSuccess	=	"true";
		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

		String strMsg			=	"";
		String strSuccess		=	"true";
		String IRU = "";
		String base64Image = "";
		String imgCode = "";
		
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
			
			data = (String) request.getParameter("data");
			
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

					IRU = (String) jsonobj.get("IUD");

					if (IRU.equals("IU")) {
						imgCode = jsonobj.get("EQUIP_SYS_CD").toString().trim().replace("'", "''")
								+ "_"
								+ jsonobj.get("COL_SEQ");

						if (jsonobj.get("EQUIP_IMAGE") == null || jsonobj.get("EQUIP_IMAGE").equals(null)) {
							base64Image = "";
						} else {
							base64Image = (String) jsonobj.get("EQUIP_IMAGE");
						}
					} else if (IRU.equals("D")) {
						imgCode = (String) jsonobj.get("EQUIP_IMAGE");
						base64Image = "";
					}

					query = "EXEC SP_WPR152_10_IUD "
							+ "'" + jsonobj.get("EQUIP_SYS_CD").toString().replace("'", "''") + "'"
							+ "," + jsonobj.get("COL_SEQ")
							+ ",'" + imgCode + "'"
							+ ",'" + jsonobj.get("IUD") + "'"
							+ ",'" + jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'";

					System.out.println(query);

					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();

					if (IRU.equals("IU") && !base64Image.equals("")) {
						String target = sc.getInitParameter("erpImageRoute") + "equipImage\\";
						
						File dir = new File(target);
						if (!dir.exists()) {
							boolean created = dir.mkdirs();
							System.out.println("equipImage mkdirs result = " + created);
						}

						Base64ToImgDecoder.decoder(base64Image, target, imgCode, "02");
					}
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
