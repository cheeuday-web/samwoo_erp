package com.etc;

import java.nio.charset.StandardCharsets;
import java.util.Base64;

import javax.crypto.Cipher;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import javax.naming.Context;
import javax.naming.InitialContext;
import javax.naming.NamingException;

public class AESCipher {

    private String key;

    public AESCipher() throws NamingException {
        this.key = lookupKey(); // JNDI에서 키를 가져옴
    }

    // JNDI에서 키 조회
    private String lookupKey() throws NamingException {
        Context initContext = new InitialContext();
        return (String) initContext.lookup("java:comp/env/encryptionKey");
    }

    public String encrypt(String data) throws Exception {
        String paddedKey = padRight(key, 32); // 키를 32바이트로 패딩
        Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");
        SecretKeySpec secretKeySpec = new SecretKeySpec(paddedKey.getBytes(StandardCharsets.UTF_8), "AES");
        IvParameterSpec ivParameterSpec = new IvParameterSpec(new byte[16]);

        cipher.init(Cipher.ENCRYPT_MODE, secretKeySpec, ivParameterSpec);
        byte[] encryptedBytes = cipher.doFinal(data.getBytes(StandardCharsets.UTF_8));

        return Base64.getEncoder().encodeToString(encryptedBytes);
    }

    public String decrypt(String encryptedData) throws Exception {
        String paddedKey = padRight(key, 32);
        Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");
        SecretKeySpec secretKeySpec = new SecretKeySpec(paddedKey.getBytes(StandardCharsets.UTF_8), "AES");
        IvParameterSpec ivParameterSpec = new IvParameterSpec(new byte[16]);

        cipher.init(Cipher.DECRYPT_MODE, secretKeySpec, ivParameterSpec);
        byte[] decryptedBytes = cipher.doFinal(Base64.getDecoder().decode(encryptedData));

        return removeDateAndSpaces(new String(decryptedBytes, StandardCharsets.UTF_8));
    }

    public static String padRight(String str, int length) {
        StringBuilder sb = new StringBuilder(str);
        while (sb.length() < length) {
            sb.append(" ");
        }
        return sb.toString();
    }

    public static String removeDateAndSpaces(String decryptedData) {
        return decryptedData.trim().substring(0, decryptedData.length() - 14);
    }
}