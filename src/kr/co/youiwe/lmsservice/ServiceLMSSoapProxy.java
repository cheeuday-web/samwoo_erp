package kr.co.youiwe.lmsservice;

public class ServiceLMSSoapProxy implements kr.co.youiwe.lmsservice.ServiceLMSSoap {
  private String _endpoint = null;
  private kr.co.youiwe.lmsservice.ServiceLMSSoap serviceLMSSoap = null;
  
  public ServiceLMSSoapProxy() {
    _initServiceLMSSoapProxy();
  }
  
  public ServiceLMSSoapProxy(String endpoint) {
    _endpoint = endpoint;
    _initServiceLMSSoapProxy();
  }
  
  private void _initServiceLMSSoapProxy() {
    try {
      serviceLMSSoap = (new kr.co.youiwe.lmsservice.ServiceLMSLocator()).getServiceLMSSoap();
      if (serviceLMSSoap != null) {
        if (_endpoint != null)
          ((javax.xml.rpc.Stub)serviceLMSSoap)._setProperty("javax.xml.rpc.service.endpoint.address", _endpoint);
        else
          _endpoint = (String)((javax.xml.rpc.Stub)serviceLMSSoap)._getProperty("javax.xml.rpc.service.endpoint.address");
      }
      
    }
    catch (javax.xml.rpc.ServiceException serviceException) {}
  }
  
  public String getEndpoint() {
    return _endpoint;
  }
  
  public void setEndpoint(String endpoint) {
    _endpoint = endpoint;
    if (serviceLMSSoap != null)
      ((javax.xml.rpc.Stub)serviceLMSSoap)._setProperty("javax.xml.rpc.service.endpoint.address", _endpoint);
    
  }
  
  public kr.co.youiwe.lmsservice.ServiceLMSSoap getServiceLMSSoap() {
    if (serviceLMSSoap == null)
      _initServiceLMSSoapProxy();
    return serviceLMSSoap;
  }
  
  public java.lang.String sendLMS(java.lang.String lmsID, java.lang.String hashValue, java.lang.String senderPhone, java.lang.String receivePhone, java.lang.String lmsTitle, java.lang.String lmsContent) throws java.rmi.RemoteException{
    if (serviceLMSSoap == null)
      _initServiceLMSSoapProxy();
    return serviceLMSSoap.sendLMS(lmsID, hashValue, senderPhone, receivePhone, lmsTitle, lmsContent);
  }
  
  public java.lang.String sendLMSReserve(java.lang.String lmsID, java.lang.String hashValue, java.lang.String senderPhone, java.lang.String receivePhone, java.lang.String lmsTitle, java.lang.String lmsContent, java.lang.String reserveDate, java.lang.String reserveTime, java.lang.String userDefine) throws java.rmi.RemoteException{
    if (serviceLMSSoap == null)
      _initServiceLMSSoapProxy();
    return serviceLMSSoap.sendLMSReserve(lmsID, hashValue, senderPhone, receivePhone, lmsTitle, lmsContent, reserveDate, reserveTime, userDefine);
  }
  
  public int reserveCancle(java.lang.String lmsID, java.lang.String hashValue, java.lang.String searchValue) throws java.rmi.RemoteException{
    if (serviceLMSSoap == null)
      _initServiceLMSSoapProxy();
    return serviceLMSSoap.reserveCancle(lmsID, hashValue, searchValue);
  }
  
  public int getRemainCount(java.lang.String lmsID, java.lang.String hashValue) throws java.rmi.RemoteException{
    if (serviceLMSSoap == null)
      _initServiceLMSSoapProxy();
    return serviceLMSSoap.getRemainCount(lmsID, hashValue);
  }
  
  
}