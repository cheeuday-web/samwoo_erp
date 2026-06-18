package  com.SA.WSA300;

import java.io.IOException;
import java.io.PrintWriter;
import java.math.BigDecimal;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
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
@WebServlet("/com/SA/WSA300/jvWSA312_02_D")
public class jvWSA312_02_D extends HttpServlet {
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
		

		try {
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), 		//JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.
			
			conn.setAutoCommit(false); 
			
			
			if (request.getParameter("TSA308VO") != null) {
				String TSA308VO = (String) request.getParameter("TSA308VO");
				JSONArray array = null;
				if (TSA308VO.substring(0, 1).equals("{")) {
					JSONParser parser = new JSONParser();
					Object object = parser.parse(TSA308VO);
					JSONObject jsonObject = (JSONObject) object;
					array = new JSONArray();
					array.add(jsonObject);
				} else if (TSA308VO.substring(0, 1).equals("[")) {
					Object obj = JSONValue.parse(TSA308VO);
					array = (JSONArray) obj;
				}
				
				Iterator<JSONObject> iterator = array.iterator();
				
				while (iterator.hasNext()) {

					JSONObject jsonobj = (JSONObject) iterator.next();
					
					String REMARK = ""; 
					if (jsonobj.get("REMARK") != null) {
						REMARK = (String)jsonobj.get("REMARK").toString().trim().replace("'", "''");
					}
					
					String ORDER_QTY = ""; 
					if (jsonobj.get("ORDER_QTY") != null) {
						ORDER_QTY = (String)jsonobj.get("ORDER_QTY").toString().trim().replace("'", "''");
					}
					
					String WAREHOUSE_CODE = ""; 
					if (jsonobj.get("WAREHOUSE_CODE") != null) {
						WAREHOUSE_CODE = (String)jsonobj.get("WAREHOUSE_CODE").toString().trim().replace("'", "''");
					}
					
					String DESC1 = ""; 
					if (jsonobj.get("DESC1") != null) {
						DESC1 = (String)jsonobj.get("DESC1").toString().trim().replace("'", "''");
					}
					
					String DESC2 = ""; 
					if (jsonobj.get("DESC2") != null) {
						DESC2 = (String)jsonobj.get("DESC2").toString().trim().replace("'", "''");
					}
					
					String PROD_DEPT = ""; 
					if (jsonobj.get("PROD_DEPT") != null) {
						PROD_DEPT = (String)jsonobj.get("PROD_DEPT").toString().trim().replace("'", "''");
					}
					
					String BOX_METHOD = ""; 
					if (jsonobj.get("BOX_METHOD") != null) {
						BOX_METHOD = (String)jsonobj.get("BOX_METHOD").toString().trim().replace("'", "''");
					}
					
					String ORDER_TAX_AMOUNT = ""; 
					if (jsonobj.get("ORDER_TAX_AMOUNT") != null) {
						ORDER_TAX_AMOUNT = (String)jsonobj.get("ORDER_TAX_AMOUNT").toString().trim().replace("'", "''");
					}

					String ORDER_AMOUNT = "0";
					if (jsonobj.get("ORDER_AMOUNT") != null) {
						ORDER_AMOUNT = new BigDecimal(
								jsonobj.get("ORDER_AMOUNT").toString()
						).toPlainString();
					}
					
					String DELETE_FLAG = "0"; 
					if (jsonobj.get("SELECT").equals(true)) {
						DELETE_FLAG = "1";
					} // 사실 의미 없음 iud 플래그로만 관리
					
					String DIVIDED = "0"; 
					if (jsonobj.get("DIVIDED").equals(true)) {
						DIVIDED = "1";
					}
					
					String PROD_END_FLAG = "0"; 
					if (jsonobj.get("PROD_END_FLAG").equals(true)) {
						PROD_END_FLAG = "1";
					}
					
					String SUB_ASSY_FLAG = "0"; 
					if (jsonobj.get("SUB_ASSY_FLAG").equals(true)) {
						SUB_ASSY_FLAG = "1";
					}
					
					String ORDER_SEQNO = "0"; 
					System.out.println(ORDER_SEQNO);
					if (jsonobj.get("ORDER_SEQNO") != null) {
						ORDER_SEQNO = (String)jsonobj.get("ORDER_SEQNO").toString().trim().replace("'", "''");
					}
					
					System.out.println(ORDER_SEQNO);
					
					String sql  = "EXEC SP_WSA312_02_IUD" 
					+ "\r\n"  + "@FACTORY_CODE ='" 		  	+ (String) jsonobj.get("FACTORY_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ORDER_NO ='" 				+ (String) jsonobj.get("ORDER_NO").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ORDER_HISTNO ='" 			+ (String) jsonobj.get("ORDER_HISTNO").toString().trim().replace("'", "''")  		+ "'," 
					+ "\r\n"  + "@ORDER_SEQNO='" 			+ ORDER_SEQNO 			+ "'," 
					+ "\r\n"  + "@ITEM_CODE='" 				+ (String) jsonobj.get("MATERIAL_CODE").toString().trim().replace("'", "''") 																		+ "'," 
					+ "\r\n"  + "@REMARK='" 				+ REMARK 																			+ "'," 
					+ "\r\n"  + "@ORDER_QTY='" 				+ ORDER_QTY																			+ "'," 
					+ "\r\n"  + "@DELIVERY_DATE='" 			+ (String) jsonobj.get("DELIVERY_DATE").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@WAREHOUSE_CODE='" 		+ WAREHOUSE_CODE 																	+ "'," 
					+ "\r\n"  + "@PROD_DEPT='" 				+ PROD_DEPT 																		+ "'," 
					+ "\r\n"  + "@DIVIDED='" 				+ DIVIDED 			 																+ "'," 
					+ "\r\n"  + "@BOX_METHOD='" 			+ BOX_METHOD 																		+ "'," 
					+ "\r\n"  + "@PROD_END_FLAG='" 			+ PROD_END_FLAG 																	+ "'," 
					+ "\r\n"  + "@DELETE_FLAG='" 			+ DELETE_FLAG 																		+ "'," 
					+ "\r\n"  + "@DESC1='" 					+ (String) jsonobj.get("DESC1").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@DESC2='" 					+ (String) jsonobj.get("DESC2").toString().trim().replace("'", "''")				+ "'," 
					+ "\r\n"  + "@F_UPRICE='" 				+ (String) jsonobj.get("F_UPRICE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@F_AMOUNT='" 				+ (String) jsonobj.get("F_AMOUNT").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@F_UPRICE2='" 				+ (String) jsonobj.get("F_UPRICE2").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@F_AMOUNT2='" 				+ (String) jsonobj.get("F_AMOUNT2").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@CUST_ORDER_NO='" 			+ (String) jsonobj.get("CUST_ORDER_NO").toString().trim().replace("'", "''") 		+ "'," 
					+ "\r\n"  + "@CONSIGNEE_ORDER_NO='" 	+ (String) jsonobj.get("CONSIGNEE_ORDER_NO").toString().trim().replace("'", "''") 	+ "'," 
					//+ "\r\n"  + "@SUB_ASSY_FLAG='" 			+ SUB_ASSY_FLAG																		+ "'," 
					+ "\r\n"  + "@PARENT_ITEM_CODE='" 		+ (String) jsonobj.get("PARENT_ITEM_CODE").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@BOM_QTY='" 				+ (String) jsonobj.get("BOM_QTY").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@PARENT_ORDER_SEQNO='" 	+ (String) jsonobj.get("PARENT_ORDER_SEQNO").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@PLANT_CODE='" 			+ (String) jsonobj.get("PLANT_CODE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@SAVE_TIME_STOCK_QTY='" 	+ (String) jsonobj.get("SAVE_TIME_STOCK_QTY").toString().trim().replace("'", "''") 	+ "'," 
					+ "\r\n"  + "@SAVE_TIME_STOCK_QTY2='" 	+ (String) jsonobj.get("SAVE_TIME_STOCK_QTY2").toString().trim().replace("'", "''") + "'," 
					+ "\r\n"  + "@ORDER_PRICE='" 			+ (String) jsonobj.get("ORDER_PRICE").toString().trim().replace("'", "''") 			+ "'," 
					+ "\r\n"  + "@ORDER_TAX_AMOUNT='" 		+ ORDER_TAX_AMOUNT																	+ "'," 
					+ "\r\n"  + "@ORDER_AMOUNT='" 			+ ORDER_AMOUNT																		+ "'," 
					+ "\r\n"  + "@IUD='" 					+ (String) jsonobj.get("IUD").toString().trim().replace("'", "''") 					+ "'," 
					+ "\r\n"  + "@OPMAN_CODE='" 			+ (String) jsonobj.get("OPMAN_CODE").toString().trim().replace("'", "''") 			+ "'" 
					;

					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
			
			conn.commit(); 
			
		} catch (Exception e) {
//			throw new ServletException(e);
			
			try {if(conn != null){conn.rollback();}} 
			catch (Exception exConn) {}
			
			strSuccess = "false";
			systemMsg =  e.toString();

			if(systemMsg.contains(":") == true){
				String string[] = systemMsg.split(":");
				strMsg = string[1];
			} else {
				strMsg = systemMsg;
			}
			
			if (systemMsg.contains("NullPointerException") == true) {
				strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
			} else if (systemMsg.contains("SQLServerException") == true) {
				strMsg = ResponseCode.SQL_SERVER_ERROR.getMessage() + strMsg;
			}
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