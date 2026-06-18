package com.etc;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.apache.poi.poifs.crypt.*;
import org.apache.poi.poifs.filesystem.POIFSFileSystem;

import java.io.*;

public class ReadAndCreatePasswordProtectedExcel {

    public static void main(String[] args) {
        // Path to the existing Excel file
        File inputFile = new File("D:\\f1soft\\test.xlsx");
        // Password for the input Excel file
        String inputPassword = "userPassword";

        // Passwords for the new Excel file
        String newPassword = "newUserPassword";

        XSSFWorkbook workbook = null;

        try {
            // Load the existing Excel file with the password
            workbook = (XSSFWorkbook) WorkbookFactory.create(new FileInputStream(inputFile), inputPassword);

            // Add a new sheet to the workbook
            XSSFSheet newSheet = workbook.createSheet("NewSheet");

            // Create a row and put some cells in it.
            Row row = newSheet.createRow(0);
            Cell cell = row.createCell(0);
            cell.setCellValue("This is a new cell in the Excel file.");

            // Save the new workbook with password protection
            try (FileOutputStream fileOut = new FileOutputStream("D:\\f1soft\\NewPasswordProtectedExcel.xlsx")) {
                POIFSFileSystem fs = new POIFSFileSystem();
                EncryptionInfo info = new EncryptionInfo(EncryptionMode.standard);
                Encryptor enc = info.getEncryptor();
                enc.confirmPassword(newPassword);

                try (OutputStream os = enc.getDataStream(fs)) {
                    workbook.write(os);
                }

                fs.writeFilesystem(fileOut);
            }

            System.out.println("New Excel file created and password protected successfully.");

        } catch (Exception e) {
            System.err.println("Exception while trying to read or create the Excel file: " + e.getMessage());
        } finally {
            // Close the workbook
            if (workbook != null) {
                try {
                    workbook.close();
                } catch (IOException e) {
                    System.err.println("Exception while trying to close the Excel workbook: " + e.getMessage());
                }
            }
        }
    }
}