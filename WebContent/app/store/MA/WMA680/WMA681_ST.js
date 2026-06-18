Ext.define("iPlusERP.store.MA.WMA680.WMA681_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA681_ST",

  stores: {
    store_01: {
      autoLoad: false,
      fields: [
        { name: "SELECT_FLAG", type: "bool" },
        { name: "SAFE_INVOICE", type: "number" },
        { name: "UNIT_WEIGHT", type: "number" },
        { name: "UPRICE", type: "number" },
        { name: "MAX_INPUT_DATE", type: "date", dateReadFormat: "Ymd" },
        { name: "MAX_OUTPUT_DATE", type: "date", dateReadFormat: "Ymd" },
        { name: "RATE", type: "number" },
        { name: "NOW_QTY", type: "number" },
        { name: "UNIT_UPRICE", type: "number" },
        { name: "NOW_QTY_AMT", type: "number" },
      ],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA680/jvWMA681_01_LIST",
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
    panelStore_WareHouse: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO100/jvWCO103_01_LIST", // 만들어야 돼 창고가 달라
        extraParams: {
          FACTORY_CODE: "000001",
          TYPE_FLAG: "1,2,3",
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
    storeCombo_01: {
      // 품목계정
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/MA/WMA680/jvWMA681_01_COMBO",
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
    storeCombo_02: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          CODE_ID1: "102",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
  },
});
