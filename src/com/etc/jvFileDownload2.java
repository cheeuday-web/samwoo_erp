package com.etc;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.io.UnsupportedEncodingException;
import java.security.GeneralSecurityException;
import java.util.UUID;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.naming.NamingException;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.encryption.AccessPermission;
import org.apache.pdfbox.pdmodel.encryption.StandardProtectionPolicy;
import org.apache.poi.poifs.crypt.EncryptionInfo;
import org.apache.poi.poifs.crypt.EncryptionMode;
import org.apache.poi.poifs.crypt.Encryptor;
import org.apache.poi.poifs.filesystem.POIFSFileSystem;
import org.apache.poi.xslf.usermodel.XMLSlideShow;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.apache.poi.xwpf.usermodel.XWPFDocument;

@WebServlet("/com/etc/jvFileDownload2")
public class jvFileDownload2 extends HttpServlet {
    private static final long serialVersionUID = 1L;
    
    private static final String BASE_UPLOAD_DIRECTORY = "c:/iPlusERP/download/";
    private static final String BASE_ZIP_DIRECTORY = "c:/iPlusERP/unzip/";
    private static final int BUFFER_SIZE = 8192; // 버퍼 크기 증가
    private static final int MAX_DELETE_RETRY = 3;
    private static final int DELETE_RETRY_DELAY_MS = 100;
    
    // 백그라운드 정리를 위한 스케줄러
    private static final ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(2);
    
    @Override
    public void init() throws ServletException {
        super.init();
        // 주기적으로 오래된 임시 파일들 정리 (30분마다)
        scheduler.scheduleAtFixedRate(this::cleanupOldTempFiles, 30, 30, TimeUnit.MINUTES);
    }
    
    @Override
    public void destroy() {
        super.destroy();
        scheduler.shutdown();
    }
    
    @Override
    public void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, UnsupportedEncodingException {
        
        // 요청/응답 인코딩 설정
        request.setCharacterEncoding("UTF-8");
        response.setCharacterEncoding("UTF-8");
        
        // 사용자별 고유 디렉토리 생성 (세션 ID + UUID 조합)
        String sessionId = request.getSession().getId();
        String uniqueId = UUID.randomUUID().toString().substring(0, 8);
        String userTempId = sessionId + "_" + uniqueId;
        
        String userUploadDir = BASE_UPLOAD_DIRECTORY;
        String userZipDir = BASE_ZIP_DIRECTORY + userTempId + "/";
        
//        File uploadDir = new File(userUploadDir);
        File zipDir = new File(userZipDir);
        File downloadFile = null;
        
        try {
            // 사용자별 임시 디렉토리 생성
//            if (!uploadDir.mkdirs() && !uploadDir.exists()) {
//                throw new IOException("Failed to create upload directory: " + userUploadDir);
//            }
            if (!zipDir.mkdirs() && !zipDir.exists()) {
                throw new IOException("Failed to create zip directory: " + userZipDir);
            }
            
            // 파라미터 추출 및 검증
            String fcode = validateParameter(request.getParameter("FileCode"), "FileCode");
            String fname = validateParameter(request.getParameter("FileName"), "FileName");
            
            String locationGubun = request.getParameter("GubunCode");
            if (locationGubun == null || locationGubun.trim().isEmpty()) {
                locationGubun = "01";
            }
            
            String fileExt = request.getParameter("FileExt");
            if (fileExt != null && !fileExt.trim().isEmpty()) {
                fileExt = "." + fileExt.trim();
            } else {
                fileExt = "";
            }

            String savePath = userUploadDir + fcode;
            String year = fcode.substring(2, 6);
            String month = fcode.substring(6, 8);
            
            // 파일 경로 결정
            String filePath = getFilePath(locationGubun) + year + month + "/";

            // FTP 클라이언트를 사용하여 파일 다운로드
            downloadFromFtp(filePath, fcode, savePath);
            
            // 압축 해제
            String zipName = decompressFile(savePath, userZipDir, fname, fileExt);
            
            // 다운로드할 파일 준비
            downloadFile = new File(userZipDir + zipName);
            if (!downloadFile.exists() || !downloadFile.canRead()) {
                throw new IOException("Download file not found or not readable: " + downloadFile.getPath());
            }
            
            // 파일명 정리 (특수문자 제거)
            zipName = sanitizeFileName(zipName);

            // 파일 다운로드 응답 설정
            setupDownloadResponse(response, downloadFile, zipName, request);
            
            // 파일 전송
            transferFile(downloadFile, response);
            
        } catch (Exception e) {
            System.err.println("파일 다운로드 실패: " + e.getMessage());
            e.printStackTrace();
            
            // 한글 오류 응답 처리
            handleErrorResponse(response, e);
            
        } finally {
            // 임시 파일 정리
            cleanupUserTempFiles(userUploadDir, userZipDir);
        }
    }

