Ext.define('iPlusERP.store.common.window.AddProdDept', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.AddProdDept',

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
    gridStore_MainList: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetProdDept',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
  },
});
