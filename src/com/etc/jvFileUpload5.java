package com.etc;

import java.io.File;
import java.io.IOException;
import java.io.PrintWriter;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.logging.Level;
import java.util.logging.Logger;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.sql.DataSource;

import org.apache.commons.fileupload.FileItem;
import org.apache.commons.fileupload.disk.DiskFileItemFactory;
import org.apache.commons.fileupload.servlet.ServletFileUpload;
import org.apache.tika.Tika;
import org.json.simple.JSONObject;

@WebServlet("/com/etc/jvFileUpload5")
@MultipartConfig(
    fileSizeThreshold = 1024 * 1024,     // 1MB
    maxFileSize = 100 * 1024 * 1024,     // 100MB
    maxRequestSize = 100 * 1024 * 1024   // 100MB
)
public class jvFileUpload5 extends HttpServlet {

    private static final long serialVersionUID = 1L;
    private static final Logger LOGGER = Logger.getLogger(jvFileUpload5.class.getName());
    
    // Define constants
    private static final String BASE_UPLOAD_DIR = "c:/iPlusERP/upload2/";
    private static final String BASE_ZIP_DIR = "c:/iPlusERP/zip2/";
    private static final int MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB
    private static final Set<String> ALLOWED_EXTENSIONS = new HashSet<>(
        Arrays.asList("zip", "pdf", "docx", "xls", "xlsx", "xlsm", "xlsb", "ppt", "pptx", 
                      "hwp", "txt", "html", "png", "jpg", "jpeg", "gif", "bmp", "step", "ste")
    );

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        JSONObject returnObject = new JSONObject();
        
        String docuCode = "";
        String docuName = "";
        String docuExt = "";
        long docuSize = 0;
        
        Connection conn = null;
        PreparedStatement stmt = null;
        ResultSet rs = null;
        
        try {
            // Check if the request is multipart content
            if (!ServletFileUpload.isMultipartContent(request)) {
                throw new ServletException("Content type is not multipart/form-data");
            }
            
            request.setCharacterEncoding("UTF-8");
            
            // Create database connection
            conn  = getConnection(request);
            
            // Initialize file upload components
            FtpClient ftpClient = new FtpClient();
            Tika tika = new Tika();
            
            List<FileItem> multiparts = new ServletFileUpload(
                new DiskFileItemFactory()).parseRequest(request);
            
            for (FileItem item : multiparts) {
                if (item.isFormField()) {
                    continue; // Skip form fields, process only files
                }
                
                // Validate file
                validateFile(item, tika);
                
                docuName = item.getName().trim().replace("'", "''");
                docuSize = item.getSize();
                docuExt = getFileExtension(docuName);
                
                // Get document code from database
                docuCode = getDocumentCode(conn, request, docuName, docuSize, docuExt);
                
                // Create directories
                String uploadDirectory = BASE_UPLOAD_DIR + docuCode + "/";
                String zipDirectory = BASE_ZIP_DIR + docuCode + "/";
                
                createDirectories(uploadDirectory, zipDirectory);
                
                // Write file to upload directory
                File uploadedFile = new File(uploadDirectory, docuName);
                item.write(uploadedFile);
                
                // Compress file and upload to FTP
                try {
                    File compressedFile = new File(zipDirectory, docuName);
                    ZlibCompression.moveToFile(uploadedFile.getAbsolutePath(), compressedFile.getAbsolutePath());
                    ftpClient.upload(compressedFile, docuCode, "02");
                } catch (Throwable e) {
                    LOGGER.log(Level.SEVERE, "Error during file compression or FTP upload", e);
                    throw new ServletException(ResponseCode.FILE_UPLOAD_ERROR.getMessage() + 
                        extractErrorMessage(e.toString()));
                } finally {
                    // Clean up directories
                    deleteAllFiles(uploadDirectory);
                    deleteAllFiles(zipDirectory);
                }
            }
            
            // Prepare success response
            returnObject.put("success", "true");
            returnObject.put("message", "");
            returnObject.put("DOCU_CODE", docuCode);
            returnObject.put("DOCU_NAME", docuName);
            returnObject.put("FILE_EXT", docuExt);
            returnObject.put("FILE_SIZE", docuSize);
            
        } catch (Exception e) {
            LOGGER.log(Level.SEVERE, "Error in file upload servlet", e);
            returnObject.put("success", "false");
            returnObject.put("message", extractErrorMessage(e.toString()));
        } finally {
            closeResources(rs, stmt, conn);
        }
        
