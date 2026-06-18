/***************************************************************************
* 프로그램명 : 품질관리>제품검사>제품검사현황
 * 파  일  명 : WQC201_ST.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2024.12.17
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 제품검사현황 store
 ***************************************************************************/
Ext.define('iPlusERP.store.QC.WQC200.WQC201_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WQC201_ST',

  stores: {
    gridStore_01: {
      fields: [
        { name: 'DIVIDED', type: 'bool' }, // K/D
        { name: 'ORDER_DATE', type: 'date', dateReadFormat: 'Ymd' }, // 수주일
        { name: 'ORDER_QTY', type: 'number' }, // 수주량
        { name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Ymd' }, // 납기일
        { name: 'PROD_PLAN_QTY', type: 'number' }, // 생산계획량
        { name: 'TOTAL_PROD_QTY', type: 'number' }, // 작업지시량
        { name: 'PROD_QTY', type: 'number' }, // 생산(검사의뢰)량
        { name: 'INSPECT_REQ_DATE', type: 'date', dateReadFormat: 'Ymd' }, // 검사의뢰일
        { name: 'INSPECT_DATE', type: 'date', dateReadFormat: 'Ymd' }, // 검사일
        { name: 'INSPECT_QTY', type: 'number' }, // 검사량
        { name: 'GD_QTY', type: 'number' }, // 합격량
        { name: 'NGD_QTY', type: 'number' }, // 부적합량
        { name: 'ORDER_PRICE', type: 'number' }, // 수주단가
        { name: 'ORDER_AMOUNT', type: 'number' }, // 금액
        { name: 'INPUT_DATE', type: 'date', dateReadFormat: 'Ymd' }, // 입고일
        { name: 'OUT_SOURCING_FLAG', type: 'bool' }, // 외주공정
        { name: 'LAST_WORK_FLAG', type: 'bool' }, // 최종공정
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC201_01_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
        listeners: {
          exception: function (proxy, response, operation) {
            var obj = Ext.JSON.decode(response.responseText);
            Ext.MessageBox.show({
              title: '에러',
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
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '132',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // STORE COMBO - 진행상태
    storeCombo_StateGbn: {
      data: [
        { CODE_NAME: '미완료', CODE_ID: '0' },
        { CODE_NAME: '완료', CODE_ID: '1' },
        { CODE_NAME: '전체', CODE_ID: '2' },
      ],
    },
    cboStore_ProdGbn: {
      data: [
        { CODE_ID: '0', CODE_NAME: '자사' },
        { CODE_ID: '1', CODE_NAME: '외주' },
        { CODE_ID: '2', CODE_NAME: '전체' },
      ],
    },
  },
});
