Ext.define('iPlusERP.store.SA.WSA300.WSA304_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WSA304',

  stores: {
    storeMaterialItem: {
      autoLoad: false,
      fields: [
        {
          name: 'COST_CONFIRM_TIME',
          type: 'date',
          dateWriteFormat: 'YmdHi',
          dateReadFormat: 'YmdHi',
        },
        { name: 'PRICE_PER', type: 'number' },
        { name: 'SHIPPING_UPRICE', type: 'number' },
        { name: 'STANDARD_PRICE', type: 'number' },
        { name: 'LABOR_COST', type: 'number' },
        { name: 'LABOR_COST1', type: 'number' },
        { name: 'LABOR_COST2', type: 'number' },
        { name: 'LABOR_COST_TOT', type: 'number' },
        { name: 'T_LABOR_COST', type: 'number' },
        { name: 'T_LABOR_COST1', type: 'number' },
        { name: 'T_LABOR_COST2', type: 'number' },
        { name: 'T_LABOR_COST_TOT', type: 'number' },
        { name: 'SPRICE_NCF', type: 'bool' },
      ],
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA304_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    storeMaterialItemSub1: {
      autoLoad: false,
      fields: [
        { name: 'DELETE_FLAG', type: 'bool' }, // 비율
        { name: 'SUB_ASSY_FLAG', type: 'bool' }, // 비율
        { name: 'NEED_QUANTITY', type: 'number' }, // 소요량
        { name: 'UNIT_WEIGHT', type: 'number' }, // 처리수량(사용자가 입력한 수량)
        { name: 'INPUT_UPRICE', type: 'number' }, // 처리예정수량
        { name: 'AF_INPUT_UPRICE', type: 'number' }, // 실제처리예정수량
        { name: 'PRICE', type: 'number' }, // 가용재고
        { name: 'AMOUNT', type: 'number' }, // 가용재고
        { name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi' }, // 가용재고
      ],
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA304_02_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    storeMaterialItemLog: {
      autoLoad: false,
      fields: [
        {
          name: 'DIRECT_MATERIAL_COST_OPTIME',
          type: 'date',
          dateReadFormat: 'Ymd',
        },
      ],
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA304_03_LIST',
        reader: {
          type: 'json',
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

    cboStore_MAT_GBN: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_01_COMBO',
        extraParams: {
          SYS_ID: window.localStorage.getItem('sysId'),
          LANG_CD: window.localStorage.getItem('lang'),
          TAC_CODE: 'A0405',
          DR_CR_FLAG: '0',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
  },
});
