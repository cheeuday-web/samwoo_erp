Ext.define("iPlusERP.store.MA.WMA360.WMA363_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA363_ST",

  stores: {
    store_01: {
      autoLoad: false,
      fields: [
        { name: "CHECK_FLAG", type: "bool" },
        { name: "INPUT_CLOSING_FLAG", type: "bool" },
        { name: "INPUT_VC_FLAG", type: "bool" },
        { name: "INPUT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "EXPIRE_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "MANUFACTURE_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "VC_REQ_MONTH", type: "date", dateWriteFormat: "Ym", dateReadFormat: "Ym" },
        { name: "VC_REQ_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "INPUT_QTY", type: "number" },
        { name: "OLD_INPUT_QTY", type: "number" },
        { name: "INPUT_UPRICE", type: "number" },
        { name: "INPUT_AMOUNT", type: "number" },
        { name: "VALUE_ADDED_TAX", type: "number" },
        { name: "INSPECT_QTY", type: "number" },
        { name: "INPUT_CNT", type: "number" },
        { name: "INPUT_AMOUNT", type: "number" },
        { name: "SETTLE_CNT", type: "number" },
        { name: "SETTLE_AMOUNT", type: "number" },
      ],
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_01_IUD",
          update: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_01_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_01_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_01_LIST",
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
    store_02: {
      autoLoad: false,
      fields: [
        { name: "CHECK_FLAG", type: "bool" },
        { name: "INPUT_CLOSING_FLAG", type: "bool" },
        { name: "INPUT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "EXPIRE_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "MANUFACTURE_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "VC_REQ_MONTH", type: "date", dateWriteFormat: "Ym", dateReadFormat: "Ym" },
        { name: "INPUT_QTY", type: "number" },
        { name: "OLD_INPUT_QTY", type: "number" },
        { name: "INPUT_UPRICE", type: "number" },
        { name: "INPUT_AMOUNT", type: "number" },
        { name: "VALUE_ADDED_TAX", type: "number" },
        { name: "INSPECT_QTY", type: "number" },
        { name: "INPUT_CNT", type: "number" },
        { name: "SETTLE_CNT", type: "number" },
        { name: "SETTLE_AMOUNT", type: "number" },
      ],
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_02_IUD",
          update: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_02_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_02_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_02_LIST",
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
      autoLoad: true,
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
    cboStore_InputRegType: {
      autoLoad: true,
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
    GridCboStore_OrderGBN: {
      // 발주구분
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO310/jvWCO315_01_COMBO",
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
