package com.etc;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;

import org.apache.commons.net.ftp.FTPClient;
import org.apache.commons.net.ftp.FTPFile;
import org.apache.commons.net.ftp.FTPReply;

public class FtpClient2 {

	//테스트용
	private static final String sServer = "localhost";
	private static final String sId = "ftpUser"; // 사용자 아이디
	private static final String sPassword = "f1soft@611"; // 비밀번호
    private static final int iPort = 21;

	//배포용
//	private static final String sServer = "192.168.0.252";
//	private static final String sId = "ftpUserWeb"; // 사용자 아이디
//	private static final String sPassword = "f1soft@611"; // 비밀번호
//  private static final int iPort = 221;
	
	private static final String UPLOAD_DIRECTORY = "c:/iPlusERP/download//";
	private static final String ZIP_DIRECTORY = "c:/iPlusERP/unzip//";
 
    FTPClient ftpClient;
  
    public FtpClient2() {
        ftpClient = new FTPClient();
        ftpClient.setControlEncoding("utf-8");
        ftpClient.enterLocalPassiveMode();

        File folder = new File(UPLOAD_DIRECTORY);
        File folder2 = new File(ZIP_DIRECTORY);

	     // 파일 존재 여부 판단
		if (folder.isDirectory()) {
			System.out.println("OK 파일 있습니다.");
		} else {
			System.out.println("그런 파일 없습니다.");
			String mkFolder = UPLOAD_DIRECTORY; // 하나의 폴더
			File desti = new File(mkFolder);
			desti.mkdirs();
			
			desti.setExecutable(true);
			desti.setReadable(true);
			desti.setWritable(true);
		}
		
		// 파일 존재 여부 판단
		if (folder2.isDirectory()) {
			System.out.println("OK 파일 있습니다.");
		} else {
			System.out.println("그런 파일 없습니다.");
			String mkFolder = ZIP_DIRECTORY; // 하나의 폴더
			File desti = new File(mkFolder);
			desti.mkdirs();
			
			desti.setExecutable(true);
			desti.setReadable(true);
			desti.setWritable(true);
		}
    }
 
    // 서버로 연결
    protected void connect() {
 
        try {
            ftpClient.connect(sServer, iPort);
            int reply;
            // 연결 시도후, 성공했는지 응답 코드 확인
            reply = ftpClient.getReplyCode();
 
            if (!FTPReply.isPositiveCompletion(reply)) {
                ftpClient.disconnect();
                System.out.println("--------------------------------------------------------------------------------");
                System.out.println("FTP 서버 연결 거부");
                System.out .println("--------------------------------------------------------------------------------\n\n");
            } else {
                System.out.println("****************************************************************");
                System.out.println("FTP 서버 연결");
                System.out.println("****************************************************************\n\n");
            }
 
        } catch (IOException ioe) {
            if (ftpClient.isConnected()) {
                try {
                    ftpClient.disconnect();
                } catch (IOException f) {
                    //
                }
            }
            System.out.println("--------------------------------------------------------------------------------");
            System.out.println("FTP 서버 연결에 연결 실패");
            System.out.println("--------------------------------------------------------------------------------\n\n");
        }
    }
 
    // 계정과 패스워드로 로그인
    public boolean login() {
 
        try {
            this.connect();
 
            System.out.println("****************************************************************");
            System.out.println("FTP 서버 로그인");
            System.out .println("****************************************************************\n\n");
            return ftpClient.login(sId, sPassword);
            
        } catch (IOException ioe) {
            System.out.println("--------------------------------------------------------------------------------");
            System.out.println("FTP 서버에 로그인 실패");
            System.out.println("--------------------------------------------------------------------------------\n\n");
        }
        return false;
    }
 
    // 서버로부터 로그아웃
    public boolean logout() {
 
        try {
            System.out.println("****************************************************************");
            System.out.println("FTP 서버 로그아웃");
            System.out.println("****************************************************************\n\n");
            return ftpClient.logout();
        } catch (IOException ioe) {
            System.out.println("--------------------------------------------------------------------------------");
            System.out.println("FTP 서버에 로그아웃 실패");
            System.out.println("--------------------------------------------------------------------------------\n\n");
        }
        return false;
    }
 
    // FTP의 ls 명령, 모든 파일 리스트를 가져온다
    protected FTPFile[] list() {
 
        FTPFile[] files = null;
        try {
            files = this.ftpClient.listFiles();
            System.out .println("****************************************************************");
            System.out.println("파일 리스트 가져오기");
            System.out.println("****************************************************************\n\n");
            return files;
        } catch (IOException ioe) {
            System.out.println("--------------------------------------------------------------------------------");
            System.out.println("파일 리스트 가져오기 실패");
            System.out.println("--------------------------------------------------------------------------------\n\n");
        }
        return null;
    }
 
