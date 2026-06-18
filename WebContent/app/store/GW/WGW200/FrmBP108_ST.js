Ext.define('iPlusERP.store.GW.WGW200.FrmBP108_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.FrmBP108',

  stores: {
    // 메인 조회
    gridStore_File: {
      fields: [
        { name: 'DELETE', type: 'bool' },
        { name: 'VIEW_CNT', type: 'number' },
      ],
      autoLoad: false,
      // remoteSort: false,
      // groupField: ['COL_NAME'],
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url + '/com/common/jvStoreFunction_TDO704S_IUD',
          read:
            Ext.manifest.api_url + '/com/GroupWare/W0017/jvFrmBP107_01_LIST',
          update:
            Ext.manifest.api_url + '/com/common/jvStoreFunction_TDO704S_IUD',
          destroy:
            Ext.manifest.api_url + '/com/common/jvStoreFunction_TDO704S_IUD',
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
    // 분류명 콤보박스 세팅
    GetDocuStdCboSet: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          SYS_ID: window.localStorage.getItem('sysId'),
          LANG_CD: window.localStorage.getItem('lang'),
          CODE_ID1: '119',
          GUBUN: '1',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    // 버튼 권환설정
    Lfn_Get_DocuStdCtrl: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/common/jvStoreFunction_Lfn_Get_DocuStdCtrl',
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
    // 조회구분
    cboStore_STATUS_GBN1: {
      data: [
        { STATUS_GBN: '0', STATUS_GBN_NAME: '전체조회' },
        { STATUS_GBN: '1', STATUS_GBN_NAME: '신규만 조회' },
      ],
    },
  },
});
