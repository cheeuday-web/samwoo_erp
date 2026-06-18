package com.etc;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.UnsupportedEncodingException;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
 
@WebServlet("/com/etc/jvFileDownload5")
public class jvFileDownload5 extends HttpServlet {
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;
	
	private final String UPLOAD_DIRECTORY = "c:/iPlusERP/download//";
	private final String ZIP_DIRECTORY = "c:/iPlusERP/unzip//";
    
	@Override
    public void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, UnsupportedEncodingException {
		
        try { 
        	String fname = null;    
        	String locationGubun;
        	String fileExt = null;
        	String filePath = null;
        	String savePath = null;
            String year;
            String month;
        	
            String fcode = request.getParameter("FileCode");
            fname = request.getParameter("FileName");
            
            if (request.getParameter("GubunCode") == null) {
            	locationGubun = "01";
            } else {
            	locationGubun = request.getParameter("GubunCode");
            }
            
            if (request.getParameter("FileExt") == null) {
            	fileExt = "";
            } else {
            	fileExt = "." + request.getParameter("FileExt");
            }

        	savePath = UPLOAD_DIRECTORY + fcode;
        	year =  fcode.substring(2, 6);
            month = fcode.substring(6, 8);
            
            if (locationGubun.equals("01") || locationGubun == "01") { // Docu 폴더
            	filePath = "WF_FTP/Docu/";           	
            } else if (locationGubun.equals("02") || locationGubun == "02") { // Library 폴더
            	filePath = "WF_FTP/Library/";
            } else if (locationGubun.equals("03") || locationGubun == "03") { // SaleDocu 폴더
            	filePath = "WF_FTP/SaleDocu/";
            } else if (locationGubun.equals("04") || locationGubun == "04") { // BusiProcess 폴더
            	filePath = "WF_FTP/BusiProcess/";
            } else if (locationGubun.equals("05") || locationGubun == "05") { // 제품,자재 폴더
            	filePath = "WF_FTP/Itempicture/";
            } else if (locationGubun.equals("06") || locationGubun == "06") { // 제품,자재 폴더
            	filePath = "WF_FTP/CustDocu/";
            }
            filePath += year + month + "/";

            FtpClient2 fdf = new FtpClient2();
            fdf.login();
            fdf.cd(filePath);
            fdf.get2(fcode, "", fname, fileExt); 
            fdf.logout();
            
            String zipName = "";
            try {
            	
//            	zipName = ZlibCompression.decompressFile(savePath, ZIP_DIRECTORY, fname, fileExt);
            	zipName = fname + fileExt;
            	System.out.println(zipName);
            	
			} catch (Throwable e1) {
				// TODO Auto-generated catch block
				e1.printStackTrace();
			}
            
            //업로드 경로와 파일이름을 가지고 File인스턴스 생성
            File downloadFile = new File(ZIP_DIRECTORY + zipName);
            
            System.out.println("downloadFile: " + downloadFile);

            zipName = zipName.replaceAll(",", " ").replaceAll(";", "").replaceAll(":", "");

            //웹브라우저가 파일을 다운로드 받로록 하려면 다음과 같이 컨테츠타입지정
            response.setContentType("application/octet-stream");   
            response.setContentLength((int)downloadFile.length());//콘텐트 크기 지정
            //Content-Disposition헤더를 이용해서 전송되는 파일의 이름을 명시
            String browser = getBrowser(request);
            if (browser.equals("Chrome")) {
            	response.setHeader("Content-Disposition", "attachment; filename=" + new String(zipName.getBytes("UTF-8"), "ISO-8859-1") + ";");
            } else {
            	response.setHeader("Content-Disposition", "attachment; filename=" + new String(zipName.getBytes("EUC_KR"), "ISO-8859-1") + ";");
            }            
            //전송되는 데이터의 인코딩이 바이너리 타입이라는것을 명시
            response.setHeader("Content-Transfer-Encoding","binary");
            response.setHeader("Pragma",  "no-cache;");
            response.setHeader("Expires", "-1;");
 
            BufferedOutputStream bos=null;
            BufferedInputStream bis =null;        
            try {
                bos = new BufferedOutputStream(response.getOutputStream());
                bis = new BufferedInputStream(new FileInputStream(downloadFile));
                
                byte[] buffer1 = new byte[1024];
                int len = -1;
                while((len=bis.read(buffer1)) != -1) {
                    bos.write(buffer1,0,len);            
                }
                //bos.flush();
                
            } catch (IOException e) {
                e.printStackTrace();
            } finally {
                
                if( bis!=null)
                    try { bis.close(); } catch (IOException e) {}                
                if( bos!= null)
                    try { bos.close(); } catch (IOException e) {}       
                
                deleteAllFiles(UPLOAD_DIRECTORY);
                deleteAllFiles(ZIP_DIRECTORY);
            }
        } catch (Exception e) {
            System.out.println("--------------------------------------------------------------------------------");
            System.out.println("파일 다운로드 실패 : " + e);
            System.out.println("--------------------------------------------------------------------------------");
            return;
        }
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
	
	public String getBrowser(HttpServletRequest request) {

        String header = request.getHeader("User-Agent");

        if (header.indexOf("MSIE") > -1) {
        	return "MSIE";
        } else if (header.indexOf("Trident") > -1) {   // IE11 문자열 깨짐 방지	
        	return "Trident";	
        } else if (header.indexOf("Chrome") > -1) {	
        	return "Chrome";	
        } else if (header.indexOf("Opera") > -1) {	
        	return "Opera";	
        } else if (header.indexOf("Safari") > -1) {	
        	return "Safari";
        }
        return "Firefox";
	}
}