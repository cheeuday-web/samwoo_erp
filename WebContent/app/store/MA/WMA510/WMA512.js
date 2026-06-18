Ext.define("iPlusERP.store.MA.WMA510.WMA512", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA512",
  stores: {
    store_01: {
      autoLoad: false,
      fields: [
        { name: "OUT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "REG_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "TAGET_VC_FLAG", type: "bool" },
        { name: "SELECT", type: "bool" },
        { name: "INPUT_UPRICE", type: "float" },
        { name: "INPUT_AMOUNT", type: "float" },
        { name: "OUTPUT_UNIT_QTY", type: "number" },
        { name: "OUTPUT_QTY", type: "number" },
        { name: "ORDER_QTY", type: "float" },
        { name: "ORDER_UNIT_QTY", type: "float" },
        { name: "PRINT_FLAG", type: "bool" },
      ],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA512_01_LIST",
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

    store_02: {
      autoLoad: false,
      fields: [
        { name: "TAGET_VC_FLAG", type: "bool" },
        { name: "PRINT_FLAG", type: "bool" },
      ],
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA512_01_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA512_02_LIST",
          update: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA512_01_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA512_01_IUD",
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

    cboStore_WareHouse_Out: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA513_WAREHOUSE_OUT_LIST",
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },

    cboStore_WareHouse_In: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/MA/WMA510/jvWMA513_WAREHOUSE_IN_LIST",
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
  },
});
