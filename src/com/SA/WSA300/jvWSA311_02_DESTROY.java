package  com.SA.WSA300;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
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

@WebServlet("/com/SA/WSA300/jvWSA311_02_DESTROY")
public class jvWSA311_02_DESTROY extends HttpServlet {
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

					String ADD_ORDER_FLAG = "0";
					
					if(jsonobj.get("ADD_ORDER_FLAG").equals(true)) {
						ADD_ORDER_FLAG = "1";
					}
					
					String DELIVERY_DATE = "";
					if (jsonobj.get("DELIVERY_DATE") != null) {
						DELIVERY_DATE = (String)jsonobj.get("DELIVERY_DATE").toString().replace("-", "");
					}

					String SERIAL_NO = "";
					if (jsonobj.get("SERIAL_NO") != null) {
						SERIAL_NO = (String)jsonobj.get("SERIAL_NO").toString().replace("'", "''");
					}

					String PRODUCT_SERIALNO = "";
					if (jsonobj.get("PRODUCT_SERIALNO") != null) {
						PRODUCT_SERIALNO = (String)jsonobj.get("PRODUCT_SERIALNO").toString().replace("'", "''");
					}

					String CS_NO = "";
					if (jsonobj.get("CS_NO") != null) {
						CS_NO = (String)jsonobj.get("CS_NO").toString().replace("'", "''");
					}

					String PR = "";
					if (jsonobj.get("PR") != null) {
						PR = (String)jsonobj.get("PR").toString().replace("'", "''");
					}

					String SERIAL_SEQNO = "";
					if (jsonobj.get("SERIAL_SEQNO") != null) {
						SERIAL_SEQNO = (String)jsonobj.get("SERIAL_SEQNO").toString().replace("'", "''");
					}
					query = "EXEC SP_WSA311_03_IUD " 	
	  						+ " '"  + jsonobj.get("FACTORY_CODE") + "'"	
	  		  				+ ", '"  + jsonobj.get("ORDER_NO").toString().replace("'", "''")	 + "'"	
	  		  				+ ", '1'"	
	  						+ "," + jsonobj.get("ORDER_SEQNO")
	  		  				+ ", '"  + jsonobj.get("MATERIAL_CODE").toString().replace("'", "''")	 + "'"	
	  		  				+ ", '" + PR	 + "'"
	  		  				+ ", '" + jsonobj.get("CUST_ITEM_CODE").toString().replace("'", "''")	 + "'"
	  		  				+ ", '"  + jsonobj.get("ORDER_UNIT").toString().replace("'", "''")	 + "'"	
	  						+ "," + jsonobj.get("ORDER_UNIT_QTY").toString().replace(",", "")	
	  						+ "," + jsonobj.get("BOXCAN_QTY")	
	  						+ "," + jsonobj.get("PALLETE_QTY")
	  						+ "," + jsonobj.get("KG_QTY")
	  						
	  						+ ",'" + (String)jsonobj.get("ORDER_UPRICE_UNIT")	+	"'"
	  						+ "," + jsonobj.get("ORDER_UPRICE_QTY").toString().replace(",", "")	
	  						+ "," + jsonobj.get("ORDER_PRICE").toString().replace(",", "")	
	  						+ "," + jsonobj.get("ORDER_AMOUNT").toString().replace(",", "")	
	  						+ "," + jsonobj.get("VAT_AMOUNT").toString().replace(",", "")	
	  						+ ",'" + (String)jsonobj.get("VAT_GBN")	+	"'"
	  		  				+ ",'" + (String)jsonobj.get("VAT_FLAG")	+	"'"
	  		  		  		+ ",'" + (String)jsonobj.get("VAT_INC_FLAG")	+	"'"
	  						+ "," + jsonobj.get("TOTAL_AMOUNT")
	  						+ ",'" + DELIVERY_DATE	+	"'"
	  		  				+ ",'" + (String)jsonobj.get("DELIVERY_CUSTOMER").toString().trim()	+	"'"
	  						+ ",'" + (String)jsonobj.get("SALES_CUSTOMER_CODE").toString().trim()	+	"'"

	  						+ ",'" + (String)jsonobj.get("SHIP_GBN")	+	"'"
	  						+ ",'" + (String)jsonobj.get("REMARK").toString().trim()	+	"'"
	  						+ ",'0'" //CLOSING_FLAG
	  						+ ",'0'" // + (String)jsonobj.get("STOCK_USE_FLAG")	+	"'"
	  		  				+ ",'" + (String)jsonobj.get("OPMAN_CODE")	+	"'"
	  		  				+ ",''" //ISSUE_FLAG
	  						+ ",''" //+ (String)jsonobj.get("PROD_FLAG")	+	"'"
	  						+ "," + jsonobj.get("SAVE_TIME_STOCK_QTY").toString().replace(",", "")	
	  		  				+ ",'" + ADD_ORDER_FLAG	+	"'"
	  		  				
	  						+ "," + jsonobj.get("ESTIMATE_PRICE")
	  						+ "," + jsonobj.get("NEGO_AMOUNT")
	  						+ "," + jsonobj.get("ORDER_FOR_PRICE")
	  						+ "," + jsonobj.get("ORDER_FOR_AMOUNT")
	  		  				+ ",'" + SERIAL_SEQNO	+	"'"
	  		  				+ ",'" + SERIAL_NO	+	"'"
	  		  				+ ",'" + PRODUCT_SERIALNO	+	"'"
	  		  				+ ",'" + CS_NO	+	"'"
	  						+ ",'" + (String)jsonobj.get("IUD")	+	"'";

							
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