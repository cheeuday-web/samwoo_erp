/***************************************************************************
 * 프로그램명 : 구매자재>구매등록>구매확정 등록 
 * 파  일  명 : WMA104_ST.js
 * 작  성  자 : 최종윤
 * 작  성  일 : 2018.11.21
 * 수정이력 
 *    1. 2018.11.21
 *       - 수정자   : 최종윤
 *       - 수정내역 : 

 * 설      명 : 구매확정화면 store
 ***************************************************************************/
Ext.define("iPlusERP.store.MA.WMA100.WMA104_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA104_ST",

  stores: {
    storeCombo_01: {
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
    gridStore_ReqMainList: {
      // 구매요청현황 스토어
      fields: [
        { name: "DELETE_FLAG", type: "bool" },
        { name: "CHECK_FLAG", type: "bool" },
      ],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA104_01_LIST",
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
    gridStore_ReqDetailList: {
      // 구매요청세부내역 스토어
      fields: [
        { name: "DELETE_FLAG", type: "bool" },
        { name: "CHECK_FLAG", type: "bool" },
        { name: "PURCHASE_QTY", type: "float" },
        { name: "PURCHASE_UPRICE", type: "float" },
        { name: "PURCHASE_AMT", type: "float" },
        { name: "REQ_QTY", type: "float" },
        { name: "ESTIMATE_UPRICE", type: "float" },
        { name: "CNFRM_DELIVERY_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
        { name: "DELIVERY_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
      ],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA104_03_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA104_03_LIST",
          update: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA104_03_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA104_03_IUD",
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

    cboStore_OrderGBN: {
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
  },
});
