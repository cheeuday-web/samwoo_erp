Ext.define('iPlusERP.store.common.window.AddKeep', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.AddKeep',

  stores: {
    gridStore_KEEP: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url + '/com/common/jvStoreFunction_SET_KEEP_IUD',
          read:
            Ext.manifest.api_url + '/com/common/jvStoreFunction_GET_KEEP_LIST',
          update:
            Ext.manifest.api_url + '/com/common/jvStoreFunction_SET_KEEP_IUD',
          destroy:
            Ext.manifest.api_url + '/com/common/jvStoreFunction_SET_KEEP_IUD',
        },
        extraParams: {
          EMPLOYEE_NO: window.sessionStorage.getItem('loginFlagUser'),
          DELETE_FLAG: '0',
          GBN_CODE: '02',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data',
        },
      },
    },
  },
});
