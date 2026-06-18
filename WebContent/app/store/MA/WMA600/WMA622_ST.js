Ext.define("iPlusERP.store.MA.WMA600.WMA622_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA622_ST",

  stores: {
    store_01: {
      autoLoad: false,
      fields: [
        { name: "IWOL_QTY", type: "float" },
        { name: "IN_QTY", type: "float" },
        { name: "OUT_QTY", type: "float" },
        { name: "CUR_QTY", type: "float" },
        { name: "UPRICE", type: "float" },
        { name: "IWOL_AMOUNT", type: "float" },
        { name: "IN_AMOUNT", type: "float" },
        { name: "OUT_AMOUNT", type: "float" },
        { name: "CUR_AMOUNT", type: "float" },
        { name: "STOCK_UPRICE", type: "float" },
        { name: "STOCK_AMT", type: "float" },
      ],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA600/jvWMA622_01_LIST",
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
        { name: "IN_QTY", type: "number" },
        { name: "OUT_QTY", type: "number" },
        { name: "CUR_QTY", type: "number" },
        { name: "STOCK_UPRICE", type: "number" },
        { name: "STOCK_AMT", type: "number" },
      ],

      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA600/jvWMA622_02_LIST",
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
    store_03: {
      autoLoad: false,
      fields: [
        { name: "IN_QTY", type: "number" },
        { name: "OUT_QTY", type: "number" },
        { name: "CUR_QTY", type: "number" },
        { name: "STOCK_UPRICE", type: "number" },
        { name: "STOCK_AMT", type: "number" },
      ],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA600/jvWMA622_03_LIST",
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
    store_04: {
      autoLoad: false,
      fields: [
        { name: "IN_QTY", type: "number" },
        { name: "OUT_QTY", type: "number" },
        { name: "CUR_QTY", type: "number" },
        { name: "STOCK_UPRICE", type: "number" },
        { name: "STOCK_AMT", type: "number" },
      ],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA600/jvWMA622_04_LIST",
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
        url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_01_COMBO",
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
    panelStore_WareHouse: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        //				url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_LIST',
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetWareHouse",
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
    panelStore_WareHouseType: {
      data: [
        { CODE_ID: "1", CODE_NAME: "제품창고" },
        { CODE_ID: "2", CODE_NAME: "생산현장창고" },
        { CODE_ID: "3", CODE_NAME: "자재창고" },
        { CODE_ID: "4", CODE_NAME: "외부창고" },
        // { CODE_ID: "5", CODE_NAME: "사급창고" },
      ],
    },
    panelStore_Plant: {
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
  },
});
