Ext.define('iPlusERP.store.GW.WGW000.FrmEA104_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.FrmEA104',

  formulas: {
    GUBUN_CODE_HIDDEN: function (get) {
      if (
        get('GUBUN_CODE') == '20' ||
        get('GUBUN_CODE') == '22' ||
        get('GUBUN_CODE') == '25'
      ) {
        return false;
      } else {
        return true;
      }
    },
    VAT_AMOUNT: function (get) {
      return get('PAYAMT') * 0.1;
    },
  },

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

    emptyStoreTAT402: {
      autoLoad: false,
      fields: [
        { name: 'DELETE', type: 'bool' },
        { name: 'BUDGET_USE_CHECK', type: 'bool' },
        { name: 'BUDGET_CTRL_CHECK', type: 'bool' },
        { name: 'BUDGET_TOSS_CHECK', type: 'bool' },
        { name: 'CUST_MAND_CHECK', type: 'bool' },
      ],
    },

    gridStoreTAT402: {
      autoLoad: false,
      fields: [
        { name: 'DELETE', type: 'bool' },
        { name: 'COPORATE_CARD_FLAG', type: 'bool' },
        {
          name: 'USEDATE',
          type: 'date',
          dateReadFormat: 'Ymd',
          dateWriteFormat: 'Ymd',
        },
        { name: 'AMOUNT', type: 'number' },
        { name: 'CURRENCY_RATE', type: 'number' },
        { name: 'FOR_AMOUNT', type: 'number' },
        { name: 'CURRENCY_CODE', type: 'string' },
      ],
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url +
            '/com/GroupWare/Cmn/jvStoreFunction_TEA131_IUD',
          read:
            Ext.manifest.api_url + '/com/GroupWare/W0004/jvFrmEA104_05_LIST',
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
          rootProperty: 'TAT402VO',
        },
      },
    },

    gridStoreConnEA: {
      fields: [{ name: 'DELETE', type: 'bool' }],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/GroupWare/Cmn/jvStoreFunction_TEA131D_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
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

    cboStore_GUBUN_CODE: {
      data: [
        { CODE_ID: '000', CODE_NAME: '일반' },
        { CODE_ID: '20', CODE_NAME: '매입' },
      ],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '',
          GUBUN: '5',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    cboStore_EV_CODE: {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    cboStore_BANK: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
        extraParams: {
          CODE_ID1: '103',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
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
