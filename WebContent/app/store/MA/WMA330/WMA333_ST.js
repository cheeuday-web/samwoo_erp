/***************************************************************************
 * 프로그램명 : 구매자재>자재입고관리>발주대비 입고현황
 * 파  일  명 : WMA333_ST
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.07.25
 * 수정이력 
 *    1. 2023.07.25
 *       - 수정자   :
 *       - 수정내역 : 

 * 설      명 : 발주대비 입고현황 store
 ***************************************************************************/
Ext.define("iPlusERP.store.MA.WMA330.WMA333_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA333_ST",

  stores: {
    store_01: {
      autoLoad: false,
      remoteSort: false,
      fields: [
        { name: "ORDER_UPRICE", type: "float" },
        { name: "ORDER_QTY", type: "float" },
        { name: "INPUT_QTY", type: "float" },
        { name: "INPUT_UPRICE", type: "float" },
        { name: "INPUT_AMT", type: "float" },
        { name: "ORDER_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "DELIVERY_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "INPUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
      ],
      proxy: {
        type: "ajax",
        api: {
          //					create: Ext.manifest.api_url + '/com/MA/WMA530/jvWMA533_03_IUD',
          read: Ext.manifest.api_url + "/com/MA/WMA330/jvWMA333_01_LIST",
          //					update: Ext.manifest.api_url + '/com/MA/WMA530/jvWMA533_03_IUD',
          //					destroy: Ext.manifest.api_url + '/com/MA/WMA530/jvWMA533_03_IUD'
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

    panelStore_WareHouse_02: {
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
