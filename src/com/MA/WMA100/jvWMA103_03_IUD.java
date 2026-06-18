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

@WebServlet("/com/MA/WMA100/jvWMA103_03_IUD")
public class jvWMA103_03_IUD extends GenericServlet {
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

					String DELETE_FLAG = "0";
					
	               if ((String)jsonobj.get("DELETE_FLAG").toString().replace("'", "''") == "true"){
	            	   DELETE_FLAG = "1";
	               }
		           
	               String EMERGENCY_FLAG = "0";
	               if ((String)jsonobj.get("EMERGENCY_FLAG").toString().replace("'", "''") == "true"){
	            	   EMERGENCY_FLAG = "1";
	               }
					query = "EXEC SP_WMA103_03_IUD " 	
	  						+ " '"  + jsonobj.get("FACTORY_CODE") + "'"	
	  						+ ", '"  + jsonobj.get("PURCHASE_REQ_NO").toString().replace("'", "''")	 + "'"	
	  						+ "," + jsonobj.get("PURCHASE_SEQNO")
	  						+ ", '"  + jsonobj.get("MATERIAL_CODE") + "'"	
	  						+ "," + jsonobj.get("REQ_QTY")
	  						+ ", '"  + jsonobj.get("DELIVERY_DATE").toString().replace("'", "''")	 + "'"	
							+ ", '"  + jsonobj.get("REFERENCE").toString().replace("'", "''")	 + "'"	
							+ ", '"  + jsonobj.get("USE_CODE").toString().replace("'", "''")	 + "'"
			  				+ ", '"  + DELETE_FLAG + "'"	
							+ ", ''" //CF_FLAG
							+ ", ''" //@CF_DEPT
							+ ", ''" //@CF_CHARGE
							+ ", ''" //@CF_DATE
	  						+ "," + jsonobj.get("SAVE_TIME_STOCK_QTY")
	  						+ ",''" //@T_ORDER_NO
  	                        + ",''" //@@T_ORDER_HISTNO
  	                        + ",''" //@T_ORDER_SEQNO
  	                        + ",''" //@T_ITEM_CODE
							+ ",''" //@DRAWING_NO
	  						+ ",'"  + jsonobj.get("ESTIMATE_COMPANY").toString().replace("'", "''")	 + "'"	
							+ ",'0'" //@@BOMAUTO_GBN
			  				+ ",'" + (String)jsonobj.get("OPMAN_CODE")	+	"'"
							+ ",0" //@PURCHASE_QTY
							+ ",0" //@PURCHASE_UPRICE
							+ ",''" //@CNFRM_REFERENCE
							+ ",'0'" //@FLOWINOUT
							+ ",''"		//'CUSTOMER_CODE"
							+ ",''"	// 'WAREHOUSE_CODE"
							+ ",0"		//'CNFRM_TIME_STOCK_QTY"
							+ ",0"		//'ESTIMATE_UPRICE"
							+ ",'" + (String)jsonobj.get("PLANT_CODE")	+	"'"
							+ ",''"	//'CNFRM_DELIVERY_DATE"
							+ ",''"	//'CURRENCY_CODE"
							+ ",0"		//'FOR_UPRICE"
							+ ",''"	//'PURCHASE_CNFRM_NO"
							+ ",''"	//'PURCHASE_CNFRM_SEQNO"
							+ ",'0'"	//'CLOSING_FLAG"
							+ ",'0'"	//'ORDER_CLOSING_FLAG"			
							+ ",0"		//@PURCHASE_FUPRICE
							+ ",0"		//@PURCHASE_FAMt	
							+ ",'0'"	//'@FIRST_ARTICLE"	
			  				+ ", '"  + jsonobj.get("REQ_DATE").toString().trim().replace("-", "")	 + "'"	
	  						+ ",'" + (String)jsonobj.get("IUD")	+	"'"
	  						+ ",'" + EMERGENCY_FLAG + "'"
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
