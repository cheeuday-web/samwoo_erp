Ext.define("iPlusERP.store.PR.WPR200.WPR208_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WPR208",

  stores: {
    gridStoreOutOrder: {
      fields: [
        {
          name: "ORDER_DATE",
          type: "date",
          dateWriteFormat: "Ymd",
          dateReadFormat: "Ymd",
        },
        {
          name: "OUT_DATE",
          type: "date",
          dateWriteFormat: "Ymd",
          dateReadFormat: "Ymd",
        },
        {
          name: "DELIVERY_DATE",
          type: "date",
          dateWriteFormat: "Ymd",
          dateReadFormat: "Ymd",
        },
        {
          name: "INSPECT_REG_TIME",
          type: "date",
          dateWriteFormat: "YmdHi",
          dateReadFormat: "YmdHi",
        },
        {
          name: "MAX_INPUT_DATE",
          type: "date",
          dateWriteFormat: "Ymd",
          dateReadFormat: "Ymd",
        },
        { name: "DIRECT_ORDER_QTY", type: "number" },
        { name: "ORDER_QTY", type: "number" },
        { name: "REST_QTY", type: "number" },
        { name: "FAKE_INPUT_QTY", type: "number" },
        { name: "ORDER_UPRICE", type: "number" },
        { name: "ORDER_AMOUNT", type: "number" },
        { name: "SUM_OUTPUT_QTY", type: "number" },
        { name: "SAFE_INVOICE", type: "number" },
        { name: "INSPECT_QTY", type: "number" },
        { name: "GD_QTY", type: "number" },
        { name: "NGD_QTY", type: "number" },
        { name: "INSPECT_AMOUNT", type: "number" },
        { name: "FAKE_INPUT_CLOSING_FLAG", type: "bool" },
      ],
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/PR/WPR200/jvWPR208_01_LIST",
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
    storeCombo_01: {
      // 사업장 콤보
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/SA/WSA400/jvWSA401_01_COMBO",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
    storeCombo_SettleConn: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          CODE_ID1: "549",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
    storeCombo_OrderGbn: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_01_COMBO",
        extraParams: {
          TAC_CODE: "A0403",
          DR_CR_FLAG: "0",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
    storeCombo_Plant: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          CODE_ID1: "132",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
  },
});
