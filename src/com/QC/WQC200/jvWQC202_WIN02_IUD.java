package com.QC.WQC200;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.Iterator;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.etc.Base64ToImgDecoder;

@WebServlet("/com/QC/WQC200/jvWQC202_WIN02_IUD")
public class jvWQC202_WIN02_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void service(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;
		
		String query = "";
		String data;
		String base64Image = "";
		String imgCode = "";
		
		String strReturn 	=	"";
		String strMsg		=	"";
		String strSuccess	=	"true";
		
		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC  URL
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

//				      FACTORY_CODE, ORDER_NO, ORDER_HISTNO, ORDER_SEQNO, MODULE_REG_SEQ, PROD_RESULT_SEQ, INSPECT_REG_SEQ, INSPECT_CODE
					imgCode = (String)jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 
							+ "-" + (String)jsonobj.get("ORDER_NO").toString().trim().replace("'", "''") 
							+ "-" + (String)jsonobj.get("ORDER_HISTNO").toString().trim().replace("'", "''") 
							+ "-"  + (String)jsonobj.get("ORDER_SEQNO").toString().trim().replace("'", "''")
							+ "-" + (String)jsonobj.get("MODULE_REG_SEQ").toString().trim().replace("'", "''") 
							+ "-" + (String)jsonobj.get("PROD_RESULT_SEQ").toString().trim().replace("'", "''") 
							+ "-"  + (String)jsonobj.get("INSPECT_REG_SEQ").toString().trim().replace("'", "''")
							+ "-"  + (String)jsonobj.get("INSPECT_CODE").toString().trim().replace("'", "''")
							+ "_" + jsonobj.get("DOCU_SEQ");
					
					if (jsonobj.get("IMAGE_NAME") == null || jsonobj.get("IMAGE_NAME").equals(null)) {
						base64Image = "";
					} else {
						base64Image = (String)jsonobj.get("IMAGE_NAME");
					}
					
					String VIEW_SEQ = "";
					if (jsonobj.get("VIEW_SEQ") != null) {
						VIEW_SEQ = (String)jsonobj.get("VIEW_SEQ").toString().replace("'", "''");
					}
					query = "EXEC SP_WQC202_WIN02_IUD " 
							+ "'" +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''")	+	"'"
							+ ",'" +  (String)jsonobj.get("ORDER_NO").toString().replace("'", "''")	+	"'"
							+ ",'" +  (String)jsonobj.get("ORDER_HISTNO").toString().replace("'", "''")	+	"'"
							+ ",'" +  (String)jsonobj.get("ORDER_SEQNO").toString().replace("'", "''")	+	"'"
							+ ",'" +  (String)jsonobj.get("MODULE_REG_SEQ").toString().replace("'", "''")	+	"'"
							+ ",'" +  (String)jsonobj.get("PROD_RESULT_SEQ").toString().replace("'", "''")	+	"'"
							+ ",'" +  (String)jsonobj.get("INSPECT_REG_SEQ").toString().replace("'", "''")	+	"'"
							+ ",'" +  (String)jsonobj.get("INSPECT_CODE").toString().replace("'", "''")	+	"'"
							+ "," +  jsonobj.get("DOCU_SEQ")	+	""
							+ ",'" + base64Image + "'"
							+ ",'" + VIEW_SEQ + "'"
							+ ",'" + (String)jsonobj.get("EMPLOYEE_NO").toString().replace("'", "''") + "'"
			  				+ ",'" + (String)jsonobj.get("IUD")	+	"'";
							
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
				}
				
				String target = sc.getInitParameter("erpImageRoute") + "inspectErrorImage\\";

				if (!base64Image.equals("")) {
					Base64ToImgDecoder.decoder(base64Image, target, imgCode, "01");
				}
			}
			
			conn.commit();

		} catch (Exception e) {
			
			try {
				if(conn != null){
					conn.rollback();
				}
			} 
			catch (Exception exConn) {
			}
			
			
			strSuccess = "false";
			strMsg =  e.toString() ;
			if(strMsg.contains(":") == true){
				String string[] = strMsg.split(":");
				strMsg = string[1];
			}

		} finally {
			try {if(rs != null){rs.close();}} catch (Exception exRs) {}
			try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
			try {if(conn != null){conn.close();}} catch (Exception exConn) {}			
		}
		
		response.setContentType("text/html; charset=EUC-KR");
		strMsg = strMsg.replace("'", " ");
		strReturn = "{'success':" + strSuccess + ",'data':'','message':'" + strMsg + "'}";
		
		PrintWriter out = response.getWriter();
		out.print(strReturn);
		out.flush();
		out.close();
	}
}