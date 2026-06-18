/***************************************************************************
 * 프로그램명 : 영업관리 > 수주관리 > 수주현황
 * 파  일  명 : WSA331_ST
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.25
 * 수정이력 
 *    1. 2019.04.25
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 수주현황 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA330.WSA331_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WSA331',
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
    store_01: {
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
          name: 'SHIPPING_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        {
          name: 'SHIP_REQ_DATE',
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
          name: 'PROD_PLAN_END_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'PROD_PLAN_END_DATE2',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        { name: 'ESTIMATE_PRICE', type: 'float' },
        { name: 'NEGO_AMOUNT', type: 'float' },
        { name: 'ORDER_UNIT_QTY', type: 'float' },
        { name: 'BOXCAN_QTY', type: 'float' },
        { name: 'PALLETE_QTY', type: 'float' },
        { name: 'KG_QTY', type: 'float' },
        { name: 'ORDER_UPRICE_QTY', type: 'float' },
        { name: 'ORDER_PRICE', type: 'float' },
        { name: 'ORDER_AMOUNT', type: 'float' },
        { name: 'ORDER_FOR_PRICE', type: 'float' },
        { name: 'ORDER_FOR_AMOUNT', type: 'float' },
        { name: 'VAT_AMOUNT', type: 'float' },
        { name: 'TOTAL_AMOUNT', type: 'float' },
        { name: 'SAVE_TIME_STOCK_QTY', type: 'float' },
        { name: 'SHIPPING_QTY', type: 'float' },
        { name: 'TOTAL_SHIPPING_QTY', type: 'float' },
        { name: 'UN_SHIPPING_QTY', type: 'float' },
        { name: 'SHIP_ORDER_QTY', type: 'float' },
        { name: 'UN_SHIP_ORDER_QTY', type: 'float' },
        { name: 'AC_SHIPPING_QTY', type: 'float' },
        { name: 'UN_SHIP_ORDER_AMOUNT', type: 'float' },
        { name: 'AC_SHIPPING_AMOUNT', type: 'float' },
        { name: 'NOW_QTY1', type: 'float' },
        { name: 'NOW_QTY2', type: 'float' },
        { name: 'DIVIDED', type: 'bool' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA330/jvWSA331_01_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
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
    storeCombo_OrderGbn: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '504',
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

    // 선택사항 => 출고상태 cbo
    cboStoreShipGbn: {
      data: [
        { CODE_ID: '0', CODE_NAME: '전체' },
        { CODE_ID: '1', CODE_NAME: '출고미완료' },
        { CODE_ID: '2', CODE_NAME: '출고완료' },
      ],
    },
  },
});
