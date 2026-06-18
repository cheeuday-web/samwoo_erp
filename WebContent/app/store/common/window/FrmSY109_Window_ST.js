Ext.define('iPlusERP.store.common.window.FrmSY109_Window_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.FrmSY109_Window',

  stores: {
    gridStoreOpenUser: {
      fields: [{ name: 'VIEW_TIME', type: 'date', dateReadFormat: 'YmdHi' }],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/window/jvFrmSY109_Window_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
  },
});
