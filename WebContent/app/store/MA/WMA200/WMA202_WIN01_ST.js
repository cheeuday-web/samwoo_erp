/***************************************************************************
 * 프로그램명 : 구매자재>구매등록>구매확정 도움폼 조회
 * 파  일  명 : WMA104_WIN01_ST.js
 * 작  성  자 : 최종윤
 * 작  성  일 : 2018.11.21
 * 수정이력 
 *    1. 2018.11.21
 *       - 수정자   : 최종윤
 *       - 수정내역 : 

 * 설      명 : 구매확정화면 store
 ***************************************************************************/
Ext.define("iPlusERP.store.MA.WMA200.WMA202_WIN01_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA202_WIN01_ST",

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

    gridStore_ReqList: {
      // 구매요청현황 스토어
      autoLoad: false,
      fields: [
        { name: "CHECK_FLAG", type: "bool" },
        { name: "INSPECTFLAG", type: "bool" },
        { name: "EMERGENCY_FLAG", type: "bool" },
        { name: "SAVE_TIME_STOCK_QTY", type: "float" },
        { name: "NOW_QTY", type: "float" },

        { name: "PURCHASE_QTY", type: "float" },
        { name: "ORDER_QTY", type: "float" },
        { name: "CNFRM_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "DELIVERY_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
        { name: "CNFRM_DELIVERY_DATE", type: "date", dateWriteFormat: "Ymd", dateReadFormat: "Ymd" },
      ],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA200/jvWMA202_WIN01_01_LIST",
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
