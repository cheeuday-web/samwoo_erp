package com.etc;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.text.SimpleDateFormat;
import java.util.Calendar;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
 
@WebServlet("/com/etc/jvFileDownload3")
public class jvFileDownload3 extends HttpServlet {
	private final String UPLOAD_DIRECTORY = "c:/iPlusERP/download//";
	private final String ZIP_DIRECTORY = "c:/iPlusERP/zip2//";
    
	@Override
    public void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, UnsupportedEncodingException {

        try {
        	
//        	String dLocation = request.getParameter("LabelLocation");
//        	
//        	if (dLocation.equals("") == false) {
//        		System.out.println("-------------jvFileDownload3 deleteAllFiles : " + dLocation + " -------------");
//        		deleteAllFiles(dLocation);
//        	}
        	
        	String fname = null;
        	String fileExt = null;
        	String filePath = null;
        	String savePath = null;
            String year;
            String month;
        	
            String fcode = request.getParameter("FileCode");
            fname = request.getParameter("FileName");
                        
            if (request.getParameter("FileExt") == null) {
            	fileExt = "";
            } else {
            	fileExt = "." + request.getParameter("FileExt");
            }

        	savePath = UPLOAD_DIRECTORY + fcode;
        	year =  fcode.substring(2, 6);
            month = fcode.substring(6, 8);
            
            filePath = "wf_ftp_134-81-52265/Itempicture/";
            filePath += year + month + "/";

            FtpClient2 fdf = new FtpClient2();
            fdf.login();
            fdf.cd(filePath);
            fdf.get(fcode, "", fcode);           
            fdf.logout();
            
            String zipName = "";
            try {
            	zipName = ZlibCompression.decompressFile(savePath, ZIP_DIRECTORY, fname, fileExt);
			} catch (Throwable e1) {
				// TODO Auto-generated catch block
				e1.printStackTrace();
			}
            
            //업로드 경로와 파일이름을 가지고 File인스턴스 생성
            File downloadFile = new File(ZIP_DIRECTORY + zipName);
            
            System.out.println("downloadFile: " + downloadFile);

            String browser = getBrowser(request);

            //웹브라우저가 파일을 다운로드 받로록 하려면 다음과 같이 컨테츠타입지정
            response.setContentType("application/octet-stream");
            //response.setContentType("application/download; charset=utf-8");         
            response.setContentLength((int)downloadFile.length());//콘텐트 크기 지정
            //Content-Disposition헤더를 이용해서 전송되는 파일의 이름을 명시
            if (browser.equals("Chrome")) {
            	response.setHeader("Content-Disposition", "attachment; filename=" + new String(zipName.replaceAll(",", " ").replaceAll(" ",  "").getBytes("UTF-8"), "ISO-8859-1") + "");
            } else {
            	response.setHeader("Content-Disposition", "attachment; filename=" + new String(zipName.replaceAll(",", " ").replaceAll(" ",  "").getBytes("EUC_KR"), "ISO-8859-1") + "");
            }            
            //전송되는 데이터의 인코딩이 바이너리 타입이라는것을 명시
            response.setHeader("Content-Transfer-Encoding","binary");
            response.setHeader("Pragma",  "no-cache;");
            response.setHeader("Expires", "-1;");
//            response.setHeader("Cache-Control","no-store");   
//            response.setDateHeader("Expires",0);   
//            if (request.getProtocol().equals("HTTP/1.1")) {response.setHeader("Cache-Control", "no-cache");} 
 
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