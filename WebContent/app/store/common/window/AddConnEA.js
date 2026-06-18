Ext.define('iPlusERP.store.common.window.AddConnEA', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.AddConnEA',

  stores: {
    gridStoreMain: {
      autoLoad: false,
      fields: [
        { name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd' }, // 기안일
      ],
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/GroupWare/W0001/jvFrmEA125_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    cboStore_EABUS_NO: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/GroupWare/Cmn/jvStoreFunction_TEA121_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    cboStore_OWNER_FLAG: {
      data: [
        { CODE_ID: '1', CODE_NAME: '기안자' },
        { CODE_ID: '2', CODE_NAME: '결재자' },
      ],
    },
  },
});
