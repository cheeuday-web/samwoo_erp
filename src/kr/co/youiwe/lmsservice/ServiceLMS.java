/**
 * ServiceLMS.java
 *
 * This file was auto-generated from WSDL
 * by the Apache Axis 1.4 Apr 22, 2006 (06:55:48 PDT) WSDL2Java emitter.
 */

package kr.co.youiwe.lmsservice;

public interface ServiceLMS extends javax.xml.rpc.Service {
    public java.lang.String getServiceLMSSoapAddress();

    public kr.co.youiwe.lmsservice.ServiceLMSSoap getServiceLMSSoap() throws javax.xml.rpc.ServiceException;

    public kr.co.youiwe.lmsservice.ServiceLMSSoap getServiceLMSSoap(java.net.URL portAddress) throws javax.xml.rpc.ServiceException;
    public java.lang.String getServiceLMSSoap12Address();

    public kr.co.youiwe.lmsservice.ServiceLMSSoap getServiceLMSSoap12() throws javax.xml.rpc.ServiceException;

    public kr.co.youiwe.lmsservice.ServiceLMSSoap getServiceLMSSoap12(java.net.URL portAddress) throws javax.xml.rpc.ServiceException;
}
