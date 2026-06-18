Ext.define('iPlusERP.store.CO.WCO300.FrmST106_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.FrmST106_ST',

  stores: {
    gridStore_User: {
      fields: [{ name: 'SELECT', type: 'bool' }],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST106_01_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_01_LIST',
          update:
            Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST106_01_IUD',
          destroy:
            Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST106_01_IUD',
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
      data: [
        { CODE_SEQ: 'W0000', CODE_NAME: '그룹웨어' },
        { CODE_SEQ: 'D0000', CODE_NAME: '구매관리' },
        { CODE_SEQ: 'B0000', CODE_NAME: '영업관리' },
        { CODE_SEQ: 'A0000', CODE_NAME: '기준정보' },
      ],
    },
    cboStore_Plant: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          SYS_ID: window.localStorage.getItem('sysId'),
          LANG_CD: window.localStorage.getItem('lang'),
          CODE_ID1: '132',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    storeCombo_01: {
      data: [
        { CODE_SEQ: 'W0000', CODE_NAME: '그룹웨어' },
        { CODE_SEQ: 'B0000', CODE_NAME: '영업관리' },
        { CODE_SEQ: 'D0000', CODE_NAME: '구매관리' },
        { CODE_SEQ: 'C0000', CODE_NAME: '생산관리' },
        { CODE_SEQ: 'F0000', CODE_NAME: '품질관리' },
        { CODE_SEQ: 'E0000', CODE_NAME: '인사급여' },
        { CODE_SEQ: 'A0000', CODE_NAME: '기준정보' },
        { CODE_SEQ: 'M0000', CODE_NAME: '경영정보' },
      ],
    },

    cboStore_Gubun: {
      data: [
        { CODE_ID: 'B', CODE_NAME: '내부' },
        { CODE_ID: 'S', CODE_NAME: '외부' },
      ],
    },
    cboStore_MolCls: {
      data: [
        { CODE_ID: 'ALL', CODE_NAME: '전체' },
        { CODE_ID: 'PU', CODE_NAME: '구매' },
        { CODE_ID: 'AS', CODE_NAME: 'AS' },
      ],
    },
    cboStore_Company: {
      data: [
        { CODE_ID: 'ALL', CODE_NAME: '전체' },
        { CODE_ID: 'C100', CODE_NAME: '엘엔에프' },
      ],
    },
    cboStore_UseFlag: {
      data: [
        { CODE_ID: 'Y', CODE_NAME: '사용' },
        { CODE_ID: 'N', CODE_NAME: '미사용' },
      ],
    },
  },
});
