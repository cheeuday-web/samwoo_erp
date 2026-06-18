Ext.define('iPlusERP.store.common.window.FrmSY108_Window_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.FrmSY108_Window_ST',

  stores: {
    gridStore_01: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          SYS_ID: window.localStorage.getItem('sysId'),
          LANG_CD: window.localStorage.getItem('lang'),
          CODE_ID1: '426',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
  },
});
