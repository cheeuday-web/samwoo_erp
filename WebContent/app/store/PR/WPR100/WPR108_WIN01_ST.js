Ext.define('iPlusERP.store.PR.WPR100.WPR108_WIN01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WPR108_WIN01_ST',
	
	stores: {
		gridStore_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR108_WIN01_01_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode : true,
					rootProperty: 'data'
				}
			}
        }
    }
});