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
Ext.define("iPlusERP.store.MA.WMA300.WMA321_WIN01", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WMA321_WIN01",
  stores: {
    store_01: {
      autoLoad: false,
      fields: [{ name: "SELECT", type: "bool" }],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_WIN01_01_LIST",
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
        { name: "DELETE", type: "bool" },
        { name: "OUTPUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Y-m-d" },
      ],
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/MA/WMA300/jvWMA321_WIN01_02_LIST",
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
  },
});
