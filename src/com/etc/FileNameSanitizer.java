package com.etc;

import java.text.Normalizer;

public class FileNameSanitizer {

    public static String sanitize(String original) {
        if (original == null) return "unnamed";

        // 경로 제거
        String name = original.replace("\\", "/");
        int slash = name.lastIndexOf('/');
        if (slash >= 0) {
            name = name.substring(slash + 1);
        }

        // 정규화
        name = Normalizer.normalize(name, Normalizer.Form.NFKC);

        // 허용 문자 외 치환
        name = name.replaceAll("[^0-9A-Za-z가-힣._\\-\\s]", "_");

        // 점 연속 축소
        name = name.replaceAll("\\.{2,}", ".");

        name = name.trim();
        if (name.isEmpty()) {
            name = "unnamed";
        }

        // 너무 긴 경우 120자로 제한 (확장자 유지)
        int maxLen = 120;
        if (name.length() > maxLen) {
            int dot = name.lastIndexOf('.');
            if (dot > 0 && dot < name.length() - 1) {
                String base = name.substring(0, dot);
                String ext = name.substring(dot + 1);
                int keepBase = Math.max(1, maxLen - ext.length() - 1);
                if (base.length() > keepBase) {
                    base = base.substring(0, keepBase);
                }
                name = base + "." + ext;
            } else {
                name = name.substring(0, maxLen);
            }
        }

        return name;
    }
}