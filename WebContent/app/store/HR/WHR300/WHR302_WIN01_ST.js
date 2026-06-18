Ext.define('iPlusERP.store.HR.WHR300.WHR302_WIN01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR302_WIN01_ST',
	
	stores: {
		store_01: {
//			fields: [
//				{name: 'DELETE', type: 'bool'}
//			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
//					create: ipAddr + '/com/CO/WHR300/jvWHR302_WIN01_01_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR302_WIN01_LIST'
//					update: ipAddr + '/com/CO/WHR300/jvWHR302_WIN01_01_IUD',
//					destroy: ipAddr + '/com/CO/WHR300/jvWHR302_WIN01_01_IUD'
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