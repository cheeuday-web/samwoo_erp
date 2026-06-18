/***************************************************************************
 * 프로그램명 : 구매자재>구매등록>구매요청 등록 
 * 파  일  명 : WMA127_ST.js
 * 작  성  자 : 최종윤
 * 작  성  일 : 2018.11.21
 * 수정이력 
 *    1. 2018.11.21
 *       - 수정자   : 최종윤
 *       - 수정내역 : 

 * 설      명 : 구매요청화면 store
 ***************************************************************************/
Ext.define("iPlusERP.store.MA.WMA100.WMA103_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA103_ST",

  stores: {
    storeCombo_01: {
      // 사업장
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        },
        extraParams: {
          SYS_ID: window.localStorage.getItem("sysId"),
          LANG_CD: window.localStorage.getItem("lang"),
          CODE_ID1: "131",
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
        { name: "PRINT_FLAG", type: "bool" },
        { name: "REQ_QTY", type: "float" },
      ],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA103_01_LIST",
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
        { name: "EMERGENCY_FLAG", type: "bool" },
        { name: "REQ_QTY", type: "number" },
        { name: "DELIVERY_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
      ],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA103_02_LIST",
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
