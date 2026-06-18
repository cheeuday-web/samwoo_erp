package com.GroupWare.Cmn;

import java.io.File;
import java.io.IOException;
import java.io.PrintWriter;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.sql.CallableStatement;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.Statement;

import javax.naming.Context;
import javax.naming.InitialContext;
import javax.servlet.ServletContext;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.sql.DataSource;

import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;

import com.etc.FtpClientViewer;
import com.etc.OfficeToPdfConverter;
import com.etc.ResponseCode;
import com.etc.ZlibCompression;

import lombok.extern.log4j.Log4j2;

/**
 * 개선 사항:
 * 1. 파일명에서 SQL escape (' -> '') 하여 논리 파일명이 변형되던 문제 제거
 * 2. 파일명 책임 분리: originalFileName (원본) / safeFsFileName (파일시스템용)
 * 3. sanitizeFileName 제거 -> OS 금지 문자만 제거하는 toSafeFsName 적용 (콤마/작은따옴표 유지)
 * 4. Stored Procedure 호출 시 문자열 연결 대신 CallableStatement 사용 (SQL Injection 완화)
 * 5. badFileExtIsReturnBoolean -> isViewableExtension 이름 명확화
 * 6. decompress 이후 반환된 실제 파일명 재변형하지 않고 그대로 사용
 * 7. 예외 및 로그 메시지 개선
 * 8. FTP 재시도 로직 유지 + 예외 메시지 구체화
 * 9. Viewer URL 생성 로직 일관성 유지
 */
@Log4j2
@WebServlet("/com/GroupWare/Cmn/jvStoreFunction_TEA141_02_IUD")
public class jvStoreFunction_TEA141_02_IUD extends HttpServlet {

    private static final long serialVersionUID = 1L;

    private static final String UPLOAD_DIRECTORY = "c:/iPlusERP/download//";

