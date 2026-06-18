Ext.define("iPlusERP.store.MA.WMA100.WMA107_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA107_ST",

  stores: {
    store_01: {
      autoLoad: false,
      fields: [
        { name: "ORDER_CLOSING_FLAG", type: "bool" },
        { name: "CNFRM_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "DELIVERY_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "CNFRM_DELIVERY_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "CNFRM_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "REQ_QTY", type: "float" },
        { name: "PURCHASE_QTY", type: "float" },
        { name: "ORDER_QTY", type: "float" },
      ],
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA107_01_IUD",
          update: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA107_01_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA107_01_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA107_01_LIST",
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
    storeCombo_Plant: {
      autoLoad: false,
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
    cboStore_Factory: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        },
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
          CODE_ID1: "301", // 사업장 코드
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
    cboStore_FakeRegType: {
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
  },
});
