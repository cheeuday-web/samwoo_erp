Ext.define('iPlusERP.store.CO.WCO500.WCO506_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WCO506_ST',

  stores: {
    gridStore_Material: {
      fields: [
        { name: 'INSPECTFLAG', type: 'bool' },
        { name: 'LOT_FLAG', type: 'bool' },
        { name: 'SAFE_INVOICE_CALL_FLAG', type: 'bool' },
        { name: 'NOT_PUR_FLAG', type: 'bool' },
        {
          name: 'NOT_PUR_PLAN_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'NOT_PUR_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'OPTIME1',
          type: 'date',
          dateReadFormat: 'YmdHis',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'OPTIME2',
          type: 'date',
          dateReadFormat: 'YmdHis',
          dateWriteFormat: 'Ymd',
        },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO506_01_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO506_01_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO506_01_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO506_01_IUD',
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
    gridStore_BOM: {
      fields: [
        { name: 'INSPECTFLAG', type: 'bool' },
        { name: 'LOT_FLAG', type: 'bool' },
        { name: 'SAFE_INVOICE_CALL_FLAG', type: 'bool' },
        { name: 'NOT_PUR_FLAG', type: 'bool' },
        {
          name: 'NOT_PUR_PLAN_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'NOT_PUR_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'REG_TIME',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'Ymd',
        },
        { name: 'DELETE_FLAG', type: 'bool' },
        { name: 'VIEW_SEQ', type: 'int' },
        { name: 'BOM_LEVEL', type: 'int' },
        { name: 'NEED_QUNTINITY', type: 'float' },
        { name: 'NEED_AMT', type: 'float' },
        {
          name: 'LAST_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        { name: 'INPUT_UPRICE', type: 'float' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO506_02_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_IUD',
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
    treeStore_BOM: {
      type: 'tree',
      root: {
        expanded: false,
      },
      fields: [
        { name: 'INSPECTFLAG', type: 'bool' },
        { name: 'LOT_FLAG', type: 'bool' },
        { name: 'SAFE_INVOICE_CALL_FLAG', type: 'bool' },
        { name: 'NOT_PUR_FLAG', type: 'bool' },
        {
          name: 'NOT_PUR_PLAN_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'NOT_PUR_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'REG_TIME',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'Ymd',
        },
        { name: 'DELETE_FLAG', type: 'bool' },
        { name: 'VIEW_SEQ', type: 'int' },
        { name: 'BOM_LEVEL', type: 'int' },
        { name: 'NEED_QUNTINITY', type: 'float' },
        //				{name: 'NEED_QUNTINITY', type: 'float'},
        { name: 'NEED_AMT', type: 'float' },
        {
          name: 'LAST_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        { name: 'INPUT_UPRICE', type: 'float' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO506_03_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'children',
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
      // 계정
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_01_COMBO',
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
    storeCombo_02: {
      // 대분류
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_02_COMBO',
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
    storeCombo_03: {
      // 중분류
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_03_COMBO',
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
    storeCombo_04: {
      // 소분류
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_04_COMBO',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    storeCombo_05: {
      // 사용구분
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          SYS_ID: window.localStorage.getItem('sysId'),
          LANG_CD: window.localStorage.getItem('lang'),
          CODE_ID1: '122',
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
    cboStore_SearchGubun: {
      // 조회구분
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          SYS_ID: window.localStorage.getItem('sysId'),
          LANG_CD: window.localStorage.getItem('lang'),
          CODE_ID1: '128',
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
    storeCombo_17: {
      // 내자/외자
      data: [
        { CODE_ID: '1', CODE_NAME: '내자' },
        { CODE_ID: '2', CODE_NAME: '외자' },
      ],
    },
  },
});
