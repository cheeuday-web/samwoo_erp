Ext.define("iPlusERP.store.MA.WMA680.WMA682", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA682",

  stores: {
    store_01: {
      fields: [
        { name: "CHECK_FLAG", type: "bool" },
        { name: "OUTPUT_QTY", type: "float",},
        { name: "INPUT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
		{ name: "ORDER_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
		{ name: "PROD_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
		{ name: "SHIPPING_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
		{ name: "PUR_INPUT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" }
      ],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA680/jvWMA682_01_LIST",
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
        // listeners: {
        //   exception: function (proxy, response, operation) {
        //     var obj = Ext.JSON.decode(response.responseText);
        //     Ext.MessageBox.show({
        //       title: "에러",
        //       msg: obj.message,
        //       icon: Ext.MessageBox.ERROR,
        //       buttons: Ext.Msg.OK,
        //     });
        //   },
        // },
      },
    },

    storeCombo_01: {
      data: [
        { CODE_ID: "455", CODE_NAME: "입고" },
        { CODE_ID: "456", CODE_NAME: "출고" },
      ],
    },

    storeCombo_02: {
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

    storeCombo_03: {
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
