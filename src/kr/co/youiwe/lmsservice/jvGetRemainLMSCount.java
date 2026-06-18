package kr.co.youiwe.lmsservice;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.Iterator;

import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser; 

@WebServlet("/kr/co/youiwe/lmsservice/jvGetRemainLMSCount")
public class jvGetRemainLMSCount extends GenericServlet {

	private static final long serialVersionUID = 1L;
	
	String lmsID = "dongbanglms";	
	String hashValue = "";
	int remainCount;

	@Override
	public void service(ServletRequest request, ServletResponse response)throws ServletException, IOException {
			Connection conn = null;
			PreparedStatement stmt = null;
			ResultSet rs = null;
	
			String query = "";
			String data;
	
			JSONArray itemList = new JSONArray();
		try {	
			
			ServiceLMSSoapProxy sendLMS = new ServiceLMSSoapProxy();
			
			String test = (lmsID+hashValue);
			CEncrypt encrypt = new CEncrypt("MD5", test);
			remainCount = sendLMS.getRemainCount(lmsID, encrypt.getEncryptData());
			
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
			response.setContentType("text/html;charset=utf-8");
			JSONObject tempJson = new JSONObject();
			tempJson.put("success", true);
			tempJson.put("message", remainCount);
			itemList.add(tempJson);
		}

		PrintWriter out = response.getWriter();
		out.print(itemList);
		out.flush();
		out.close();

	}
}
