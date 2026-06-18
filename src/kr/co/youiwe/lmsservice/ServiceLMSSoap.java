/**
 * ServiceLMSSoap.java
 *
 * This file was auto-generated from WSDL
 * by the Apache Axis 1.4 Apr 22, 2006 (06:55:48 PDT) WSDL2Java emitter.
 */

package kr.co.youiwe.lmsservice;

public interface ServiceLMSSoap extends java.rmi.Remote {

    /**
     * LMS를 호출 즉시 발송합니다. SendLMS (아이디,해쉬,보내는이 번호,받는이 번호,메세지 제목,메세지
     * 내용)
     */
    public java.lang.String sendLMS(java.lang.String lmsID, java.lang.String hashValue, java.lang.String senderPhone, java.lang.String receivePhone, java.lang.String lmsTitle, java.lang.String lmsContent) throws java.rmi.RemoteException;

    /**
     * LMS를 예약시간에 발송합니다. SendLMSReserve (아이디,해쉬,보내는이 번호,받는이 번호,메세지
     * 제목,메세지 내용,예약날짜,예약시간,사용자 정의값)
     */
    public java.lang.String sendLMSReserve(java.lang.String lmsID, java.lang.String hashValue, java.lang.String senderPhone, java.lang.String receivePhone, java.lang.String lmsTitle, java.lang.String lmsContent, java.lang.String reserveDate, java.lang.String reserveTime, java.lang.String userDefine) throws java.rmi.RemoteException;

    /**
     * 예약 발송을 취소합니다.(아이디,해쉬,사용자 정의값)
     */
    public int reserveCancle(java.lang.String lmsID, java.lang.String hashValue, java.lang.String searchValue) throws java.rmi.RemoteException;

    /**
     * 남은 양을 조회합니다.(아이디,해쉬)
     */
    public int getRemainCount(java.lang.String lmsID, java.lang.String hashValue) throws java.rmi.RemoteException;
}
