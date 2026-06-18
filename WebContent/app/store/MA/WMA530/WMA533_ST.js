Ext.define("iPlusERP.store.MA.WMA530.WMA533_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA533",
  stores: {
    store_01: {
      autoLoad: false,
      remoteSort: false,

      fields: [
        { name: "SELECT", type: "bool" },
        { name: "PRINT_FLAG", type: "bool" },
        { name: "ESTIMATE_PRICE", type: "float" },
        { name: "NEGO_AMOUNT", type: "float" },
        { name: "ORDER_UPRICE_QTY", type: "float" },
        { name: "ORDER_PRICE", type: "float" },
        { name: "ORDER_AMOUNT", type: "float" },
        { name: "VAT_AMOUNT", type: "float" },
        { name: "TOTAL_AMOUNT", type: "float" },
        { name: "ORDER_FOR_PRICE", type: "float" },
        { name: "ORDER_FOR_AMOUNT", type: "float" },
        { name: "ORDER_UNIT_QTY", type: "float" },
        { name: "SHIP_UNIT_QTY", type: "float" },
        { name: "SHIPPING_QTY", type: "float" },
        { name: "OUTPUT_QTY", type: "float" },
        { name: "TOTOUTPUT_QTY", type: "float" },
        { name: "ORDER_AMT", type: "float" },
        { name: "SUBUL_UPRICE", type: "float" },
        { name: "OUTPUT_AMT", type: "float" },
        { name: "M_ORDER_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "OUTPUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "OUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
      ],
      proxy: {
        type: "ajax",
        api: {
          //					create: ipAddr + '/com/MA/WMA530/jvWMA533_03_IUD',
          read: Ext.manifest.api_url + "/com/MA/WMA530/jvWMA533_01_LIST",
          //					update: ipAddr + '/com/MA/WMA530/jvWMA533_03_IUD',
          //					destroy: ipAddr + '/com/MA/WMA530/jvWMA533_03_IUD'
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
    panelStore_MaterialFlag: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_01_COMBO",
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
    panelStore_WareHouse_01: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO100/jvWCO103_01_LIST",
        extraParams: {
          FACTORY_CODE: "000001",
          PLANT_CODE: "",
          TYPE_FLAG: "1,3",
          NOW_QTY_FLAG: "",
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
    panelStore_WareHouse_02: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO100/jvWCO103_01_LIST",
        extraParams: {
          FACTORY_CODE: "000001",
          PLANT_CODE: "",
          TYPE_FLAG: "1,2,3,4",
          NOW_QTY_FLAG: "",
          GUBUN: "1",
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
    storeCombo_OUTPUT_STATUS: {
      data: [
        { CODE_ID: "2", CODE_NAME: "미완료" },
        { CODE_ID: "1", CODE_NAME: "완료" },
        { CODE_ID: "0", CODE_NAME: "전체" },
      ],
    },
  },
});
