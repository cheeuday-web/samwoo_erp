package com.etc;

import java.util.Properties;

import javax.mail.Message;
import javax.mail.Session;
import javax.mail.internet.InternetAddress;
import javax.mail.internet.MimeMessage;

import com.VO.EmailVO;

public class Mail {
	public String sendMail(EmailVO email) {
		String result = "true";
		try {
			Properties props = new Properties();
//			props.put("mail.smtp.host", "192.168.100.47");
//			props.put("mail.smtp.auth", "false");
//			props.put("mail.smtp.port", "25");

			props.put("mail.smtp.host", "smtps.hiworks.com");
			props.put("mail.smtp.auth", "true");
			props.put("mail.smtp.port", "465");
			props.put("mail.smtp.ssl.enable", "true"); 
			props.put("mail.smtp.ssl.trust", "smtps.hiworks.com"); 
			
			SMTPAuthenticatior auth = new SMTPAuthenticatior();
			
			Session session = Session.getDefaultInstance(props, auth);
			session.setDebug(false);
			
			MimeMessage message = new MimeMessage(session);
            message.setFrom(new InternetAddress(email.getFromAddress(), email.getFromName()));

            message.addRecipient(Message.RecipientType.TO, new InternetAddress(email.getToAddress()));  //수신자메일주소
			message.setHeader("content-Type","text/html");
            message.setSubject(email.getTitle(), "UTF-8"); // 메일 제목
	  		message.setContent(email.getContent(), "text/html; charset=UTF-8"); // 메일 내용

	  		javax.mail.Transport.send(message); ////전송
	  		
	  		result = "true";
		} catch (Exception e) {
	  		result = "false";
		}		
		return result;
	}
}