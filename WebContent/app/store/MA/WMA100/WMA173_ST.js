/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>안전재고 등록 
 * 파  일  명 : WMA127_ST.js
 * 작  성  자 : 최종윤
 * 작  성  일 : 2018.11.13
 * 수정이력 
 *    1. 2018.11.13
 *       - 수정자   : 최종윤
 *       - 수정내역 : 

 * 설      명 : 안전재고등록화면 store
 ***************************************************************************/
Ext.define("iPlusERP.store.MA.WMA100.WMA173_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA173",

  stores: {
    gridStore_OrderGbn: {
      // 발주구분 스토어
      fields: [
        { name: "DELETE_FLAG", type: "bool" },
        { name: "SUBUL_USE_FLAG", type: "bool" },
      ],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          create: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA173_01_IUD",
          read: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA173_01_LIST",
          update: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA173_01_IUD",
          destroy: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA173_01_IUD",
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
