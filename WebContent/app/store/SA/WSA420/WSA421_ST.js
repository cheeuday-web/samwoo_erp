/***************************************************************************
 * 프로그램명 : 영업관리> 출고관리 > invoice등록
 * 파  일  명 : WSA421_ST.js
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.06
 * 수정이력
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA420.WSA421_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WSA421',

  stores: {
    // gridCustInfor (수주 정보조회)
    storeInvoiceInfor: {
      autoLoad: false,
      fields: [
        {
          name: 'SELECT',
          type: 'bool',
        },
        {
          name: 'SHIP_ORDER_DATE',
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
        {
          name: 'OPTIME',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'YmdHi',
        },
        {
          name: 'OPTIME2',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'YmdHi',
        },
        { name: 'F_AMOUNT', type: 'number' },
        { name: 'F_AMOUNT2', type: 'number' },
        { name: 'ORDER_AMOUNT', type: 'number' },
        { name: 'CARRIAGE_CHARGE', type: 'number' },
        { name: 'PACKING_QTY', type: 'number' },
        { name: 'TRANSHIP', type: 'bool' },
        { name: 'PATIALSHIP', type: 'bool' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA421_01_IUD',
          read: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA421_01_LIST',
          update: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA421_01_IUD',
          destroy: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA421_01_IUD',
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

    // packing 정보
    storePackingInfor: {
      autoLoad: false,
      fields: [
        {
          name: 'SHIP_ORDER_DATE',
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
        {
          name: 'OPTIME',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'YmdHi',
        },
        {
          name: 'OPTIME2',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'YmdHi',
        },
        { name: 'F_AMOUNT', type: 'number' },
        { name: 'F_AMOUNT2', type: 'number' },
        { name: 'ORDER_AMOUNT', type: 'number' },
        { name: 'CARRIAGE_CHARGE', type: 'number' },
        { name: 'TRANSHIP', type: 'bool' },
        { name: 'PATIALSHIP', type: 'bool' },
        { name: 'PACKING_QTY', type: 'number' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA421_05_LIST',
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

    // form 세부정보
    storeFormMain: {
      autoLoad: false,
      fields: [
        {
          name: 'SHIP_ORDER_DATE',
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
        {
          name: 'OPTIME',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'YmdHi',
        },
        {
          name: 'OPTIME2',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'YmdHi',
        },
        { name: 'F_AMOUNT', type: 'number' },
        { name: 'F_AMOUNT2', type: 'number' },
        { name: 'ORDER_AMOUNT', type: 'number' },
        { name: 'CARRIAGE_CHARGE', type: 'number' },
        { name: 'TRANSHIP', type: 'bool' },
        { name: 'PATIALSHIP', type: 'bool' },
        { name: 'PACKING_QTY', type: 'number' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA421_02_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // [tab] => Invoice
    storeInvoiceItem: {
      autoLoad: false,
      fields: [
        {
          name: 'SHIP_ORDER_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'SHIP_REQ_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'DELIVERY_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'OPTIME',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'YmdHi',
        },
        {
          name: 'OPTIME2',
          type: 'date',
          dateReadFormat: 'YmdHi',
          dateWriteFormat: 'YmdHi',
        },
        { name: 'SHIP_ORDER_QTY', type: 'number' },
        { name: 'F_AMOUNT', type: 'number' },
        { name: 'F_AMOUNT2', type: 'number' },
        { name: 'ORDER_AMOUNT', type: 'number' },
        { name: 'CARRIAGE_CHARGE', type: 'number' },
        { name: 'SHIPPING_QTY', type: 'number' },
        { name: 'SAVE_TIME_STOCK_QTY', type: 'number' },
        { name: 'ORDER_PRICE', type: 'number' },
        { name: 'PRE_PACKING_QTY', type: 'number' },
        { name: 'SHIP_ORDER_SEQNO', type: 'number' },
        { name: 'SHIP_ORDERED_QTY', type: 'number' },
        { name: 'ORDER_SEQNO', type: 'number' },
        { name: 'ORDER_HISTNO', type: 'number' },
        { name: 'CUSTOMER_CODE', type: 'string' },
        { name: 'DIVIDED', type: 'bool' },
        { name: 'INSPECT_REQ_FLAG', type: 'bool' },
        { name: 'CLOSING_FLAG', type: 'bool' },
        { name: 'SELECT', type: 'bool' },
        { name: 'TSA403_SHIP_ORDER_NO', type: 'string' },
        { name: 'PACKING_QTY', type: 'number' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA421_03_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // [tab] => Packing
    gridStorePacking: {
      autoLoad: false,
      fields: [
        { name: 'BOX_QTY', type: 'number' },
        { name: 'NET_WEIGHT', type: 'float' },
        { name: 'GROSS_WEIGHT', type: 'float' },
        // { name: 'MEASUREMENT', type: 'number' },
        // { name: 'QTY', type: 'number' },
        { name: 'DELETE', type: 'bool' },
        { name: 'PACKING_QTY', type: 'number' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA421_04_LIST',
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

    // 선택사항 => 대분류 cbo
    cboStore_GBN4: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '520',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // 선택사항 => 중분류 cbo
    cboStore_GBN5: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '521',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // 선택사항 => 소분류 cbo
    cboStore_GBN6: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '522',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // 선택사항 => 회계구분 cbo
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

    // 선택사항 => 확장여부 (cbo)
    cboStore_Expansion: {
      data: [
        { CODE_ID: false, CODE_NAME: '미확장' },
        { CODE_ID: true, CODE_NAME: '확장' },
      ],
    },

    // form => 수주상태 (cbo)
    cboStoreOrderStatus: {
      data: [
        { CODE_ID: '0', CODE_NAME: '미정' },
        { CODE_ID: '1', CODE_NAME: '확정' },
        { CODE_ID: '2', CODE_NAME: '취소' },
      ],
    },

    // form => Incoterms (cbo)
    cboStoreIncoterms: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '542',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // form => Incoterms (textfield)
    tf_StoreIncoterms2: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '815',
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

    // form => 결재조건 (cbo)
    cboStorePAYMENT_CODTN: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '805',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // form => 결재조건2 (cbo)
    cboStorePAYMENT_CODTN2: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '806',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // form => 결재조건 (textfield)
    tf_StorePAYMENT_CODTN: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '805',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // form => 수주구분 (cbo)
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

    // form => Loading (textfield)
    tf_StoreLoading: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '813',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // form => Destination (textfield)
    tf_StoreDestination: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '814',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // form => 통화 (cbp)
    cboStoreCurrencyCode: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '101',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // C/I No 생성
    storeCiNo: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA421_CI_LIST',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    store_Currency: {
      // 환율정보
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_GET_CURRENCY_RATE',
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
    cboStoreBank: {
      data: [
        { CODE_ID: '0', CODE_NAME: '하나은행' },
        { CODE_ID: '1', CODE_NAME: '기업은행' },
        { CODE_ID: '2', CODE_NAME: '신한은행' },
      ],
    },
  },
});
