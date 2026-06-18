/***************************************************************************
 * 프로그램명 : 영업관리>출고관리>배차등록
 * 파  일  명 : WSA401_ST.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.01.29
 * 수정이력 
 *    1. 2019.01.29
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 배차등록하는 STORE
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA400.WSA401_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WSA401_ST',
  stores: {
    storeCombo_01: {
      // 사업장 콤보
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
    storeCombo_02: {
      // 배송방법 콤보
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
    storeCombo_03: {
      // 생산팀
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '134',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    store_01: {
      autoLoad: false,
      fields: [
        { name: 'CLOSING_FLAG', type: 'bool' },
        { name: 'SELECT_CHECK', type: 'bool' },
        { name: 'REG_FLAG', type: 'bool' },
        { name: 'INSPECT_REQ_FLAG', type: 'bool' },
        { name: 'SHIPPING_FLAG', type: 'bool' },
        { name: 'VAT_INC_FLAG', type: 'bool' },
        { name: 'ADD_ORDER_FLAG', type: 'bool' },
        { name: 'PROD_END_FLAG', type: 'bool' },
        {
          name: 'SHIPPLAN_DATE',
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
          name: 'M_ORDER_DATE',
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
        {
          name: 'PO_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        { name: 'ORDER_UNIT_QTY', type: 'float' },
        { name: 'SHIP_UNIT_QTY', type: 'float' },
        { name: 'KI_SHIP_UNIT_QTY', type: 'number' },
        { name: 'SHIP_QTY_CANBOX', type: 'float' },
        { name: 'PALLETE_IN_QTY', type: 'float' },
        { name: 'PALLETE_IN_REST_QTY', type: 'float' },
        { name: 'PALLETE_QTY', type: 'float' },
        { name: 'PROD_QTY', type: 'number' },
        { name: 'ORDER_PRICE', type: 'number' },
        { name: 'UN_SHIP_ORDER_QTY', type: 'number' },
        { name: 'SHIPPING_QTY', type: 'number' },
        { name: 'NOW_QTY', type: 'number' },
        { name: 'ORDER_TAX_AMOUNT', type: 'number' },
        { name: 'ORDER_AMOUNT', type: 'number' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_01_IUD',
          read: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_01_LIST',
          update: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_01_IUD',
          destroy: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_01_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'items',
        },
      },
    },
    gridStore_OutExe2: {
      autoLoad: false,
      fields: [
        { name: 'CLOSING_FLAG', type: 'bool' },
        { name: 'SELECT_CHECK', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'REG_FLAG', type: 'bool' },
        { name: 'INSPECT_REQ_FLAG', type: 'bool' },
        { name: 'SHIPPING_FLAG', type: 'bool' },
        { name: 'ADD_ORDER_FLAG', type: 'bool' },
        {
          name: 'SHIPPLAN_DATE',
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
          name: 'M_ORDER_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        {
          name: 'PO_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        { name: 'ORDER_UNIT_QTY', type: 'number' },
        { name: 'SHIP_UNIT_QTY', type: 'number' },
        { name: 'KI_SHIP_UNIT_QTY', type: 'number' },
        { name: 'SHIP_QTY_CANBOX', type: 'float' },
        { name: 'PALLETE_IN_QTY', type: 'float' },
        { name: 'PALLETE_IN_REST_QTY', type: 'float' },
        { name: 'PALLETE_QTY', type: 'float' },
        { name: 'PROD_QTY', type: 'number' },
        { name: 'ORDER_PRICE', type: 'number' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_02_IUD',
          read: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_02_LIST',
          update: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_02_IUD',
          destroy: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_02_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'items',
        },
      },
    },
    cboStore_SHIP_GBN: {
      // 배송방법 그리드 콤보
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_03_COMBO',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'items',
        },
      },
    },
    cboStore_RegFlag: {
      //	등록여부
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/common/jvStoreCombo_TCO101',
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
      },
    },
    cboStore_SHIP_UNIT: {
      // 출고단위 그리드 콤보
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreCombo_TCO101',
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
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/common/jvStoreCombo_TCO101',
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

    // 컬럼_수주구분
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
      data: [{ CODE_ID: '3', CODE_NAME: '확정' }],
    },
  },
});
