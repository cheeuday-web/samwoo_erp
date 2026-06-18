/***************************************************************************
 * 프로그램명 : 품질관리>자재검사>수입검사현황
 * 파  일  명 : WQC303_ST.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2024.12.17
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 수입검사현황황 화면 store
 ***************************************************************************/
Ext.define('iPlusERP.store.QC.WQC300.WQC303_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WQC303_ST',

  stores: {
    gridStore_01: {
      fields: [
        { name: 'INSPECT_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'FAKE_INPUT_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'ORDER_QTY', type: 'number' },
        { name: 'FAKE_INPUT_QTY', type: 'number' },
        { name: 'INSPECT_QTY', type: 'number' },
        { name: 'GD_QTY', type: 'number' },
        { name: 'NGD_QTY', type: 'number' },
        { name: 'ADD_INSPECT_VALUE', type: 'number' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC303_01_LIST',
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
        { name: 'INSPECT_VALUE', type: 'number' },
        { name: 'FLAW_QTY', type: 'number' }, // 부적합량량
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC303_02_LIST',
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

    gridStore_03: {
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'FLAW_QTY', type: 'number' }, // 부적합량
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC303_03_IUD',
          read: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC303_03_LIST',
          update: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC303_03_IUD',
          destroy: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC303_03_IUD',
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

    storeCombo_ErrorExe: {
      // 부적합처리
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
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

    panelStore_WareHouse_01: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_LIST',
        extraParams: {},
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

    comboStore_GEN_IN_OUT_FLAG: {
      data: [
        { CODE_ID: '0', CODE_NAME: '사내' },
        { CODE_ID: '1', CODE_NAME: '사외' },
      ],
    },
  },
});
