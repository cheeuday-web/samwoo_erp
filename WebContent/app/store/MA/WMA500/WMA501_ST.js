Ext.define("iPlusERP.store.MA.WMA500.WMA501_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA501_ST",
  stores: {
    gridStore_Req: {
      autoLoad: false,
      remoteSort: false,
      //			grouper: {
      //				groupFn: function(item) {
      //					return Ext.util.Format.date(item.get('M_ORDER_DATE'), 'Y-m-d') + ' ' + item.get('M_CUSTOMER_NAME')
      //				}
      //			},
      fields: [
        { name: "MAT_SEQ", type: "float" },
        { name: "T_ORDER_HISTNO", type: "float" },
        { name: "T_ORDER_SEQNO", type: "float" },
        { name: "OUT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "REG_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "SAVE_TIME_STOCK_QTY", type: "float" },
        { name: "ORDER_QTY", type: "float" },
        { name: "DELETE", type: "bool" },
      ],
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA501_02_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA501_01_LIST",
          update: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA501_02_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA501_02_IUD",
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
    formStore: {
      autoLoad: false,
      remoteSort: false,
      //			grouper: {
      //				groupFn: function(item) {
      //					return Ext.util.Format.date(item.get('M_ORDER_DATE'), 'Y-m-d') + ' ' + item.get('M_CUSTOMER_NAME')
      //				}
      //			},
      fields: [
        { name: "OUT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "REG_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "SAVE_TIME_STOCK_QTY", type: "float" },
        { name: "ORDER_QTY", type: "float" },
      ],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA500/jvWMA501_01_LIST",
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
    cboStore_Warehouse: {
      autoLoad: true,
      extraParams: {
        FACTORY_CODE: "000001",
        PLANT_CODE: "",
        TYPE_FLAG: "",
      },

      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO100/jvWCO103_01_LIST",
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
    cboStore_WAREHOUSE_01: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO100/jvWCO103_01_LIST",
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
  },
});
