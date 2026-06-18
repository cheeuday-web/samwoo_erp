Ext.define('iPlusERP.store.GW.WGW100.WGW101_01_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WGW101_01',

  stores: {
    // 미결함
    dashStore_01: {
      fields: [{ name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd' }],
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/DashBoard/jvDash_01',
        extraParams: {
          USER_ID: window.sessionStorage.getItem('loginFlagUser'),
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    // 신규결재의견
    dashStore_03: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/DashBoard/jvDash_03',
        extraParams: {
          USER_ID: window.sessionStorage.getItem('loginFlagUser'),
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    // 기안함
    dashStore_04: {
      fields: [
        { name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'REG_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'EXE_TIME', type: 'date', dateReadFormat: 'YmdHi' },
      ],
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/DashBoard/jvDash_04',
        extraParams: {
          USER_ID: window.sessionStorage.getItem('loginFlagUser'),
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    // 진행중
    dashStore_05: {
      fields: [
        { name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'REG_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'EXE_TIME', type: 'date', dateReadFormat: 'YmdHi' },
      ],
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/DashBoard/jvDash_05',
        extraParams: {
          USER_ID: window.sessionStorage.getItem('loginFlagUser'),
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    // 결재함
    dashStore_06: {
      fields: [
        { name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'REG_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'EXE_TIME', type: 'date', dateReadFormat: 'YmdHi' },
      ],
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/DashBoard/jvDash_06',
        extraParams: {
          USER_ID: window.sessionStorage.getItem('loginFlagUser'),
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    // 반송함
    dashStore_07: {
      fields: [
        { name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'REG_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'EXE_TIME', type: 'date', dateReadFormat: 'YmdHi' },
      ],
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/DashBoard/jvDash_07',
        extraParams: {
          USER_ID: window.sessionStorage.getItem('loginFlagUser'),
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    // 수신참조
    dashStore_08: {
      fields: [
        { name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'REG_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'EXE_TIME', type: 'date', dateReadFormat: 'YmdHi' },
      ],
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/DashBoard/jvDash_08',
        extraParams: {
          USER_ID: window.sessionStorage.getItem('loginFlagUser'),
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    // 보관함
    dashStore_11: {
      fields: [
        { name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'REG_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'EXE_TIME', type: 'date', dateReadFormat: 'YmdHi' },
      ],
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/DashBoard/jvDash_11',
        extraParams: {
          USER_ID: window.sessionStorage.getItem('loginFlagUser'),
          KEEP_CODE: 999,
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    // 보관함
    cboStore_KEEP: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GET_KEEP_LIST',
        extraParams: {
          EMPLOYEE_NO: window.sessionStorage.getItem('loginFlagUser'),
          DELETE_FLAG: '0',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    // ========== 새로운 TODO Store ==========
    todoStore: {
      fields: [
        { name: 'TODO_ID', type: 'string' },
        { name: 'TODO_TYPE', type: 'string' }, // TODO, MEMO
        { name: 'TODO_CONTENT', type: 'string' },
        { name: 'PRIORITY', type: 'string' }, // HIGH, MEDIUM, LOW
        { name: 'COMPLETED', type: 'boolean', defaultValue: false },
        { name: 'ASSIGNEE', type: 'string' },
        { name: 'DUE_DATE', type: 'string' },
        { name: 'REG_DATE', type: 'string' },
        { name: 'COMPLETED_DATE', type: 'string' },
        { name: 'MEMO', type: 'string' },
        { name: 'SORT_ORDER', type: 'int' },
      ],
      // 중요: proxy 설정
      proxy: {
        type: 'memory',
        reader: {
          type: 'json',
        },
      },
      autoLoad: true,
      autoSync: false, // 중요: 자동 동기화 비활성화
    },
  },
});
