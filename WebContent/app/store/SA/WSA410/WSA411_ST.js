/***************************************************************************
 * 프로그램명 : 영업관리>출고관리>출고확정현황
 * 파  일  명 : WSA411_ST.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.25
 * 수정이력 
 *    1. 2019.04.25
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 출고확정현황 STORE
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA410.WSA411_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WSA411_ST',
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

    store_01: {
      autoLoad: false,
      fields: [
        {
          name: 'SELECT_FLAG',
          type: 'bool',
        },
        {
          name: 'ORDER_QTY',
          type: 'number',
        },
        {
          name: 'ORDER_PRICE',
          type: 'number',
        },
        {
          name: 'SHIP_UNIT_QTY',
          type: 'number',
        },
        {
          name: 'SHIPPING_QTY',
          type: 'number',
        },
        {
          name: 'SHIP_QTY_CANBOX',
          type: 'number',
        },
        {
          name: 'PALLETE_IN_QTY',
          type: 'number',
        },
        {
          name: 'PALLETE_IN_REST_QTY',
          type: 'number',
        },
        {
          name: 'PALLETE_QTY',
          type: 'number',
        },
        {
          name: 'PROD_QTY',
          type: 'number',
        },
        {
          name: 'NOW_QTY',
          type: 'number',
        },
        {
          name: 'INSPECT_REQ_FLAG',
          type: 'bool',
        },
        {
          name: 'DIVIDED',
          type: 'bool',
        },
        {
          name: 'CLOSING_FLAG',
          type: 'bool',
        },
        {
          name: 'SHIPPLAN_DATE',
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
          name: 'SHIP_REQ_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        {
          name: 'ORDER_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
      ],
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA410/jvWSA411_01_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    cboStore_SHIP_GBN: {
      // 배송방법 그리드 콤보
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '509',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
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
    storeCombo_OrderGbn2: {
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
  },
});
