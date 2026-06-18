Ext.define('iPlusERP.store.PR.WPR200.WPR209_ST', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WPR209',

  stores: {
    gridStoreOutOrder: {
      fields: [
        { name: 'TOTAL_QTY', type: 'number' },
        { name: 'TOTAL_AMOUNT', type: 'number' },
        {
          name: 'TOTM01QTY', type: 'number',
          convert: function (value, records) {
            if (value > 0) {
              return value;
            }
          }
        },
        { name: 'TOTM01AMT', type: 'number' },
        { name: 'TOTM02QTY', type: 'number' },
        { name: 'TOTM02AMT', type: 'number' },
        { name: 'TOTM03QTY', type: 'number' },
        { name: 'TOTM03AMT', type: 'number' },
        { name: 'TOTM04QTY', type: 'number' },
        { name: 'TOTM04AMT', type: 'number' },
        { name: 'TOTM05QTY', type: 'number' },
        { name: 'TOTM05AMT', type: 'number' },
        { name: 'TOTM06QTY', type: 'number' },
        { name: 'TOTM06AMT', type: 'number' },
        { name: 'TOTM07QTY', type: 'number' },
        { name: 'TOTM07AMT', type: 'number' },
        { name: 'TOTM08QTY', type: 'number' },
        { name: 'TOTM08AMT', type: 'number' },
        { name: 'TOTM09QTY', type: 'number' },
        { name: 'TOTM09AMT', type: 'number' },
        { name: 'TOTM10QTY', type: 'number' },
        { name: 'TOTM10AMT', type: 'number' },
        { name: 'TOTM11QTY', type: 'number' },
        { name: 'TOTM11AMT', type: 'number' },
        { name: 'TOTM12QTY', type: 'number' },
        { name: 'TOTM12AMT', type: 'number' },
        { name: 'BUNGI1QTY', type: 'number' },
        { name: 'BUNGI1AMT', type: 'number' },
        { name: 'BUNGI2QTY', type: 'number' },
        { name: 'BUNGI2AMT', type: 'number' },
        { name: 'BUNGI3QTY', type: 'number' },
        { name: 'BUNGI3AMT', type: 'number' },
        { name: 'BUNGI4QTY', type: 'number' },
        { name: 'BUNGI4AMT', type: 'number' },
      ],
      autoLoad: false,
      // groupers: ['PLANT_NAME', 'MATERIAL_NAME'],
      // remoteSort: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR209_01_LIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      }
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
    storeCombo_OrderGbn: {
      autoLoad: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_01_COMBO',
        extraParams: {
          TAC_CODE: 'A0403',
          DR_CR_FLAG: '0'
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        }
      }
    }
  }
});
