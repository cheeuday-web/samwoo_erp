package com.etc;

import java.util.*;

public class FileExtensionValidator {

    private static final Set<String> ALLOWED_EXT =
        Collections.unmodifiableSet(new HashSet<>(Arrays.asList(
            "zip","pdf","docx","xls","xlsx","xlsm","xlsb","ppt","pptx","hwp",
            "txt","html",
            "png","jpg","jpeg","gif","bmp",
            "step","ste","stp",
            "mp4",
            // 안전 추가 확장자 (요청에 따라 제거/확장 가능)
            "csv","json","webp","ico","stl","mp3","wav","webm","doc","dwg","shai"  
        )));

    private static final Set<String> DANGEROUS_EXT =
        Collections.unmodifiableSet(new HashSet<>(Arrays.asList(
            "exe","msi","dll","bat","cmd","sh","ps1","vbs","js","mjs",
            "php","phtml","jsp","asp","aspx","cgi","pl","rb","py","jar","war",
            "class","com","scr","reg"
        ))); 

    public static boolean isAllowedExtension(String fileName) {
        if (fileName == null) return false; 
        String trimmed = fileName.trim();
        if (trimmed.isEmpty()) return false;

        int lastDot = trimmed.lastIndexOf('.');
        if (lastDot <= 0 || lastDot == trimmed.length() - 1) return false;

        if (hasDangerousIntermediateExtension(trimmed)) return false;

        String ext = trimmed.substring(lastDot + 1).toLowerCase(Locale.ROOT);
        return ALLOWED_EXT.contains(ext);
    }

    private static boolean hasDangerousIntermediateExtension(String name) {
        String lower = name.toLowerCase(Locale.ROOT);
        String[] parts = lower.split("\\.");
        if (parts.length <= 2) return false;
        for (int i = 0; i < parts.length - 1; i++) {
            if (DANGEROUS_EXT.contains(parts[i])) return true;
        }
        return false;
    }
}