    // 파일을 전송 받는다
    public boolean get(String source, String target, String name) {
 
        boolean flag = false;
 
        OutputStream output = null;
        try {
            // 받는 파일 생성 이 위치에 이 이름으로 파일 생성된다
            File local = new File(UPLOAD_DIRECTORY, name);

            output = new FileOutputStream(local);

            System.out.println("****************************************************************");
            System.out.println("다운로드할 디렉토리 확인");
            System.out.println("****************************************************************\n\n");
        } catch (FileNotFoundException fnfe) {
            System.out.println("--------------------------------------------------------------------------------");
            System.out.println("다운로드할 디렉토리 없음");
            System.out.println("--------------------------------------------------------------------------------\n\n");
            return flag;
        } catch (Exception e) {
        	e.printStackTrace();
        }
 
//        File file = new File(source);
        try {
        	ftpClient.enterLocalPassiveMode();
            if (ftpClient.retrieveFile(source, output)) {
                flag = true;
            }
            System.out.println("****************************************************************");
            System.out.println("파일 다운로드 완료");
            System.out .println("****************************************************************\n\n");
        } catch (IOException ioe) {
            System.out.println("--------------------------------------------------------------------------------");
            System.out.println("파일 다운로드 실패");
            System.out.println("--------------------------------------------------------------------------------\n\n");
        }
        
        try {
			output.close();
		} catch (IOException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
        return flag;
    }
    
    // 파일을 전송 받는다(*ZIP_DIRECTORY 폴더로 파일명+확장자 파일을 생성한다.)
    protected boolean get2(String source, String target, String name, String fileExt) {
 
        boolean flag = false;
 
        OutputStream output = null;
        try {
            // 받는 파일 생성 이 위치에 이 파일명+확장자 파일 생성된다
            File local = new File(ZIP_DIRECTORY, name+fileExt);

            output = new FileOutputStream(local);

            System.out.println("****************************************************************");
            System.out.println("다운로드할 디렉토리 확인");
            System.out.println("****************************************************************\n\n");
        } catch (FileNotFoundException fnfe) {
            System.out.println("--------------------------------------------------------------------------------");
            System.out.println("다운로드할 디렉토리 없음");
            System.out.println("--------------------------------------------------------------------------------\n\n");
            return flag;
        } catch (Exception e) {
        	e.printStackTrace();
        }
 
        try {
        	ftpClient.enterLocalPassiveMode();
            if (ftpClient.retrieveFile(source, output)) {
                flag = true;
            }
            System.out.println("****************************************************************");
            System.out.println("파일 다운로드 완료");
            System.out .println("****************************************************************\n\n");
        } catch (IOException ioe) {
            System.out.println("--------------------------------------------------------------------------------");
            System.out.println("파일 다운로드 실패");
            System.out.println("--------------------------------------------------------------------------------\n\n");
        }
        
        try {
			output.close();
		} catch (IOException e) {
			e.printStackTrace();
		}
        return flag;
    }
    // 파일을 전송 받는다 위의 method 와 return 값이 달라서 하나 더 만들었다
    protected File getFile(String source, String name) {
 
        OutputStream output = null;
        File local = null;
        try {
            // 받는 파일 생성
            local = new File(UPLOAD_DIRECTORY, name);
            output = new FileOutputStream(local);
        } catch (FileNotFoundException fnfe) {
            System.out.println("다운로드할 디렉토리가 없습니다");
        }

        File file = new File(source);
        try {
            if (ftpClient.retrieveFile(source, output)) {
                //
            }
        } catch (IOException ioe) {
            System.out.println("파일을 다운로드 하지 못했습니다");
        }
        
        try {
			output.close();
		} catch (IOException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
        return local;
    }
 
    // 파일을 전송 한다
    protected boolean put(String fileName, String targetName) {
 
        boolean flag = false;
        InputStream input = null;
        File local = null;
 
        try {
            local = new File(UPLOAD_DIRECTORY, fileName);
            input = new FileInputStream(local);
        } catch (FileNotFoundException e) {
            return flag;
        }
 
        try {
 
            // targetName 으로 파일이 올라간다
            if (ftpClient.storeFile(targetName, input)) {
                flag = true;
            }
        } catch (IOException e) {
            System.out.println("파일을 전송하지 못했습니다");
            return flag;
        }
        return flag;
 
    }
 
    // 서버 디렉토리 이동
    public void cd(String path) {
        try {
            ftpClient.changeWorkingDirectory(path);
            System.out.println(path);
        } catch (IOException ioe) {
            System.out.println("폴더를 이동하지 못했습니다");
        }
    }
 
    // 서버로부터 연결을 닫는다
    protected void disconnect() {
        try {
            ftpClient.disconnect();
        } catch (IOException ioe) {
            ioe.printStackTrace();
        }
    }
 
    protected void setFileType(int iFileType) {
        try {
            ftpClient.setFileType(iFileType);
        } catch (Exception e) {
            System.out.println("파일 타입을 설정하지 못했습니다");
        }
    }
}