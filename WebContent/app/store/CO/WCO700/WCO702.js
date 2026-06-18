Ext.define('iPlusERP.store.CO.WCO700.WCO702', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WCO702',

  stores: {
    store_01: {
      fields: [{ name: 'REG_TIME', type: 'date', dateReadFormat: 'YmdHi' }],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/CO/WCO700/jvWCO702_01_LIST',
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

    storeCombo_01: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_01_COMBO',
        extraParams: {
          TAC_CODE: 'A0403',
          DR_CR_FLAG: '0',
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

    cboStore_Plant: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          SYS_ID: window.localStorage.getItem('sysId'),
          LANG_CD: window.localStorage.getItem('lang'),
          CODE_ID1: '132',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    /*BOM 등록여부*/
    cboStore_01: {
      data: [
        { CODE_ID: '', CODE_NAME: '전체' },
        { CODE_ID: '1', CODE_NAME: '등록' },
        { CODE_ID: '0', CODE_NAME: '미등록' },
      ],
    },
    /*단품종 미포함*/
    cboStore_02: {
      data: [
        { CODE_ID: '1', CODE_NAME: '단종품 포함' },
        { CODE_ID: '0', CODE_NAME: '단종품 미포함' },
      ],
    },
    /*파일구분*/
    cboStore_03: {
      data: [
        { CODE_ID: '999', CODE_NAME: '전체' },
        { CODE_ID: '0', CODE_NAME: '도면' },
        { CODE_ID: '1', CODE_NAME: '승인원' },
        { CODE_ID: '2', CODE_NAME: '문서관리' },
      ],
    },
    /*관리항목*/
    cboStore_04: {
      data: [
        { CODE_ID: '0', CODE_NAME: '모든항목보기' },
        { CODE_ID: '1', CODE_NAME: '등록된항목보기' },
      ],
    },
    /*관리폴더*/
    cboStore_05: {
      data: [
        { CODE_ID: '0', CODE_NAME: '모든폴더보기' },
        { CODE_ID: '1', CODE_NAME: '관리폴더보기' },
      ],
    },
    /*용도*/
    cboStore_UseType: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          SYS_ID: window.localStorage.getItem('sysId'),
          LANG_CD: window.localStorage.getItem('lang'),
          CODE_ID1: '307',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
  },
});
