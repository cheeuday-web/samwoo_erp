Ext.define("iPlusERP.store.MA.WMA300.WMA301_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA301_ST",
  stores: {
    gridStore_OutExe1: {
      autoLoad: false,
      remoteSort: false,
      // grouper: {
      //   groupFn: function (item) {
      //     return Ext.util.Format.date(item.get("ORDER_NO"), "Y-m-d") + " " + item.get("ORDER_NO");
      //   },
      // },
      fields: [
        { name: "SELECT", type: "bool" },
        { name: "INSPECTFLAG", type: "bool" },
        { name: "M_ORDER_QTY", type: "float" },
        { name: "M_ORDER_QTY", type: "float" },
        { name: "M_ENABLE_QTY", type: "float" },
        { name: "M_NGD_QTY", type: "float" },
        { name: "DELIVERY_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "ORDER_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
      ],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA301_03_LIST",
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
    gridStore_OutExe2: {
      autoLoad: false,
      fields: [
        { name: "SELECT", type: "bool" },
        { name: "ACTION_VIEW_FLAG", type: "bool" },
        { name: "DELETE", type: "bool" },
        { name: "INSPECTFLAG", type: "bool" },
        { name: "PRINT_FLAG", type: "bool" },
        { name: "ORDER_QTY", type: "float" },
        { name: "ORDER_UPRICE", type: "float" },
        { name: "ORDER_AMOUNT", type: "float" },
        { name: "FAKE_INPUT_QTY", type: "float" },
        { name: "FAKE_INPUT_UPRICE", type: "float" },
        { name: "FAKE_INPUT_AMOUNT", type: "float" },
        { name: "ENABLE_QTY", type: "float" },
        { name: "ORDER_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "DELIVERY_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "FAKE_INPUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
      ],
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA301_04_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA301_04_LIST",
          update: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA301_04_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA301_04_IUD",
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

    formStore_OutExe: {
      autoLoad: false,
      fields: [
        { name: "SELECT", type: "bool" },
        { name: "DELETE", type: "bool" },
        { name: "ORDER_QTY", type: "float" },
        { name: "ORDER_UPRICE", type: "float" },
        { name: "ORDER_AMOUNT", type: "float" },
        { name: "FAKE_INPUT_QTY", type: "float" },
        { name: "FAKE_INPUT_UPRICE", type: "float" },
        { name: "FAKE_INPUT_AMOUNT", type: "float" },
        { name: "ORDER_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "DELIVERY_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "FAKE_INPUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
      ],
      proxy: {
        type: "ajax",
        api: {
          //					create: Ext.manifest.api_url + '/com/SA/WSA400/jvWMA301_04_IUD',
          read: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA301_04_LIST",
          //					update: Ext.manifest.api_url + '/com/SA/WSA400/jvWMA301_04_IUD',
          //					destroy: Ext.manifest.api_url + '/com/SA/WSA400/jvWMA301_04_IUD'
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
