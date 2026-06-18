/***************************************************************************
 * 프로그램명 : 품질관리>자재검사>원재료 입고검사등록
 * 파  일  명 : WQC302_ST.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.02.28
 * 수정이력
 *    1. 2019.02.28
 *       - 수정자   : 손다연
 *       - 수정내역 :
 * 설      명 : 원재료 입고검사등록 화면 store
 ***************************************************************************/
Ext.define('iPlusERP.store.QC.WQC300.WQC302_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WQC302_ST',

  stores: {
    gridStore_01: {
      fields: [
        { name: 'FAKE_INPUT_DATE', type: 'date', dateReadFormat: 'Y-m-d' },
        { name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Y-m-d' },
        { name: 'ORDER_DATE', type: 'date', dateReadFormat: 'Y-m-d' },
        { name: 'FAKE_INPUT_QTY', type: 'number' },
        { name: 'INPUT_END_QTY', type: 'number' },
        { name: 'INPUT_GD_QTY', type: 'number' },
        { name: 'INPUT_NGD_QTY', type: 'number' },
        { name: 'INPUT_QTY', type: 'number' },
        { name: 'ORDER_QTY', type: 'number' },
		{ name: 'INSPECT_END_QTY', type: 'number' },
		{ name: 'INSPECT_GD_QTY', type: 'number' },
		{ name: 'INSPECT_NGD_QTY', type: 'number' },
		{ name: 'INSPECT_END_QTY', type: 'number' }
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC302_01_LIST',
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
        { name: 'INSPECT_QTY', type: 'number' },
        { name: 'NGD_QTY', type: 'number' },
        { name: 'FLAW_QTY', type: 'number' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC302_02_IUD',
          read: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC302_02_LIST',
          update: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC302_02_IUD',
          destroy: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC302_02_IUD',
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
        { name: 'INSPECT_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'FINAL_OPTIME', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'INSPECT_QTY', type: 'number' },
        { name: 'GD_QTY', type: 'number' },
        { name: 'NGD_QTY', type: 'number' },
        { name: 'SAMPLE_QTY', type: 'number' },
        { name: 'INPUT_REQ_QTY', type: 'number' },
        { name: 'INPUT_QTY', type: 'number' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC302_04_LIST',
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

    gridStore_04: {
      fields: [
        { name: 'INSPECT_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'FINAL_OPTIME', type: 'date', dateReadFormat: 'YmdHi' },
        { name: 'INSPECT_QTY', type: 'number' },
        { name: 'GD_QTY', type: 'number' },
        { name: 'NGD_QTY', type: 'number' },
        { name: 'SAMPLE_QTY', type: 'number' },
        { name: 'INPUT_REQ_QTY', type: 'number' },
        { name: 'INPUT_QTY', type: 'number' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          read: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC302_05_LIST',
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

    storeCombo_Factory: {
      // 사업장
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

    storeCombo_SampleMethod: {
      // 검사방법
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

    storeCombo_ReuseFlag: {
      // 특채조건여부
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

    storeCombo_ReuseContent: {
      // 특채조건내용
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

    // STORE COMBO - 검사결과
    storeCombo_ResultGbn: {
      data: [
        { CODE_NAME: '합격', CODE_ID: '1' },
        { CODE_NAME: '불합격', CODE_ID: '0' },
      ],
    },

    // STORE COMBO - 진행상태
    storeCombo_StateGbn: {
      data: [
        { CODE_NAME: '미완료', CODE_ID: '0' },
        { CODE_NAME: '완료', CODE_ID: '1' },
        { CODE_NAME: '전체', CODE_ID: '2' },
      ],
    },
  },
});
