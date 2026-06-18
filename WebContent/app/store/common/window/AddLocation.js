Ext.define('iPlusERP.store.common.window.AddLocation', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.AddLocation',

  stores: {
    gridStoreMain: {
      fields: [],
      // groupField: ['TYPE_FLAG_NAME'],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetLocation',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
  },
});
