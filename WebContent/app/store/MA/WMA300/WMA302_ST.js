Ext.define("iPlusERP.store.MA.WMA300.WMA302_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA302_ST",

  stores: {
    store_01: {
      autoLoad: false,
      fields: [
        { name: "CHECK_FLAG", type: "bool" },
        { name: "FAKE_FLAG", type: "bool" },
        { name: "INSPECT_FLAG", type: "bool" },
        { name: "INPUT_FLAG", type: "bool" },
        { name: "INSPECTFLAG", type: "bool" },
        { name: "INSPECT_CONF_FLAG", type: "bool" },
        { name: "FAKE_INPUT_AMOUNT", type: "number" },
        { name: "ORDER_QTY", type: "number" },
        { name: "ORDER_UPRICE", type: "number" },
        { name: "ORDER_AMOUNT", type: "number" },
        { name: "FAKE_INPUT_QTY", type: "number" },
        { name: "FAKE_UNIT_QTY", type: "number" },
        { name: "INPUT_UNIT_QTY", type: "number" },
        { name: "INPUT_QTY", type: "number" },
        { name: "GD_QTY", type: "number" },
        { name: "NGD_QTY", type: "number" },
        { name: "INPUT_REQ_QTY", type: "number" },
        { name: "FAKE_INPUT_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "EXPIRE_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "MANUFACTURE_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "DELIVERY_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "ORDER_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
      ],
      proxy: {
        type: "ajax",
        api: {
          //					create: Ext.manifest.api_url + '/com/MA/WMA300/jvWMA301_01_IUD',
          //					update: Ext.manifest.api_url + '/com/MA/WMA300/jvWMA301_01_IUD',
          //					destroy: Ext.manifest.api_url + '/com/MA/WMA300/jvWMA301_01_IUD',
          read: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA302_01_LIST",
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
    panelStore_MaterialFlag: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO300/jvStoreFunction_GetTCO101",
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
