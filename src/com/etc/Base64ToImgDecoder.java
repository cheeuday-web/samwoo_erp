package com.etc;

import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;

import javax.imageio.ImageIO;
import javax.xml.bind.DatatypeConverter;

public class Base64ToImgDecoder {
	public static boolean decoder(String base64, String target, String imageCode, String imageGubun){
		
		String data = base64;
		
		byte[] imageBytes = DatatypeConverter.parseBase64Binary(data);
		
		try {
			
			BufferedImage bufImg = ImageIO.read(new ByteArrayInputStream(imageBytes));
			
			if (imageGubun == "01" || imageGubun.equals("01")) {
				ImageIO.write(bufImg, "jpg", new File(target + imageCode));
			} else if (imageGubun == "02" || imageGubun.equals("02")) {
				ImageIO.write(bufImg, "jpg", new File(target + imageCode + ".jpg"));
			} else {
				ImageIO.write(bufImg, "jpg", new File(target + imageCode));
			}			
		} catch (IOException e) {
			e.printStackTrace();			
			return false;
		}		
		return true;
		
	}
}
