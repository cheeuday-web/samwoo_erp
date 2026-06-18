Ext.define('iPlusERP.store.SA.WSA310.WSA313_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WSA313',

  stores: {
    calStore: {
      type: 'calendar-calendars',
      autoLoad: false,
      // eventsSuspended: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA310/jvWSA313_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    calStore2: {
      type: 'calendar-calendars',
      autoLoad: false,
      // eventsSuspended: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA310/jvWSA313_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
    calStore3: {
      type: 'calendar-calendars',
      autoLoad: false,
      // eventsSuspended: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA310/jvWSA313_01_LIST',
        reader: {
          type: 'json',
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

    // 선택사항 => 수주구분 cbo
    cboStoreOrderGbn: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_COMBO_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
  },
});
