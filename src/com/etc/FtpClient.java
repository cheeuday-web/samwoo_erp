package com.etc;

import lombok.extern.log4j.Log4j2;
import org.apache.commons.net.ftp.FTP;
import org.apache.commons.net.ftp.FTPClient;
import org.apache.commons.net.ftp.FTPReply;

import java.io.*;
import java.util.*;

@Log4j2
public class FtpClient {

    private final String serverHost;
    private final int    serverPort;
    private final String username;
    private final String password;
    private final String baseRoot;
    private final boolean allowOverwrite; // 새로 추가

    private static final Map<Gubun, String> GUBUN_DIR = new EnumMap<>(Gubun.class);
    static {
        GUBUN_DIR.put(Gubun.DOC,  "Docu");
        GUBUN_DIR.put(Gubun.LIB,  "Library");
        GUBUN_DIR.put(Gubun.SALE, "SaleDocu");
        GUBUN_DIR.put(Gubun.PROC, "BusiProcess");
        GUBUN_DIR.put(Gubun.ITEM, "Itempicture");
        GUBUN_DIR.put(Gubun.CUST, "CustDocu");
    }

    public enum Gubun {
        DOC("01"), LIB("02"), SALE("03"), PROC("04"), ITEM("05"), CUST("06");
        private final String code;
        Gubun(String code) { this.code = code; }
        public static Gubun fromCode(String c){
            for (Gubun g : values()) if (g.code.equals(c)) return g;
            throw new IllegalArgumentException("Unknown gubun code: " + c);
        }
    }

    public static class UploadResult {
        private final boolean success;
        private final String  remoteDirectory;
        private final String  remoteFileName;
        private final long    uploadedBytes;
        private final long    elapsedMillis;
        private final String  message;

        public UploadResult(boolean success,
                            String remoteDirectory,
                            String remoteFileName,
                            long uploadedBytes,
                            long elapsedMillis,
                            String message) {
            this.success = success;
            this.remoteDirectory = remoteDirectory;
            this.remoteFileName = remoteFileName;
            this.uploadedBytes = uploadedBytes;
            this.elapsedMillis = elapsedMillis;
            this.message = message;
        }
        public boolean isSuccess() { return success; }
        public String getRemoteDirectory() { return remoteDirectory; }
        public String getRemoteFileName() { return remoteFileName; }
        public long getUploadedBytes() { return uploadedBytes; }
        public long getElapsedMillis() { return elapsedMillis; }
        public String getMessage() { return message; }

        @Override
        public String toString() {
            return "UploadResult{" +
                    "success=" + success +
                    ", remoteDirectory='" + remoteDirectory + '\'' + 
                    ", remoteFileName='" + remoteFileName + '\'' +
                    ", uploadedBytes=" + uploadedBytes +
                    ", elapsedMillis=" + elapsedMillis +
                    ", message='" + message + '\'' +
                    '}';
        }
    }

    // 기존 생성자들 (allowOverwrite = false 디폴트)
    public FtpClient(String serverHost, int serverPort, String username, String password, String baseRoot) {
        this(serverHost, serverPort, username, password, baseRoot, true);
    }

    public FtpClient() {
        this("localhost", 21, "ftpUser", "f1soft@611", "WF_FTP", true); 
//        this("192.168.0.252", 221, "ftpUserWeb", "f1soft@611", "WF_FTP", true);
    }

    // 새로운 생성자 (덮어쓰기 옵션 포함)
    public FtpClient(String serverHost, int serverPort, String username, String password, String baseRoot, boolean allowOverwrite) {
        this.serverHost = Objects.requireNonNull(serverHost, "serverHost");
        this.serverPort = serverPort;
        this.username   = Objects.requireNonNull(username, "username");
        this.password   = Objects.requireNonNull(password, "password");
        this.baseRoot   = (baseRoot == null ? "" : trimSlashes(baseRoot));
        this.allowOverwrite = allowOverwrite;
    }

    private String trimSlashes(String s){
        return s.replace('\\','/').replaceAll("^/+","").replaceAll("/+$","");
    }

    // 기존 upload 메서드 (기존 호출 코드에 영향 없음)
    public UploadResult upload(File localFile, String originalTargetFileName, String gubunCode) {
        return upload(localFile, originalTargetFileName, gubunCode, this.allowOverwrite);
    }

