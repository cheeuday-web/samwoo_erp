/***************************************************************************
 * 프로그램명 : 기준정보 > 전자결재관리 > 결재업무 설정
 * 파  일  명 : FrmST103_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.09
 * 테  이  블 : TEA107,TEA107D,TIN114,TIN122
 * 참조 테이블: TCO101
 *
 * 설      명 : 결재업무 설정 store
 ***************************************************************************/
Ext.define('iPlusERP.store.CO.WCO300.FrmST103_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.FrmST103',

  stores: {
    // 결재업무 grid
    storeFrmST103_01: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST103_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          //그리드 row의 모든값 전송
          writeAllFields: true,
          //필수속성값
          encode: true,
          //server (request param id)
          rootProperty: 'data',
        },
      },
    },

    // 담당자 설정 grid
    storeFrmST103_02: {
      autoLoad: false,
      fields: [
        { name: 'DELETE', type: 'bool' },
        { name: 'DECIDE_FLAG', type: 'bool' },
        { name: 'DECIDE_AMT', type: 'number' },
        { name: 'MULDEC_FLAG', type: 'string' },
        { name: 'LINE_SEQ', type: 'int' },
        { name: 'EXE_SEQ', type: 'int' },
        { name: 'LAST_CREATE_TIME', type: 'date', dateReadFormat: 'YmdHi' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST103_02_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST103_02_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST103_02_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST103_02_IUD',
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

    // 구분
    cboStore_MULDEC_FLAG: {
      data: [
        { CODE_ID: '4', CODE_NAME: '합의' },
        { CODE_ID: '2', CODE_NAME: '참조' },
      ],
    },
  },
});
