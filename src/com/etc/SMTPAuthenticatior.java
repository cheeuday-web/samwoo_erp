package com.etc;
 
import javax.mail.Authenticator;
import javax.mail.PasswordAuthentication;
 
public class SMTPAuthenticatior extends Authenticator{
	
	String User = "erpsystem@f1soft.co.kr";
	String Pw = "f1soft@8156";
 
    @Override
    protected PasswordAuthentication getPasswordAuthentication() {
        return new PasswordAuthentication(User, Pw);
    }
}