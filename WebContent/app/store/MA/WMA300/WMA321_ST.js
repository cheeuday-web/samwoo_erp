Ext.define("iPlusERP.store.MA.WMA300.WMA321_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA321_ST",

  stores: {
    store_01: {
      autoLoad: false,
      fields: [
        { name: "CHECK_FLAG", type: "bool" },
        { name: "INPUT_VC_FLAG", type: "bool" },
        {
          name: "EXPIRE_DATE",
          type: "date",
          dateWriteFormat: "Ymd",
          Econvert: function (v, record) {
            return v != null && v != 0 ? new Date(v) : null;
          },
        },
        {
          name: "MANUFACTURE_DATE",
          type: "date",
          dateWriteFormat: "Ymd",
          Econvert: function (v, record) {
            return v != null && v != 0 ? new Date(v) : null;
          },
        },
        {
          name: "INPUT_DATE",
          type: "date",
          dateWriteFormat: "Ymd",
          Econvert: function (v, record) {
            return v != null && v != 0 ? new Date(v) : null;
          },
        },

        { name: "INPUT_QTY", type: "number" },
        { name: "OLD_INPUT_QTY", type: "number" },
        { name: "INPUT_UPRICE", type: "number" },
        { name: "INPUT_AMOUNT", type: "number" },
        { name: "VALUE_ADDED_TAX", type: "number" },
        { name: "INSPECT_QTY", type: "number" },
      ],
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_01_IUD",
          update: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_01_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_01_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_01_LIST",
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
    gridStore_OutExe1: {
      autoLoad: false,
      fields: [
        { name: "CHECK_FLAG", type: "bool" },
        { name: "INPUT_VC_FLAG", type: "bool" },
        { name: "EXPIRE_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "MANUFACTURE_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "INPUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Y-m-d" },
        { name: "ORDER_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "INPUT_QTY", type: "number" },
        { name: "OLD_INPUT_QTY", type: "number" },
        { name: "INPUT_UPRICE", type: "number" },
        { name: "INPUT_AMOUNT", type: "number" },
        { name: "VALUE_ADDED_TAX", type: "number" },
        { name: "INSPECT_QTY", type: "number" },
        { name: "ENABLE_QTY", type: "number" },
      ],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_02_LIST",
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
    gridStore_OutExe2: {
      autoLoad: false,
      fields: [
        { name: "CHECK_FLAG", type: "bool" },
        { name: "DELETE", type: "bool" },
        { name: "INPUT_VC_FLAG", type: "bool" },
        { name: "IMPORT_FLAG", type: "bool" },
        { name: "EXPIRE_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "MANUFACTURE_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "INPUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Y-m-d" },
        { name: "INPUT_QTY", type: "number" },
        { name: "OLD_INPUT_QTY", type: "number" },
        { name: "INPUT_UPRICE", type: "number" },
        { name: "INPUT_AMOUNT", type: "number" },
        { name: "VALUE_ADDED_TAX", type: "number" },
        { name: "INSPECT_QTY", type: "number" },
        { name: "INPUT_UNIT_QTY", type: "number" },
      ],
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_03_IUD",
          update: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_03_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_03_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_03_LIST",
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
    formStore_OutExe: {
      autoLoad: false,
      fields: [],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_03_LIST",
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
    cboStore_Factory: {
      autoLoad: false,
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
    cboStore_InputRegType: {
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
    storeCombo_Currency: {
      // 외화통화
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO100/jvWCO110_01_LIST",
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
    store_Currency: {
      // 환율정보
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/SA/WSA300/jvWSA311_GET_CURRENCY_RATE",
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
