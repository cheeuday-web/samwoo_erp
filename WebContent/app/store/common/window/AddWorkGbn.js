Ext.define('iPlusERP.store.common.window.AddWorkGbn', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.AddWorkGbn',

  stores: {
    gridStore_WorkGbn: {
      autoLoad: false,
      fields: [{ name: 'SELECT', type: 'bool' }],
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetWorkGbn',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },

    gridStoreSelect: {
      autoLoad: false,
      fields: [
        { name: 'SELECT', type: 'bool' },
        { name: 'DELETE', type: 'bool' },
        { name: 'LEAD_TIME', type: 'number' },
        { name: 'BOM_FLAG', type: 'bool' },
        { name: 'INSPECTFLAG', type: 'bool' },
        { name: 'LOT_FLAG', type: 'bool' },
      ],
    },
  },
});