    /**
     * 오류 응답을 한글로 올바르게 처리
     */
    private void handleErrorResponse(HttpServletResponse response, Exception e) {
        if (response.isCommitted()) {
            return; // 이미 응답이 커밋된 경우 처리 불가
        }
        
        try {
            // 응답 초기화 (아직 커밋되지 않은 경우)
            response.reset();
            
            // 한글 지원을 위한 Content-Type 설정
            response.setContentType("text/html; charset=UTF-8");
            response.setCharacterEncoding("UTF-8");
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            
            // 한글 오류 메시지 작성
            String errorMessage = getErrorMessage(e);
            
            // HTML 형태로 오류 페이지 생성
            StringBuilder htmlResponse = new StringBuilder();
            htmlResponse.append("<!DOCTYPE html>");
            htmlResponse.append("<html lang='ko'>");
            htmlResponse.append("<head>");
            htmlResponse.append("<meta charset='UTF-8'>");
            htmlResponse.append("<meta name='viewport' content='width=device-width, initial-scale=1.0'>");
            htmlResponse.append("<title>파일 다운로드 오류</title>");
            htmlResponse.append("<style>");
            htmlResponse.append("body { font-family: 'Malgun Gothic', '맑은 고딕', Arial, sans-serif; ");
            htmlResponse.append("       margin: 50px; background-color: #f8f9fa; }");
            htmlResponse.append(".error-container { max-width: 600px; margin: 0 auto; ");
            htmlResponse.append("                   background: white; padding: 30px; border-radius: 8px; ");
            htmlResponse.append("                   box-shadow: 0 2px 10px rgba(0,0,0,0.1); }");
            htmlResponse.append(".error-title { color: #dc3545; font-size: 24px; margin-bottom: 20px; }");
            htmlResponse.append(".error-message { color: #495057; font-size: 16px; line-height: 1.5; }");
            htmlResponse.append(".button { background-color: #007bff; color: white; padding: 10px 20px; ");
            htmlResponse.append("          text-decoration: none; border-radius: 4px; display: inline-block; ");
            htmlResponse.append("          margin-top: 20px; }");
            htmlResponse.append(".button:hover { background-color: #0056b3; }");
            htmlResponse.append("</style>");
            htmlResponse.append("</head>");
            htmlResponse.append("<body>");
            htmlResponse.append("<div class='error-container'>");
            htmlResponse.append("<h1 class='error-title'>🚫 파일 다운로드 오류</h1>");
            htmlResponse.append("<div class='error-message'>");
            htmlResponse.append("<p>").append(errorMessage).append("</p>");
            htmlResponse.append("<p>문제가 지속되면 시스템 관리자에게 문의하시기 바랍니다.</p>");
            htmlResponse.append("</div>");
            htmlResponse.append("<a href='javascript:history.back()' class='button'>이전 페이지로 돌아가기</a>");
            htmlResponse.append("</div>");
            htmlResponse.append("<script>");
            htmlResponse.append("console.error('파일 다운로드 오류:', '").append(errorMessage).append("');");
            htmlResponse.append("</script>");
            htmlResponse.append("</body>");
            htmlResponse.append("</html>");
            
            // UTF-8로 응답 작성
            response.getWriter().write(htmlResponse.toString());
            response.getWriter().flush();
            
        } catch (IOException ioEx) {
            // Writer 사용 실패 시 기본 오류 응답
            try {
                response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
                response.setContentType("text/plain; charset=UTF-8");
                response.getOutputStream().write("파일 다운로드 중 오류가 발생했습니다.".getBytes("UTF-8"));
                response.getOutputStream().flush();
            } catch (Exception fallbackEx) {
                System.err.println("오류 응답 처리 실패: " + fallbackEx.getMessage());
            }
        }
    }