        // Send response
        response.setContentType("application/json; charset=UTF-8");
        try (PrintWriter out = response.getWriter()) {
            out.print(returnObject);
        }
    }
    
    /**
     * Validate that the file meets all requirements (size, extension, mime type)
     */
    private void validateFile(FileItem item, Tika tika) throws ServletException, IOException {
        // Check file size
        if (item.getSize() > MAX_FILE_SIZE) {
            throw new ServletException(ResponseCode.FILE_SIZE_ALL.getMessage() + 
                "허용되지 않은 파일 크기 입니다.\n파일 크기 제한은 100MB입니다.");
        }
        
        // Check file extension
        String originalName = item.getName();
        String safeName = FileNameSanitizer.sanitize(originalName);
        
        if (!FileExtensionValidator.isAllowedExtension(safeName)) {
            throw new ServletException(ResponseCode.FILE_CHECK_ALL.getMessage() + 
                    "허용되지 않은 파일입니다.");
        }
        
//        String fileName = item.getName();
//        String ext = getFileExtension(fileName);
//        if (!ALLOWED_EXTENSIONS.contains(ext.toLowerCase())) {
//            throw new ServletException(ResponseCode.FILE_CHECK_ALL.getMessage() + 
//                "허용되지 않은 파일입니다.");
//        }
        
        // Additional MIME type validation if needed
        // String mimeType = tika.detect(item.getInputStream());
        // if (!isAllowedMIMEType(mimeType)) {
        //     throw new ServletException(ResponseCode.FILE_CHECK_ALL.getMessage() + 
        //         "허용되지 않은 파일입니다.");
        // }
    }
    
    /**
     * Get document code from database
     */
    private String getDocumentCode(Connection conn, HttpServletRequest request, 
                                  String docuName, long fileSize, String fileExt) 
                                  throws SQLException {
        
        String sql = "EXEC SP_WEB_STORE_FUNCTION_GET_DOCU_CODE ?, ?, ?, ?, ?, ?, ?";
        
        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setString(1, sanitizeParam(request.getParameter("SYS_ID")));
            pstmt.setString(2, ""); // docuCode is empty initially
            pstmt.setString(3, docuName);
            pstmt.setString(4, String.valueOf(fileSize));
            pstmt.setString(5, fileExt);
            pstmt.setString(6, sanitizeParam(request.getParameter("OPMAN_CODE")));
            pstmt.setString(7, sanitizeParam(request.getParameter("IUD")));
            
            try (ResultSet rs = pstmt.executeQuery()) {
                if (rs.next()) {
                    return rs.getString("DOCU_CODE");
                }
                throw new SQLException("Failed to get document code from database");
            }
        }
    }
    
    /**
     * Create necessary directories
     */
    private void createDirectories(String uploadDir, String zipDir) throws IOException {
        Path uploadPath = Paths.get(uploadDir);
        Path zipPath = Paths.get(zipDir);
        
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }
        
        if (!Files.exists(zipPath)) {
            Files.createDirectories(zipPath);
        }
    }
    
    /**
     * Delete all files and subdirectories in the given directory
     */
    private void deleteAllFiles(String directoryPath) {
        File directory = new File(directoryPath);
        
        if (!directory.exists()) {
            return;
        }
        
        File[] files = directory.listFiles();
        if (files != null) {
            for (File file : files) {
                if (file.isDirectory()) {
                    deleteAllFiles(file.getPath());
                }
                if (!file.delete()) {
                    LOGGER.warning("Failed to delete: " + file);
                }
            }
        }
        
        if (!directory.delete()) {
            LOGGER.warning("Failed to delete directory: " + directory);
        }
    }
    
    /**
     * Extract error message for client-friendly output
     */
    private String extractErrorMessage(String errorMessage) {
        if (errorMessage != null && errorMessage.contains(":")) {
            String[] parts = errorMessage.split(":");
            if (parts.length > 1) {
                return parts[1].trim();
            }
        }
        return errorMessage;
    }
    
    /**
     * Get file extension from filename
     */
    private String getFileExtension(String fileName) {
        int lastDotPos = fileName.lastIndexOf(".");
        if (lastDotPos > 0) {
            return fileName.substring(lastDotPos + 1);
        }
        return "";
    }
    
    /**
     * Sanitize user input parameters to prevent SQL injection
     */
    private String sanitizeParam(String param) {
        if (param == null) {
            return "";
        }
        return param.trim().replace("'", "''");
    }
    
    /**
     * Close database resources safely
     */
    private void closeResources(ResultSet rs, PreparedStatement stmt, Connection conn) {
        try { if (rs != null) rs.close(); } catch (Exception e) { LOGGER.log(Level.WARNING, "Error closing ResultSet", e); }
        try { if (stmt != null) stmt.close(); } catch (Exception e) { LOGGER.log(Level.WARNING, "Error closing Statement", e); }
        try { if (conn != null) conn.close(); } catch (Exception e) { LOGGER.log(Level.WARNING, "Error closing Connection", e); }
    }

	/**
     * 데이터베이스 연결을 생성합니다.
     */
    private Connection getConnection(ServletRequest request) throws Exception {
		ServletContext sc = this.getServletContext();
		Context initContext = new InitialContext();
        DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));
        return ds.getConnection();
    }
}