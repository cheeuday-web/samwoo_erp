package com.PR.WPR300;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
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

@WebServlet("/com/PR/WPR300/jvWPR305_02_IUD")
public class jvWPR305_02_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;

		String query = "";
		String data;
		
		String strReturn 	=	"";
		String strMsg		=	"";
		String strSuccess	=	"true";
		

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
						
					String FACTORY_CODE = "";
					if (jsonobj.get("FACTORY_CODE") != null) {
						FACTORY_CODE = (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''");
					}
					
					String OUTPUT_REQ_NO = "";
					if (jsonobj.get("OUTPUT_REQ_NO") != null) {
						OUTPUT_REQ_NO = (String)jsonobj.get("OUTPUT_REQ_NO").toString().replace("'", "''");
					}
					
					String MATERIAL_CODE = "";
					if (jsonobj.get("MATERIAL_CODE") != null) {
						MATERIAL_CODE = (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''");
					}
					
					String OUT_DATE = "";
					if (jsonobj.get("OUT_DATE") != null) {
						OUT_DATE = (String)jsonobj.get("OUT_DATE").toString().replace("'", "''");
					}
					
					String ORDER_QTY = "";
					if (jsonobj.get("ORDER_QTY") != null) {
						ORDER_QTY = (String)jsonobj.get("ORDER_QTY").toString().replace("'", "''");
					}
					
					String OUT_GBN = "";
					if (jsonobj.get("OUT_GBN") != null) {
						OUT_GBN = (String)jsonobj.get("OUT_GBN").toString().replace("'", "''");
					}
					
					long MAT_SEQ = 0;
					if (jsonobj.get("MAT_SEQ") != null) {
						MAT_SEQ = (long) jsonobj.get("MAT_SEQ");
					}

					String OPMAN_CODE = "";
					if (jsonobj.get("OPMAN_CODE") != null) {
						OPMAN_CODE = (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''");
					}
					
					String OUTPUT_FLAG = "0";
					if (jsonobj.get("OUTPUT_FLAG") != null) {
						OUTPUT_FLAG = (String)jsonobj.get("OUTPUT_FLAG").toString().replace("'", "''");
					}
					
					String REFERENCE = "";
					if (jsonobj.get("REFERENCE") != null) {
						REFERENCE = (String)jsonobj.get("REFERENCE").toString().replace("'", "''");
					}
					
					String WAREHOUSE_CODE = "";
					if (jsonobj.get("WAREHOUSE_CODE") != null) {
						WAREHOUSE_CODE = (String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''");
					}
					
					String T_ORDER_NO = "";
					if (jsonobj.get("T_ORDER_NO") != null) {
						T_ORDER_NO = (String)jsonobj.get("T_ORDER_NO").toString().replace("'", "''");
					}
					
					String T_ORDER_HISTNO = "";
					if (jsonobj.get("T_ORDER_HISTNO") != null) {
						T_ORDER_HISTNO = (String)jsonobj.get("T_ORDER_HISTNO").toString().replace("'", "''");
					}
					
					String T_ORDER_SEQNO = "";
					if (jsonobj.get("T_ORDER_SEQNO") != null) {
						T_ORDER_SEQNO = (String)jsonobj.get("T_ORDER_SEQNO").toString().replace("'", "''");
					}
					
					String T_ITEM_CODE = "";
					if (jsonobj.get("T_ITEM_CODE") != null) {
						T_ITEM_CODE = (String)jsonobj.get("T_ITEM_CODE").toString().replace("'", "''");
					}
					
					String USE_CODE = "";
					if (jsonobj.get("USE_CODE") != null) {
						USE_CODE = (String)jsonobj.get("USE_CODE").toString().replace("'", "''");
					}
					
					String CONFIRM_FLAG = "0";
					if (jsonobj.get("CONFIRM_FLAG") != null) {
						CONFIRM_FLAG = (String)jsonobj.get("CONFIRM_FLAG").toString().replace("'", "''");
					}
					
					String SAVE_TIME_STOCK_QTY = "0";
					if (jsonobj.get("SAVE_TIME_STOCK_QTY") != null) {
						SAVE_TIME_STOCK_QTY = (String)jsonobj.get("SAVE_TIME_STOCK_QTY").toString().replace("'", "''");
					}
					
					String DRAWING_NO = "";
					if (jsonobj.get("DRAWING_NO") != null) {
						DRAWING_NO = (String)jsonobj.get("DRAWING_NO").toString().replace("'", "''");
					}
					
					String WL_CODE = "000000";
					if (jsonobj.get("WL_CODE") != null) {
						WL_CODE = (String)jsonobj.get("WL_CODE").toString().replace("'", "''");
					}
					
					String IUD = "";
					if (jsonobj.get("IUD") != null) {
						IUD = (String)jsonobj.get("IUD").toString().replace("'", "''");
					}

					
				//	if (jsonobj.get("IUD") != null) {
						query = " EXEC SP_WPR305_02_IUD "
								+ "\r\n" + " '" + FACTORY_CODE	+	"'"
								+ "\r\n" + ", '" + OUTPUT_REQ_NO	+	"'"
								+ "\r\n" + ",  " + MAT_SEQ	+	""
								+ "\r\n" + ", '" + MATERIAL_CODE	+	"'"
								+ "\r\n" + ", '" + OUT_DATE	+	"'"
								+ "\r\n" + ", '" + ORDER_QTY	+	"'"
								+ "\r\n" + ", '" + OUT_GBN	+	"'"
								+ "\r\n" + ", '" + OUTPUT_FLAG	+	"'"
								+ "\r\n" + ", '" + OPMAN_CODE	+	"'"
								+ "\r\n" + ", '" + REFERENCE	+	"'"
								+ "\r\n" + ", '" + WAREHOUSE_CODE	+	"'"
								+ "\r\n" + ", '" + T_ORDER_NO	+	"'"
								+ "\r\n" + ", '" + T_ORDER_HISTNO	+	"'"
								+ "\r\n" + ", '" + T_ORDER_SEQNO	+	"'"
								+ "\r\n" + ", '" + T_ITEM_CODE	+	"'"
								+ "\r\n" + ", '" + USE_CODE	+	"'"
								+ "\r\n" + ", '" + CONFIRM_FLAG	+	"'"
								+ "\r\n" + ", '" + SAVE_TIME_STOCK_QTY	+ "'"
								+ "\r\n" + ", '" + DRAWING_NO	+	"'"
								+ "\r\n" + ", '" + WL_CODE	+	"'"
								+ "\r\n" + ", '" + IUD + "'" 
								;

								
						System.out.println(query);
						
						stmt = conn.prepareStatement(query);
						stmt.executeUpdate();
			//		}
					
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