    @Override
    public void service(ServletRequest request, ServletResponse response) throws ServletException, IOException {

        String VIEWER_URL_BASE = "https://scm.isamwoo.com/samwoo_erp/viewer/";

        Connection conn = null;
        CallableStatement cstmt = null;
        Statement stmtRead = null;
        ResultSet rs = null;

        String strMsg = "";
        String systemMsg = "";
        String strSuccess = "true";

        JSONObject returnObject = new JSONObject(); // 리턴
        try {

            HttpServletRequest req = (HttpServletRequest) request;
            ServletContext sc = this.getServletContext();

            Context initContext = new InitialContext();
            DataSource ds = (DataSource) initContext.lookup(sc.getInitParameter("jdbcRef"));

            conn = ds.getConnection();
            conn.setAutoCommit(false);

            request.setCharacterEncoding("UTF-8");

            /***********************
             * 1) 결재(기존) 프로시저 처리
             ***********************/
            if (request.getParameter("TEA141_02VO") != null) {
                String TEA141_02VO = request.getParameter("TEA141_02VO");
                JSONParser parser = new JSONParser();
                JSONObject jsonObject = (JSONObject) parser.parse(TEA141_02VO);

                // 순서 기반 호출 (SP 파라미터 순서 일치 가정)
                // 가능하면 프로시저 정의와 파라미터 순서 확인 필요
                String callSql = "{ CALL SP_WEB_STORE_FUNCTION_TEA141_02_IUD(?,?,?,?,?,?,?) }";
                cstmt = conn.prepareCall(callSql);
                cstmt.setString(1, getJsonString(jsonObject, "EABUS_NO"));
                cstmt.setString(2, getJsonString(jsonObject, "EA_EXE_ID"));
                cstmt.setString(3, getJsonString(jsonObject, "DOCU_CODE"));
                // VIEW_SEQ: 숫자일 경우 setInt, 아니면 setNull
                Object vsObj = jsonObject.get("VIEW_SEQ");
                if (vsObj == null || vsObj.toString().trim().isEmpty()) {
                    cstmt.setNull(4, java.sql.Types.INTEGER);
                } else {
                    try {
                        cstmt.setInt(4, Integer.parseInt(vsObj.toString().trim()));
                    } catch (NumberFormatException nf) {
                        // 숫자 변환 실패 시 0 또는 NULL 처리 (정책 선택)
                        cstmt.setNull(4, java.sql.Types.INTEGER);
                    }
                }
                cstmt.setString(5, getJsonString(jsonObject, "VIEW_FLAG"));
                cstmt.setString(6, getJsonString(jsonObject, "OPMAN_CODE"));
                cstmt.setString(7, getJsonString(jsonObject, "IUD"));

                log.debug("Executing SP_WEB_STORE_FUNCTION_TEA141_02_IUD with parameters.");
                cstmt.executeUpdate();
            }

            /***********************
             * 2) 뷰어 파일 처리 로직
             ***********************/
            if (request.getParameter("TEA141_02VO_VIEWER") != null) {
                String TEA141_02VO_VIEWER = request.getParameter("TEA141_02VO_VIEWER");

                JSONParser parser = new JSONParser();
                JSONObject jsonObject = (JSONObject) parser.parse(TEA141_02VO_VIEWER);

                // 원본 파일명 (escape 제거)
                String originalFileName = getJsonString(jsonObject, "FileName");
                // 파일시스템 안전 변환 (OS 금지 문자 제거만)
                String safeFsFileName = toSafeFsName(originalFileName);

                String fcode = getJsonString(jsonObject, "FileCode");
                String locationGubun = jsonObject.get("GubunCode") == null ? "01"
                        : jsonObject.get("GubunCode").toString().trim();
                
                // 확장자 처리: JSON의 FileExt가 없으면 파일명에서 추출
                String fileExt = jsonObject.get("FileExt") == null ? ""
                        : "." + jsonObject.get("FileExt").toString().trim();
                
                // FileExt가 비어있으면 원본 파일명에서 확장자 추출
                if (fileExt.isEmpty() || fileExt.equals(".")) {
                    int lastDot = safeFsFileName.lastIndexOf('.');
                    if (lastDot > 0 && lastDot < safeFsFileName.length() - 1) {
                        fileExt = safeFsFileName.substring(lastDot);
                    }
                }

                if (fcode.length() < 8) {
                    throw new RuntimeException("FileCode 형식이 올바르지 않습니다: " + fcode);
                }

                String year = fcode.substring(2, 6);
                String month = fcode.substring(6, 8);
                String filePath = determineFilePath(locationGubun) + year + month + "/";

                String savePath = UPLOAD_DIRECTORY + fcode;
                String zipDirectory = sc.getInitParameter("viewerRoute") + year + month + "\\";

                // FTP 다운로드 (재시도 3회)
                boolean isFileDownloaded = false;
                for (int retry = 0; retry < 3; retry++) {
                    try {
                        FtpClientViewer ftpClient = new FtpClientViewer();
                        ftpClient.login();
                        ftpClient.cd(filePath);
                        ftpClient.get(fcode, "", fcode); // fcode 기반으로 다운로드
                        ftpClient.logout();
                        isFileDownloaded = true;
                        break;
                    } catch (Exception ex) {
                        log.warn("FTP 다운로드 실패, 재시도 {} / 3 - {}", (retry + 1), ex.getMessage());
                        try {
                            Thread.sleep(1000);
                        } catch (InterruptedException ie) {
                            Thread.currentThread().interrupt();
                        }
                    }
                }
                if (!isFileDownloaded) {
                    throw new RuntimeException("FTP 파일 다운로드 실패: " + filePath + fcode);
                }

                // 뷰어 디렉터리 생성
                File viewFolder = new File(zipDirectory);
                if (!viewFolder.isDirectory() && !viewFolder.mkdirs()) {
                    throw new RuntimeException("뷰어 폴더 생성 실패: " + zipDirectory);
                }

                // 압축 해제 (decompressFile 내부에서 safeFsFileName + fileExt 등을 활용)
                // decompressFile 시 전달하는 파일명은 파일 시스템용 안전 이름 사용
                // 파일 중복 방지를 위해 fcode를 파일명에 포함
                String decompressedName;
                try {
                    // 원본 파일명에서 확장자 제거
                    String fileNameWithoutExt = safeFsFileName;
                    int lastDotIndex = fileNameWithoutExt.lastIndexOf('.');
                    if (lastDotIndex > 0) {
                        fileNameWithoutExt = fileNameWithoutExt.substring(0, lastDotIndex);
                    }
                    // 파일명_파일코드 형식으로 압축 해제
                    String uniqueFileName = fileNameWithoutExt + "_" + fcode;
                    
                    decompressedName = ZlibCompression.decompressFile(
                            savePath,
                            zipDirectory,
                            uniqueFileName,
                            fileExt
                    );
                } catch (Exception ex) {
                    log.error("압축 해제 실패: {}", savePath, ex);
                    throw new RuntimeException("압축 해제 실패: " + savePath);
                }

                if (decompressedName == null || decompressedName.isEmpty()) {
                    throw new RuntimeException("압축 해제 결과 파일명이 비었습니다.");
                }

                // decompress 결과명 그대로 사용 (추가 변형 금지)
                File downloadFile = new File(zipDirectory, decompressedName);
                waitForFileCreation(downloadFile, 30);

                // 확장자 판별
                boolean isViewable;
                boolean isArchiveFile;
                try {
                    isViewable = isViewableExtension(downloadFile);
                    isArchiveFile = isArchiveExtension(downloadFile);
                } catch (Exception ex) {
                    log.error("파일 확장자 확인 실패: {}", downloadFile.getAbsolutePath(), ex);
                    isViewable = false;
                    isArchiveFile = false;
                }

                // 압축파일 체크
                if (isArchiveFile) {
                    throw new RuntimeException("압축파일은 미리보기가 지원되지 않습니다. 다운로드 후 확인해주세요.");
                }

                // PDF 변환 및 Viewer URL 생성
                String viewerBase = VIEWER_URL_BASE + year + month + "/";
                String finalFileName = decompressedName;
                
                // Office 파일인 경우 PDF로 변환
                if (OfficeToPdfConverter.isSupportedFormat(decompressedName)) {
                    log.info("Office 파일 감지, PDF 변환 시작: {}", decompressedName);
                    
                    // Excel 파일은 최적화 변환 사용 (페이지 설정 자동 적용)
                    File pdfFile = null;
                    String lowerName = decompressedName.toLowerCase();
                    if (lowerName.endsWith(".xls") || lowerName.endsWith(".xlsx")) {
                        log.info("Excel 파일 감지 - 최적화 변환 사용");
                        pdfFile = OfficeToPdfConverter.convertExcelToPdfOptimized(downloadFile, zipDirectory);
                    } else {
                        pdfFile = OfficeToPdfConverter.convertToPdf(downloadFile, zipDirectory);
                    }
                    
                    if (pdfFile != null && pdfFile.exists()) {
                        finalFileName = pdfFile.getName();
                        log.info("PDF 변환 완료: {}", finalFileName);
                        
                        // PDF 변환 성공 시 원본 Office 파일 삭제 (용량 절약)
                        try {
                            if (downloadFile.delete()) {
                                log.info("원본 파일 삭제 완료: {}", downloadFile.getName());
                            } else {
                                log.warn("원본 파일 삭제 실패: {}", downloadFile.getName());
                            }
                        } catch (Exception delEx) {
                            log.error("원본 파일 삭제 중 예외 발생: {}", downloadFile.getName(), delEx);
                        }
                        
                        // PDF는 직접 브라우저에서 열림
                        isViewable = true;
                    } else {
                        log.warn("PDF 변환 실패, 원본 파일 사용: {}", decompressedName);
                        // 변환 실패 시 외부 뷰어 사용
                        if (!isViewable) {
                            viewerBase = "https://view.officeapps.live.com/op/view.aspx?src=" + viewerBase;
                        }
                    }
                } else if (!isViewable) {
                    // Office 변환 대상도 아니고 직접 뷰어도 안되는 파일
                    throw new RuntimeException("해당 파일 형식은 미리보기가 지원되지 않습니다. 다운로드 후 확인해주세요.");
                }

                // URL Encoding: 실제 파일 존재 이름 기준
                String encodedFileName = URLEncoder.encode(finalFileName, StandardCharsets.UTF_8.name())
                        .replace("+", "%20")
                        .replace("%2B", "+");

                returnObject.put("openGbn", "_blank");
                returnObject.put("viewerUrl", viewerBase + encodedFileName);
                returnObject.put("originalFileName", originalFileName);
                returnObject.put("storedFileName", finalFileName);
            }

            conn.commit();

        } catch (Exception e) {
            log.error("처리 중 오류", e);
            try {
                if (conn != null) conn.rollback();
            } catch (Exception exConn) {
                log.error("롤백 실패", exConn);
            }

            strSuccess = "false";
            systemMsg = e.toString();
            strMsg = systemMsg;

            if (systemMsg.contains("FileNotFoundException")) {
                strMsg = ResponseCode.SYSTEM_ERROR.getMessage() + strMsg;
            }

        } finally {
            try {
                if (rs != null) rs.close();
            } catch (Exception ignored) {}
            try {
                if (cstmt != null) cstmt.close();
            } catch (Exception ignored) {}
            try {
                if (stmtRead != null) stmtRead.close();
            } catch (Exception ignored) {}
            try {
                if (conn != null) conn.close();
            } catch (Exception ignored) {}
        }

        returnObject.put("success", strSuccess);
        returnObject.put("message", strMsg);

        response.setContentType("application/json; charset=UTF-8");
        try (PrintWriter out = response.getWriter()) {
            out.print(returnObject);
            out.flush();
        }
    }