    /**
     * 예외 타입에 따른 한글 오류 메시지 생성
     */
    private String getErrorMessage(Exception e) {
        if (e instanceof ServletException) {
            if (e.getMessage().contains("Required parameter missing")) {
                return "필수 파라미터가 누락되었습니다. 파일 코드와 파일명을 확인해주세요.";
            }
        }
        
        if (e instanceof IOException) {
            if (e.getMessage().contains("Failed to create")) {
                return "임시 디렉토리 생성에 실패했습니다. 서버 디스크 공간을 확인해주세요.";
            } else if (e.getMessage().contains("not found or not readable")) {
                return "요청하신 파일을 찾을 수 없거나 읽을 수 없습니다.";
            } else if (e.getMessage().contains("File transfer failed")) {
                return "파일 전송 중 오류가 발생했습니다. 네트워크 연결을 확인해주세요.";
            }
        }
        
        if (e.getMessage() != null && e.getMessage().contains("FTP")) {
            return "FTP 서버 연결에 실패했습니다. 서버 상태를 확인해주세요.";
        }
        
        if (e.getMessage() != null && e.getMessage().contains("decompression")) {
            return "파일 압축 해제 중 오류가 발생했습니다. 파일이 손상되었을 수 있습니다.";
        }
        
        // 기본 오류 메시지
        return "파일 다운로드 처리 중 예상치 못한 오류가 발생했습니다.";
    }

    /**
     * JSON 형태의 오류 응답 (AJAX 요청용)
     */
    private void handleJsonErrorResponse(HttpServletResponse response, Exception e) {
        if (response.isCommitted()) {
            return;
        }
        
        try {
            response.reset();
            response.setContentType("application/json; charset=UTF-8");
            response.setCharacterEncoding("UTF-8");
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            
            String errorMessage = getErrorMessage(e);
            
            // JSON 응답 생성
            StringBuilder jsonResponse = new StringBuilder();
            jsonResponse.append("{");
            jsonResponse.append("\"success\": false,");
            jsonResponse.append("\"error\": \"").append(escapeJson(errorMessage)).append("\",");
            jsonResponse.append("\"timestamp\": \"").append(java.time.LocalDateTime.now()).append("\"");
            jsonResponse.append("}");
            
            response.getWriter().write(jsonResponse.toString());
            response.getWriter().flush();
            
        } catch (IOException ioEx) {
            System.err.println("JSON 오류 응답 처리 실패: " + ioEx.getMessage());
        }
    }

    /**
     * JSON 문자열 이스케이프 처리
     */
    private String escapeJson(String text) {
        if (text == null) return "";
        return text.replace("\\", "\\\\")
                  .replace("\"", "\\\"")
                  .replace("\n", "\\n")
                  .replace("\r", "\\r")
                  .replace("\t", "\\t");
    }
    
    private String validateParameter(String param, String paramName) throws ServletException {
        if (param == null || param.trim().isEmpty()) {
            throw new ServletException("Required parameter missing: " + paramName);
        }
        return param.trim();
    }
    
    private String getFilePath(String locationGubun) {
        switch(locationGubun) {
            case "01": return "WF_FTP/Docu/";
            case "02": return "WF_FTP/Library/";
            case "03": return "WF_FTP/SaleDocu/";
            case "04": return "WF_FTP/BusiProcess/";
            case "05": return "WF_FTP/Itempicture/";
            case "06": return "WF_FTP/CustDocu/";
            default: return "WF_FTP/Docu/";
        }
    }
    
    private void downloadFromFtp(String filePath, String fcode, String savePath) throws Exception {
        FtpClient2 fdf = null;
        try {
            fdf = new FtpClient2();
            fdf.login();
            fdf.cd(filePath);
            fdf.get(fcode, "", fcode);
        } finally {
            if (fdf != null) {
                try {
                    fdf.logout();
                } catch (Exception e) {
                    System.err.println("FTP logout error: " + e.getMessage());
                }
            }
        }
    }
    
    private String decompressFile(String savePath, String userZipDir, String fname, String fileExt) throws Exception {
        try {
            return ZlibCompression.decompressFile(savePath, userZipDir, fname, fileExt);
        } catch (Throwable e) {
            throw new Exception("File decompression failed", e);
        }
    }
    
    private String sanitizeFileName(String fileName) {
        return fileName.replaceAll("[,;:]", " ")
                      .replaceAll("\\s+", " ")
                      .trim();
    }
    