    // 오버로드된 upload 메서드 (덮어쓰기 옵션 포함)
    public UploadResult upload(File localFile, String originalTargetFileName, String gubunCode, boolean overwrite) {
        long start = System.currentTimeMillis();
        log.info("[FTP-UPLOAD] Start local='{}' target='{}' gubun='{}' overwrite='{}'", 
                localFile, originalTargetFileName, gubunCode, overwrite);

        if (localFile == null || !localFile.isFile() || !localFile.canRead()) {
            log.warn("[FTP-UPLOAD] Invalid local file");
            return new UploadResult(false, null, null, 0, 0, "Local file invalid or unreadable");
        }
        if (isBlank(originalTargetFileName)) {
            log.warn("[FTP-UPLOAD] Blank target file name");
            return new UploadResult(false, null, null, 0, 0, "Target file name is blank");
        }
        try {
            sanitizeFileName(originalTargetFileName);
        } catch (IllegalArgumentException e) {
            log.warn("[FTP-UPLOAD] sanitizeFileName reject: {}", e.getMessage());
            return new UploadResult(false, null, null, 0, 0, e.getMessage());
        }

        Gubun gubun;
        try {
            gubun = Gubun.fromCode(gubunCode);
        } catch (Exception e) {
            log.warn("[FTP-UPLOAD] Invalid gubun '{}': {}", gubunCode, e.getMessage());
            return new UploadResult(false, null, null, 0, 0, e.getMessage());
        }

        FTPClient ftp = new FTPClient();
        ftp.setControlEncoding("UTF-8");
        ftp.setDefaultTimeout(10_000);

        long transferred = 0;
//        String yearMonth = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMM"));
        String yearMonth = originalTargetFileName.trim().substring(2,8);
        String remoteDir = buildRemotePath(baseRoot, GUBUN_DIR.get(gubun), yearMonth);
        String remoteFileName = originalTargetFileName.trim();

        log.debug("[FTP-UPLOAD] remoteDir='{}' initial remoteFileName='{}'", remoteDir, remoteFileName);

        try {
            ftp.connect(serverHost, serverPort);
            int reply = ftp.getReplyCode();
            log.debug("[FTP-UPLOAD] connect reply={} msg='{}'", reply, ftp.getReplyString());
            if (!FTPReply.isPositiveCompletion(reply)) {
                safeDisconnect(ftp);
                return new UploadResult(false, null, null, 0,
                        System.currentTimeMillis() - start,
                        "FTP connect failed: " + ftp.getReplyString());
            }
            if (!ftp.login(username, password)) {
                log.error("[FTP-UPLOAD] login failed: {}", ftp.getReplyString()); 
                return new UploadResult(false, null, null, 0,
                        System.currentTimeMillis() - start,
                        "FTP login failed");
            }

            ftp.setSoTimeout(10_000);
            ftp.setDataTimeout(30_000);
            ftp.enterLocalPassiveMode();
            ftp.setFileType(FTP.BINARY_FILE_TYPE);

            // 디렉터리 생성 및 이동
            ensureDirectories(ftp, remoteDir);
            String pwdAfterEnsure = ftp.printWorkingDirectory();
            log.debug("[FTP-UPLOAD] After ensureDirectories PWD='{}'", pwdAfterEnsure);

            // 덮어쓰기 옵션에 따라 파일명 처리
            if (overwrite) {
                log.debug("[FTP-UPLOAD] Overwrite mode - using original filename: '{}'", remoteFileName);
            } else {
                remoteFileName = uniqueRemoteNameInCurrentDir(ftp, remoteFileName);
                log.debug("[FTP-UPLOAD] Non-overwrite mode - final remoteFileName='{}'", remoteFileName);
            }

            // 안전 재확인(선택)
            if (!ftp.printWorkingDirectory().endsWith(yearMonth)) {
                log.warn("[FTP-UPLOAD] Unexpected PWD before upload: {}", ftp.printWorkingDirectory());
            }

            try (InputStream in = new BufferedInputStream(new FileInputStream(localFile))) {
                boolean ok = ftp.storeFile(remoteFileName, in);
                transferred = localFile.length();
                if (!ok) {
                    log.error("[FTP-UPLOAD] storeFile failed code={} msg={}",
                            ftp.getReplyCode(), ftp.getReplyString());
                    return new UploadResult(false, remoteDir, remoteFileName, transferred,
                            System.currentTimeMillis() - start,
                            "storeFile failed: " + ftp.getReplyString());
                }
            }

            long elapsed = System.currentTimeMillis() - start;
            log.info("[FTP-UPLOAD] SUCCESS dir='{}' file='{}' bytes={} elapsed={}ms",
                    remoteDir, remoteFileName, transferred, elapsed);
            return new UploadResult(true, remoteDir, remoteFileName, transferred,
                    elapsed, "SUCCESS");

        } catch (IOException e) {
            long elapsed = System.currentTimeMillis() - start;
            log.error("[FTP-UPLOAD] IOException elapsed={}ms dir='{}' file='{}' : {}",
                    elapsed, remoteDir, remoteFileName, e.toString(), e);
            return new UploadResult(false, remoteDir, remoteFileName, transferred,
                    elapsed, "IOException: " + e.getMessage());
        } finally {
            safeDisconnect(ftp);
        }
    }

