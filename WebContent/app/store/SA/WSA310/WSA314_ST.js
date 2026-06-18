Ext.define('iPlusERP.store.SA.WSA310.WSA314_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WSA314',

  stores: {
    store01: {
      fields:[
        {name: 'SHIP_ORDER_QTY', type: 'number'},
        {name: 'SHIPPING_QTY', type: 'number'},
        {name: 'RATIO', type: 'float'},
        {name: 'WEEK_DELAY', type: 'float'},
        {name: 'MONTH_DELAY', type: 'float'},
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA310/jvWSA314_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data'
        },
      },
    },
    store02: {
      fields:[
        {name: 'ORDER_QTY', type: 'number'},
        {name: 'INPUT_QTY', type: 'number'},
        {name: 'RATIO', type: 'float'},
        {name: 'WEEK_DELAY', type: 'float'},
        {name: 'MONTH_DELAY', type: 'float'},
      ],
      autoLoad: false,
      // eventsSuspended: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA310/jvWSA314_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data'
        },
      },
    },
    store03: {
      fields:[
        {name: 'PROD_PLAN_QTY', type: 'number'},
        {name: 'PROD_RSLT_QTY', type: 'number'},
        {name: 'RATIO', type: 'float'},
        {name: 'WEEK_DELAY', type: 'float'},
        {name: 'MONTH_DELAY', type: 'float'},
      ],
      autoLoad: false,
      // eventsSuspended: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA310/jvWSA314_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data'
        },
      },
    },

    storeCombo_Plant: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '132',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // 선택사항 => 수주구분 cbo
    cboStoreOrderGbn: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_COMBO_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
  },
});
