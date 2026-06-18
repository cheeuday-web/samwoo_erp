Ext.define('iPlusERP.store.common.window.FrmSY102_01_Window_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.FrmSY102_01_Window_VM',

  stores: {
    store_01: {
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url + '/com/common/window/jvFrmSY102_01_Window_LIST',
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
