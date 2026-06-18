Ext.define('iPlusERP.store.SA.WSA520.WSA521_AddWareHouse', {
  extend: 'Ext.app.ViewModel',
  alias: 'viewmodel.WSA521_AddWareHouse',

  stores: {
    gridStoreMain: {
      fields: [
        { name: 'NOT_USE_FLAG', type: 'bool' },
        { name: 'NOW_QTY_FLAG', type: 'bool' },
      ],
      groupField: ['TYPE_FLAG_NAME'],
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/SA/WSA520/jvWSA521_WareHouseLIST',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    },
  },
});
