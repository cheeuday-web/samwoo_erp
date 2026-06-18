package  com.MA.WMA100;

import java.sql.*;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Iterator;
import java.util.Locale;
import java.util.TimeZone;

import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;
import org.json.simple.JSONArray;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

@WebServlet("/com/MA/WMA100/jvWMA104_03_IUD")
public class jvWMA104_03_IUD extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;

		String query = "";
		String data;
		
		JSONArray itemList = new JSONArray();

		try {
			ServletContext sc = this.getServletContext();

			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC
																			// URL
					sc.getInitParameter("username"), // DBMS 사용자 아이디
					sc.getInitParameter("password")); // DBMS 사용자 암호

			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
			
			//디테일 저장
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
					
					System.out.println((String)jsonobj.get("FACTORY_CODE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("PURCHASE_REQ_NO").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("PURCHASE_SEQNO").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("PURCHASE_QTY").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("PURCHASE_UPRICE").toString().replace("'", "''"));
					System.out.println("**1**");
					System.out.println((String)jsonobj.get("PURCHASE_FUPRICE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("PURCHASE_FAMT").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("CNFRM_DELIVERY_DATE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("CUSTOMER_CODE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("CNFRM_REFERENCE").toString().replace("'", "''"));
					System.out.println("**2**");
					System.out.println((String)jsonobj.get("USE_CODE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("WAREHOUSE_CODE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("T_ORDER_NO").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("T_ORDER_HISTNO").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("T_ORDER_SEQNO").toString().replace("'", "''"));
					System.out.println("**3**");
					System.out.println((String)jsonobj.get("T_ITEM_CODE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("DRAWING_NO").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("ESTIMATE_COMPANY").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("PLANT_CODE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("ESTIMATE_UPRICE").toString().replace("'", "''"));
					System.out.println("**4**");
					System.out.println((String)jsonobj.get("PURCHASE_CNFRM_NO").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("PURCHASE_CNFRM_SEQNO").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("ORDER_GBN_CODE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''"));
					System.out.println((String)jsonobj.get("IUD").toString().replace("'", "''"));
					System.out.println("**5**");
					
					String DELETE_FLAG = "0";
					if ((String)jsonobj.get("DELETE_FLAG").toString().replace("'", "''") == "true"){
		            	   DELETE_FLAG = "1";
					}
		               
					query = "EXEC SP_WMA104_03_IUD " 	
						+ "\r\n"+ "'"  + jsonobj.get("FACTORY_CODE").toString().replace("'", "''") + "'"	
						+ "\r\n"+ ",'"  + jsonobj.get("PURCHASE_REQ_NO").toString().replace("'", "''")	 + "'"	
						+ "\r\n"+ ",'" + jsonobj.get("PURCHASE_SEQNO")	+ "'"
						+ "\r\n"+ ",'" + jsonobj.get("PURCHASE_QTY")		+ "'"
						+ "\r\n"+ ",'" + jsonobj.get("PURCHASE_UPRICE")	+ "'"
						+ "\r\n"+ ",'" + jsonobj.get("PURCHASE_FUPRICE")	+ "'"
						+ "\r\n"+ ",'" + jsonobj.get("PURCHASE_FAMT")	+ "'"
	  						
						+ "\r\n"+ ",'" + (String)jsonobj.get("CURRENCY_CODE").toString().replace("'", "''")	+	"'"
						+ "\r\n"+ ",'" + (String)jsonobj.get("CNFRM_DELIVERY_DATE").toString().replace("'", "''")	+	"'"
						+ "\r\n"+ ",'" + (String)jsonobj.get("CUSTOMER_CODE").toString().replace("'", "''")	+	"'"
						+ "\r\n"+ ",'" + (String)jsonobj.get("CNFRM_REFERENCE").toString().replace("'", "''")	+	"'"
						+ "\r\n"+ ",'" + (String)jsonobj.get("USE_CODE").toString().trim()	+	"'"
						+ "\r\n"+ ",'" + (String)jsonobj.get("WAREHOUSE_CODE").toString().trim()	+	"'"
						
						+ "\r\n"+ ",'" + (String)jsonobj.get("T_ORDER_NO")	+	"'"
						+ "\r\n"+ ",'" + (String)jsonobj.get("T_ORDER_HISTNO").toString().replace("'", "''")	+	"'"
						+ "\r\n"+ ",'" + jsonobj.get("T_ORDER_SEQNO")	+	"'"
						+ "\r\n"+ ",'" + (String)jsonobj.get("T_ITEM_CODE").toString().replace("'", "''")+	"'"
						
						+ "\r\n"+ ",'" + (String)jsonobj.get("DRAWING_NO").toString().replace("'", "''")	+	"'"
						+ "\r\n"+ ",'" + (String)jsonobj.get("ESTIMATE_COMPANY").toString().replace("'", "''")	+	"'"
						+ "\r\n"+ ",'" + (String)jsonobj.get("PLANT_CODE").toString().replace("'", "''")	+	"'"
						+ "\r\n"+ ",'" + jsonobj.get("ESTIMATE_UPRICE")+	"'"
						
						+ "\r\n"+ ",'" + (String)jsonobj.get("PURCHASE_CNFRM_NO").toString().replace("'", "''")	+	"'"
						+ "\r\n"+ ",'" + jsonobj.get("PURCHASE_CNFRM_SEQNO").toString().replace("'", "''") +	"'"
						+ "\r\n"+ ",'" + (String)jsonobj.get("ORDER_GBN_CODE").toString().replace("'", "''")	+	"'"
						+ "\r\n"+ ",'" + (String)jsonobj.get("OPMAN_CODE").toString().replace("'", "''")	+	"'"
						+ "\r\n"+ ",'" + (String)jsonobj.get("IUD").toString().replace("'", "''")	+	"'"
						;
							
					System.out.println(query);
					
					stmt = conn.prepareStatement(query);
					stmt.executeUpdate();
				}
			}

		} catch (Exception e) {
			throw new ServletException(e);

		} finally {
			try {
				if (rs != null)
					rs.close();
			} catch (Exception e) {
			}
			try {
				if (stmt != null)
					stmt.close();
			} catch (Exception e) {
			}
			try {
				if (conn != null)
					conn.close();
			} catch (Exception e) {
			}
			JSONObject tempJson = new JSONObject();
			tempJson.put("success", "false");
			tempJson.put("message", "Error message goes here.");
			itemList.add(tempJson);
		}

		PrintWriter out = response.getWriter();
		out.print(itemList);
		out.flush();
		out.close();
	}
}
