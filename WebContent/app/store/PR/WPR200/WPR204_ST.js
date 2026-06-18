/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 외주발주등록
 * 파  일  명 : WPR204_ST
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.14
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 외주발주등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR200.WPR204_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WPR204',

  stores: {
    gridStoreOutOrder: {
      fields: [
        {
          name: 'ORDER_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    gridStoreOrderItem: {
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'OUT_SOURCING_ORDER_CLOSING_FLAG', type: 'bool' },
        { name: 'DIRECT_ORDER_QTY', type: 'number' },
        { name: 'INPUT_QTY', type: 'number' },
        { name: 'KI_ORDER_QTY', type: 'number' },
        { name: 'ORDER_QTY', type: 'number' },
        { name: 'ORDER_UPRICE', type: 'number' },
        { name: 'ORDER_AMOUNT', type: 'number' },
        {
          name: 'DELIVERY_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_01_IUD',
          read: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_02_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_01_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_01_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'TPR807VO',
        },
      },
    },
    gridStoreOutSourcingOutItem: {
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'BOM_QTY', type: 'number' },
        { name: 'MAT_REQ_QTY', type: 'number' },
        { name: 'OUTPUT_QTY', type: 'number' },
        { name: 'OUTPUT_REQ_QTY', type: 'number' },
        { name: 'NOW_QTY1', type: 'number' },
        { name: 'NOW_QTY2', type: 'number' },
        { name: 'LEAD_TIME', type: 'number' },
        {
          name: 'DELIVERY_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'OUTPUT_REQ_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_03_IUD',
          read: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_03_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_03_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_03_IUD',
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
    gridStoreOutSourcingOutItemList: {
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'ORDER_QTY', type: 'number' },
        { name: 'OUTPUT_QTY', type: 'number' },
        {
          name: 'OUT_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'REG_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
      ],
      groupField: ['OUTPUT_REQ_NO'],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_04_IUD',
          read: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_04_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_04_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR204_04_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'TPR502VO',
        },
      },
    },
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
    storeCombo_SettleConn: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '549',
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
        url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_01_COMBO',
        extraParams: {
          TAC_CODE: 'A0403',
          DR_CR_FLAG: '0',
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
  },
});
