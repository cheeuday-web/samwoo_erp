Ext.define('iPlusERP.store.common.window.AddUsers', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.AddUsers',

  stores: {
    gridStoreMain: {
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'DECIDE_FLAG', type: 'bool' },
        { name: 'DECIDE_AMT', type: 'number' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetUser',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    gridStoreSelect: {
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'DECIDE_FLAG', type: 'bool' },
        { name: 'DECIDE_AMT', type: 'number' },
      ],
    },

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
