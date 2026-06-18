Ext.define("iPlusERP.store.MA.WMA200.WMA213_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA213_ST",

  stores: {
    store_01: {
      autoLoad: false,
      fields: [
        { name: "INSPECTFLAG", type: "bool" },
        { name: "DELETE_FLAG", type: "bool" },
        { name: "CHECK_FLAG", type: "bool" },
        { name: "ORDER_QTY", type: "number" },
        { name: "ORDER_UPRICE", type: "number" },
        { name: "ORDER_AMOUNT", type: "number" },
        { name: "ORDER_VAT_AMT", type: "number" },

        {
          name: "ORDER_AMOUNT_TOTAL",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
        {
          name: "INPUT_QTY",
          type: "float",
          convert: function (value) {
            return value > 0 ? parseFloat(value) : null;
          },
        },
      ],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA213_01_LIST",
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
    cbostore_VatFlag: {
      //부가세포함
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
    cbostore_VatGbn: {
      //부가세구분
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
    cboStore_Plant: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        },
        extraParams: {
          CODE_ID1: "132",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
    cboStore_WareHouse: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO100/jvWCO103_01_LIST",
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
