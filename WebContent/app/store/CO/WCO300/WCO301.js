Ext.define('iPlusERP.store.CO.WCO300.WCO301', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WCO301',

  stores: {
    gridStore_User: {
      fields: [
        { name: 'LAST_LOGIN_TIME', type: 'date', dateReadFormat: 'YmdHi' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_01_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_01_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_01_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_01_IUD',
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
    gridStore_Group: {
      fields: [{ name: 'APPLY_FLAG', type: 'bool' }],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST108_01_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_02_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST108_01_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST108_01_IUD',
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
    gridStore_Org: {
      fields: [{ name: 'APPLY_FLAG', type: 'bool' }],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        api: {
          create: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_03_IUD',
          read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_03_LIST',
          update: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_03_IUD',
          destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_03_IUD',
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
        // {CODE_ID: 'AS', CODE_NAME: 'AS'}
      ],
    },
    cboStore_MolCls2: {
      data: [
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
        { CODE_ID: 'ALL', CODE_NAME: '전체' },
        { CODE_ID: 'Y', CODE_NAME: '사용' },
        { CODE_ID: 'N', CODE_NAME: '미사용' },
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
  },
});