    private void setupDownloadResponse(HttpServletResponse response, File downloadFile, 
                                     String fileName, HttpServletRequest request) {
        response.setContentType("application/octet-stream");
        response.setContentLength((int) downloadFile.length());
        
        try {
            String browser = getBrowser(request);
            String encodedFileName;
            
            if ("Chrome".equals(browser)) {
                encodedFileName = new String(fileName.getBytes("UTF-8"), "ISO-8859-1");
            } else {
                encodedFileName = new String(fileName.getBytes("EUC_KR"), "ISO-8859-1");
            }
            
            response.setHeader("Content-Disposition", "attachment; filename=\"" + encodedFileName + "\"");
        } catch (UnsupportedEncodingException e) {
            response.setHeader("Content-Disposition", "attachment; filename=\"" + fileName + "\"");
        }
        
        response.setHeader("Content-Transfer-Encoding", "binary");
        response.setHeader("Pragma", "no-cache");
        response.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
        response.setHeader("Expires", "0");
    }
    
    private void transferFile(File downloadFile, HttpServletResponse response) throws IOException {
        try (FileInputStream fis = new FileInputStream(downloadFile);
             BufferedInputStream bis = new BufferedInputStream(fis, BUFFER_SIZE);
             BufferedOutputStream bos = new BufferedOutputStream(response.getOutputStream(), BUFFER_SIZE)) {
            
            byte[] buffer = new byte[BUFFER_SIZE];
            int bytesRead;
            
            while ((bytesRead = bis.read(buffer)) != -1) {
                bos.write(buffer, 0, bytesRead);
            }
            
            bos.flush();
            
        } catch (IOException e) {
            System.err.println("File transfer failed: " + e.getMessage());
            throw e;
        }
    }
    
