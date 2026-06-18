package com.etc;

import java.io.File;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.List;

import javax.servlet.GenericServlet;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServletRequest;

import org.apache.commons.fileupload.FileItem;
import org.apache.commons.fileupload.disk.DiskFileItemFactory;
import org.apache.commons.fileupload.servlet.ServletFileUpload;
import org.apache.tika.Tika;
import org.json.simple.JSONObject;

@WebServlet("/com/etc/jvFileUpload2")
public class jvFileUpload2 extends GenericServlet {

	private static final long serialVersionUID = 1L;
	
	static String UPLOAD_DIRECTORY = "c:/iPlusERP/upload2/";
	static String ZIP_DIRECTORY = "c:/iPlusERP/zip2/";

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

		Connection conn = null;
		Statement stmt = null;
		ResultSet rs = null;

		JSONObject returnObject = new JSONObject();
		JSONObject tempJson = new JSONObject();
		
		String docuCode = "";
		String docuName = "";
		String docuExt = "";
		long docuSize = 0;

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
				stmt = conn.createStatement();

				request.setCharacterEncoding("UTF-8"); // UTF-8 로 인코딩해서 가져온다.
				
				FtpClient fc = new FtpClient();
				Tika tika = new Tika();
				
				List<FileItem> multiparts = new ServletFileUpload(new DiskFileItemFactory()).parseRequest((HttpServletRequest) request);		
				for (FileItem item : multiparts) {
					if (!item.isFormField()) {

						String mimeType = tika.detect(item.getInputStream());
				        // 허용하는 MIME 타입인지 확인
//				        if (!isAllowedMIMEType(mimeType)) {
//							strSuccess = "false";
//							strMsg = "허용되지 않은 파일입니다.";
//				        	break;
//				        } 
				        
				        // 허용하는 확장자로만 검색
			            String originalName = item.getName();
			            String safeName = FileNameSanitizer.sanitize(originalName);
			            
				        if (!FileExtensionValidator.isAllowedExtension(safeName)) {
							strSuccess = "false";
				            throw new ServletException(ResponseCode.FILE_CHECK_ALL.getMessage() + "허용되지 않은 파일입니다.");
			            }
						
						if (item.getSize() > 100 * 1024 * 1024) {
							strSuccess = "false";
							strMsg = "허용되지 않은 파일 크기 입니다.\n파일 크기 제한은 100MB입니다.";
							strMsg = ResponseCode.FILE_SIZE_ALL.getMessage() + strMsg;
							throw new ServletException(strMsg);
						}
						
						UPLOAD_DIRECTORY = "c:/iPlusERP/upload2/";
						ZIP_DIRECTORY = "c:/iPlusERP/zip2/";
						
						docuName = item.getName().trim().replace("'", "''");
						docuSize = item.getSize();
						docuExt = docuName.split("\\.")[docuName.split("\\.").length - 1];
						
						String sql = "EXEC SP_WEB_STORE_FUNCTION_GET_DOCU_CODE "
							+ " '" + (String)request.getParameter("SYS_ID").trim().replace("'", "''")	+	"'"
			  				+ ",'" + docuCode 	+ 	"'"
			  				+ ",N'" + docuName 	+ 	"'"
					  		+ ",'" + item.getSize() 	+ 	"'"
			  				+ ",'" + docuName.split("\\.")[docuName.split("\\.").length - 1] 	+ 	"'"
							+ ",'" + (String)request.getParameter("OPMAN_CODE").trim().replace("'", "''")	+	"'"
							+ ",'" + (String)request.getParameter("IUD").trim().replace("'", "''")	+	"'"; 
						
						System.out.println(sql);
						
						rs = stmt.executeQuery(sql);
						
						while(rs.next())
						{				
							tempJson.put("DOCU_CODE", rs.getObject("DOCU_CODE"));
						}
						
						docuCode = (String) tempJson.get("DOCU_CODE");
						
						UPLOAD_DIRECTORY = UPLOAD_DIRECTORY + docuCode + "/";
						ZIP_DIRECTORY = ZIP_DIRECTORY + docuCode + "/";
						
						File folder = new File(UPLOAD_DIRECTORY);
						File folder2 = new File(ZIP_DIRECTORY);
						
						// 파일 존재 여부 판단
						if (folder.isDirectory()) {
						} else {
							String mkFolder = UPLOAD_DIRECTORY; // 하나의 폴더
							File desti = new File(mkFolder);
							desti.mkdirs();
						}
						
						if (folder2.isDirectory()) {
						} else {
							String mkFolder = ZIP_DIRECTORY; // 하나의 폴더
							File desti = new File(mkFolder);
							desti.mkdirs();
						}
						
						item.write(new File(UPLOAD_DIRECTORY + File.separator + docuName));
						
						try {
//					        Zip.compress(uploadPath,  zipPath + sName);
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

			returnObject.put("success", strSuccess);
			returnObject.put("message", strMsg);
			returnObject.put("DOCU_CODE", docuCode);
			returnObject.put("DOCU_NAME", docuName);
			returnObject.put("FILE_EXT", docuExt);
			returnObject.put("FILE_SIZE", docuSize);

	        response.setContentType("application/json; charset=UTF-8");
	        try (PrintWriter out = response.getWriter()) {
	            out.print(returnObject);
	        }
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
	
	/**
     * 파일의 확장자를 체크하여 필터링된 확장자를 포함한 파일인 경우에 true를 리턴한다.
     * @param item
     * */
    private boolean badFileExtIsReturnBoolean(FileItem item) {

        String fileName = item.getName();
        String ext = fileName.substring(fileName.lastIndexOf(".") + 1, fileName.length());
        String[] SUCCESS_EXTENSION = { "zip", "pdf", "docx", "xls", "xlsx", "xlsm", "xlsb", "ppt", "pptx", "hwp", "txt", "html", "png", "jpg", "jpeg", "gif", "bmp", "step", "ste", "mp4" };
        
        int len = SUCCESS_EXTENSION.length;
        for (int i = 0; i < len; i++) {
            if (ext.equalsIgnoreCase(SUCCESS_EXTENSION[i])) {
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