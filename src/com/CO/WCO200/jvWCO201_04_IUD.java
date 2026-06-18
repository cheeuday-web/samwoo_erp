package com.CO.WCO200;

import java.io.File;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.List;

import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;

import org.apache.commons.fileupload.FileItem;
import org.apache.commons.fileupload.disk.DiskFileItemFactory;
import org.apache.commons.fileupload.servlet.ServletFileUpload;
import org.apache.tika.Tika;
import org.json.simple.JSONObject;

import com.etc.FtpClient;
import com.etc.ZlibCompression;

@WebServlet("/com/CO/WCO200/jvWCO201_04_IUD")
public class jvWCO201_04_IUD extends HttpServlet {
	
	static String UPLOAD_DIRECTORY = "c:/iPlusERP/upload2/";
	static String ZIP_DIRECTORY = "c:/iPlusERP/zip2/";

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
		
		Connection conn = null;
		PreparedStatement stmt = null;
		Statement stmt2 = null;
		ResultSet rs = null;

		JSONObject returnObject = new JSONObject();
		JSONObject tempJson = new JSONObject();

		String strMsg		=	"";
		String strSuccess	=	"true";

		if (ServletFileUpload.isMultipartContent((HttpServletRequest) request)) {
			try {
				ServletContext sc = this.getServletContext();

				Class.forName(sc.getInitParameter("driver")).newInstance();
				conn = DriverManager.getConnection(
						sc.getInitParameter("url"), // JDBC  URL
						sc.getInitParameter("username"), // DBMS 사용자 아이디
						sc.getInitParameter("password")); // DBMS 사용자 암호
				stmt2 = conn.createStatement();

				request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
				
				FtpClient fc = new FtpClient();	
				Tika tika = new Tika();	
				
				List<FileItem> multiparts = new ServletFileUpload(new DiskFileItemFactory()).parseRequest((HttpServletRequest) request);		
				for (FileItem item : multiparts) {
					if (!item.isFormField()) {

						String mimeType = tika.detect(item.getInputStream());
				        // 허용하는 MIME 타입인지 확인
				        if (!isAllowedMIMEType(mimeType)) {
							strSuccess = "false";
							strMsg = "허용되지 않은 파일입니다.";
				        	break;
				        } 
				        
						UPLOAD_DIRECTORY = "c:/iPlusERP/upload2/";
						ZIP_DIRECTORY = "c:/iPlusERP/zip2/";
						
						String docuCode = "";
						String docuName = item.getName();
						
						String sql = "EXEC SP_WCO201_04_IUD "
							+ " '" + (String)request.getParameter("SYS_ID").trim().replace("'", "''")	+	"'"
			  				+ ",'" + (String)request.getParameter("VD_SN").trim().replace("'", "''") 	+ 	"'"
			  				+ ",'" + docuCode 	+ 	"'"
			  				+ ",'" + docuName 	+ 	"'"
					  		+ ",'" + item.getSize() 	+ 	"'"
			  				+ ",'" + docuName.split("\\.")[docuName.split("\\.").length - 1] 	+ 	"'"
							+ ",'" + (String)request.getParameter("OPMAN_CODE").trim().replace("'", "''")	+	"'"
							+ ",'" + (String)request.getParameter("IUD").trim().replace("'", "''")	+	"'"; 
						
						System.out.println(sql);
						
						stmt = conn.prepareStatement(sql);
						stmt.executeUpdate();

						if (docuCode == "") {
							stmt2 = conn.createStatement();
							rs = stmt2.executeQuery("SELECT	TOP 1 DOCU_CODE DOCU_CODE\n" + 
													"	FROM TDO704\n" + 
													"ORDER BY DOCU_CODE DESC");
							
							while(rs.next())
							{				
								tempJson.put("DOCU_CODE", rs.getObject("DOCU_CODE"));
							}
						} else {
							tempJson.put("DOCU_CODE", docuCode);
						}
						
						docuCode = (String) tempJson.get("DOCU_CODE");
						
						UPLOAD_DIRECTORY = UPLOAD_DIRECTORY + docuCode + "/";
						ZIP_DIRECTORY = ZIP_DIRECTORY + docuCode + "/";
						
						File folder = new File(UPLOAD_DIRECTORY);
						File folder2 = new File(ZIP_DIRECTORY);
						
						// 파일 존재 여부 판단
						if (folder.isDirectory()) {
							System.out.println("OK 파일 있습니다.");
						} else {
							System.out.println("그런 파일 없습니다.");
							String mkFolder = UPLOAD_DIRECTORY; // 하나의 폴더
							File desti = new File(mkFolder);
							desti.mkdirs();
						}
						
						if (folder2.isDirectory()) {
							System.out.println("OK 파일 있습니다.");
						} else {
							System.out.println("그런 파일 없습니다.");
							String mkFolder = ZIP_DIRECTORY; // 하나의 폴더
							File desti = new File(mkFolder);
							desti.mkdirs();
						}
						
						item.write(new File(UPLOAD_DIRECTORY + File.separator + docuName));
						
						try {
			            	ZlibCompression.compressFile(UPLOAD_DIRECTORY + File.separator + docuName,  ZIP_DIRECTORY + File.separator + docuName);
			            	fc.upload(new File(ZIP_DIRECTORY + File.separator + docuName), docuCode, "01");
				        } catch(Throwable e) {
							strSuccess = "false";
							strMsg =  e.toString() ;
							if(strMsg.contains(":") == true){
								String string[] = strMsg.split(":");
								strMsg = string[1];
							}
				        } finally {							
							deleteAllFiles(UPLOAD_DIRECTORY);
							deleteAllFiles(ZIP_DIRECTORY);
				        }
					} 
				}
			} catch (Exception e) {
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

			response.setContentType("text/html; charset=UTF-8");;
			PrintWriter out = response.getWriter();
			returnObject.put("success", strSuccess);
			returnObject.put("message", strMsg);
			out.println(returnObject);
			out.close();
		}
	}

