Ext.define("iPlusERP.store.MA.WMA100.WMA105_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA105_ST",
  stores: {
    gridStore_01: {
      autoLoad: false,
      fields: [
        { name: "SELECT", type: "bool" },
        { name: "DELIVERY_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "ORDER_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
      ],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA105_01_LIST",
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
        //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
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
    gridStore_02: {
      autoLoad: false,
      fields: [
        { name: "SELECT_FLAG", type: "bool" },
        { name: "ORDER_QTY", type: "float" },
        { name: "NOT_INPUT_QTY", type: "number" },
        { name: "NOT_OUTPUT_QTY", type: "number" },
        { name: "MAT_REQ_QTY", type: "number" },
        { name: "INPUT_UPRICE", type: "number" },
        { name: "OVER_QTY", type: "number" },
        { name: "ORDER_QTY", type: "number" },
        { name: "OUTPUT_QTY", type: "number" },
        { name: "NOW_QTY", type: "number" },
        { name: "ORDER_UPRICE", type: "float" },
        { name: "ORDER_AMOUNT", type: "float" },

        { name: "ORDER_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "DELIVERY_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
      ],
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA105_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA105_02_LIST",
          update: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA105_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA105_IUD",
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
        //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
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
    storeCombo_Plant: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
          CODE_ID1: "132",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
    store_ClosingDate: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/common/jvStoreFunction_InOutClose",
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
  },
});
