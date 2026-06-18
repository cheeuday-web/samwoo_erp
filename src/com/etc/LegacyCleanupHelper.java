package com.etc;

import java.io.File;

/**
 * 기존 deleteAllFiles 기능 대체 또는 호환용 (필요 시 사용).
 */
public class LegacyCleanupHelper {

    public static void deleteAllFiles(String path) {
        File file = new File(path);
        if (!file.exists()) return;

        File[] tempFile = file.listFiles();
        if (tempFile == null) {
            file.delete();
            return;
        }

        for (File f : tempFile) {
            if (f.isDirectory()) {
                deleteAllFiles(f.getPath());
            }
            f.delete();
        }
        file.delete();
    }
}