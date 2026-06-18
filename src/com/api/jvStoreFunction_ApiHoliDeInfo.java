package com.api;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.PrintWriter;
import java.net.URLEncoder;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;

@WebServlet("/com/api/jvStoreFunction_ApiHoliDeInfo")
public class jvStoreFunction_ApiHoliDeInfo extends GenericServlet {
	private static final long serialVersionUID = 1L;

	@Override
	public void service(ServletRequest request, ServletResponse response)
			throws ServletException, IOException {
			Connection conn = null;
			Statement stmt = null;
			ResultSet rs = null;
			BufferedReader in = null;

			JSONArray itemList = new JSONArray();
			org.json.JSONArray json = null;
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
			
//			StringBuilder urlBuilder = new StringBuilder("http://apis.data.go.kr/B090041/openapi/service/SpcdeInfoService/getRestDeInfo"); /*URL*/
//	        urlBuilder.append("?" + URLEncoder.encode("ServiceKey","UTF-8") + "=" + request.getParameter("ServiceKey")); /*Service Key*/
//	        urlBuilder.append("&" + URLEncoder.encode("solYear","UTF-8") + "=" + URLEncoder.encode(request.getParameter("solYear"), "UTF-8")); /*연*/
//	        urlBuilder.append("&" + URLEncoder.encode("solMonth","UTF-8") + "=" + URLEncoder.encode(request.getParameter("solMonth"), "UTF-8")); /*월*/
//	        urlBuilder.append("&" + URLEncoder.encode("type","UTF-8") + "=" + URLEncoder.encode("json", "UTF-8")); /*연*/

//			URL url = new URL(request.getParameter("url") + "?ServiceKey=" + request.getParameter("ServiceKey") + "&solYear=" + request.getParameter("solYear") + "&solMonth=" + request.getParameter("solMonth"));
			
			String url =  request.getParameter("url") + "?"
            + "serviceKey=N%2BryBqdCsTnHbnQoHXhV3PREAEgToUJaUvEPe02pxJw2zhZC2CSm0lcGfgOTnHmG4TuYI2yibo2kGvphKZ0E4g%3D%3D"  /*Service Key*/
            + "&" + "solYear="+URLEncoder.encode(request.getParameter("solYear"), "UTF-8") /*연*/
            + "&" + "solMonth="+URLEncoder.encode(request.getParameter("solMonth"), "UTF-8") /*월*/
			+ "&" + "numOfRows=100" /*페이지당수*/
            ; 
			
	        DocumentBuilderFactory dbFactory = DocumentBuilderFactory.newInstance();

            DocumentBuilder dBuilder  = dbFactory.newDocumentBuilder();

            Document doc = dBuilder.parse(url);
            
            //root tag
            doc.getDocumentElement().normalize();

            // parsing tag
            NodeList nodeList = doc.getElementsByTagName("item");

            for(int temp =0; temp<nodeList.getLength(); temp++) {

                Node nNode = nodeList.item(temp);

                if(nNode.getNodeType()==Node.ELEMENT_NODE) {

                    Element element = (Element) nNode;

    				JSONObject tempJson = new JSONObject();
					tempJson.put("REG_FLAG", "0");
					tempJson.put("LOC_DATE", getTagValue("locdate", element));
					tempJson.put("LOC_DATE2", getTagValue("locdate", element));
					tempJson.put("DATE_NAME", getTagValue("dateName", element));
					tempJson.put("BIGO", "");
					tempJson.put("SYSTEM_FLAG", "1");
					
    				itemList.add(tempJson);
                }//if

            }//for
            
		} catch (Exception e) {
			throw new ServletException(e);
			
		} finally {
			try {if (rs != null) rs.close();} catch(Exception e) {}
			try {if (stmt != null) stmt.close();} catch(Exception e) {}
			try {if (conn != null) conn.close();} catch(Exception e) {}
			try {if (in != null) in.close();} catch(Exception e) {}
		}
		PrintWriter out = response.getWriter();
		JSONObject tempJson = new JSONObject();
		tempJson.put("data", itemList);
		out.print(tempJson);
		out.flush();
	}
	
	//item 정보를 가져오는 메소드 
    private static String getTagValue(String tag, Element ele) {
        NodeList nodeList = ele.getElementsByTagName(tag).item(0).getChildNodes();
        Node nValue = (Node) nodeList.item(0);
        if(nValue == null) {
            return null;
        }
        return nValue.getNodeValue();
    }// getTagValue
}
