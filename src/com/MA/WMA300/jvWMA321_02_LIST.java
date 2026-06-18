package  com.MA.WMA300;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.sql.Statement;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;

import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;

@Log4j2

@WebServlet("/com/MA/WMA300/jvWMA321_02_LIST")
public class jvWMA321_02_LIST extends HttpServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
		Connection conn = null;
		Statement stmt = null;
		Statement stmtRead = null;
		ResultSet rs = null;

		String strMsg		=	"";
		String strSuccess	=	"true";

		JSONArray itemList = new JSONArray();
	    JSONObject returnObject = new JSONObject(); // 리턴
			
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), 		//JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			request.setCharacterEncoding("UTF-8"); 		// UTF-8 로 인코딩해서 가져온다.
			
			request.setCharacterEncoding("UTF-8"); 
//			System.out.println("0.====================================================");
			String FACTORY_CODE = request.getParameter("FACTORY_CODE").trim().replace("'", "''");
//			System.out.println("1.====================================================");
			String FAKE_FRDATE = request.getParameter("FAKE_FRDATE").trim().replace("'", "''");
//			System.out.println("2.====================================================");
			String FAKE_TODATE = request.getParameter("FAKE_TODATE").trim().replace("'", "''");
//			System.out.println("3.====================================================");
			String INPUT_DATE = request.getParameter("INPUT_DATE").trim().replace("'", "''");
//			System.out.println("4.====================================================");
			String INPUT_REG_FLAG = request.getParameter("INPUT_REG_FLAG").trim().replace("'", "''");
//			System.out.println("5.====================================================");
			String SELLER_CODE = request.getParameter("SELLER_CODE").trim().replace("'", "''");
//			System.out.println("6.====================================================");
			String CUST_CHARGE_NAME = request.getParameter("CUST_CHARGE_NAME").trim().replace("'", "''");
//			System.out.println("7.====================================================");
			String OPMAN_CODE = request.getParameter("OPMAN_CODE").trim().replace("'", "''");
//			System.out.println("8.====================================================");
			String INPUT_NO = request.getParameter("INPUT_NO").trim().replace("'", "''");
			String SEARCH_ITEM_NAME = request.getParameter("SEARCH_ITEM_NAME").trim().replace("'", "''");
			
			
			String sql = "EXEC SP_WMA321_02_LIST "
					+ "\r\n" + " '" + FACTORY_CODE +	"'"
					+ "\r\n"+ ", '"  + FAKE_FRDATE + "'"		
					+ "\r\n"+ ", '"  + FAKE_TODATE + "'"	
					+ "\r\n"+ ", '"  + INPUT_DATE + "'"
					+ "\r\n"+ ", '"  + INPUT_REG_FLAG + "'"
					+ "\r\n"+ ", '"  + SELLER_CODE + "'"
					+ "\r\n"+ ", '"  + CUST_CHARGE_NAME + "'"
					+ "\r\n"+ ", '"  + INPUT_NO + "'"
					+ "\r\n"+ ", '"  + OPMAN_CODE + "'"
					+ "\r\n"+ ", '"  + SEARCH_ITEM_NAME + "'"
					
			;	
			
			log.info(sql);

			stmtRead = conn.createStatement();
			rs = stmtRead.executeQuery(sql);
			
			ResultSetMetaData rm = rs.getMetaData();
			
			while(rs.next())
			{
				JSONObject tempJson = new JSONObject();
				for(int nCount=1 ; nCount <=  rm.getColumnCount() ; nCount++)
				{
					tempJson.put(rm.getColumnName(nCount), rs.getString(rm.getColumnName(nCount)));
				}
				itemList.add(tempJson);
			}
			
		} catch (Exception e) {
//			throw new ServletException(e);
			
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
		returnObject.put("data", itemList);

		response.setContentType("text/html; charset=UTF-8");
        PrintWriter out = response.getWriter();
		out.print(returnObject);
		out.flush();
		out.close();

	}
}
