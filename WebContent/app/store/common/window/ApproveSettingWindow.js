Ext.define('iPlusERP.store.common.window.ApproveSettingWindow', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.ApproveSettingWindow',

  stores: {
    gridStore_User: {
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
      ],
      autoLoad: true,
      groupField: 'DEPARTMENT_NAME',
      remoteSort: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvFrmHR109_Window_01_LIST',
        extraParams: {
          BASE_NAME: '',
          EMPLOYEE_NO: '',
          DEPT_NAME: '',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    cboStore_AppGbn: {
      data: [
        { CODE_ID: '01', CODE_NAME: '결재' },
        { CODE_ID: '02', CODE_NAME: '협의' },
        { CODE_ID: '03', CODE_NAME: '합의' },
      ],
    },

    cboStore_AppGbn2: {
      data: [
        { CODE_ID: '0', CODE_NAME: '결재전' },
        { CODE_ID: '1', CODE_NAME: '결재후' },
      ],
    },

    cboStore_Line: {
      autoLoad: false,
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url +
            '/com/GroupWare/Cmn/jvStoreFunction_TEA108_IUD',
          read:
            Ext.manifest.api_url +
            '/com/GroupWare/Cmn/jvStoreFunction_TEA108_LIST',
          update:
            Ext.manifest.api_url +
            '/com/GroupWare/Cmn/jvStoreFunction_TEA108_IUD',
          destroy:
            Ext.manifest.api_url +
            '/com/GroupWare/Cmn/jvStoreFunction_TEA108_IUD',
        },
        extraParams: {
          EABUS_NO: '001',
          EMPLOYEE_NO: window.sessionStorage.getItem('loginFlagUser'),
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'TEA108DELVO',
        },
      },
    },

    emptyStore_User: {},
    emptyStore_User2: {},
    emptyStore_User3: {},

    emptyStoreLine: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/GroupWare/Cmn/jvStoreFunction_TEA108D_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
  },
});
