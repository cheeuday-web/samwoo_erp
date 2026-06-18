/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>구매단가 현황
 * 파  일  명 : WCO327_ST.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2025.01.06
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 구매단가현황 조회
 ***************************************************************************/
Ext.define("iPlusERP.store.CO.WCO320.WCO327_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WCO327_ST",

  stores: {
    // 메인
    store_01: {
      autoLoad: false,
      fields: [
        { name: "CHECK_FLAG", type: "bool" },
        { name: "REVISION_DATE", type: "date", dateReadFormat: "Ymd" },
        { name: "DEFAULT_CUST", type: "bool" },
        { name: "ID_AMOUNT", type: "number" },
        { name: "RATE", type: "number" },
        { name: "NOW_UPRICE", type: "number" },
        { name: "NOW_FOR_UPRICE", type: "number" },
        { name: "NOW_TIME", type: "date", dateReadFormat: "Ymd" },
        { name: "PRE_UPRICE", type: "number" },
        { name: "PRE_FOR_UPRICE", type: "number" },
      ],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/CO/WCO320/jvWCO327_01_LIST",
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
    // 사업장
    storeCombo_Plant: {
      autoLoad: true,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
        extraParams: {
          CODE_ID1: "132",
        },
        reader: {
          type: "json",
          rootProperty: "data",
        },
      },
    },
    storeCombo_01: {
      // 품목계정
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/CO/WCO320/jvWCO327_01_COMBO",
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
      data: [
        { CODE_ID: "2", CODE_NAME: "단가변동" },
        { CODE_ID: "1", CODE_NAME: "신규등록" },
        { CODE_ID: "0", CODE_NAME: "전체" },
      ],
    },
  },
});
