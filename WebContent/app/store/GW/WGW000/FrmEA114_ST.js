/***************************************************************************
 * 프로그램명 : 그룹웨어 > 결재문서 현황 > 지출 결의서 현황
 * 파  일  명 : FrmEA114_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.07.17
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 지출 결의서 현황 store
 ***************************************************************************/
Ext.define('iPlusERP.store.GW.WGW000.FrmEA114_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.FrmEA114',

  stores: {
    storeFrmEA114_01: {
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
      //   remoteSort: true,

      //   grouper: {
      //     groupFn: function (item) {
      //       var STATUS_GBN_NAME = '';
      //       if (item.get('STATUS_GBN') == '2') {
      //         STATUS_GBN_NAME =
      //           '<span style="color:blue">' +
      //           item.get('STATUS_GBN_NAME') +
      //           '</span>';
      //       } else if (item.get('STATUS_GBN') == '3') {
      //         STATUS_GBN_NAME =
      //           '<span style="color:red">' +
      //           item.get('STATUS_GBN_NAME') +
      //           '</span>';
      //       } else {
      //         STATUS_GBN_NAME = item.get('STATUS_GBN_NAME');
      //       }

      //       return (
      //         '지출결의번호 - ' +
      //         item.get('PAYNO') +
      //         ' | ' +
      //         '제목 - ' +
      //         item.get('TITLE_NAME') +
      //         ' | ' +
      //         '발행일 - ' +
      //         item.get('REGDATE').substring(0, 4) +
      //         '-' +
      //         item.get('REGDATE').substring(4, 6) +
      //         '-' +
      //         item.get('REGDATE').substring(6, 8) +
      //         ' | ' +
      //         '발행부서 - ' +
      //         item.get('REGDEPT_NAME') +
      //         ' | ' +
      //         '발행자 - ' +
      //         item.get('REGMAN_NAME') +
      //         ' | ' +
      //         '결재상태 - ' +
      //         STATUS_GBN_NAME +
      //         '<br>' +
      //         '지출요구일 - ' +
      //         item.get('PAYDATE').substring(0, 4) +
      //         '-' +
      //         item.get('PAYDATE').substring(4, 6) +
      //         '-' +
      //         item.get('PAYDATE').substring(6, 8) +
      //         ' | ' +
      //         '지출요구액 - ' +
      //         number_with_delimiter(Number(item.get('PAYAMT'))) +
      //         ' | ' +
      //         '지출요구액(법인카드) - ' +
      //         number_with_delimiter(Number(item.get('COPORATE_AMOUNT'))) +
      //         ' | ' +
      //         '지출요구액(법인제외) - ' +
      //         number_with_delimiter(Number(item.get('NOTCOPORATE_AMOUNT'))) +
      //         ' | ' +
      //         '회계집행금액 - ' +
      //         number_with_delimiter(Number(item.get('AC_AMOUNT')))
      //       );
      //     },
      //   },
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/GroupWare/W0081/jvFrmEA114_01_LIST',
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
