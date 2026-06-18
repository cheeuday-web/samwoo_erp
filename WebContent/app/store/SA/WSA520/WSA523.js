/***************************************************************************
 * 프로그램명 : 구매관리 > 제품출고관리 > 제품출하대기처리
 * 파  일  명 : WSA523
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.04.29
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 제품출하대기처리 WSA523
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA520.WSA523', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WSA523',

  stores: {
    //제품출하대기처리 현황 (상단 그리드)
    Store_ProdShipment: {
      autoLoad: false,
      fields: [
        { name: 'ORDER_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'SHIP_REQ_DATE', type: 'date', dateReadFormat: 'Ymd' },

        { name: 'ORDER_QTY', type: 'number' },
        { name: 'SHIP_ORDER_QTY', type: 'number' },
        { name: 'SHIPPING_QTY', type: 'number' },
        { name: 'GD_QTY', type: 'number' }, //합격량
        { name: 'PRE_SHIPPING_QTY', type: 'number' }, // 기출고량
        { name: 'GD_PRE_QTY', type: 'number' }, // 출고가능량
        { name: 'NOW_QTY1', type: 'number' }, //현재고량(CNT)
        { name: 'NOW_QTY2', type: 'number' }, //현재고량(CA)
        { name: 'ORDER_PRICE', type: 'number' },
        { name: 'ORDER_TAX_AMOUNT', type: 'number' },
        { name: 'ORDER_AMOUNT', type: 'number' },

        { name: 'DIVIDED', type: 'boolean' },
        { name: 'TAXBILL_FLAG', type: 'boolean' },
        { name: 'INTER_LOCK_FLAG', type: 'boolean' },
        { name: 'PROD_END_FLAG', type: 'boolean' },
        { name: 'CHECK_FLAG', type: 'boolean' },
        { name: 'VAT_INC_FLAG', type: 'boolean' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA520/jvWSA523_01_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    //제품출하대기처리 현황 (하단 그리드)
    storeProdShipment2: {
      autoLoad: false,
      fields: [
        { name: 'SHIPPING_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'ORDER_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'ORDER_QTY', type: 'number' },
        { name: 'SHIPPING_QTY', type: 'number' },

        { name: 'SHIPPING_UPRICE', type: 'number' },
        { name: 'SHIPPING_AMOUNT', type: 'number' },
        { name: 'SHIPPING_TAX_AMOUNT', type: 'number' },
        { name: 'GD_PRE_QTY', type: 'number' }, // 출고가능량

        { name: 'DIVIDED', type: 'bool' },
        { name: 'SHIP_FLAG', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'TAXBILL_FLAG', type: 'bool' },
        { name: 'VAT_INC_FLAG', type: 'boolean' },
        { name: 'MAT_QTY', type: 'number' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA520/jvWSA521_02_LIST',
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
          CODE_ID1: '132', //301
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    // 수주구분
    storeCombo_OrderGbn: {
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

    storeKdList: {
      autoLoad: false,
      fields: [
        { name: 'SHIPPING_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'ORDER_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'ORDER_QTY', type: 'number' },
        { name: 'SHIPPING_QTY', type: 'number' },

        { name: 'SHIPPING_UPRICE', type: 'number' },
        { name: 'SHIPPING_AMOUNT', type: 'number' },
        { name: 'SHIPPING_TAX_AMOUNT', type: 'number' },
        { name: 'MAT_QTY', type: 'number' },

        { name: 'DIVIDED', type: 'bool' },
        { name: 'SHIP_FLAG', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'TAXBILL_FLAG', type: 'bool' },
        { name: 'VAT_INC_FLAG', type: 'boolean' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA520/jvWSA521_03_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    storeshippinNoList: {
      autoLoad: false,
      fields: [
        { name: 'SHIPPING_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'ORDER_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'ORDER_QTY', type: 'number' },
        { name: 'SHIPPING_QTY', type: 'number' },

        { name: 'SHIPPING_UPRICE', type: 'number' },
        { name: 'SHIPPING_AMOUNT', type: 'number' },
        { name: 'SHIPPING_TAX_AMOUNT', type: 'number' },
        { name: 'MAT_QTY', type: 'number' },

        { name: 'DIVIDED', type: 'bool' },
        { name: 'SHIP_FLAG', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'TAXBILL_FLAG', type: 'bool' },
        { name: 'VAT_INC_FLAG', type: 'boolean' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA520/jvWSA523_04_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
  },
});
