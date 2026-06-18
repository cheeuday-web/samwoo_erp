package com.etc;

import java.util.*;

public class AllowedMimeTypeChecker {

    private static final Set<String> ALLOWED_MIME = Collections.unmodifiableSet(new HashSet<>(Arrays.asList(
        "application/pdf",
        "application/zip",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "application/vnd.ms-excel.sheet.macroenabled.12",
        "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        "text/plain",
        "text/html",
        "text/csv",
        "application/json",
        "image/png",
        "image/jpeg",
        "image/gif",
        "image/bmp",
        "image/webp",
        "image/x-icon",
        "audio/mpeg",
        "audio/wav",
        "video/mp4",
        "video/webm"
    )));

    public static boolean isAllowed(String mime) {
        if (mime == null) return false;
        String base = mime.split(";")[0].trim().toLowerCase(Locale.ROOT);
        return ALLOWED_MIME.contains(base);
    }
}