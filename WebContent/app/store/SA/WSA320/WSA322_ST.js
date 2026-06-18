/***************************************************************************
 * 프로그램명 : 영업관리 > 수주관리 > 수주현황
 * 파  일  명 : WSA322_ST
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.25
 * 수정이력 
 *    1. 2019.04.25
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 수주현황 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA320.WSA322_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WSA322',
  stores: {
    storeCombo_01: {
      // 사업장 콤보
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_01_COMBO',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
          totalProperty: 'totalCount',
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
    storeOrder: {
      fields: [
        {
          name: 'M_ORDER_NO',
          type: 'number', // 숫자 대신 문자열로 정의
        },
        {
          name: 'M_ORDER_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        {
          name: 'M_DELIVERY_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        {
          name: 'DELIVERY_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        {
          name: 'OPTIME',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'PO_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'ORDER_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        { name: 'ESTIMATE_PRICE', type: 'number' },
        { name: 'NEGO_AMOUNT', type: 'number' },
        { name: 'ORDER_UNIT_QTY', type: 'number' },
        { name: 'BOXCAN_QTY', type: 'number' },
        { name: 'PALLETE_QTY', type: 'number' },
        { name: 'KG_QTY', type: 'number' },
        { name: 'ORDER_UPRICE_QTY', type: 'number' },
        { name: 'ORDER_PRICE', type: 'number' },
        { name: 'ORDER_AMOUNT', type: 'number' },
        { name: 'ORDER_FOR_PRICE', type: 'number' },
        { name: 'ORDER_FOR_AMOUNT', type: 'number' },
        { name: 'VAT_AMOUNT', type: 'number' },
        { name: 'TOTAL_AMOUNT', type: 'number' },
        { name: 'striSAVE_TIME_STOCK_QTYng', type: 'number' },
        { name: 'SHIPPING_QTY', type: 'number' },
        { name: 'WF_CNT', type: 'number' },
        { name: 'CHANGE_CNT', type: 'number' },
        { name: 'DIVIDED', type: 'bool' },
        { name: 'DOCU_CNT', type: 'number' },
        { name: 'SUM_COST', type: 'number' },
        { name: 'COST_RATE', type: 'number' },
        { name: 'LABOR_COST', type: 'number' },
        { name: 'LABOR_COST1', type: 'number' },
        { name: 'LABOR_COST2', type: 'number' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA320/jvWSA322_01_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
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

    // 선택사항 => 수주구분 cbo
    cboStoreOrderGbn: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_COMBO_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    cboStoreOrderStatus: {
      autoLoad: true,
      data: [
        { CODE_ID: '0', CODE_NAME: '미정' },
        { CODE_ID: '1', CODE_NAME: '확정' },
        { CODE_ID: '2', CODE_NAME: '취소' },
        { CODE_ID: '3', CODE_NAME: '삭제' },
      ],
      proxy: {
        type: 'memory',
        reader: {
          type: 'json',
        },
      },
    },
  },
});
