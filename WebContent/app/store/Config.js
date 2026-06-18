Ext.define('iPlusERP.store.Config', {
  extend: 'Ext.data.Store',
  config: {
    autoLoad: false,
    proxy: {
      type: 'ajax',
      url: Ext.manifest.api_url + '/com/login/jvLogin01',
      actionMethods: {
        read: 'POST', // read/load 시 POST 사용
      },
      contentType: 'application/json',
      reader: {
        type: 'json',
        rootProperty: 'resultVO',
      },
    },
  },
});
