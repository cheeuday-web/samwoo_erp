Ext.define('iPlusERP.store.common.window.FrmSY103_Window_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.FrmSY103_Window_VM',

  stores: {
    store_01: {
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD',
          read:
            Ext.manifest.api_url + '/com/common/window/jvFrmSY103_Window_LIST',
          update:
            Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD',
          destroy:
            Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD',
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
