package com.MA.WMA300;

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

@WebServlet("/com/MA/WMA300/jvWMA301_04_IUD")
public class jvWMA301_04_IUD extends HttpServlet {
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

					String EXPIRE_DATE = "";
					if (jsonobj.get("EXPIRE_DATE") != null) {
						EXPIRE_DATE = (String)jsonobj.get("EXPIRE_DATE").toString().replace("'", "''");
					}
					String MANUFACTURE_DATE = "";
					if (jsonobj.get("MANUFACTURE_DATE") != null) {
						MANUFACTURE_DATE = (String)jsonobj.get("MANUFACTURE_DATE").toString().replace("'", "''");
					}
					
//					System.out.println((String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("FAKE_INPUT_NO").toString().replace("'", "''"));
//					System.out.println(jsonobj.get("FAKE_INPUT_SEQNO"));
//					System.out.println((String)jsonobj.get("FAKE_INPUT_DATE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''"));
//					System.out.println(jsonobj.get("FAKE_INPUT_QTY"));
//					System.out.println((String)jsonobj.get("REMARK").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("T_ORDER_NO").toString().replace("'", "''"));
//					System.out.println(jsonobj.get("T_ORDER_HISTNO"));
//					System.out.println(jsonobj.get("T_ORDER_SEQNO"));
//					System.out.println((String)jsonobj.get("T_ITEM_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("ORDER_NO").toString().replace("'", "''"));
//					System.out.println(jsonobj.get("ORDER_SEQNO"));
//					System.out.println((String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("USE_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("PLANT_CODE").toString().replace("'", "''"));
//					System.out.println((String)jsonobj.get("FAKE_INPUT_UPRICE").toString().replace("'", "''"));
//					System.out.println(EXPIRE_DATE);
//					System.out.println(MANUFACTURE_DATE);
//					System.out.println("============================");
//					System.out.println((String)jsonobj.get("SYSTEM_LOT_NO").toString().replace("'", "''"));
//					System.out.println("============================");
//					System.out.println((String)jsonobj.get("VIEW_LOT_NO").toString().replace("'", "''"));
//					System.out.println("============================");
//					System.out.println((String)jsonobj.get("WL_CODE").toString().replace("'", "''"));
//					System.out.println("============================");
//					System.out.println((String)jsonobj.get("SCM_CONFIRM_FLAG").toString().replace("'", "''"));
//					System.out.println("============================");
//					System.out.println((String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''"));
//					System.out.println("============================");
//					System.out.println((String)jsonobj.get("IUD").toString().replace("'", "''"));
//					System.out.println("============================");
					
					
					query = " EXEC SP_WMA301_04_IUD "
							+ "\r\n" + "'"  +  (String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("FAKE_INPUT_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + ", " +  jsonobj.get("FAKE_INPUT_SEQNO") + ""
							+ "\r\n" + ",'" +  (String)jsonobj.get("FAKE_INPUT_DATE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("MATERIAL_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ","  +  jsonobj.get("FAKE_INPUT_QTY") + ""
							+ "\r\n" + ",'" +  (String)jsonobj.get("REMARK").toString().replace("'", "''") + "'" 
							+ "\r\n" + ",'" +  (String)jsonobj.get("T_ORDER_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + ", " +  jsonobj.get("T_ORDER_HISTNO") + ""									
							+ "\r\n" + ", " +  jsonobj.get("T_ORDER_SEQNO") + ""											
							+ "\r\n" + ",'" +  (String)jsonobj.get("T_ITEM_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("ORDER_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + ", " +  jsonobj.get("ORDER_SEQNO") + ""
							+ "\r\n" + ",'" +  (String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("USE_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("PLANT_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ", " +  jsonobj.get("FAKE_INPUT_UPRICE") + ""
							+ "\r\n" + ",'" +  EXPIRE_DATE + "'" 
							+ "\r\n" + ",'" +  MANUFACTURE_DATE + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("SYSTEM_LOT_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("VIEW_LOT_NO").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("WL_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("SCM_CONFIRM_FLAG").toString().replace("'", "''") + "'"							
							+ "\r\n" + ",'" +  (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''") + "'"
							+ "\r\n" + ",'" +  (String)jsonobj.get("IUD").toString().replace("'", "''") + "'"
							+ "\r\n" + ","  +  jsonobj.get("FAKE_UNIT_QTY") + ""
							+ "\r\n" + ","  +  jsonobj.get("IN_BOX_QTY") + ""
							+ "\r\n" + ","  +  jsonobj.get("OUT_BOX_QTY") + ""
							
							;

							
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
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
