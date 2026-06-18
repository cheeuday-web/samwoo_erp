package com.etc;

import java.io.StringWriter;

import org.apache.velocity.Template;
import org.apache.velocity.VelocityContext;
import org.apache.velocity.app.VelocityEngine;
import org.apache.velocity.runtime.RuntimeConstants;
import org.apache.velocity.runtime.resource.loader.ClasspathResourceLoader;

import com.VO.EmailVO;


public class VelocityMail {
	public void setVelocityEmail(EmailVO email) {

		VelocityEngine velocityEngine = new VelocityEngine();
		
		velocityEngine.setProperty(RuntimeConstants.RESOURCE_LOADER, "classpath");		
		velocityEngine.setProperty("classpath.resource.loader.class", ClasspathResourceLoader.class.getName());
		
		velocityEngine.init();
		
		VelocityContext context = new VelocityContext();

        context.put("image_url", "https://f1lab.co.kr/images");
        context.put("snd_title", email.getTitle());
        context.put("snd_subject", email.getContent());
        
        Template template = velocityEngine.getTemplate("templates/" + email.getTemplate());
        
        StringWriter w = new StringWriter();
        
        try {
            template.merge(context, w);            
        } catch (Exception e) {
        	System.out.println("Problem merging template : " + e);
		}

        email.setContent(w.toString());
	}
}