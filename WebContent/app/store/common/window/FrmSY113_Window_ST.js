Ext.define('iPlusERP.store.common.window.FrmSY113_Window_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.FrmSY113_Window_ST',

  stores: {
    store_01: {
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url + '/com/common/window/jvFrmSY113_Window_IUD',
          read:
            Ext.manifest.api_url + '/com/common/window/jvFrmSY113_Window_LIST',
          update:
            Ext.manifest.api_url + '/com/common/window/jvFrmSY113_Window_IUD',
          destroy:
            Ext.manifest.api_url + '/com/common/window/jvFrmSY113_Window_IUD',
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
