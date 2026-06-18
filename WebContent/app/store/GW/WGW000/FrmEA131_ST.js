Ext.define('iPlusERP.store.GW.WGW000.FrmEA131_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.FrmEA131',

  stores: {
    gridStoreAppInit: {
      data: [
        {
          SIGN1: '',
          SIGN2: '',
          SIGN3: '',
          SIGN4: '',
          SIGN5: '',
          SIGN6: '',
          SIGN7: '',
          SIGN8: '',
          SIGN9: '',
          SIGN10: '',
        },
        {
          SIGN1: '',
          SIGN2: '',
          SIGN3: '',
          SIGN4: '',
          SIGN5: '',
          SIGN6: '',
          SIGN7: '',
          SIGN8: '',
          SIGN9: '',
          SIGN10: '',
        },
        {
          SIGN1: '',
          SIGN2: '',
          SIGN3: '',
          SIGN4: '',
          SIGN5: '',
          SIGN6: '',
          SIGN7: '',
          SIGN8: '',
          SIGN9: '',
          SIGN10: '',
        },
        {
          SIGN1: '',
          SIGN2: '',
          SIGN3: '',
          SIGN4: '',
          SIGN5: '',
          SIGN6: '',
          SIGN7: '',
          SIGN8: '',
          SIGN9: '',
          SIGN10: '',
        },
      ],
    },

    formStoreMain: {
      autoLoad: false,
      fields: [
        { name: 'REG_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd' },
        { name: 'OPTIME2', type: 'date', dateReadFormat: 'YmdHi' },
        { name: 'INSA_CNFRM_TIME', type: 'date', dateReadFormat: 'YmdHi' },
      ],
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/GroupWare/Cmn/jvStoreFunction_TEA131_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    gridStoreApp: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/GroupWare/Cmn/jvStoreFunction_TEA132_APP_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    gridStoreReply: {
      autoLoad: false,
      fields: [{ name: 'TOP_VIEW_FLAG', type: 'bool' }],
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/GroupWare/Cmn/jvStoreFunction_TEA133_REPLY_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    gridStoreTEA201: {
      autoLoad: false,
      fields: [
        { name: 'DELETE', type: 'bool' },
        { name: 'REQ_FLAG', type: 'bool' },
        { name: 'REG_FLAG', type: 'bool' },
        { name: 'APP_FLAG', type: 'bool' },
        { name: 'BASE_NAME', type: 'string' },
        { name: 'GBN_CODE', type: 'string' },
        {
          name: 'ISSUE_DATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        { name: 'FROM_TIME', type: 'string' },
        { name: 'TO_TIME', type: 'string' },
        { name: 'HOUR_CNT', type: 'number' },
        { name: 'BIGO', type: 'string' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url +
            '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
          read:
            Ext.manifest.api_url + '/com/GroupWare/W0004/jvFrmEA131_05_LIST',
          update:
            Ext.manifest.api_url +
            '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
          destroy:
            Ext.manifest.api_url +
            '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'TEA201_01VO',
        },
      },
    },

    gridStoreDocu: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/GroupWare/Cmn/jvStoreFunction_TEA141_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    tagStore_Receiver: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/GroupWare/Cmn/jvStoreFunction_TEA132_DIS_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    tagStore_DiscussionInit: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/GroupWare/Cmn/jvStoreFunction_TEA132_DIS_INIT_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    tagStore_Discussion: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/GroupWare/Cmn/jvStoreFunction_TEA132_DIS_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    tagStore_RefInit: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/GroupWare/Cmn/jvStoreFunction_TEA132_REF_INIT_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    tagStore_Ref: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/GroupWare/Cmn/jvStoreFunction_TEA132_REF_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    emptyStore_App: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/GroupWare/Cmn/jvStoreFunction_TEA132_APP_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    cboStore_CATA_GBN: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST102_01_Win_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
      listeners: {
        load: function (dataStore, rows, bool) {
          dataStore.insert(0, {
            CODE_ID: '999',
            CODE_NAME: '전체',
          });
        },
        scope: this,
      },
    },

    cboStore_CATA_GBN_CODE: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url + '/com/common/jvFrmEA101_Window_02_COMBO_LIST',
        extraParams: {
          GBN: '999',
          EABUS_NO: '001',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    cboStore_GBN_CODE: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '285',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    cboStore_Time: {
      data: [
        { CODE_ID: '0030', CODE_NAME: '00:30' },
        { CODE_ID: '0100', CODE_NAME: '01:00' },
        { CODE_ID: '0130', CODE_NAME: '01:30' },
        { CODE_ID: '0200', CODE_NAME: '02:00' },
        { CODE_ID: '0230', CODE_NAME: '02:30' },
        { CODE_ID: '0300', CODE_NAME: '03:00' },
        { CODE_ID: '0330', CODE_NAME: '03:30' },
        { CODE_ID: '0400', CODE_NAME: '04:00' },
        { CODE_ID: '0430', CODE_NAME: '04:30' },
        { CODE_ID: '0500', CODE_NAME: '05:00' },
        { CODE_ID: '0530', CODE_NAME: '05:30' },
        { CODE_ID: '0600', CODE_NAME: '06:00' },
        { CODE_ID: '0630', CODE_NAME: '06:30' },
        { CODE_ID: '0700', CODE_NAME: '07:00' },
        { CODE_ID: '0730', CODE_NAME: '07:30' },
        { CODE_ID: '0800', CODE_NAME: '08:00' },
        { CODE_ID: '0830', CODE_NAME: '08:30' },
        { CODE_ID: '0900', CODE_NAME: '09:00' },
        { CODE_ID: '0930', CODE_NAME: '09:30' },
        { CODE_ID: '1000', CODE_NAME: '10:00' },
        { CODE_ID: '1030', CODE_NAME: '10:30' },
        { CODE_ID: '1100', CODE_NAME: '11:00' },
        { CODE_ID: '1130', CODE_NAME: '11:30' },
        { CODE_ID: '1200', CODE_NAME: '12:00' },
        { CODE_ID: '1230', CODE_NAME: '12:30' },
        { CODE_ID: '1300', CODE_NAME: '13:00' },
        { CODE_ID: '1330', CODE_NAME: '13:30' },
        { CODE_ID: '1400', CODE_NAME: '14:00' },
        { CODE_ID: '1430', CODE_NAME: '14:30' },
        { CODE_ID: '1500', CODE_NAME: '15:00' },
        { CODE_ID: '1530', CODE_NAME: '15:30' },
        { CODE_ID: '1600', CODE_NAME: '16:00' },
        { CODE_ID: '1630', CODE_NAME: '16:30' },
        { CODE_ID: '1700', CODE_NAME: '17:00' },
        { CODE_ID: '1730', CODE_NAME: '17:30' },
        { CODE_ID: '1800', CODE_NAME: '18:00' },
        { CODE_ID: '1830', CODE_NAME: '18:30' },
        { CODE_ID: '1900', CODE_NAME: '19:00' },
        { CODE_ID: '1930', CODE_NAME: '19:30' },
        { CODE_ID: '2000', CODE_NAME: '20:00' },
        { CODE_ID: '2030', CODE_NAME: '20:30' },
        { CODE_ID: '2100', CODE_NAME: '21:00' },
        { CODE_ID: '2130', CODE_NAME: '21:30' },
        { CODE_ID: '2200', CODE_NAME: '22:00' },
        { CODE_ID: '2230', CODE_NAME: '22:30' },
        { CODE_ID: '2300', CODE_NAME: '23:00' },
        { CODE_ID: '2330', CODE_NAME: '23:30' },
        { CODE_ID: '2400', CODE_NAME: '24:00' },
      ],
    },

    cboStore_Time_2: {
      data: [
        { CODE_ID: '0000', CODE_NAME: '00:00' },
        { CODE_ID: '0030', CODE_NAME: '00:30' },
        { CODE_ID: '0100', CODE_NAME: '01:00' },
        { CODE_ID: '0130', CODE_NAME: '01:30' },
        { CODE_ID: '0200', CODE_NAME: '02:00' },
        { CODE_ID: '0230', CODE_NAME: '02:30' },
        { CODE_ID: '0300', CODE_NAME: '03:00' },
        { CODE_ID: '0330', CODE_NAME: '03:30' },
        { CODE_ID: '0400', CODE_NAME: '04:00' },
        { CODE_ID: '0430', CODE_NAME: '04:30' },
        { CODE_ID: '0500', CODE_NAME: '05:00' },
        { CODE_ID: '0530', CODE_NAME: '05:30' },
        { CODE_ID: '0600', CODE_NAME: '06:00' },
        { CODE_ID: '0630', CODE_NAME: '06:30' },
        { CODE_ID: '0700', CODE_NAME: '07:00' },
        { CODE_ID: '0730', CODE_NAME: '07:30' },
        { CODE_ID: '0800', CODE_NAME: '08:00' },
        { CODE_ID: '0830', CODE_NAME: '08:30' },
        { CODE_ID: '0900', CODE_NAME: '09:00' },
        { CODE_ID: '0930', CODE_NAME: '09:30' },
        { CODE_ID: '1000', CODE_NAME: '10:00' },
        { CODE_ID: '1030', CODE_NAME: '10:30' },
        { CODE_ID: '1100', CODE_NAME: '11:00' },
        { CODE_ID: '1130', CODE_NAME: '11:30' },
        { CODE_ID: '1200', CODE_NAME: '12:00' },
        { CODE_ID: '1230', CODE_NAME: '12:30' },
        { CODE_ID: '1300', CODE_NAME: '13:00' },
        { CODE_ID: '1330', CODE_NAME: '13:30' },
        { CODE_ID: '1400', CODE_NAME: '14:00' },
        { CODE_ID: '1430', CODE_NAME: '14:30' },
        { CODE_ID: '1500', CODE_NAME: '15:00' },
        { CODE_ID: '1530', CODE_NAME: '15:30' },
        { CODE_ID: '1600', CODE_NAME: '16:00' },
        { CODE_ID: '1630', CODE_NAME: '16:30' },
        { CODE_ID: '1700', CODE_NAME: '17:00' },
        { CODE_ID: '1730', CODE_NAME: '17:30' },
        { CODE_ID: '1800', CODE_NAME: '18:00' },
        { CODE_ID: '1830', CODE_NAME: '18:30' },
        { CODE_ID: '1900', CODE_NAME: '19:00' },
        { CODE_ID: '1930', CODE_NAME: '19:30' },
        { CODE_ID: '2000', CODE_NAME: '20:00' },
        { CODE_ID: '2030', CODE_NAME: '20:30' },
        { CODE_ID: '2100', CODE_NAME: '21:00' },
        { CODE_ID: '2130', CODE_NAME: '21:30' },
        { CODE_ID: '2200', CODE_NAME: '22:00' },
        { CODE_ID: '2230', CODE_NAME: '22:30' },
        { CODE_ID: '2300', CODE_NAME: '23:00' },
        { CODE_ID: '2330', CODE_NAME: '23:30' },
        { CODE_ID: '2400', CODE_NAME: '24:00' },
      ],
    },

    emptyStore_User: {},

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
  },
});
