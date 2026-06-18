package  com.MA.WMA200;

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
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet("/com/MA/WMA200/jvWMA202_02_IUD")
public class jvWMA202_02_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		PreparedStatement stmt = null;
		ResultSet rs = null;
		
		String query = "";
		String data;
		String strMsg		=	"";
		String strSuccess	=	"true";
		JSONObject returnObject = new JSONObject(); // 리턴
		try {
			ServletContext sc = this.getServletContext();
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(sc.getInitParameter("url"), // JDBC  URL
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
//					System.out.println("yec");
//					System.out.println("============================================================");
//					System.out.println(jsonobj.get("CLOSING_FLAG").toString().replace("'", "''"));
//					System.out.println(jsonobj.get("OPMAN_CODE").toString().replace("'", "''"));
					
					String CLOSING_FLAG = "0";
					if (jsonobj.get("CLOSING_FLAG").toString().replace("'", "''") == "true"){
//						System.out.println("===============1111111111111111111111111111================");
						CLOSING_FLAG = "1";
		            }
//					System.out.println(CLOSING_FLAG);
//					System.out.println("============================================================");
					
					String INSPECTFLAG = "0";
					if (jsonobj.get("INSPECTFLAG").toString().replace("'", "''") == "true"){
						INSPECTFLAG = "1";
		            }
					String PAY_PLAN_DATE = "";
					if (jsonobj.get("PAY_PLAN_DATE") == null){
						PAY_PLAN_DATE = "";
		            }
//					System.out.println("시작");
//					System.out.println(jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''")   );
//					System.out.println(jsonobj.get("ORDER_NO").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("ORDER_SEQNO")   );
//					System.out.println(jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''").replace("-", "")   );
//					System.out.println(jsonobj.get("DELIVERY_DATE").toString().trim().replace("'", "''").replace("-", "")  );
//					System.out.println(jsonobj.get("UNIT_QTY") );
//					System.out.println(jsonobj.get("ORDER_QTY") );
//					System.out.println(jsonobj.get("ORDER_UPRICE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("WAREHOUSE_CODE").toString().trim().replace("'", "''")  );
//					System.out.println(jsonobj.get("CF_DEPT").toString().trim().replace("'", "''"));
//					System.out.println("10=====================================================================");
//					System.out.println(jsonobj.get("CF_CHARGE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("CF_DATE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("USE_CODE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("REQ_EMP_CODE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("REQ_DEPT_CODE").toString().trim().replace("'", "''"));
//					System.out.println("16=====================================================================");
//					System.out.println(jsonobj.get("REMARK").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("ORDERAUTO_GBN").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("T_ORDER_NO").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("T_ORDER_HISTNO").toString().trim().replace("'", "''"));
//					System.out.println("20=====================================================================");
//					System.out.println(jsonobj.get("T_ORDER_SEQNO").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("T_ITEM_CODE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("DEFAULT_CUSTOMER_CODE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("DEFAULT_CUSTOMER_NAME").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("DEFAULT_UPRICE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("TARGET_UPRICE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("MIN_PRICE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("MAX_PRICE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("ESTIMATE_UPRICE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("DRAWING_NO").toString().trim().replace("'", "''"));
//					System.out.println("30=====================================================================");
//					System.out.println(jsonobj.get("ESTIMATE_COMPANY").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("PLANT_CODE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("MIN_UPRICE_3YEAR").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("MIN_UPRICE_1YEAR").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("PURCHASE_REQ_NO").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("PURCHASE_SEQNO").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("PAY_PLAN_DATE").toString().trim().replace("'", "''").replace("-", ""));
//					System.out.println(jsonobj.get("CURRENCY_CODE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("ORDER_FUPRICE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("ORDER_FAMT").toString().trim().replace("'", "''"));
//					System.out.println("40=====================================================================");
//					System.out.println(jsonobj.get("FIRST_ARTICLE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("DELIVERY_DATE1").toString().trim().replace("'", "''").replace("-", ""));
//					System.out.println(jsonobj.get("DELIVERY_DATE2").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("EA_EXE_ID").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("SAMPLE_FLAG").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("REMARK2").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("ROHS_FLAG").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("BF_MATERIAL_CODE").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("OUTPUT_REQ_NO").toString().trim().replace("'", "''"));
//					System.out.println(jsonobj.get("MAT_SEQ").toString().trim().replace("'", "''"));
//					System.out.println("50=====================================================================");
//					System.out.println(jsonobj.get("ORDER_AMOUNT") + "" );
//					System.out.println(jsonobj.get("ORDER_VAT_AMT") + "");
//					System.out.println(jsonobj.get("ORDER_GBN_CODE").toString().trim().replace("'", "''")  );
//					System.out.println(jsonobj.get("T_ORDER_ORIGIN_FLAG").toString().trim().replace("'", "''")   );
//					System.out.println(jsonobj.get("IUD").toString().trim().replace("'", "''"));
//					System.out.println("끝");
					
					String sql  = "EXEC SP_WMA202_02_IUD " 
							+ "\r\n"+ " '" + jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("ORDER_NO").toString().trim().replace("'", "''")	+ "'" 
							+ "\r\n"+ ", '" + jsonobj.get("ORDER_SEQNO") + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''") + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("DELIVERY_DATE").toString().trim().replace("'", "''") + "'"
							+ "\r\n"+ ", "  + jsonobj.get("UNIT_QTY") + "" 
							+ "\r\n"+ ", "  + jsonobj.get("ORDER_QTY") + "" 
							+ "\r\n"+ ", " + jsonobj.get("ORDER_UPRICE") + "" 
							+ "\r\n"+ ", '" + jsonobj.get("WAREHOUSE_CODE").toString().trim().replace("'", "''") + "'"
							+ "\r\n"+ ", '" + CLOSING_FLAG + "'"
							+ "\r\n"+ ", '1'"
							+ "\r\n"+ ", '" + jsonobj.get("CF_DEPT").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("CF_CHARGE").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("CF_DATE").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("USE_CODE").toString().trim().replace("'", "''")	 + "'"
							+ "\r\n"+ ", '" + jsonobj.get("REQ_EMP_CODE").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("REQ_DEPT_CODE").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("REMARK").toString().trim().replace("'", "''")	 + "'"
							+ "\r\n"+ ", '" + jsonobj.get("ORDERAUTO_GBN").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("T_ORDER_NO").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("T_ORDER_HISTNO").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("T_ORDER_SEQNO").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("T_ITEM_CODE").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("DEFAULT_CUSTOMER_CODE").toString().trim().replace("'", "''")	 + "'"
							+ "\r\n"+ ", '" + jsonobj.get("DEFAULT_CUSTOMER_NAME").toString().trim().replace("'", "''")	 + "'"
							+ "\r\n"+ ", '" + jsonobj.get("DEFAULT_UPRICE").toString().trim().replace("'", "''")	 + "'"
							+ "\r\n"+ ", '" + jsonobj.get("TARGET_UPRICE").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("MIN_PRICE").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("MAX_PRICE").toString().trim().replace("'", "''")	 + "'"
							+ "\r\n"+ ", '" + jsonobj.get("ESTIMATE_UPRICE").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("DRAWING_NO").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("ESTIMATE_COMPANY").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("PLANT_CODE").toString().trim().replace("'", "''")	 + "'"
							+ "\r\n"+ ", '" + jsonobj.get("MIN_UPRICE_3YEAR").toString().trim().replace("'", "''")	 + "'"
							+ "\r\n"+ ", '" + jsonobj.get("MIN_UPRICE_1YEAR").toString().trim().replace("'", "''")	 + "'"
							+ "\r\n"+ ", '" + jsonobj.get("PURCHASE_REQ_NO").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("PURCHASE_SEQNO").toString().trim().replace("'", "''")	 + "'"
							+ "\r\n"+ ", '" + INSPECTFLAG + "'"
							+ "\r\n"+ ", '" + PAY_PLAN_DATE+ "'" 
							+ "\r\n"+ ", '" + jsonobj.get("CURRENCY_CODE").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("ORDER_FUPRICE").toString().trim().replace("'", "''")	 + "'"
							+ "\r\n"+ ", '" + jsonobj.get("ORDER_FAMT").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("FIRST_ARTICLE").toString().trim().replace("'", "''")	 + "'"
							+ "\r\n"+ ", '" + jsonobj.get("DELIVERY_DATE1").toString().trim().replace("'", "''").replace("-", "")	 + "'"
							+ "\r\n"+ ", '" + jsonobj.get("DELIVERY_DATE2").toString().trim().replace("'", "''")	 + "'"
							+ "\r\n"+ ", '" + jsonobj.get("EA_EXE_ID").toString().trim().replace("'", "''")	 + "'"
							+ "\r\n"+ ", '" + jsonobj.get("SAMPLE_FLAG").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("REMARK2").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("ROHS_FLAG").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("BF_MATERIAL_CODE").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("OUTPUT_REQ_NO").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", '" + jsonobj.get("MAT_SEQ").toString().trim().replace("'", "''")	 + "'" 
							+ "\r\n"+ ", " + jsonobj.get("ORDER_AMOUNT") + "" 
							+ "\r\n"+ ", " + jsonobj.get("ORDER_VAT_AMT") + ""
							+ "\r\n"+ ", '" + jsonobj.get("ORDER_GBN_CODE").toString().trim().replace("'", "''") + "'"
							+ "\r\n"+ ", '" + jsonobj.get("T_ORDER_ORIGIN_FLAG").toString().trim().replace("'", "''") + "'"
							+ "\r\n"+ ", '" + jsonobj.get("VAT_DFLAG").toString().trim().replace("'", "''") + "'"
							+ "\r\n"+ ", '" + jsonobj.get("VAT_DGBN").toString().trim().replace("'", "''") + "'"
							
							+ "\r\n"+ ", '" + jsonobj.get("IUD").toString().trim().replace("'", "''")	 + "'" ;

					System.out.println(sql);
					
					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();					
				}
			}
			
		} catch (Exception e) {
//			throw new ServletException(e);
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
			
//			PrintWriter out = response.getWriter();
//			response.setContentType("text/html");
//
//			JSONObject tempJson = new JSONObject();
//			tempJson.put("success", true);
//			tempJson.put("total", 1);
//			tempJson.put("errors", "");
//			out.println(tempJson.toString());
//			out.close();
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