    /**
     * 파일 생성 대기
     */
    private void waitForFileCreation(File file, int timeoutInSeconds) throws InterruptedException {
        int waited = 0;
        while (!file.exists() && waited < timeoutInSeconds) {
            Thread.sleep(1000);
            waited++;
        }
        if (!file.exists()) {
            throw new RuntimeException("파일 생성이 시간 내 완료되지 않음: " + file.getAbsolutePath());
        }
        if (file.length() == 0) {
            throw new RuntimeException("다운로드 파일이 0바이트입니다: " + file.getAbsolutePath());
        }
    }

    /**
     * 위치 구분코드에 따른 FTP 경로
     */
    private String determineFilePath(String locationGubun) {
        switch (locationGubun) {
            case "02":
                return "WF_FTP/Library/";
            case "03":
                return "WF_FTP/SaleDocu/";
            case "04":
                return "WF_FTP/BusiProcess/";
            case "05":
                return "WF_FTP/Itempicture/";
            case "06":
                return "WF_FTP/CustDocu/";
            default:
                return "WF_FTP/Docu/";
        }
    }

    /**
     * 파일시스템 안전 이름 변환 (필요 최소한만 제거)
     */
    private String toSafeFsName(String name) {
        if (name == null) return "";
        // 제어문자 제거
        String cleaned = name.replaceAll("[\\p{Cntrl}]", "");
        // Windows 금지 문자 제거 \ / : * ? " < > |
        cleaned = cleaned.replaceAll("[\\\\/:*?\"<>|]", "");
        // 선행/후행 공백 제거
        cleaned = cleaned.trim();
        // 너무 길면 축소 (예: 180자 제한)
        if (cleaned.length() > 180) {
            String ext = "";
            int dot = cleaned.lastIndexOf('.');
            if (dot > 0 && dot < cleaned.length() - 1) {
                ext = cleaned.substring(dot);
                cleaned = cleaned.substring(0, dot);
            }
            if (cleaned.length() > (180 - ext.length())) {
                cleaned = cleaned.substring(0, 180 - ext.length()) + ext;
            }
        }
        return cleaned;
    }

