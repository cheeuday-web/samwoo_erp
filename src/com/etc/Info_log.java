package com.etc;

import java.text.SimpleDateFormat;

import java.util.Date;
import java.util.LinkedHashMap;

import lombok.extern.log4j.Log4j2;

@Log4j2
public class Info_log {
	public void loginfo(LinkedHashMap<String, String> map) {
		
		SimpleDateFormat date = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
		Date now = new Date();
		String datetime = date.format(now);

		map.put("dateTime", 		datetime);
		map.put("eventTime", 		datetime);

		int cnt = 1;
		
		String usrInfo = "";
		
		usrInfo += "{";
		for(String key : map.keySet()) {
            String value = (String) map.get(key);
            if(map.size() > cnt) {
            	usrInfo += " " + key + ":" + value + ",";
            }else {
            	usrInfo += " " + key + ":" + value;
            }
            cnt++;
		}
		usrInfo += " }";
		
		log.info(usrInfo);
	}
}
