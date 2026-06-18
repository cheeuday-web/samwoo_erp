Ext.define('iPlusERP.store.common.window.AddOrderGBN', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.AddOrderGBN',

  stores: {
    // 발주구분
    gridStore_01: {
      fields: [],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetOrderGBN',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
  },
});
