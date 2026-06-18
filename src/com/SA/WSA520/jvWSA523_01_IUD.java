package  com.SA.WSA520;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.SQLWarning;
import java.sql.SQLException;
import java.sql.Statement;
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

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;



@Log4j2
@WebServlet("/com/SA/WSA520/jvWSA523_01_IUD")
public class jvWSA523_01_IUD extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

			Connection conn = null;
			PreparedStatement stmt = null;
			Statement stmtRead = null;
			ResultSet rs = null;
	
			String strMsg			=	"";
			String systemMsg		=	"";
			String strSuccess		=	"true";

		    JSONObject returnObject = new JSONObject(); // 리턴
		    JSONObject inspectObj = new JSONObject(); 
			

		try {
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), 		//JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.
			
			conn.setAutoCommit(false); 
			
			if (request.getParameter("TSA411MVO") != null) {

				String TSA411MVO = (String) request.getParameter("TSA411MVO");

				JSONParser parser = new JSONParser();
				Object object = parser.parse(TSA411MVO);
				JSONObject jsonObject = (JSONObject) object;
				
				String LEAVE_DATE = ""; 
				if (jsonObject.get("LEAVE_DATE2") != null) {
					LEAVE_DATE = (String)jsonObject.get("LEAVE_DATE2").toString().trim().replace("'", "''");
				}
				String PRINT_CHARGE = ""; 
				if (jsonObject.get("PRINT_CHARGE") != null) {
					PRINT_CHARGE = (String)jsonObject.get("PRINT_CHARGE").toString().trim().replace("'", "''");
				}
				String PRINT_TIME = ""; 
				if (jsonObject.get("PRINT_TIME") != null) {
					PRINT_TIME = (String)jsonObject.get("PRINT_TIME").toString().trim().replace("'", "''");
				}
				String sql = "EXEC SP_WSA523_01_IUD" 	
				+ "\r\n"  + "@FACTORY_CODE='" 			+ (String)jsonObject.get("FACTORY_CODE").toString().trim().replace("'", "''") 	+ "'," 
				+ "\r\n"  + "@SHIPPING_NO='" 			+ (String)jsonObject.get("SHIPPING_NO").toString().trim().replace("'", "''") 	+ "',"     
				+ "\r\n"  + "@SHIPPING_DATE='" 			+ (String)jsonObject.get("SHIPPING_DATE2").toString().trim().replace("'", "''") + "',"
				+ "\r\n"  + "@CUSTOMER_CODE='" 			+ (String)jsonObject.get("CUSTOMER_CODE").toString().trim().replace("'", "''")  + "',"
				+ "\r\n"  + "@LEAVE_DATE='" 			+ LEAVE_DATE																  	+ "',"
				+ "\r\n"  + "@PRINT_CHARGE='" 			+ PRINT_CHARGE																    + "',"
				+ "\r\n"  + "@PRINT_TIME='" 			+ PRINT_TIME																  	+ "',"
				+ "\r\n"  + "@OPMAN_CODE='" 			+ (String)jsonObject.get("OPMAN_CODE").toString().trim().replace("'", "''")  	+ "',"
				+ "\r\n"  + "@IUD='" 					+ (String)jsonObject.get("IUD").toString().trim().replace("'", "''") 			+ "'"   
				;
				
				log.info(sql);
				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql);
				
				ResultSetMetaData rm = rs.getMetaData();

				while(rs.next())
				{
					returnObject.put("FACTORY_CODE", rs.getString("FACTORY_CODE"));
					returnObject.put("SHIPPING_NO", rs.getString("SHIPPING_NO"));
				}
			}
			
			if (request.getParameter("TSA411VO") != null) {
				String TSA411VO = (String) request.getParameter("TSA411VO");
				JSONArray array = null;
				if (TSA411VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TSA411VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TSA411VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TSA411VO);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();

//					int inspectNo = Integer.parseInt((String) jsonobj.get("INSPECT_NO_C").toString().trim().replace("'", "''")); 
					String inspectNo =jsonobj.get("INSPECT_NO_C").toString().trim().replace("'", "''"); 
					
					if(inspectObj.get(inspectNo) == null ) { 
						String SHIPPING_SEQNO = ""; 
						if (jsonobj.get("SHIPPING_SEQNO") != null) {
							SHIPPING_SEQNO = (String)jsonobj.get("SHIPPING_SEQNO").toString().trim().replace("'", "''");
						}
						
						String FOREIGN_UPRICE = ""; 
						if (jsonobj.get("FOREIGN_UPRICE") != null) {
							FOREIGN_UPRICE = (String)jsonobj.get("FOREIGN_UPRICE").toString().trim().replace("'", "''");
						}
						
						String FOREIGN_AMOUNT = ""; 
						if (jsonobj.get("FOREIGN_AMOUNT") != null) {
							FOREIGN_AMOUNT = (String)jsonobj.get("FOREIGN_AMOUNT").toString().trim().replace("'", "''");
						}
						
						String SAVE_TIME_STOCK_QTY = ""; 
						if (jsonobj.get("SAVE_TIME_STOCK_QTY") != null) {
							SAVE_TIME_STOCK_QTY = (String)jsonobj.get("SAVE_TIME_STOCK_QTY").toString().trim().replace("'", "''");
						}
						
						String SHIPPING_TAX_AMOUNT = ""; 
						if (jsonobj.get("SHIPPING_TAX_AMOUNT") != null) {
							SHIPPING_TAX_AMOUNT = (String)jsonobj.get("SHIPPING_TAX_AMOUNT").toString().trim().replace("'", "''");
						}
						
						String INSPECT_SEQNO = ""; 
						if (jsonobj.get("INSPECT_SEQNO") != null) {
							INSPECT_SEQNO = (String)jsonobj.get("INSPECT_SEQNO").toString().trim().replace("'", "''");
						}
						
						String ORDER_HISTNO = ""; 
						if (jsonobj.get("ORDER_HISTNO") != null) {
							ORDER_HISTNO = (String)jsonobj.get("ORDER_HISTNO").toString().trim().replace("'", "''");
						}
						
						String INSPECT_NO = ""; 
						if (jsonobj.get("INSPECT_NO") != null) {
							INSPECT_NO = (String)jsonobj.get("INSPECT_NO").toString().trim().replace("'", "''");
						}
						
						String SHIP_ORDER_NO = ""; 
						if (jsonobj.get("SHIP_ORDER_NO") != null) {
							SHIP_ORDER_NO = (String)jsonobj.get("SHIP_ORDER_NO").toString().trim().replace("'", "''");
						}
						
						String SHIP_ORDER_SEQNO = ""; 
						if (jsonobj.get("SHIP_ORDER_SEQNO") != null) {
							SHIP_ORDER_SEQNO = (String)jsonobj.get("SHIP_ORDER_SEQNO").toString().trim().replace("'", "''");
						}
						
						String SHIPPLAN_SEQ = ""; 
						if (jsonobj.get("SHIPPLAN_SEQ") != null) {
							SHIPPLAN_SEQ = (String)jsonobj.get("SHIPPLAN_SEQ").toString().trim().replace("'", "''");
						}
						
						String sql  = "EXEC SP_WSA523_02_IUD"
					    + "\r\n" + "@FACTORY_CODE='"        + str(returnObject.get("FACTORY_CODE")) + "',"
					    + "\r\n" + "@SHIPPING_NO='"         + str(returnObject.get("SHIPPING_NO"))  + "',"

					    // INT
					    + "\r\n" + "@SHIPPING_SEQNO="       + num(SHIPPING_SEQNO)                   + ","
					    + "\r\n" + "@SHIP_ORDER_NO='"        + str(SHIP_ORDER_NO)                    + "',"
					    + "\r\n" + "@SHIP_ORDER_SEQNO="     + num(SHIP_ORDER_SEQNO)                + ","

					    + "\r\n" + "@ORDER_NO='"             + str(jsonobj.get("ORDER_NO"))         + "',"
					    + "\r\n" + "@ORDER_HISTNO='"         + str(ORDER_HISTNO)                    + "',"

					    // INT
					    + "\r\n" + "@ORDER_SEQNO="           + num(jsonobj.get("ORDER_SEQNO"))      + ","

					    + "\r\n" + "@CUSTOMER_CODE='"        + str(jsonobj.get("CUSTOMER_CODE"))    + "',"
					    + "\r\n" + "@ITEM_CODE='"            + str(jsonobj.get("ITEM_CODE"))        + "',"

					    // FLOAT / MONEY
					    + "\r\n" + "@SHIPPING_QTY="          + num(jsonobj.get("SHIPPING_QTY"))     + ","
					    + "\r\n" + "@SHIP_ORDER_QTY="        + num(jsonobj.get("SHIP_ORDER_QTY"))   + ","
					    + "\r\n" + "@GD_PRE_QTY="            + num(jsonobj.get("GD_PRE_QTY"))       + ","
					    + "\r\n" + "@SHIPPING_UPRICE="       + num(jsonobj.get("SHIPPING_UPRICE"))  + ","
					    + "\r\n" + "@SHIPPING_AMOUNT="       + num(jsonobj.get("SHIPPING_AMOUNT"))  + ","
					    + "\r\n" + "@FOREIGN_UPRICE="        + num(FOREIGN_UPRICE)                  + ","
					    + "\r\n" + "@FOREIGN_AMOUNT="        + num(FOREIGN_AMOUNT)                  + ","

					    + "\r\n" + "@WAREHOUSE_CODE='"       + str(jsonobj.get("WAREHOUSE_CODE"))   + "',"
					    + "\r\n" + "@SHIPPING_DATE='"        + str(jsonobj.get("SHIPPING_DATE2"))   + "',"

					    // FLOAT
					    + "\r\n" + "@SAVE_TIME_STOCK_QTY="   + num(SAVE_TIME_STOCK_QTY)             + ","

					    // MONEY
					    + "\r\n" + "@SHIPPING_TAX_AMOUNT="   + num(SHIPPING_TAX_AMOUNT)             + ","

					    + "\r\n" + "@OPMAN_CODE='"            + str(jsonobj.get("OPMAN_CODE"))      + "',"
					    + "\r\n" + "@SHIPPLAN_SEQ='"          + str(SHIPPLAN_SEQ)                   + "',"
					    + "\r\n" + "@INSPECT_NO='"            + str(INSPECT_NO)                     + "',"

					    // INT
					    + "\r\n" + "@INSPECT_SEQNO="          + num(INSPECT_SEQNO)                  + ","

					    + "\r\n" + "@IUD='"                   + str(jsonobj.get("IUD"))             + "'"
					    ;

						
						log.info(sql);
						stmtRead = conn.createStatement();
						rs = stmtRead.executeQuery(sql);
						
						ResultSetMetaData rm = rs.getMetaData();

						while(rs.next())
						{
							inspectObj.put(inspectNo, rs.getString("SHIPPING_SEQNO")); // 디테일 (TSA403DVO) 사용됨.
						}

					}
				}
				
			}
				if (request.getParameter("TSA411DVO") != null) {
					String TSA411DVO = (String) request.getParameter("TSA411DVO");
					JSONArray  array = null;
					if (TSA411DVO.substring(0, 1).equals("{")) {
						JSONParser parser = new JSONParser();
						Object object = parser.parse(TSA411DVO);
						JSONObject jsonObject = (JSONObject) object;
						array = new JSONArray();
						array.add(jsonObject);
					} else if (TSA411DVO.substring(0, 1).equals("[")) {
						Object obj = JSONValue.parse(TSA411DVO);
						array = (JSONArray) obj;
					}
					
				    Iterator<JSONObject> iterator = array.iterator();
					
					while (iterator.hasNext()) {

						JSONObject jsonobj = (JSONObject) iterator.next();
						
//						int inspectNo = Integer.parseInt((String) jsonobj.get("INSPECT_NO_C").toString().trim().replace("'", "''")); 
						String inspectNo =jsonobj.get("INSPECT_NO_C").toString().trim().replace("'", "''"); 
						
						 String SAVE_TIME_STOCK_QTY = "0"; 
						if (jsonobj.get("SAVE_TIME_STOCK_QTY") != null) {
							SAVE_TIME_STOCK_QTY = (String)jsonobj.get("SAVE_TIME_STOCK_QTY").toString().trim().replace("'", "''");
						}
						
						 String sql  = "EXEC SP_WSA523_03_IUD" 
						+ "\r\n"  + "@FACTORY_CODE ='" 		  	+ (String)returnObject.get("FACTORY_CODE")											+ "'," 
						+ "\r\n"  + "@SHIPPING_NO ='" 			+ (String)returnObject.get("SHIPPING_NO")											+ "'," //출하번호
						+ "\r\n"  + "@SHIPPING_SEQNO='" 		+ (String)inspectObj.get(inspectNo) 												+ "'," //출하 순번(행번)
						+ "\r\n"  + "@SHIPPLAN_SEQ  ='" 		+ (String) jsonobj.get("SHIPPLAN_SEQ").toString().trim().replace("'", "''") 		+ "',"
						+ "\r\n"  + "@OPMAN_CODE='" 			+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "'," //처리자
						+ "\r\n"  + "@MAT_CODE='" 				+ (String) jsonobj.get("ITEM_CODE").toString().trim().replace("'", "''") 			+ "'," 
						+ "\r\n"  + "@MAT_QTY='" 				+ (String) jsonobj.get("SHIPPING_QTY").toString().trim().replace("'", "''") 		+ "',"  
						+ "\r\n"  + "@WAREHOUSE_CODE='" 		+ (String) jsonobj.get("WAREHOUSE_CODE").toString().trim().replace("'", "''") 		+ "'," 
						+ "\r\n"  + "@SAVE_TIME_STOCK_QTY='" 	+ SAVE_TIME_STOCK_QTY 																+ "'," 
						+ "\r\n"  + "@SHIPPING_DATE='" 			+ (String) jsonobj.get("SHIPPING_DATE2").toString().trim().replace("'", "''") 		+ "'," 
						+ "\r\n"  + "@UNIT_QTY='" 				+ (String) jsonobj.get("UNIT_QTY").toString().trim().replace("'", "''") 			+ "'," 
						+ "\r\n"  + "@SHIP_ORDER_QTY='" 		+ (String) jsonobj.get("SHIP_ORDER_QTY").toString().trim().replace("'", "''") 		+ "'," 
						+ "\r\n"  + "@GD_PRE_QTY='" 		    + (String) jsonobj.get("GD_PRE_QTY").toString().trim().replace("'", "''") 		    + "'," 
						+ "\r\n"  + "@IUD='" 					+ (String) jsonobj.get("IUD").toString().trim().replace("'", "''") 					+ "'" 
						;

						log.info(sql);

						stmt = conn.prepareStatement(sql);
						stmt.executeUpdate();
						
						SQLWarning warning = stmt.getWarnings();
						while (warning != null) {
						    System.out.println("SQL Warning: " + warning.getMessage());
						    warning = warning.getNextWarning();
						}
						stmt.clearWarnings();
				}
			}

			conn.commit(); 
			
		} catch (SQLException e) {
			log.info("SQL Error occurred: ", e);
			
			try {if(conn != null){conn.rollback();}} 
			catch (Exception exConn) {}
			
			strSuccess = "false";
			strMsg = e.getMessage();

			System.err.println("에러 메시지: " + e.getMessage());
			System.err.println("에러 코드: " + e.getErrorCode());
			System.err.println("SQL 상태: " + e.getSQLState());
			
		} catch (Exception e) {
			 log.info("Error occurred: ", e); 
			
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
	
	public static String num(Object v) {
	    if (v == null) return "0";

	    String s = v.toString().trim();
	    if (s.isEmpty()) return "0";

	    return s.replace(",", "");
	}

	public static String str(Object v) {
	    if (v == null) return "";
	    return v.toString().replace("'", "''");
	}

}