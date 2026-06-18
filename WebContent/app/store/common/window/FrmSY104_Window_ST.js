Ext.define('iPlusERP.store.common.window.FrmSY104_Window_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.FrmSY104_Window_VM',

  stores: {
    store_01: {
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/window/jvFrmSY104_Window_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          //그리드 row의 모든값 전송
          writeAllFields: true,
          //필수속성값
          encode: true,
          //server (request param id)
          rootProperty: 'data',
        },
      },
    },
    store_02: {
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url + '/com/common/window/jvFrmSY104_Window_IUD',
          read:
            Ext.manifest.api_url + '/com/common/window/jvFrmSY104_Window_LIST2',
          update:
            Ext.manifest.api_url + '/com/common/window/jvFrmSY104_Window_IUD',
          destroy:
            Ext.manifest.api_url + '/com/common/window/jvFrmSY104_Window_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          //그리드 row의 모든값 전송
          writeAllFields: true,
          //필수속성값
          encode: true,
          //server (request param id)
          rootProperty: 'data',
        },
      },
    },
  },
});
