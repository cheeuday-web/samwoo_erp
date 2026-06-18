Ext.define('iPlusERP.store.HR.WHR100.WHR102_WIN01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR102_WIN01_ST',

	stores: {
		store_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
	}
})