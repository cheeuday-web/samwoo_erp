/***************************************************************************
 * 프로그램명 : 경영자정보>영업팀>매출그룹별 매출내역
 * 파  일  명 : jvWEIS618_01_LIST.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.02.27
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 
 *    2. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 매출그룹별 매출내역 조회하는 SP 실행
 ***************************************************************************/
package  com.EIS.WEIS610;

import java.sql.*;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;

import org.json.simple.JSONObject;
import org.json.simple.JSONArray;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

@WebServlet("/com/EIS/WEIS610/jvWEIS619_01_LIST")
public class jvWEIS619_01_LIST extends GenericServlet {
	private static final long serialVersionUID = 1L;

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
			String SEARCH_FROM_DATE = request.getParameter("SEARCH_FROM_DATE").trim().replace("'", "''");
			String SEARCH_TO_DATE	 = request.getParameter("SEARCH_TO_DATE").trim().replace("'", "''");	
			
//			String SEARCH_ORDCUS = request.getParameter("SEARCH_ORDCUS").trim().replace("'", "''");	
//			String SEARCH_ORD = request.getParameter("SEARCH_ORD").trim().replace("'", "''");		
			String AGG_CUSTOMER	= request.getParameter("AGG_CUTTOMER").replace("'", "''");
			String SEARCH_ITEM = request.getParameter("SEARCH_ITEM").trim().replace("'", "''");	
			String CHKEXT_FLAG = request.getParameter("CHKEXT_FLAG").trim().replace("'", "''");	
			
			String sql = "EXEC SP_WEIS619_01_LIST"
						+ " '"   + FACTORY_CODE + "'"	
						+ ",'"   + SEARCH_FROM_DATE +	"'"
						+ ",'"   + SEARCH_TO_DATE +	"'"
						+ ",'"   + AGG_CUSTOMER +	"'"
/*						+ ", '"  + SEARCH_ORDCUS + "'"	
						+ ", '"  + SEARCH_ORD + "'"	
*/
						+ ", '"  + SEARCH_ITEM + "'"	
						+ ", '"  + CHKEXT_FLAG + "'"	
			;	
			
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
}
