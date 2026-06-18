package com.etc;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.concurrent.TimeUnit;

import org.apache.poi.hssf.usermodel.HSSFWorkbook;
import org.apache.poi.ss.usermodel.PrintSetup;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

import lombok.extern.log4j.Log4j2;

/**
 * LibreOffice를 사용하여 Office 문서를 PDF로 변환하는 유틸리티
 * Apache POI를 활용한 Excel 최적화 기능 포함
 */
@Log4j2
public class OfficeToPdfConverter {

    // LibreOffice 실행 파일 경로 (환경에 맞게 수정)
    private static final String[] LIBREOFFICE_PATHS = {
        "C:\\Program Files\\LibreOffice\\program\\soffice.exe",
        "C:\\Program Files (x86)\\LibreOffice\\program\\soffice.exe",
        "/usr/bin/libreoffice",
        "/usr/local/bin/libreoffice"
    };

    private static String libreOfficePath = null;

    /**
     * LibreOffice 설치 경로 찾기
     */
    private static String findLibreOffice() {
        if (libreOfficePath != null) {
            return libreOfficePath;
        }

        log.info("LibreOffice 검색 시작...");
        for (String path : LIBREOFFICE_PATHS) {
            File file = new File(path);
            log.debug("경로 확인: {} - exists: {}, canExecute: {}", path, file.exists(), file.canExecute());
            if (file.exists()) {
                libreOfficePath = path;
                log.info("LibreOffice 발견: {}", path);
                return libreOfficePath;
            }
        }

        log.error("LibreOffice를 찾을 수 없습니다. 다음 경로를 확인하세요:");
        for (String path : LIBREOFFICE_PATHS) {
            log.error("  - {}", path);
        }
        return null;
    }

