package com.util;

import java.text.SimpleDateFormat;
import java.util.Date;

public class formatTime {
	
	/**************************************************************
     * <p>Description : 밀리초(ms)단위의 시간을 시분초로 포멧<p>
     *
     * @param     {long}    lTime 미리초단위 시간
     * @return     포매팅된 문자열
     * @throws
     * @since     2008-09-22
     **************************************************************/
    public String formatTime(long lTime) {
    	SimpleDateFormat sdf = new SimpleDateFormat("HHmmss");
    	Date timeInDate = new Date(lTime); 
        String timeInFormat = sdf.format(timeInDate);
        return timeInFormat;
    } 
}