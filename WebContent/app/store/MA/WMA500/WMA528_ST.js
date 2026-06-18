Ext.define("iPlusERP.store.MA.WMA500.WMA528_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA528_ST",

  stores: {
    store_01: {
      autoLoad: false,
      fields: [
        { name: "OUTPUT_SEQNO", type: "float" },
        { name: "T_ORDER_SEQNO", type: "float" },
        { name: "MAT_SEQ", type: "float" },
        { name: "ORDER_QTY", type: "float" },
        { name: "OUTPUT_QTY", type: "float" },
        { name: "SAVE_TIME_STOCK_QTY", type: "float" },
        { name: "OUTPUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "OUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "SELECT", type: "bool" },
        { name: "DELETE_FLAG", type: "bool" },
        { name: "NOW_QTY_CNT_01", type: "float" },
        { name: "NOW_QTY_CNT_02", type: "float" },
        { name: "NOW_QTY_CA_01", type: "float" },
        { name: "NOW_QTY_CA_02", type: "float" },
        { name: "NOW_QTY_EVC_01", type: "float" },
        { name: "NOW_QTY_EVC_02", type: "float" },
        { name: "DELETE_FLAG", type: "bool" },
        { name: "SELECT_CHECK", type: "bool" },
        { name: "SELECT_FLAG", type: "bool" },
        { name: "DELETE", type: "bool" },
        { name: "DELETE_CHECK", type: "bool" },
        { name: "CHECK", type: "bool" },
        { name: "CHECK_FLAG", type: "bool" },
      ],
      proxy: {
        type: "ajax",
        api: {
          // create: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA528_03_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA528_01_LIST",
          // update: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA528_03_IUD",
          // destroy: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA528_03_IUD",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
        writer: {
          type: "json",
          writeAllFields: true,
          encode: true,
          rootProperty: "data",
        },
        listeners: {
          exception: function (proxy, response, operation) {
            var obj = Ext.JSON.decode(response.responseText);
            Ext.MessageBox.show({
              title: "에러",
              msg: obj.message,
              icon: Ext.MessageBox.ERROR,
              buttons: Ext.Msg.OK,
            });
          },
        },
      },
    },
    store_02: {
      autoLoad: false,
      fields: [
        { name: "OUTPUT_SEQNO", type: "float" },
        { name: "T_ORDER_SEQNO", type: "float" },
        { name: "MAT_SEQ", type: "float" },
        { name: "ORDER_QTY", type: "float" },
        { name: "OUTPUT_QTY", type: "float" },
        { name: "SAVE_TIME_STOCK_QTY", type: "float" },
        { name: "OUTPUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "OUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "SELECT", type: "bool" },
        { name: "PRINT_FLAG", type: "bool" },
        { name: "DELETE_FLAG", type: "bool" },
        { name: "SELECT", type: "bool" },
        { name: "SELECT_CHECK", type: "bool" },
        { name: "SELECT_FLAG", type: "bool" },
        { name: "DELETE", type: "bool" },
        { name: "DELETE_CHECK", type: "bool" },
        { name: "CHECK", type: "bool" },
        { name: "CHECK_FLAG", type: "bool" },
      ],
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA528_03_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA528_02_LIST",
          update: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA528_03_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA528_03_IUD",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
        writer: {
          type: "json",
          writeAllFields: true,
          encode: true,
          rootProperty: "data",
        },
        listeners: {
          exception: function (proxy, response, operation) {
            var obj = Ext.JSON.decode(response.responseText);
            Ext.MessageBox.show({
              title: "에러",
              msg: obj.message,
              icon: Ext.MessageBox.ERROR,
              buttons: Ext.Msg.OK,
            });
          },
        },
      },
    },
    store_03: {
      autoLoad: false,
      fields: [
        { name: "OUTPUT_SEQNO", type: "float" },
        { name: "T_ORDER_SEQNO", type: "float" },
        { name: "MAT_SEQ", type: "float" },
        { name: "ORDER_QTY", type: "float" },
        { name: "OUTPUT_QTY", type: "float" },
        { name: "SAVE_TIME_STOCK_QTY", type: "float" },
        { name: "OUTPUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "OUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "DELETE_FLAG", type: "bool" },
        { name: "NOW_QTY_CNT_01", type: "float" },
        { name: "NOW_QTY_CNT_02", type: "float" },
        { name: "NOW_QTY_CA_01", type: "float" },
        { name: "NOW_QTY_CA_02", type: "float" },
        { name: "NOW_QTY_EVC_01", type: "float" },
        { name: "NOW_QTY_EVC_02", type: "float" },
      ],
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA528_03_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA528_02_LIST",
          update: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA528_03_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA528_03_IUD",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
        writer: {
          type: "json",
          writeAllFields: true,
          encode: true,
          rootProperty: "data",
        },
        listeners: {
          exception: function (proxy, response, operation) {
            var obj = Ext.JSON.decode(response.responseText);
            Ext.MessageBox.show({
              title: "에러",
              msg: obj.message,
              icon: Ext.MessageBox.ERROR,
              buttons: Ext.Msg.OK,
            });
          },
        },
      },
    },
    cboStore_Factory: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
        writer: {
          type: "json",
          writeAllFields: true,
          encode: true,
          rootProperty: "data",
        },
      },
    },
    cboStore_ProdDept: {
      // 생산부서
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        reader: {
          type: "json",
          rootProperty: "data",
        },
        writer: {
          type: "json",
          writeAllFields: true,
          encode: true,
          rootProperty: "data",
        },
      },
    },
    cboStore_FakeRegType: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
        writer: {
          type: "json",
          writeAllFields: true,
          encode: true,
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
    cboStore_OutFlag: {
      data: [
        { CODE_ID: "0", CODE_NAME: "요청" },
        { CODE_ID: "1", CODE_NAME: "출고" },
      ],
    },
  },
});
