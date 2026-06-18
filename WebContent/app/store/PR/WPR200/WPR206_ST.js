/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 외주가입고등록
 * 파  일  명 : WPR206_ST
 * 작  성  자 : 김기형
 * 작  성  일 : 2023.10.19
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 외주가입고등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR200.WPR206', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WPR206',

  stores: {
    gridStoreFakeIn: {
      fields: [
        { name: 'CLOSING_FLAG', type: 'bool' },
        {
          name: 'INPUT_DATE',
          type: 'date',
          dateWriteFormat: 'Ymd',
          dateReadFormat: 'Ymd',
        },
        {
          name: 'OPTIME',
          type: 'date',
          dateWriteFormat: 'YmdHi',
          dateReadFormat: 'YmdHi',
        },
        {
          name: 'OPTIME2',
          type: 'date',
          dateWriteFormat: 'YmdHi',
          dateReadFormat: 'YmdHi',
        },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR206_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    gridStoreFakeInItem: {
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'CLOSING_FLAG', type: 'bool' },
        { name: 'INPUT_QTY', type: 'number' },
        { name: 'INPUTING_QTY', type: 'number' },
        { name: 'ORDER_QTY', type: 'number' },
        { name: 'ORDER_UPRICE', type: 'number' },
        { name: 'ORDER_AMOUNT', type: 'number' },
        { name: 'GD_QTY', type: 'number' },
        { name: 'NGD_QTY', type: 'number' },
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
          create: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR206_01_IUD',
          read: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR206_02_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR206_01_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR206_01_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'TPR804VO',
        },
      },
    },
    gridStoreFakeInItemBom: {
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'SUM_QTY', type: 'number' },
        { name: 'NOW_QTY', type: 'number' },
        { name: 'USE_QTY', type: 'number' },
        { name: 'INPUT_QTY', type: 'number' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR206_03_IUD',
          read: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR206_03_LIST',
          update: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR206_03_IUD',
          destroy: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR206_03_IUD',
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
