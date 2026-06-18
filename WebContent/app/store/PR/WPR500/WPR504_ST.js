/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산입고현황
 * 파  일  명 : WPR504_ST.js
 * 작  성  자 :
 * 작  성  일 :
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 생산입고현황 store
 ***************************************************************************/
Ext.define("iPlusERP.store.PR.WPR500.WPR504_ST", {
  extend: "Ext.app.ViewModel",
  alias: "viewmodel.WPR504",

  stores: {
    gridStore_01: {
      fields: [
        { name: "WORK_QTY", type: "number" },
		{ name: "INSPECT_NGD_QTY", type: "number" },
		{ name: "INSPECT_GD_QTY", type: "number" },
		{ name: "INSPECT_QTY", type: "number" },
		{ name: "INPUT_QTY", type: "number" },
		{ name: "LOT_CNT", type: "number" },
		{ name: "ORDER_QTY", type: "number" },
		{ name: "INPUT_AMT", type: "number" },
        { name: "INPUT_DATE", type: "date", dateReadFormat: "Ymd", dateWriteFormat: "Ymd" },
		{
         name: 'INSPECT_REQ_DATE',
         type: 'date',
         dateWriteFormat: 'Ymd',
         dateReadFormat: 'Ymd',
       },
       {
         name: 'INSPECT_DATE',
         type: 'date',
         dateWriteFormat: 'Ymd',
         dateReadFormat: 'Ymd',
       },
      ],
      autoLoad: false,
      proxy: {
        type: "ajax",
        api: {
          read: Ext.manifest.api_url + "/com/PR/WPR500/jvWPR504_01_LIST",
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
    // STORE COMBO - FACTORY_CODE
    cboStore_Plant: {
      autoLoad: false,
      proxy: {
        type: "ajax",
        url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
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
    cboStore_StateGbn: {
      data: [
        { CODE_ID: "0", CODE_NAME: "미입고" },
        { CODE_ID: "1", CODE_NAME: "입고완료" },
        { CODE_ID: "2", CODE_NAME: "전체" },
      ],
    },
	cboStore_ProdGbn: {
      data: [
        { CODE_ID: "0", CODE_NAME: "자사" },
        { CODE_ID: "1", CODE_NAME: "외주" },
        { CODE_ID: "2", CODE_NAME: "전체" },
      ],
    },
  },
});
