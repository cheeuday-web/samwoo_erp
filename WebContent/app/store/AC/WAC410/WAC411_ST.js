/***************************************************************************
 * 프로그램명 : 경영관리 > 회계관리 > 지출결의서 내역 현황
 * 파  일  명 : WAC411
 * 작  성  자 : 최소연
 * 작  성  일 : 2025.09
 * 테  이  블 :
 * 참조 테이블:
 * 설      명 : 지출 결의서 현황 Store
 ***************************************************************************/
Ext.define('iPlusERP.store.AC.WAC410.WAC411_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WAC411',

  stores: {
    storeWAC411_01: {
      fields: [
        {
          name: 'REGDATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'USEDATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        {
          name: 'PAYDATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        { name: 'AMOUNT', type: 'number' },
        { name: 'FOR_AMOUNT', type: 'number' },
        { name: 'PAYAMT', type: 'number' },
        { name: 'COPORATE_AMOUNT', type: 'number' },
        { name: 'NOTCOPORATE_AMOUNT', type: 'number' },
        { name: 'COPORATE_CARD_FLAG', type: 'bool' },
        { name: 'SNED_PROC_FLAG', type: 'bool' },
        { name: 'AC_SYSTEM_FLAG', type: 'bool' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/AC/WAC410/jvWAC411_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // 선택사항 > 사업장 (tagfield)
    Gsb_TCO101_Lv: {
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

    // 선택사항 > 구분 (tagfield) =>   A.BUDGET_CTRL_FLAG = '1' 조건으로 데이터가 없음
    onGsb_TAT101_Lv: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTAT101_Lv',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // 선택사항 > 결재상태(tagfield)
    tagStore_Authorization: {
      data: [
        { CODE_ID: 0, CODE_NAME: '신청전' },
        { CODE_ID: 1, CODE_NAME: '결재중' },
        { CODE_ID: 2, CODE_NAME: '승인' },
        { CODE_ID: 3, CODE_NAME: '반송' },
      ],
    },

    cboStore_CURRENCY: {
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

    cboStore_PLANT: {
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
