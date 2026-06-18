/**
 * ServiceLMSLocator.java
 *
 * This file was auto-generated from WSDL
 * by the Apache Axis 1.4 Apr 22, 2006 (06:55:48 PDT) WSDL2Java emitter.
 */

package kr.co.youiwe.lmsservice;

public class ServiceLMSLocator extends org.apache.axis.client.Service implements kr.co.youiwe.lmsservice.ServiceLMS {

    public ServiceLMSLocator() {
    }


    public ServiceLMSLocator(org.apache.axis.EngineConfiguration config) {
        super(config);
    }

    public ServiceLMSLocator(java.lang.String wsdlLoc, javax.xml.namespace.QName sName) throws javax.xml.rpc.ServiceException {
        super(wsdlLoc, sName);
    }

    // Use to get a proxy class for ServiceLMSSoap
    private java.lang.String ServiceLMSSoap_address = "http://lmsservice.youiwe.co.kr/lms.1/ServiceLMS.asmx";

    public java.lang.String getServiceLMSSoapAddress() {
        return ServiceLMSSoap_address;
    }

    // The WSDD service name defaults to the port name.
    private java.lang.String ServiceLMSSoapWSDDServiceName = "ServiceLMSSoap";

    public java.lang.String getServiceLMSSoapWSDDServiceName() {
        return ServiceLMSSoapWSDDServiceName;
    }

    public void setServiceLMSSoapWSDDServiceName(java.lang.String name) {
        ServiceLMSSoapWSDDServiceName = name;
    }

    public kr.co.youiwe.lmsservice.ServiceLMSSoap getServiceLMSSoap() throws javax.xml.rpc.ServiceException {
       java.net.URL endpoint;
        try {
            endpoint = new java.net.URL(ServiceLMSSoap_address);
        }
        catch (java.net.MalformedURLException e) {
            throw new javax.xml.rpc.ServiceException(e);
        }
        return getServiceLMSSoap(endpoint);
    }

    public kr.co.youiwe.lmsservice.ServiceLMSSoap getServiceLMSSoap(java.net.URL portAddress) throws javax.xml.rpc.ServiceException {
        try {
            kr.co.youiwe.lmsservice.ServiceLMSSoapStub _stub = new kr.co.youiwe.lmsservice.ServiceLMSSoapStub(portAddress, this);
            _stub.setPortName(getServiceLMSSoapWSDDServiceName());
            return _stub;
        }
        catch (org.apache.axis.AxisFault e) {
            return null;
        }
    }

    public void setServiceLMSSoapEndpointAddress(java.lang.String address) {
        ServiceLMSSoap_address = address;
    }


    // Use to get a proxy class for ServiceLMSSoap12
    private java.lang.String ServiceLMSSoap12_address = "http://lmsservice.youiwe.co.kr/lms.1/ServiceLMS.asmx";

    public java.lang.String getServiceLMSSoap12Address() {
        return ServiceLMSSoap12_address;
    }

    // The WSDD service name defaults to the port name.
    private java.lang.String ServiceLMSSoap12WSDDServiceName = "ServiceLMSSoap12";

    public java.lang.String getServiceLMSSoap12WSDDServiceName() {
        return ServiceLMSSoap12WSDDServiceName;
    }

    public void setServiceLMSSoap12WSDDServiceName(java.lang.String name) {
        ServiceLMSSoap12WSDDServiceName = name;
    }

    public kr.co.youiwe.lmsservice.ServiceLMSSoap getServiceLMSSoap12() throws javax.xml.rpc.ServiceException {
       java.net.URL endpoint;
        try {
            endpoint = new java.net.URL(ServiceLMSSoap12_address);
        }
        catch (java.net.MalformedURLException e) {
            throw new javax.xml.rpc.ServiceException(e);
        }
        return getServiceLMSSoap12(endpoint);
    }

    public kr.co.youiwe.lmsservice.ServiceLMSSoap getServiceLMSSoap12(java.net.URL portAddress) throws javax.xml.rpc.ServiceException {
        try {
            kr.co.youiwe.lmsservice.ServiceLMSSoap12Stub _stub = new kr.co.youiwe.lmsservice.ServiceLMSSoap12Stub(portAddress, this);
            _stub.setPortName(getServiceLMSSoap12WSDDServiceName());
            return _stub;
        }
        catch (org.apache.axis.AxisFault e) {
            return null;
        }
    }

    public void setServiceLMSSoap12EndpointAddress(java.lang.String address) {
        ServiceLMSSoap12_address = address;
    }

    /**
     * For the given interface, get the stub implementation.
     * If this service has no port for the given interface,
     * then ServiceException is thrown.
     * This service has multiple ports for a given interface;
     * the proxy implementation returned may be indeterminate.
     */
   

    public javax.xml.namespace.QName getServiceName() {
        return new javax.xml.namespace.QName("http://lmsservice.youiwe.co.kr/", "ServiceLMS");
    }

 
    /**
    * Set the endpoint address for the specified port name.
    */
    public void setEndpointAddress(java.lang.String portName, java.lang.String address) throws javax.xml.rpc.ServiceException {
        
if ("ServiceLMSSoap".equals(portName)) {
            setServiceLMSSoapEndpointAddress(address);
        }
        else 
if ("ServiceLMSSoap12".equals(portName)) {
            setServiceLMSSoap12EndpointAddress(address);
        }
        else 
{ // Unknown Port Name
            throw new javax.xml.rpc.ServiceException(" Cannot set Endpoint Address for Unknown Port" + portName);
        }
    }

    /**
    * Set the endpoint address for the specified port name.
    */
    public void setEndpointAddress(javax.xml.namespace.QName portName, java.lang.String address) throws javax.xml.rpc.ServiceException {
        setEndpointAddress(portName.getLocalPart(), address);
    }

}
