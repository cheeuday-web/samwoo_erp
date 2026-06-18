package com.etc;

import java.util.zip.*;
import java.io.*;

/**
 * Example program to demonstrate how to use zlib compression with Java.
 * Inspired by http://stackoverflow.com/q/6173920/600500.
 */
public class ZlibCompression {

	/**
	 * Compresses a file with zlib compression.
	 */
	public static void compressFile(String uploadFile, String dFileName) throws IOException {
		File file = new File(uploadFile);		
		try (InputStream in = new FileInputStream(file);
			 OutputStream out = new DeflaterOutputStream(new FileOutputStream(dFileName))) {
			shovelInToOut(in, out);
		}
	}

	/**
	 * Decompresses a zlib compressed file.
	 * 
	 * @return
	 */
	public static String decompressFile(String zipFileName, String directory, String fileName, String fileExt) throws IOException {
		File zipFile = new File(zipFileName);
		if (!zipFile.exists() || zipFile.length() <= 0) {
			throw new IOException("Compressed source file is missing or empty: " + zipFileName);
		}

		File outputFile = new File(directory + fileName + fileExt);
		long writtenBytes;
		try (InputStream in = new InflaterInputStream(new FileInputStream(zipFile));
			 OutputStream out = new FileOutputStream(outputFile)) {
			writtenBytes = shovelInToOut(in, out);
		}

		if (writtenBytes <= 0) {
			if (outputFile.exists() && outputFile.length() == 0) {
				outputFile.delete();
			}
			throw new IOException("Decompressed output is empty: " + outputFile.getPath());
		}
		return fileName + fileExt;
	}
	
	/**
	 * moveToFile a file just move directory
	 * 
	 * @return
	 */
	public static void moveToFile(String uploadFile, String dFileName) throws IOException {
		File file = new File(uploadFile);		
		InputStream in = new FileInputStream(file);
		OutputStream out = new FileOutputStream(dFileName);
		shovelInToOut(in, out);
		in.close();
		out.close();
	}

	/**
	 * Shovels all data from an input stream to an output stream.
	 */
	private static long shovelInToOut(InputStream in, OutputStream out) throws IOException {
		byte[] buffer = new byte[1000];
		long totalWritten = 0L;
		int len;
		while ((len = in.read(buffer)) != -1) {
			if (len > 0) {
				out.write(buffer, 0, len);
				totalWritten += len;
			}
		}
		out.flush();
		return totalWritten;
	}
}