    /**
     * 뷰어로 직접 지원 가능한 확장자 판별
     */
    private boolean isViewableExtension(File downloadFile) {
        String fileName = downloadFile.getName();
        int idx = fileName.lastIndexOf(".");
        if (idx == -1 || idx == fileName.length() - 1) {
            return false;
        }
        String ext = fileName.substring(idx + 1).toLowerCase();
        String[] SUCCESS_EXTENSION = {"pdf", "txt", "html", "png", "jpg", "jpeg", "gif", "bmp"};
        for (String suc : SUCCESS_EXTENSION) {
            if (ext.equalsIgnoreCase(suc)) {
                return true;
            }
        }
        return false;
    }

    /**
     * 압축파일 확장자 판별
     */
    private boolean isArchiveExtension(File downloadFile) {
        String fileName = downloadFile.getName();
        int idx = fileName.lastIndexOf(".");
        if (idx == -1 || idx == fileName.length() - 1) {
            return false;
        }
        String ext = fileName.substring(idx + 1).toLowerCase();
        String[] ARCHIVE_EXTENSION = {"zip", "rar", "7z", "tar", "gz", "bz2", "alz", "egg", "iso"};
        for (String archive : ARCHIVE_EXTENSION) {
            if (ext.equalsIgnoreCase(archive)) {
                return true;
            }
        }
        return false;
    }

    /**
     * 브라우저 식별 (현재 사용 안하지만 기존 코드 유지)
     */
    @SuppressWarnings("unused")
    private String getBrowser(HttpServletRequest request) {
        String header = request.getHeader("User-Agent");
        if (header == null) return "Unknown";
        if (header.contains("Whale")) return "Whale";
        if (header.contains("Edg/")) return "Edge (Chromium)";
        if (header.contains("Edge/")) return "Edge (Legacy)";
        if (header.contains("Trident")) return "Internet Explorer (Trident)";
        if (header.contains("MSIE")) return "Internet Explorer";
        if (header.contains("OPR") || header.contains("Opera")) return "Opera";
        if (header.contains("Safari") && !header.contains("Chrome") && !header.contains("Edg/"))
            return "Safari";
        if (header.contains("Chrome") && !header.contains("Edg/") && !header.contains("Whale"))
            return "Chrome";
        return "Unknown";
    }

    private String getJsonString(JSONObject obj, String key) {
        if (obj == null) return "";
        Object v = obj.get(key);
        return v == null ? "" : v.toString().trim();
    }
}