    private void safeDisconnect(FTPClient ftp) {
        if (ftp != null && ftp.isConnected()) {
            try { ftp.logout(); } catch (IOException ignore) {}
            try { ftp.disconnect(); } catch (IOException ignore) {}
        }
    }

    private String buildRemotePath(String... parts){
        StringBuilder sb = new StringBuilder();
        for (String p : parts) {
            if (p == null) continue;
            String c = p.trim();
            if (c.isEmpty()) continue;
            c = c.replace('\\','/').replaceAll("^/+","").replaceAll("/+$","");
            if (c.isEmpty()) continue;
            if (sb.length() > 0) sb.append('/');
            sb.append(c);
        }
        return sb.toString();
    }

    /**
     * 한 세그먼트씩 이동/생성. 마지막 세그먼트에 도달하면 거기에 머뭄.
     */
    private void ensureDirectories(FTPClient ftp, String fullPath) throws IOException {
        String[] segments = fullPath.split("/");
        for (String seg : segments) {
            if (seg == null || seg.trim().isEmpty()) continue;
            String clean = seg.trim();
            if (!ftp.changeWorkingDirectory(clean)) {
                if (!ftp.makeDirectory(clean)) {
                    throw new IOException("Failed to create directory segment: " + clean +
                            " reply: " + ftp.getReplyCode() + " " + ftp.getReplyString());
                }
                if (!ftp.changeWorkingDirectory(clean)) {
                    throw new IOException("Failed to chdir to: " + clean +
                            " reply: " + ftp.getReplyCode() + " " + ftp.getReplyString());
                }
            }
        }
    }

    /**
     * 이미 목표 디렉터리에 들어온 상태에서 파일명 중복 처리.
     */
    private String uniqueRemoteNameInCurrentDir(FTPClient ftp, String fileName) throws IOException {
        String[] existing = ftp.listNames();
        Set<String> names = new HashSet<>();
        if (existing != null) names.addAll(Arrays.asList(existing));

        String base = fileName;
        String ext = "";
        int dot = fileName.lastIndexOf('.');
        if (dot > 0 && dot < fileName.length()-1) {
            base = fileName.substring(0,dot);
            ext  = fileName.substring(dot);
        }
        String candidate = fileName;
        int counter = 0;
        while (names.contains(candidate) && counter < 500) {
            counter++;
            candidate = base + "_" + counter + ext;
        }
        if (counter >= 500) {
            candidate = base + "_" + UUID.randomUUID() + ext;
        }
        if (!candidate.equals(fileName)) {
            log.debug("[FTP-UPLOAD] Duplicate resolved '{}' -> '{}'", fileName, candidate);
        }
        return candidate;
    }

    private static boolean isBlank(String s){
        if (s == null) return true;
        for (int i=0;i<s.length();i++){
            if (!Character.isWhitespace(s.charAt(i))) return false;
        }
        return true;
    }

    private void sanitizeFileName(String name){
        if (name == null) throw new IllegalArgumentException("File name null");
        if (name.contains("..") || name.contains("/") || name.contains("\\"))
            throw new IllegalArgumentException("Invalid file name (path traversal): " + name);
        if (isBlank(name)) throw new IllegalArgumentException("File name blank");
    }
}