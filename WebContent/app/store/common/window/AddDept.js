Ext.define('iPlusERP.store.common.window.AddDept', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.AddDept',

  stores: {
    cboStore_FACTORY: {
      // 구분
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '131',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
  },
});
