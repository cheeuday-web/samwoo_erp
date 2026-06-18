Ext.define("iPlusERP.store.MA.WMA620.WMA629", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA629",

  stores: {
    store_01: {
      fields: [
        { name: "CHECK_FLAG", type: "bool" },
        { name: "IO_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "EXPIRE_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "MANUFACTURE_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
      ],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          // create: Ext.manifest.api_url + "/com/MA/WMA620/jvWMA601_01_IUD",
          // update: Ext.manifest.api_url + "/com/MA/WMA620/jvWMA601_01_IUD",
          // destroy: Ext.manifest.api_url + "/com/MA/WMA620/jvWMA601_01_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA620/jvWMA629_01_LIST",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
        writer: {
          type: "json",
          //그리드 row의 모든값 전송
          writeAllFields: true,
          //필수속성값
          encode: true,
          //server (request param id)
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
