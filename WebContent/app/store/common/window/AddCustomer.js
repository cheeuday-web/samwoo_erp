Ext.define('iPlusERP.store.common.window.AddCustomer', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.AddCustomer',

  stores: {
    gridStore_Customer: {
      autoLoad: false,
      fields: [{ name: 'SELECT', type: 'bool' }],
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetCustomer',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    gridStoreSelect: {
      autoLoad: false,
      fields: [{ name: 'SELECT', type: 'bool' }],
      fields: [
        { name: 'DELETE', type: 'bool' },
        { name: 'LEAD_TIME', type: 'number' },
        { name: 'BOM_FLAG', type: 'bool' },
        { name: 'INSPECTFLAG', type: 'bool' },
        { name: 'LOT_FLAG', type: 'bool' },
      ],
    },
  },
});
