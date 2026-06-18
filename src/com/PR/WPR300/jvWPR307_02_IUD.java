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

@WebServlet("/com/PR/WPR300/jvWPR307_02_IUD")
public class jvWPR307_02_IUD extends HttpServlet {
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
					
					long MAT_SEQ = 0;
					if (jsonobj.get("MAT_SEQ") != null) {
						MAT_SEQ = (long) jsonobj.get("MAT_SEQ");
					}

					String OPMAN_CODE = "";
					if (jsonobj.get("OPMAN_CODE") != null) {
						OPMAN_CODE = (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''");
					}

					String IUD = "";
					if (jsonobj.get("IUD") != null) {
						IUD = (String)jsonobj.get("IUD").toString().replace("'", "''");
					}
//					System.out.println(FACTORY_CODE);
//					System.out.println(OUTPUT_REQ_NO);
//					System.out.println((String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("OUT_DATE").toString().replace("'", "''"));
//					System.out.println(jsonobj.get("ORDER_QTY"));
//					System.out.println("1_____________________");
//					System.out.println((String)jsonobj.get("OUT_GBN").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("OUTPUT_FLAG").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("REFERENCE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("T_ORDER_NO").toString().replace("'", "''"));
//					System.out.println("2_____________________");
//					System.out.println((String)jsonobj.get("T_ORDER_SEQNO").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("T_ITEM_CODE").toString().replace("'", "''"));
//
//					System.out.println("3_____________________");
//					
//					System.out.println((String)jsonobj.get("USE_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("CONFIRM_FLAG").toString().replace("'", "''"));
//					System.out.println(jsonobj.get("SAVE_TIME_STOCK_QTY"));
//					System.out.println((String)jsonobj.get("DRAWING_NO").toString().replace("'", "''"));
//					System.out.println("4_____________________");
//					System.out.println((String)jsonobj.get("WL_CODE").toString().replace("'", "''"));
//					System.out.println(IUD);
//					System.out.println("5_____________________");
					
					if (jsonobj.get("IUD") != null) {
						query = " EXEC SP_WPR305_02_IUD "
								+ "\r\n" + " '" + FACTORY_CODE	+	"'"
								+ "\r\n" + ", '" + OUTPUT_REQ_NO	+	"'"
								+ "\r\n" + ",  " + MAT_SEQ	+	""
								+ "\r\n" + ", '" + (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonobj.get("OUT_DATE").toString().replace("-", "")	+	"'"
								+ "\r\n" + ", '" + jsonobj.get("ORDER_QTY")	+	"'"
								+ "\r\n" + ", '" + (String)jsonobj.get("OUT_GBN").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonobj.get("OUTPUT_FLAG").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + OPMAN_CODE	+	"'"
								+ "\r\n" + ", '" + (String)jsonobj.get("REFERENCE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonobj.get("T_ORDER_NO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonobj.get("T_ORDER_HISTNO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonobj.get("T_ORDER_SEQNO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonobj.get("T_ITEM_CODE").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonobj.get("T_ITEM_NAME").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonobj.get("T_ITEM_SPEC").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonobj.get("T_PART_NO").toString().replace("'", "''")	+	"'"
//								+ "\r\n" + ", '" + (String)jsonobj.get("T_SERIAL_NO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonobj.get("USE_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonobj.get("CONFIRM_FLAG").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + jsonobj.get("SAVE_TIME_STOCK_QTY")	+ "'"
								+ "\r\n" + ", '" + (String)jsonobj.get("DRAWING_NO").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + (String)jsonobj.get("WL_CODE").toString().replace("'", "''")	+	"'"
								+ "\r\n" + ", '" + IUD + "'" 
								;

								
						System.out.println(query);
						
						stmt = conn.prepareStatement(query);
						stmt.executeUpdate();
					}
					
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