    /**
     * Office 파일을 PDF로 변환
     * 
     * @param sourceFile 원본 파일 (Word, Excel, PPT 등)
     * @param outputDir  PDF 출력 디렉토리
     * @param timeoutSeconds 변환 타임아웃 (초)
     * @return 변환된 PDF 파일 경로, 실패 시 null
     */
    public static File convertToPdf(File sourceFile, String outputDir, int timeoutSeconds) {
        
        if (!sourceFile.exists()) {
            log.error("원본 파일이 존재하지 않습니다: {}", sourceFile.getAbsolutePath());
            return null;
        }

        String libreOfficeExe = findLibreOffice();
        if (libreOfficeExe == null) {
            log.error("LibreOffice가 설치되지 않았습니다.");
            return null;
        }

        // 출력 디렉토리 생성
        File outDir = new File(outputDir);
        if (!outDir.exists() && !outDir.mkdirs()) {
            log.error("출력 디렉토리 생성 실패: {}", outputDir);
            return null;
        }
        
        // 경로 끝의 백슬래시/슬래시 제거 (Windows 명령줄 이스케이프 문제 방지)
        String cleanOutputDir = outputDir;
        if (cleanOutputDir.endsWith("\\") || cleanOutputDir.endsWith("/")) {
            cleanOutputDir = cleanOutputDir.substring(0, cleanOutputDir.length() - 1);
        }

        // 임시 디렉토리 사용 (영문 경로, 공백 없음)
        String tempDir = System.getProperty("java.io.tmpdir");
        String tempFileName = "libreoffice_temp_" + System.currentTimeMillis() + getFileExtension(sourceFile.getName());
        File tempFile = new File(tempDir, tempFileName);
        File tempPdfFile = new File(tempDir, tempFileName.replaceAll("\\.[^.]+$", ".pdf"));
        
        Process process = null;
        try {
            // 원본 파일을 임시 디렉토리로 복사
            java.nio.file.Files.copy(sourceFile.toPath(), tempFile.toPath(), 
                java.nio.file.StandardCopyOption.REPLACE_EXISTING);
            log.info("임시 파일 생성: {}", tempFile.getAbsolutePath());
            
            // LibreOffice 커맨드 구성 (파일 형식별 최적화)
            String fileName = sourceFile.getName().toLowerCase();
            String convertFormat = "pdf";
            
            // Excel 파일의 경우 전용 필터 사용 (더 나은 레이아웃)
            if (fileName.endsWith(".xls") || fileName.endsWith(".xlsx")) {
                // calc_pdf_Export: Excel 전용 PDF 필터
                // 옵션 형식: pdf:calc_pdf_Export:FilterData
                // Quality=90 (이미지 품질 90%), MaxImageResolution=300dpi
                convertFormat = "pdf:calc_pdf_Export";
                log.info("Excel 파일 감지 - calc_pdf_Export 필터 사용");
            }
            
            String[] command = {
                libreOfficeExe,
                "--headless",
                "--convert-to", convertFormat,
                "--outdir", tempDir,
                tempFile.getAbsolutePath()
            };

            log.info("=== PDF 변환 시작 ===");
            log.info("원본 파일: {}", sourceFile.getAbsolutePath());
            log.info("원본 파일 크기: {} KB", sourceFile.length() / 1024);
            log.info("임시 파일: {}", tempFile.getAbsolutePath());
            log.info("임시 출력 디렉토리: {}", tempDir);
            log.info("LibreOffice: {}", libreOfficeExe);
            
            // 명령어 디버그 출력
            StringBuilder cmdDebug = new StringBuilder();
            for (int i = 0; i < command.length; i++) {
                if (i > 0) cmdDebug.append(" ");
                if (command[i].contains(" ")) {
                    cmdDebug.append("\"").append(command[i]).append("\"");
                } else {
                    cmdDebug.append(command[i]);
                }
            }
            log.info("명령어: {}", cmdDebug.toString());

            ProcessBuilder pb = new ProcessBuilder(command);
            pb.redirectErrorStream(false);
            
            long startTime = System.currentTimeMillis();
            process = pb.start();
            log.info("LibreOffice 프로세스 시작됨");

            // 스트림을 미리 가져와서 final로 만듦 (람다에서 사용하기 위해)
            final BufferedReader stdOutReader = new BufferedReader(new InputStreamReader(process.getInputStream(), "UTF-8"));
            final BufferedReader stdErrReader = new BufferedReader(new InputStreamReader(process.getErrorStream(), "UTF-8"));

            // 프로세스 표준 출력 읽기 (비동기)
            StringBuilder output = new StringBuilder();
            StringBuilder errorOutput = new StringBuilder();
            
            Thread outputReader = new Thread(() -> {
                try {
                    String line;
                    while ((line = stdOutReader.readLine()) != null) {
                        output.append(line).append("\n");
                        log.info("LibreOffice 출력: {}", line);
                    }
                } catch (IOException e) {
                    log.error("출력 스트림 읽기 오류", e);
                } finally {
                    try {
                        stdOutReader.close();
                    } catch (IOException e) {
                        // ignore
                    }
                }
            });
            
            Thread errorReader = new Thread(() -> {
                try {
                    String line;
                    while ((line = stdErrReader.readLine()) != null) {
                        errorOutput.append(line).append("\n");
                        log.error("LibreOffice 에러: {}", line);
                    }
                } catch (IOException e) {
                    log.error("에러 스트림 읽기 오류", e);
                } finally {
                    try {
                        stdErrReader.close();
                    } catch (IOException e) {
                        // ignore
                    }
                }
            });
            
            outputReader.start();
            errorReader.start();

            // 타임아웃 대기
            log.info("LibreOffice 프로세스 대기 중... (최대 {}초)", timeoutSeconds);
            boolean finished = process.waitFor(timeoutSeconds, TimeUnit.SECONDS);
            
            // 스트림 리더 스레드 종료 대기
            outputReader.join(2000);
            errorReader.join(2000);
            
            long elapsedTime = System.currentTimeMillis() - startTime;
            log.info("변환 소요 시간: {}ms", elapsedTime);
            
            if (!finished) {
                log.error("❌ PDF 변환 타임아웃 ({}초 초과)", timeoutSeconds);
                log.error("표준 출력:\n{}", output.toString());
                log.error("에러 출력:\n{}", errorOutput.toString());
                process.destroyForcibly();
                process.waitFor(5, TimeUnit.SECONDS); // 종료 대기
                return null;
            }

            int exitCode = process.exitValue();
            log.info("LibreOffice 종료 코드: {}", exitCode);
            
            if (exitCode != 0) {
                log.error("❌ PDF 변환 실패. Exit Code: {}", exitCode);
                log.error("표준 출력:\n{}", output.toString());
                log.error("에러 출력:\n{}", errorOutput.toString());
                return null;
            }
            
            if (output.length() > 0) {
                log.info("LibreOffice 최종 출력:\n{}", output.toString());
            }
            if (errorOutput.length() > 0) {
                log.warn("LibreOffice 경고:\n{}", errorOutput.toString());
            }

            // 임시 PDF 파일 확인 및 원래 디렉토리로 이동
            if (tempPdfFile.exists()) {
                log.info("임시 PDF 생성 확인: {} ({}KB)", tempPdfFile.getName(), tempPdfFile.length() / 1024);
                
                // 최종 PDF 파일 경로
                String pdfFileName = getOutputPdfName(sourceFile.getName());
                File finalPdfFile = new File(cleanOutputDir, pdfFileName);
                
                // 임시 PDF를 최종 위치로 이동
                java.nio.file.Files.move(tempPdfFile.toPath(), finalPdfFile.toPath(), 
                    java.nio.file.StandardCopyOption.REPLACE_EXISTING);
                
                log.info("✅ PDF 변환 성공: {} ({}KB)", finalPdfFile.getName(), finalPdfFile.length() / 1024);
                
                // 임시 파일 정리
                if (tempFile.exists()) {
                    tempFile.delete();
                }
                
                return finalPdfFile;
            } else {
                log.error("❌ 임시 PDF 파일이 생성되지 않았습니다: {}", tempPdfFile.getAbsolutePath());
                log.error("임시 디렉토리 파일 목록:");
                File tmpDirFile = new File(tempDir);
                File[] files = tmpDirFile.listFiles();
                if (files != null) {
                    for (File f : files) {
                        if (f.getName().startsWith("libreoffice_temp_")) {
                            log.error("  - {}", f.getName());
                        }
                    }
                } else {
                    log.error("  (디렉토리 읽기 실패)");
                }
                
                // 임시 파일 정리
                if (tempFile.exists()) {
                    tempFile.delete();
                }
                
                return null;
            }

        } catch (IOException e) {
            log.error("❌ PDF 변환 중 IO 오류 발생: {}", e.getMessage(), e);
            // 임시 파일 정리
            if (tempFile.exists()) {
                tempFile.delete();
            }
            return null;
        } catch (InterruptedException e) {
            log.error("❌ PDF 변환 중 인터럽트 발생: {}", e.getMessage(), e);
            Thread.currentThread().interrupt();
            // 임시 파일 정리
            if (tempFile.exists()) {
                tempFile.delete();
            }
            return null;
        } catch (Exception e) {
            log.error("❌ PDF 변환 중 예상치 못한 오류 발생: {}", e.getMessage(), e);
            // 임시 파일 정리
            if (tempFile.exists()) {
                tempFile.delete();
            }
            return null;
        } finally {
            if (process != null && process.isAlive()) {
                log.warn("프로세스가 아직 실행 중입니다. 강제 종료합니다.");
                process.destroyForcibly();
                try {
                    process.waitFor(5, TimeUnit.SECONDS);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
            }
        }
    }

    /**
     * 원본 파일명에서 PDF 파일명 생성
     */
    private static String getOutputPdfName(String originalName) {
        int lastDotIndex = originalName.lastIndexOf('.');
        if (lastDotIndex > 0) {
            return originalName.substring(0, lastDotIndex) + ".pdf";
        }
        return originalName + ".pdf";
    }
    
    /**
     * 파일 확장자 추출
     */
    private static String getFileExtension(String fileName) {
        int lastDotIndex = fileName.lastIndexOf('.');
        if (lastDotIndex > 0 && lastDotIndex < fileName.length() - 1) {
            return fileName.substring(lastDotIndex);
        }
        return "";
    }

    /**
     * 기본 타임아웃(60초)으로 PDF 변환
     */
    public static File convertToPdf(File sourceFile, String outputDir) {
        return convertToPdf(sourceFile, outputDir, 60);
    }

    /**
     * 지원되는 Office 파일 확장자인지 확인
     */
    public static boolean isSupportedFormat(String fileName) {
        if (fileName == null) {
            return false;
        }
        String lowerName = fileName.toLowerCase();
        return lowerName.endsWith(".doc") || 
               lowerName.endsWith(".docx") ||
               lowerName.endsWith(".xls") || 
               lowerName.endsWith(".xlsx") ||
               lowerName.endsWith(".ppt") || 
               lowerName.endsWith(".pptx") ||
               lowerName.endsWith(".odt") || 
               lowerName.endsWith(".ods") ||
               lowerName.endsWith(".odp") ||
               lowerName.endsWith(".hwp");  // LibreOffice 7.0+ 한글 지원
    }
    
    /**
     * Excel 파일 여부 확인
     */
    private static boolean isExcelFile(String fileName) {
        if (fileName == null) return false;
        String lower = fileName.toLowerCase();
        return lower.endsWith(".xls") || lower.endsWith(".xlsx");
    }
    
    /**
     * Excel 파일 PDF 변환 최적화 (페이지 설정 적용)
     * Apache POI를 사용하여 Excel 파일의 인쇄 설정을 최적화한 후 PDF로 변환
     * 
     * @param sourceFile 원본 Excel 파일
     * @param outputDir PDF 출력 디렉토리
     * @return 변환된 PDF 파일, 실패 시 null
     */
    public static File convertExcelToPdfOptimized(File sourceFile, String outputDir) {
        if (!isExcelFile(sourceFile.getName())) {
            log.warn("Excel 파일이 아닙니다: {}", sourceFile.getName());
            return convertToPdf(sourceFile, outputDir);
        }
        
        File optimizedFile = null;
        try {
            // Excel 파일 최적화
            optimizedFile = optimizeExcelForPdf(sourceFile);
            if (optimizedFile != null) {
                log.info("Excel 최적화 완료, PDF 변환 시작");
                File pdfFile = convertToPdf(optimizedFile, outputDir);
                return pdfFile;
            } else {
                log.warn("Excel 최적화 실패, 원본으로 변환 시도");
                return convertToPdf(sourceFile, outputDir);
            }
        } catch (Exception e) {
            log.error("Excel 최적화 중 오류: {}", e.getMessage(), e);
            return convertToPdf(sourceFile, outputDir);
        } finally {
            // 임시 최적화 파일 삭제
            if (optimizedFile != null && optimizedFile.exists() && !optimizedFile.equals(sourceFile)) {
                try {
                    optimizedFile.delete();
                    log.debug("최적화 임시 파일 삭제: {}", optimizedFile.getName());
                } catch (Exception e) {
                    log.warn("임시 파일 삭제 실패: {}", e.getMessage());
                }
            }
        }
    }
    
    /**
     * Excel 파일을 PDF 변환에 최적화
     * - 모든 시트에 인쇄 영역 설정
     * - A4 용지 크기 설정
     * - 적절한 여백 설정
     * - 페이지에 맞추기 설정
     * - 자동 페이지 나누기 분석 및 적용
     */
    private static File optimizeExcelForPdf(File excelFile) {
        try {
            log.info("Excel 최적화 시작: {}", excelFile.getName());
            
            // Excel 파일 읽기
            Workbook workbook = null;
            String fileName = excelFile.getName().toLowerCase();
            
            if (fileName.endsWith(".xlsx")) {
                workbook = new XSSFWorkbook(excelFile);
            } else if (fileName.endsWith(".xls")) {
                workbook = new HSSFWorkbook(excelFile.toPath().toUri().toURL().openStream());
            } else {
                return null;
            }
            
            // 모든 시트에 대해 인쇄 설정 적용
            int sheetCount = workbook.getNumberOfSheets();
            log.info("시트 개수: {}", sheetCount);
            
            for (int i = 0; i < sheetCount; i++) {
                Sheet sheet = workbook.getSheetAt(i);
                log.debug("시트 처리 중: {} ({})", sheet.getSheetName(), i + 1);
                
                // 실제 데이터 범위 확인
                int lastRowNum = sheet.getLastRowNum();
                int firstRowNum = sheet.getFirstRowNum();
                int dataRowCount = lastRowNum - firstRowNum + 1;
                
                log.debug("  - 데이터 행 범위: {} ~ {} (총 {}행)", firstRowNum, lastRowNum, dataRowCount);
                
                // 인쇄 설정
                PrintSetup printSetup = sheet.getPrintSetup();
                
                // A4 용지 크기
                printSetup.setPaperSize(PrintSetup.A4_PAPERSIZE);
                
                // 가로 방향 (일반적으로 Excel은 가로가 더 적합)
                printSetup.setLandscape(true);
                
                // 여백 설정 (인치 단위) - 적당히 작게
                sheet.setMargin(Sheet.TopMargin, 0.4);
                sheet.setMargin(Sheet.BottomMargin, 0.4);
                sheet.setMargin(Sheet.LeftMargin, 0.3);
                sheet.setMargin(Sheet.RightMargin, 0.3);
                
                // 행 높이 기반 자동 페이지 나누기 체크
                checkAndApplyPageBreaks(sheet, dataRowCount);
                
                // 페이지에 맞추기 설정
                sheet.setFitToPage(true);
                printSetup.setFitWidth((short) 1);  // 폭을 1페이지에 맞춤
                printSetup.setFitHeight((short) 0); // 높이는 자동 (잘리면 다음 페이지로)
                
                // 중앙 정렬
                sheet.setHorizontallyCenter(true);
                
                log.debug("  - 용지: A4 가로, 여백: 0.3-0.4인치, 페이지맞춤: ON");
            }
            
            // 최적화된 파일 저장
            String tempDir = System.getProperty("java.io.tmpdir");
            File optimizedFile = new File(tempDir, "optimized_" + System.currentTimeMillis() + getFileExtension(excelFile.getName()));
            
            try (FileOutputStream fos = new FileOutputStream(optimizedFile)) {
                workbook.write(fos);
                log.info("Excel 최적화 완료: {} → {} ({}KB)", 
                    excelFile.getName(), 
                    optimizedFile.getName(),
                    optimizedFile.length() / 1024);
            }
            
            workbook.close();
            return optimizedFile;
            
        } catch (Exception e) {
            log.error("Excel 최적화 실패: {}", e.getMessage(), e);
            return null;
        }
    }
    
    /**
     * 행 높이를 분석하여 자동으로 페이지 나누기 적용
     * A4 가로 용지에 들어갈 수 있는 높이를 계산하여 적절한 위치에 페이지 구분선 추가
     */
    private static void checkAndApplyPageBreaks(Sheet sheet, int dataRowCount) {
        try {
            if (dataRowCount <= 0) {
                return;
            }
            
            // A4 가로 용지 기준 (여백 제외)
            // A4 가로: 297mm (높이), 여백(상하 0.4인치 = 약 20mm) 제외 = 약 257mm
            // 기본 행 높이: 약 15 포인트 = 약 5.29mm
            // 예상 가능 행 수: 257mm / 5.29mm ≈ 48행 정도
            
            final double PAGE_HEIGHT_MM = 257.0; // A4 가로 여백 제외 높이 (mm)
            final double POINT_TO_MM = 0.352778; // 1포인트 = 0.352778mm
            
            double currentPageHeight = 0.0;
            int pageBreakCount = 0;
            int lastRowNum = sheet.getLastRowNum();
            
            for (int rowIdx = sheet.getFirstRowNum(); rowIdx <= lastRowNum; rowIdx++) {
                org.apache.poi.ss.usermodel.Row row = sheet.getRow(rowIdx);
                
                // 행 높이 가져오기 (포인트 단위)
                double rowHeightPoints;
                if (row != null && row.getHeight() > 0) {
                    rowHeightPoints = row.getHeightInPoints();
                } else {
                    // 기본 행 높이 사용
                    rowHeightPoints = sheet.getDefaultRowHeightInPoints();
                }
                
                // mm 단위로 변환
                double rowHeightMm = rowHeightPoints * POINT_TO_MM;
                
                // 현재 페이지 높이에 추가
                currentPageHeight += rowHeightMm;
                
                // 페이지 높이 초과 시 페이지 나누기 추가
                if (currentPageHeight > PAGE_HEIGHT_MM && rowIdx < lastRowNum) {
                    sheet.setRowBreak(rowIdx);
                    pageBreakCount++;
                    currentPageHeight = 0.0; // 새 페이지 시작
                    log.debug("    → 페이지 나누기 추가: {}행 (누적 높이 {}mm 초과)", rowIdx + 1, PAGE_HEIGHT_MM);
                }
            }
            
            if (pageBreakCount > 0) {
                log.info("  ✂️ 자동 페이지 나누기 {}개 적용 (예상 페이지: {}페이지)", 
                    pageBreakCount, pageBreakCount + 1);
            } else {
                log.debug("  - 단일 페이지로 출력 가능 (페이지 나누기 불필요)");
            }
            
        } catch (Exception e) {
            log.warn("페이지 나누기 분석 중 오류 (무시하고 계속): {}", e.getMessage());
        }
    }
}
