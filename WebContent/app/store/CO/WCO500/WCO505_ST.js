Ext.define('iPlusERP.store.CO.WCO500.WCO505_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WCO505_ST',

  stores: {
    gridStore_Material: {
      fields: [
        { name: 'CHECK_FLAG', type: 'bool' },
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
          name: 'OPTIME',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'OPTIME1',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'OPTIME2',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'MAKING_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'REVISION_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO505_01_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO505_01_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO505_01_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO505_01_IUD',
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
        { name: 'CHANGE_TYPE' },
        { name: 'CHANGE_SUMMARY' },
        { name: 'CHANGE_MATCH_KEY' },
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
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_LIST',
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
        { name: 'CHANGE_TYPE' },
        { name: 'CHANGE_SUMMARY' },
        { name: 'CHANGE_MATCH_KEY' },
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
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_01_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_02_LIST',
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
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data',
        },
      },
    },
    storeCombo_05: {
      // 사용구분
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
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
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',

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
    gridStore_BOM_Tap2: {
      fields: [
        {
          name: 'CHANGE_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'OPTIME',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'Ymd',
        },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_03_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_04_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_03_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO500/jvWCO503_03_IUD',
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
