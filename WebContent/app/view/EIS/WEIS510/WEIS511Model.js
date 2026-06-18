Ext.define('iPlusERP.view.WEIS510.WEIS511Model', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WEIS511',

  stores: {
    lotTraceStore: {
      type: 'lottracestore',
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/EIS/WEIS511/jvWEIS511_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'children',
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
  },

  data: {
    searchText: '',
  },
});