    private void cleanupUserTempFiles(String... directories) {
        for (String directory : directories) {
            try {
                // 짧은 대기 후 삭제 시도
                Thread.sleep(DELETE_RETRY_DELAY_MS);
                
                if (!deleteDirectoryRecursively(new File(directory))) {
                    // 즉시 삭제 실패 시 백그라운드에서 재시도
                    scheduleDelayedCleanup(directory);
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                scheduleDelayedCleanup(directory);
            } catch (Exception e) {
                System.err.println("Cleanup error for " + directory + ": " + e.getMessage());
                scheduleDelayedCleanup(directory);
            }
        }
    }
    
    private boolean deleteDirectoryRecursively(File directory) {
        if (!directory.exists()) {
            return true;
        }
        
        if (directory.isDirectory()) {
            File[] files = directory.listFiles();
            if (files != null) {
                for (File file : files) {
                    if (!deleteDirectoryRecursively(file)) {
                        return false;
                    }
                }
            }
        }
        
        // 여러 번 삭제 시도
        for (int attempt = 0; attempt < MAX_DELETE_RETRY; attempt++) {
            System.gc(); // 가비지 컬렉션 요청
            
            if (directory.delete()) {
                return true;
            }
            
            try {
                Thread.sleep(DELETE_RETRY_DELAY_MS);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                return false;
            }
        }
        
        System.err.println("Failed to delete after " + MAX_DELETE_RETRY + " attempts: " + directory.getAbsolutePath());
        return false;
    }
    
    private void scheduleDelayedCleanup(String directory) {
        scheduler.schedule(() -> {
            try {
                deleteDirectoryRecursively(new File(directory));
            } catch (Exception e) {
                System.err.println("Delayed cleanup failed for " + directory + ": " + e.getMessage());
            }
        }, 5, TimeUnit.SECONDS);
    }
    
    private void cleanupOldTempFiles() {
        try {
            cleanupOldFilesInDirectory(BASE_UPLOAD_DIRECTORY, 2); // 2시간 이상 된 파일
            cleanupOldFilesInDirectory(BASE_ZIP_DIRECTORY, 2);
        } catch (Exception e) {
            System.err.println("Scheduled cleanup error: " + e.getMessage());
        }
    }
    
    private void cleanupOldFilesInDirectory(String baseDirectory, int hoursOld) {
        File dir = new File(baseDirectory);
        if (!dir.exists() || !dir.isDirectory()) {
            return;
        }
        
        long cutoffTime = System.currentTimeMillis() - (hoursOld * 3600 * 1000L);
        File[] files = dir.listFiles();
        
        if (files != null) {
            for (File file : files) {
                if (file.lastModified() < cutoffTime) {
                    deleteDirectoryRecursively(file);
                }
            }
        }
    }
    
    private void addPasswordProtection(File file, String fileName, String password) 
            throws IOException, GeneralSecurityException {
        
        String lowerFileName = fileName.toLowerCase();
        
        if (lowerFileName.endsWith(".xls") || lowerFileName.endsWith(".xlsx") || 
            lowerFileName.endsWith(".xlsm") || lowerFileName.endsWith(".xlsb")) {
            
            protectExcelFile(file, password);
            
        } else if (lowerFileName.endsWith(".doc") || lowerFileName.endsWith(".docx") || 
                   lowerFileName.endsWith(".docm")) {
            
            protectWordFile(file, password);
            
        } else if (lowerFileName.endsWith(".ppt") || lowerFileName.endsWith(".pptx") || 
                   lowerFileName.endsWith(".pptm")) {
            
            protectPowerPointFile(file, password);
            
        } else if (lowerFileName.endsWith(".pdf")) {
            
            protectPdfFile(file, password);
        }
    }
    
    private void protectExcelFile(File file, String password) throws IOException, GeneralSecurityException {
        try (FileInputStream fis = new FileInputStream(file);
             XSSFWorkbook workbook = new XSSFWorkbook(fis)) {

            POIFSFileSystem fs = new POIFSFileSystem();
            EncryptionInfo info = new EncryptionInfo(EncryptionMode.standard);
            Encryptor encryptor = info.getEncryptor();
            encryptor.confirmPassword(password);

            try (OutputStream os = encryptor.getDataStream(fs)) {
                workbook.write(os);
            }

            try (FileOutputStream fos = new FileOutputStream(file)) {
                fs.writeFilesystem(fos);
            }
        }
    }
    
    private void protectWordFile(File file, String password) throws IOException, GeneralSecurityException {
        try (FileInputStream fis = new FileInputStream(file);
             XWPFDocument document = new XWPFDocument(fis)) {

            POIFSFileSystem fs = new POIFSFileSystem();
            EncryptionInfo info = new EncryptionInfo(EncryptionMode.standard);
            Encryptor encryptor = info.getEncryptor();
            encryptor.confirmPassword(password);

            try (OutputStream os = encryptor.getDataStream(fs)) {
                document.write(os);
            }

            try (FileOutputStream fos = new FileOutputStream(file)) {
                fs.writeFilesystem(fos);
            }
        }
    }
    
    private void protectPowerPointFile(File file, String password) throws IOException, GeneralSecurityException {
        try (FileInputStream fis = new FileInputStream(file);
             XMLSlideShow ppt = new XMLSlideShow(fis)) {

            POIFSFileSystem fs = new POIFSFileSystem();
            EncryptionInfo info = new EncryptionInfo(EncryptionMode.standard);
            Encryptor encryptor = info.getEncryptor();
            encryptor.confirmPassword(password);

            try (OutputStream os = encryptor.getDataStream(fs)) {
                ppt.write(os);
            }

            try (FileOutputStream fos = new FileOutputStream(file)) {
                fs.writeFilesystem(fos);
            }
        }
    }
    
    private void protectPdfFile(File file, String password) throws IOException {
        try (PDDocument document = PDDocument.load(file)) {
            AccessPermission accessPermission = new AccessPermission();
            StandardProtectionPolicy protectionPolicy = 
                new StandardProtectionPolicy(password, password, accessPermission);
            protectionPolicy.setEncryptionKeyLength(128);
            protectionPolicy.setPermissions(accessPermission);
            document.protect(protectionPolicy);
            document.save(file);
        }
    }
    
    private String generatePassword() throws NamingException {
        Context initContext = new InitialContext();
        return (String) initContext.lookup("java:comp/env/encryptionFileKey");
    }
    
    public String getBrowser(HttpServletRequest request) {
        String userAgent = request.getHeader("User-Agent");
        if (userAgent == null) {
            return "Unknown";
        }
        
        userAgent = userAgent.toLowerCase();
        
        if (userAgent.contains("edg")) {
            return "Edge";
        } else if (userAgent.contains("chrome")) {
            return "Chrome";
        } else if (userAgent.contains("firefox")) {
            return "Firefox";
        } else if (userAgent.contains("safari")) {
            return "Safari";
        } else if (userAgent.contains("opera") || userAgent.contains("opr")) {
            return "Opera";
        } else if (userAgent.contains("trident") || userAgent.contains("msie")) {
            return "InternetExplorer";
        }
        
        return "Unknown";
    }
}