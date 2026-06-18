/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 >  Invoice 현황
 * 파  일  명 : WSA422_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.15
 * 테  이  블 : TSA405, TSA406, TSA307, TSA308
 * 참조 테이블: TCO601, TSA403, TIN122, TIN114, TCO101, TSA308A, TCO403, TSA111
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : Invoice 현황 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA420.WSA422_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WSA422',

  stores: {
    // Order 현황 grid
    storeInvoiceItem: {
      autoLoad: false,
      fields: [
        {
          name: 'SELECT',
          type: 'bool',
        },
        {
          name: 'SHIP_ORDER_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        }, // 출고의뢰일
        {
          name: 'ORDER_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        }, // 수주일
        {
          name: 'SHIP_REQ_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        }, // 출고요청일
        {
          name: 'DELIVERY_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        }, // 납기일
        { name: 'ORDER_QTY', type: 'number' },
        { name: 'SAVE_TIME_STOCK_QTY', type: 'number' },
        { name: 'SHIPPING_QTY', type: 'number' },
        { name: 'F_UPRICE2', type: 'number' },
        { name: 'SHIP_ORDER_QTY', type: 'number' },
        { name: 'F_AMOUNT2', type: 'number' },
        { name: 'DIVIDED', type: 'bool' }, // k/d
        { name: 'INSPECT_REQ_FLAG', type: 'bool' }, //출하검사 요청
      ],
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA422_01_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    // 선택사항 => 사업장 cbo
    cboStorePlantCode: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '132', //301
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
  },
});
