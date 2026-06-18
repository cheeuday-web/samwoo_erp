package com.etc;

import java.io.File;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

import javax.servlet.GenericServlet;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServletRequest;

import org.apache.commons.fileupload.FileItem;
import org.apache.commons.fileupload.disk.DiskFileItemFactory;
import org.apache.commons.fileupload.servlet.ServletFileUpload;
import org.json.simple.JSONObject;

@WebServlet("/com/etc/jvFileUpload4")
public class jvFileUpload4 extends GenericServlet {
	static String returnfilename = ""; // 저장할 이름
	static String returnfileDirectory = ""; // 저장할 이름
	static Long returnfileSize;
	static String UPLOAD_DIRECTORY = "c:/iPlusERP/upload2/";
	static String ZIP_DIRECTORY = "c:/iPlusERP/zip2/";

	@Override
	public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {
		
		request.setCharacterEncoding("utf-8");

		String sFiles = "";
		String sName = "";
		String gubun = "";
		Long FileSize;

		String strMsg		=	"";
		String strSuccess	=	"true";

		String DOCU_CODE = request.getParameter("DOCU_CODE");
		
		if (request.getParameter("GUBUN_CODE") == null) {
			gubun = "01";
		} else {
			gubun = request.getParameter("GUBUN_CODE");
		}

		String sDocuCode[] = DOCU_CODE.split(",");
		int i = 0;
		if (ServletFileUpload.isMultipartContent((HttpServletRequest) request)) {
			try {
				List<FileItem> multiparts = new ServletFileUpload(new DiskFileItemFactory()).parseRequest((HttpServletRequest) request);
				FtpClient fc = new FtpClient();
				for (FileItem item : multiparts) {
					if (!item.isFormField()) {
						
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
						
						UPLOAD_DIRECTORY = UPLOAD_DIRECTORY + sDocuCode[i] + "/";
						ZIP_DIRECTORY = ZIP_DIRECTORY + sDocuCode[i] + "/";
						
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
				        
						String name = new File(item.getName()).getName();
						String uploadPath = UPLOAD_DIRECTORY + File.separator;
						String zipPath = ZIP_DIRECTORY + File.separator;

						item.write(new File(UPLOAD_DIRECTORY + File.separator + name));

						sName = sDocuCode[i];

				        try{
				        	// 일시 : 2024.03.14 주석처리
				        	// 사유 : 도면 파일등의 경우 홈페이지에서 보여주기 때문에 파일 업로드시 압축을 하지 않는다.(필요에 따라 주석을 해제하여 사용)
//				            ZlibCompression.compressFile(uploadPath + name,  zipPath + sName);

				        	//압축하지 않고 파일만 이동시킨다.
				        	ZlibCompression.moveToFile(uploadPath + name,  zipPath + sName);
				        	
				        }catch(Throwable e){
				            e.printStackTrace();
				        }
				        
				        sFiles += fc.upload(new File(zipPath + sName), sDocuCode[i], gubun) + ",";
//						sFiles += ",";
				    	i = i + 1;
					} 
				}
			} catch (Exception e) {
				strSuccess = "false";
				strMsg =  e.toString() ;
				if(strMsg.contains(":") == true){
					String string[] = strMsg.split(":");
					strMsg = string[1];
				}
			} 
		} else {
			
		}

		returnfilename = sFiles;
		
		File oFile = new File(ZIP_DIRECTORY + File.separator + sName);
		FileSize = oFile.length();
		
		returnfileSize = FileSize;
		
		String sTemp[] = returnfilename.split(",");
		
		if (sTemp.length == 0) {
			strSuccess = "false";
		}
		
		deleteAllFiles(UPLOAD_DIRECTORY);
		deleteAllFiles(ZIP_DIRECTORY);

		JSONObject tempJson = new JSONObject();
		tempJson.put("success", strSuccess);
		tempJson.put("message", strMsg);
		tempJson.put("FileNames", returnfilename);
		tempJson.put("FileSizes", returnfileSize);

        response.setContentType("application/json; charset=UTF-8");
        try (PrintWriter out = response.getWriter()) {
            out.print(tempJson);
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