Ext.define('iPlusERP.store.CO.WCO300.FrmST107_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmST107_ST',
	
	stores: {
        store_01: {
        	fields: [
        		{name: 'DELETE', type: 'bool'}
        	],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST107_01_IUD',
					read: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST107_01_LIST',
					update: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST107_01_IUD',
					destroy: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST107_01_IUD'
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
})