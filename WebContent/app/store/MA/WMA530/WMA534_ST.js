Ext.define("iPlusERP.store.MA.WMA530.WMA534_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA534_ST",
  stores: {
    store_01: {
      autoLoad: false,
      fields: [
        { name: "OUTPUT_FLAG1", type: "bool" },
        { name: "OUTPUT_FLAG2", type: "bool" },
        { name: "OUTPUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "REG_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "SUBUL_UPRICE", type: "number" },
        { name: "ORDER_QTY", type: "number" },
        { name: "ORDER_AMT", type: "number" },
        { name: "OUTPUT_QTY", type: "number" },
        { name: "OUTPUT_AMT", type: "number" },
        { name: "OUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "SELECT_FLAG", type: "bool" },
        { name: "DELETE_FLAG", type: "bool" },
      ],
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA530/jvWMA534_01_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA530/jvWMA534_01_LIST",
          update: Ext.manifest.api_url + "/com/MA/WMA530/jvWMA534_01_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA530/jvWMA534_01_IUD",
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
    storeCombo_OUTPUT_STATUS: {
      data: [
        { CODE_ID: "0", CODE_NAME: "출고전" },
        { CODE_ID: "1", CODE_NAME: "출고중" },
        { CODE_ID: "2", CODE_NAME: "완료" },
      ],
    },
  },
});
