package com.etc;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.Iterator;

import javax.servlet.ServletContext;
import javax.servlet.http.HttpServlet;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.JSONValue;
import org.json.simple.parser.JSONParser;

import com.VO.EmailVO;

import lombok.extern.log4j.Log4j2;


@Log4j2   
public class Mail_TRAN_ERP extends HttpServlet {
	private static final long serialVersionUID = 1L; 

	public void UPDATE_Mail_TRAN_ERP(JSONArray arrayList, Connection conn, ResultSet rs, PreparedStatement stmt, Statement stmtRead, ServletContext sc) throws Exception {

		try {
			String data = arrayList.toString();
			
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

				if (jsonobj.get("NAT_CD").equals("US")) {
					jsonobj.put("JOB_CLS", jsonobj.get("JOB_CLS") + "_EN");
				} else if (jsonobj.get("NAT_CD").equals("CN")) {
					jsonobj.put("JOB_CLS", jsonobj.get("JOB_CLS") + "_CN");
				} else if (jsonobj.get("NAT_CD").equals("VN")) {
					jsonobj.put("JOB_CLS", jsonobj.get("JOB_CLS") + "_VN"); 
				} else if (jsonobj.get("NAT_CD").equals("TW")) {
					jsonobj.put("JOB_CLS", jsonobj.get("JOB_CLS") + "_TW");
				}
				
				String sql = "EXEC SP_WEB_STORE_FUNCTION_GET_EMAIL_TEMPLATE"
				+ "\r\n"  + "@SYS_ID='" 						+ (String)jsonobj.get("SYS_ID").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@COMP_CD='" 						+ (String)jsonobj.get("COMP_CD").toString().trim().replace("'", "''") 			+ "'," 
				+ "\r\n"  + "@JOB_CLS ='" 						+ (String)jsonobj.get("JOB_CLS").toString().trim().replace("'", "''")			+ "'"
				;

				log.info(sql);

				stmtRead = conn.createStatement();
				rs = stmtRead.executeQuery(sql); 

				JSONObject tempJson = new JSONObject();
				while(rs.next())
				{
					tempJson.put("SND_TITLE", rs.getString("SND_TITLE"));
					tempJson.put("SND_SUBJECT", rs.getString("SND_SUBJECT"));
				}
				
				if (!tempJson.isEmpty()) {
					EmailVO emailVO = new EmailVO();
					emailVO.setFromAddress(sc.getInitParameter("mailId"));
					emailVO.setFromName(sc.getInitParameter("companyName"));
					emailVO.setToAddress((String)jsonobj.get("TO_ADDRESS").toString().trim().replace("'", "''"));
					emailVO.setToName((String)jsonobj.get("TO_NAME").toString().trim().replace("'", "''"));
					emailVO.setTemplate("mail.vm");

					emailVO.setRefAddress((String)jsonobj.get("REF_EMAIL").toString().trim().replace("'", "''"));
					emailVO.setRefName((String)jsonobj.get("REF_NAME").toString().trim().replace("'", "''"));
					
					String title = (String) tempJson.get("SND_TITLE").toString().trim().replace("'", "''");
					String content = (String) tempJson.get("SND_SUBJECT").toString().trim().replace("'", "''");
					
					title = title.replace("%comp_nm%", sc.getInitParameter("companyName"));
					content = content.replace("%comp_nm%", sc.getInitParameter("companyName"));
					
					content = content.replace("%receive_nm%", (String) jsonobj.get("TO_NAME").toString().trim().replace("'", "''"));
					content = content.replace("%KEY_CODE%", (String) jsonobj.get("KEY_CODE").toString().trim().replace("'", "''"));
					content = content.replace("%REG_NAME%", (String) jsonobj.get("REG_NAME").toString().trim().replace("'", "''"));
					content = content.replace("%TITLE%", (String) jsonobj.get("TITLE").toString().trim().replace("'", "''"));
					
					emailVO.setTitle(title);
					emailVO.setContent(content);

					VelocityMail velocityMail = new VelocityMail();
					velocityMail.setVelocityEmail(emailVO); // 이메일 템플릿 적용
					
					sql  = "EXEC SP_WEB_STORE_FUNCTION_UPDATE_MAIL_TRAN" 
					+ "\r\n"  + "@SYS_ID='" 					+ (String)jsonobj.get("SYS_ID").toString().trim().replace("'", "''") 				+ "'," 
					+ "\r\n"  + "@COMP_CD=" 					+ (String)jsonobj.get("COMP_CD").toString().trim().replace("'", "''")  				+ "," 
					+ "\r\n"  + "@SND_TITLE=N'" 				+ emailVO.getTitle() 																+ "'," 
					+ "\r\n"  + "@SND_SUBJECT=N'" 				+ emailVO.getContent() 																+ "'," 
					+ "\r\n"  + "@FROM_EMAIL='" 				+ emailVO.getFromAddress() 															+ "'," 
					+ "\r\n"  + "@FROM_NAME='" 					+ emailVO.getFromName() 															+ "'," 
					+ "\r\n"  + "@TO_EMAIL='" 					+ emailVO.getToAddress() 															+ "'," 
					+ "\r\n"  + "@TO_NAME='" 					+ emailVO.getToName() 																+ "'," 

					+ "\r\n"  + "@REF_EMAIL='" 					+ emailVO.getRefAddress() 															+ "'," 
					+ "\r\n"  + "@REF_NAME='" 					+ emailVO.getRefName() 																+ "',"
					
					+ "\r\n"  + "@OPMAN_CODE='" 				+ "ERP_SYSTEM"																		+ "'," 
					+ "\r\n"  + "@IUD='" 						+ "IU" 																				+ "'"
					;

					log.info(sql);

					stmt = conn.prepareStatement(sql);
					stmt.executeUpdate();
				}
			}
		} catch (Exception e) {
            log.error("Error processing user data: {}", e);
            throw e; // 중단하거나 로깅 후 계속 진행
		}
	}
}
