/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산입고등록
 * 파  일  명 : WPR506_ST
 * 작  성  자 :
 * 작  성  일 :
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 생산입고등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR500.WPR506_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WPR506',
  stores: {
    gridStore_01: {
      fields: [
        { name: 'SELECT_FLAG', type: 'bool' },
        { name: 'PROD_ETIME', type: 'date' },
        { name: 'PROD_DATE', type: 'date' },
        {
          name: 'INSPECT_REQ_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        {
          name: 'INSPECT_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        {
          name: 'INPUT_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        { name: 'NOW_QTY1', type: 'number' },
        { name: 'NOW_QTY2', type: 'number' },
        { name: 'PROD_QTY', type: 'number' },
        { name: 'GOOD_QTY', type: 'number' },
        { name: 'BAD_QTY', type: 'number' },
        { name: 'INPUT_QTY', type: 'number' },
        { name: 'INPUT_FLAG', type: 'bool' },
        { name: 'INPUT_REST_QTY', type: 'number' },
        { name: 'IN_BOX_QTY', type: 'number' },
        {
          name: 'FINAL_OPTIME',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'YmdHi',
        },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_01_IUD',
          read: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_01_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_01_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_01_IUD',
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
    gridStore_02: {
      fields: [
        { name: 'SELECT_FLAG', type: 'bool' },
        { name: 'INPUT_FLAG', type: 'bool' },
        { name: 'INPUT_QTY', type: 'number' },
        { name: 'PROD_ETIME', type: 'date', dateWriteFormat: 'Ymd' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_02_IUD',
          read: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_02_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_02_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_02_IUD',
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

    gridStore_OutMaterial1: {
      // 소모처리
      fields: [
        {
          name: 'PRODPLAN_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        { name: 'PRODPLAN_SEQ', type: 'float' },
        { name: 'PROD_SEQ', type: 'float' },
        { name: 'MAT_SEQ', type: 'float' },
        { name: 'ORDER_SEQNO', type: 'float' },
        { name: 'INSPECTFLAG', type: 'bool' },
        { name: 'LOT_FLAG', type: 'bool' },
        { name: 'SAFE_INVOICE_CALL_FLAG', type: 'bool' },
        { name: 'NOT_PUR_FLAG', type: 'bool' },
        {
          name: 'NOT_PUR_PLAN_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'NOT_PUR_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'OPTIME1',
          type: 'date',
          dateReadFormat: 'YmdHis',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'OPTIME2',
          type: 'date',
          dateReadFormat: 'YmdHis',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'OUTPUT_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        { name: 'UPRICE', type: 'float' },
        { name: 'OUT_QTY', type: 'float' },
        { name: 'NOW_QTY', type: 'float' },
        { name: 'FIX_FLAG', type: 'bool' },
        { name: 'RETURN_FLAG', type: 'bool' },
        { name: 'SELECT', type: 'bool' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_03_IUD',
          read: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_03_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_03_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_03_IUD',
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
    gridStore_OutMaterial2: {
      // 소모처리현황
      fields: [
        {
          name: 'PRODPLAN_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        { name: 'PRODPLAN_SEQ', type: 'float' },
        { name: 'PROD_SEQ', type: 'float' },
        { name: 'MAT_SEQ', type: 'float' },
        { name: 'ORDER_SEQNO', type: 'float' },
        { name: 'INSPECTFLAG', type: 'bool' },
        { name: 'LOT_FLAG', type: 'bool' },
        { name: 'SAFE_INVOICE_CALL_FLAG', type: 'bool' },
        { name: 'NOT_PUR_FLAG', type: 'bool' },
        {
          name: 'NOT_PUR_PLAN_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'NOT_PUR_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'OPTIME1',
          type: 'date',
          dateReadFormat: 'YmdHis',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'OPTIME2',
          type: 'date',
          dateReadFormat: 'YmdHis',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'OUTPUT_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        { name: 'UPRICE', type: 'float' },
        { name: 'OUT_QTY', type: 'float' },
        { name: 'NOW_QTY', type: 'float' },
        { name: 'FIX_FLAG', type: 'bool' },
        { name: 'RETURN_FLAG', type: 'bool' },
        { name: 'SELECT', type: 'bool' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_03_IUD',
          read: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_03_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_03_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR506_03_IUD',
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

    // STORE COMBO - FACTORY_CODE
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

    // STORE COMBO - 회계구분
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

    // STORE COMBO - 진행상태
    storeCombo_StateGbn: {
      data: [
        { CODE_NAME_FULL: '미입고', CODE_ID2: '0' },
        { CODE_NAME_FULL: '입고완료', CODE_ID2: '1' },
        { CODE_NAME_FULL: '전체', CODE_ID2: '2' },
      ],
    },

    cboStore_WAREHOUSE: {
      // C/S창고
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    store_ClosingDate: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/common/jvStoreFunction_InOutClose',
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
  },
});
