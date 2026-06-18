package com.etc;

import java.io.File;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.List;
import java.util.UUID;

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
import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
 
@WebServlet("/com/etc/jvFileUpload3")
public class jvFileUpload3 extends GenericServlet {

	private static final long serialVersionUID = 1L;
	
	static String UPLOAD_DIRECTORY = "c:/iPlusERP/upload2/";
	static String ZIP_DIRECTORY = "c:/iPlusERP/zip2/";

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
		
		Connection conn = null;
		Statement stmt = null;
		ResultSet rs = null;

		JSONArray itemList = new JSONArray();
		JSONObject tempJson = new JSONObject();

		JSONObject returnObject = new JSONObject();
		
		String docuCode = "";
		String docuName = "";
		String docuExt = "";
		long docuSize = 0;

		String strMsg		=	"";
		String strSuccess	=	"true";
		
		// 사용자별 고유 임시 폴더 생성 (동시 업로드 충돌 방지)
		String uniqueSessionId = UUID.randomUUID().toString();
		String opmanCode = request.getParameter("OPMAN_CODE") != null ? request.getParameter("OPMAN_CODE").trim() : "UNKNOWN";
		String uniqueFolderName = opmanCode + "_" + uniqueSessionId + "_" + System.currentTimeMillis();
		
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

				List<FileItem> multiparts = new ServletFileUpload(new DiskFileItemFactory()).parseRequest((HttpServletRequest) request);		
				for (FileItem item : multiparts) {
					if (!item.isFormField()) {
						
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
							strMsg = "허용되지 않은 파일 크기 입니다.<br>파일 크기 제한은 100MB입니다.";
							strMsg = ResponseCode.FILE_SIZE_ALL.getMessage() + strMsg;
							throw new ServletException(strMsg);
						}
						
						UPLOAD_DIRECTORY = "c:/iPlusERP/upload2/";
						ZIP_DIRECTORY = "c:/iPlusERP/zip2/";
						
						tempJson = new JSONObject();
						docuCode = "";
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
//							tempJson.put("DOCU_CODE", rs.getObject("DOCU_CODE"));
							docuCode = (String) rs.getObject("DOCU_CODE");
						}
						
						UPLOAD_DIRECTORY = UPLOAD_DIRECTORY + docuCode + "/" + uniqueFolderName + "/";
						ZIP_DIRECTORY = ZIP_DIRECTORY + docuCode + "/" + uniqueFolderName + "/";
						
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
			            	fc.upload(new File(ZIP_DIRECTORY + File.separator + docuName), docuCode, request.getParameter("GUBUN_CODE") != null ? request.getParameter("GUBUN_CODE") : "01");

			            	tempJson.put("DOCU_CODE", 				docuCode);
			            	tempJson.put("DOCU_NAME", 				docuName);
			            	tempJson.put("FILE_EXT", 				docuExt);
			            	tempJson.put("FILE_SIZE", 				docuSize); 
			            	tempJson.put("BASE_NAME", 				"");
			            	tempJson.put("OPTIME", 					"");
			            	tempJson.put("DOWNLOAD_TERM_DATE", 		"");
			            	tempJson.put("SECURITY_ALL_OPEN_FLAG", 	"1");
			            	tempJson.put("OPMAN_CODE", 			(String)request.getParameter("OPMAN_CODE").trim().replace("'", "''"));
			            	tempJson.put("IUD", 				(String)request.getParameter("IUD").trim().replace("'", "''"));
			    			
			            	itemList.add(tempJson);
				        } catch(Throwable e) {
							strSuccess = "false";
							strMsg =  e.toString();
				        } finally {							
							deleteAllFiles(UPLOAD_DIRECTORY);
							deleteAllFiles(ZIP_DIRECTORY);
				        }
					} 
				}
			} catch (Exception e) {
				strSuccess = "false";
				strMsg =  e.toString() ;
			} finally {
				try {if(rs != null){rs.close();}} catch (Exception exRs) {}
				try {if(stmt != null){stmt.close();}} catch (Exception exStmt) {}
				try {if(conn != null){conn.close();}} catch (Exception exConn) {}
			}

			returnObject.put("success", strSuccess);
			returnObject.put("message", strMsg);
			returnObject.put("data", itemList);

	        response.setContentType("application/json; charset=UTF-8");
	        try (PrintWriter out = response.getWriter()) {
	            out.print(returnObject);
	        }
		}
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