/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산실적등록
 * 파  일  명 : WPR501_ST
 * 작  성  자 :
 * 작  성  일 :
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 생산실적등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR500.WPR501_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WPR501_ST',

  stores: {
    // GRID - 생산실적등록 메인
    gridStore_01: {
      fields: [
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
        { name: 'striSAVE_TIME_STOCK_QTYng', type: 'float' },
        { name: 'SHIPPING_QTY', type: 'float' },
        { name: 'BOM_FLAG', type: 'bool' },
        { name: 'CONFIRM_BOM_FLAG', type: 'bool' },
        { name: 'DIVIDED', type: 'bool' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR501_01_LIST',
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

    // GRID - 공정별 실적
    gridStore_02: {
      fields: [
        {
          name: 'PROD_SDATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        {
          name: 'PROD_EDATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        { name: 'GOOD_QTY', type: 'number' },
        { name: 'BAD_QTY', type: 'number' },
        { name: 'WORK_QTY', type: 'number' },
        { name: 'PROD_RATIO', type: 'number' },
        { name: 'LAST_FLAG', type: 'bool' },
        {
          name: 'INSPECT_REQ_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR501_02_IUD',
          read: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR501_02_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR501_02_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR501_02_IUD',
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
    // GRID - 공정별 실적
    gridStore_03: {
      fields: [
        { name: 'PROD_SDATE', type: 'date', dateWriteFormat: 'Ymd' },
        { name: 'PROD_EDATE', type: 'date', dateWriteFormat: 'Ymd' },
        { name: 'GOOD_QTY', type: 'number' },
        { name: 'BAD_QTY', type: 'number' },
        { name: 'PROD_RATIO', type: 'number' },
        { name: 'SELECT_FLAG', type: 'bool' },
        { name: 'INPUT_FLAG', type: 'bool' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR501_03_IUD',
          read: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR501_03_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR501_03_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR501_03_IUD',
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
        { CODE_NAME: '작업전', CODE_ID: '0' },
        { CODE_NAME: '작업중', CODE_ID: '1' },
        { CODE_NAME: '완료', CODE_ID: '2' },
        { CODE_NAME: '전체', CODE_ID: '3' },
      ],
    },
  },
});
