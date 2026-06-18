package  com.MA.WMA100;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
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

import com.CO.WCO300.jvWCO302_01_COMBO;
import com.etc.ResponseCode;

import lombok.extern.log4j.Log4j2;
@Log4j2
@WebServlet("/com/MA/WMA100/jvWMA127_01_LIST")
public class jvWMA127_01_LIST extends HttpServlet {
	private static final long serialVersionUID = 1L;
	
	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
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
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호	
			
			request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.

			String MATERIAL_FLAG = request.getParameter("MATERIAL_FLAG").trim().replace("'", "''");	
			String VIEW_OPTION = request.getParameter("VIEW_OPTION").trim().replace("'", "''");		
			String IYEAR = request.getParameter("IYEAR").trim().replace("'", "''");	
			String SEARCH_ITEM_NAME = request.getParameter("SEARCH_ITEM_NAME").trim().replace("'", "''");
			String PLANT_CODE = request.getParameter("PLANT_CODE").trim().replace("'", "''");
			
			String sql = "EXEC SP_WMA127_01_LIST"
			+ " '"  + SEARCH_ITEM_NAME + "'"	
			+ ", '"  + MATERIAL_FLAG + "'"	
			+ ", '"  + IYEAR + "'"	
			+ ", '"  + VIEW_OPTION + "'"	
			+ ", '"  + PLANT_CODE + "'"	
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
/*
	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
			ResultSet rs = null;

			JSONArray itemList = new JSONArray();
			
		try {	
			
			ServletContext sc = this.getServletContext();
			
			Class.forName(sc.getInitParameter("driver")).newInstance();
			conn = DriverManager.getConnection(
					sc.getInitParameter("url"), //JDBC URL
					sc.getInitParameter("username"),	// DBMS 사용자 아이디
					sc.getInitParameter("password"));	// DBMS 사용자 암호
			stmt = conn.createStatement();
			
			response.setContentType("text/html; charset=UTF-8");
			
			request.setCharacterEncoding("UTF-8"); 

			String FACTORY_CODE = request.getParameter("FACTORY_CODE").trim().replace("'", "''");
			String FROM_DATE = request.getParameter("ORDER_FRDATE").trim().replace("'", "''");
			String TO_DATE = request.getParameter("ORDER_TODATE").trim().replace("'", "''");	
			String DELIVERY_FRDATE = request.getParameter("DELIVERY_FRDATE").trim().replace("'", "''");
			String DELIVERY_TODATE = request.getParameter("DELIVERY_TODATE").trim().replace("'", "''");	
			String MATERIAL_NAME = request.getParameter("MATERIAL_NAME").trim().replace("'", "''");
			String CUSTOMER_CODE = request.getParameter("CUSTOMER_CODE").trim().replace("'", "''");
//			String DELIVERY_CHECK = request.getParameter("DELIVERY_CHECK").trim().replace("'", "''");
			String OUTPUT_REQ_NO = request.getParameter("OUTPUT_REQ_NO").trim().replace("'", "''");
			String OUTPUT_REQ_NAME = request.getParameter("OUTPUT_REQ_NAME").trim().replace("'", "''");
			String ORDER_NO = request.getParameter("ORDER_NO").trim().replace("'", "''");
			String OPMAN_CODE = request.getParameter("OPMAN_CODE").trim().replace("'", "''");
			
			String sql = "EXEC SP_WMA213_01_LIST"
					+ "\r\n" + " '" + FACTORY_CODE + "'"
					+ "\r\n" + ", '" + MATERIAL_NAME + "'"
					+ "\r\n" + ", '" + FROM_DATE +	"'"
					+ "\r\n" + ", '" + TO_DATE + "'"	
					+ "\r\n" + ", '" + DELIVERY_FRDATE +	"'"
					+ "\r\n" + ", '" + DELIVERY_TODATE + "'"						
					+ "\r\n" + ", '" + CUSTOMER_CODE + "'"
					+ "\r\n" + ", '" + OUTPUT_REQ_NO + "'"
					+ "\r\n" + ", '" + OUTPUT_REQ_NAME + "'"
					+ "\r\n" + ", '" + ORDER_NO + "'"
					+ "\r\n" + ", '" + OPMAN_CODE + "'" ;
				
			System.out.println(sql);
			
			rs = stmt.executeQuery(sql);
			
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
			throw new ServletException(e);
			
		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
		}
		PrintWriter out = response.getWriter();
		out.print(itemList);
		out.flush();

	}
*/
}
