Ext.define('iPlusERP.store.common.window.FrmSY114_Window_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.FrmSY114_Window_ST',

  stores: {
    store_01: {
      // LOT 조회
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'STOCK_QTY', type: 'number' },
        { name: 'SELECT_QTY', type: 'number' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GET_LOT_LIST',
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
