package com.etc;

import java.util.Date;

public class IPScope {
	private long start_ip_long;
	private long end_ip_long;	
	private int stat;
	private Date regdate;
	private String site;
	private String getdate;
	private long count;
	
	
	public void setStart_ip(String start_ip) {		
		this.start_ip_long = ipToInt(start_ip.trim());
		
	}
	public long getStart_ip() {
		return start_ip_long;
	}
	public void setEnd_ip(String end_ip) {
		this.end_ip_long = ipToInt(end_ip.trim());
		
	}
	public long getEnd_ip() {
		return end_ip_long;
	}
	public void setStat(int stat) {
		this.stat = stat;
	}
	public int getStat() {
		return stat;
	}
	public void setRegdate(Date regdate) {
		this.regdate = regdate;
	}
	public Date getRegdate() {
		return regdate;
	}
	public void setSite(String site) {
		this.site = site;
	}
	public String getSite() {
		return site;
	}
	public void setGetdate(String getdate) {
		this.getdate = getdate;
	}
	public String getGetdate() {
		return getdate;
	}
	public void setCount(long count) {
		this.count = count;
	}
	public long getCount() {
		return count;
	}
	public boolean isIpinScope(String ip){
		long numbericIp = ipToInt(ip); 
		if (start_ip_long <= numbericIp && end_ip_long >= numbericIp){
			return true;
		}
		return false;
	}
	
	public static String intToIp(long i) {
        return ((i >> 24 ) & 0xFF) + "." +
               ((i >> 16 ) & 0xFF) + "." +
               ((i >>  8 ) & 0xFF) + "." +
               ( i        & 0xFF);
    }


	public static Long ipToInt(String addr) {
		//addr에 대한 유효성 체크는 알아서 하시길 ㅋ
		String[] addrArray = addr.split("\\.");

        long num = 0;
        for (int i=0;i<addrArray.length;i++) {
            int power = 3-i;

            num += ((Integer.parseInt(addrArray[i])%256 * Math.pow(256,power)));
        }
        return num;
    }
}
