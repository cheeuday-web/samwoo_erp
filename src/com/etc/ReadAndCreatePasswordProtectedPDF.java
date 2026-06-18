package com.etc;
import java.io.File;
import java.io.IOException;

import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.pdmodel.PDPageContentStream;
import org.apache.pdfbox.pdmodel.encryption.AccessPermission;
import org.apache.pdfbox.pdmodel.encryption.StandardProtectionPolicy;
import org.apache.pdfbox.pdmodel.font.PDType1Font;

public class ReadAndCreatePasswordProtectedPDF {

    public static void main(String[] args) {
        // Path to the existing password-protected PDF file
        File inputFile = new File("D:\\f1soft\\test.pdf");
        // Password for the input PDF file
        String inputPassword = "userPassword";

        // Passwords for the new PDF file
        String newOwnerPassword = "newOwnerPassword";
        String newUserPassword = "newUserPassword";

        PDDocument document = null;

        try {
            // Load the existing PDF file with the password
            document = PDDocument.load(inputFile, inputPassword);

            // Check if the document is encrypted
            if (document.isEncrypted()) {
                System.out.println("The input PDF file is encrypted.");
            }

            // Add a new page to the document
            PDPage newPage = new PDPage();
            document.addPage(newPage);

            // Create content stream to add content to the new page
            PDPageContentStream contentStream = new PDPageContentStream(document, newPage);
            contentStream.beginText();
            contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
            contentStream.newLineAtOffset(100, 700);
            contentStream.showText("This is a new page in the PDF.");
            contentStream.endText();
            contentStream.close();

            // Define new password protection
            AccessPermission accessPermission = new AccessPermission();
            StandardProtectionPolicy protectionPolicy = new StandardProtectionPolicy(newOwnerPassword, newUserPassword, accessPermission);
            protectionPolicy.setEncryptionKeyLength(128);
            protectionPolicy.setPermissions(accessPermission);

            // Protect the document with the new passwords
            document.protect(protectionPolicy);

            // Save the new PDF document
            document.save("D:\\f1soft\\NewPasswordProtectedPDF.pdf");
            System.out.println("New PDF created and password protected successfully.");

        } catch (IOException e) {
            System.err.println("Exception while trying to read or create the PDF: " + e.getMessage());
        } finally {
            // Close the document
            if (document != null) {
                try {
                    document.close();
                } catch (IOException e) {
                    System.err.println("Exception while trying to close the PDF document: " + e.getMessage());
                }
            }
        }
    }
}