	private boolean isAllowedMIMEType(String mimeType) {

	    if (mimeType == null || mimeType.equals("")) return false;
	    
	    String[] allowedMIMETypesEquals = {
	        "application/zip",    // .zip
	        "application/pdf",    // .pdf
	        "application/msword", // .doc, .dot
	        "application/x-hwp", "applicaion/haansofthwp", "application/x-tika-msoffice", // .hwp
	        "application/x-tika-ooxml"  // .xlsx, .pptx, .docx
	    };
	    for (int i=0; i<allowedMIMETypesEquals.length; i++) {
	        if (mimeType.equals(allowedMIMETypesEquals[i])) {
	            return true;
	        }
	    }
	    
	    String[] allowedMIMETypesStartsWith = {
	        "image",    // .png, .jpg, .jpeg, .gif, .bmp
	        "text",     // .txt, .html 등
	        "application/vnd.ms-word",          // .docx 등 워드 관련
	        "application/vnd.ms-excel",         // .xls 등 엑셀 관련
	        "application/vnd.ms-powerpoint",    // .ppt 등 파워포인트 관련
	        "application/vnd.openxmlformats-officedocument",    // .docx, .dotx, .xlsx, .xltx, .pptx, .potx, .ppsx
	        "applicaion/vnd.hancom"     // .hwp 관련
	    };
	    for (int i=0; i<allowedMIMETypesStartsWith.length; i++) {
	        if (mimeType.startsWith(allowedMIMETypesStartsWith[i])) {
	            return true;
	        }
	    }
	    
	    return false;
	}
	
	public static void deleteAllFiles(String path) {

		File file = new File(path);
		// 폴더내 파일을 배열로 가져온다.
		File[] tempFile = file.listFiles();

		if (tempFile.length > 0) {
			for (int i = 0; i < tempFile.length; i++) {
				if (tempFile[i].isFile()) {
					tempFile[i].delete();
				} else {
					// 재귀함수
					deleteAllFiles(tempFile[i].getPath());
				}
				tempFile[i].delete();
			}
			file.delete();
		}
	}
}