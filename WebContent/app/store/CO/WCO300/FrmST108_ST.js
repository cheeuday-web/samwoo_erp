Ext.define('iPlusERP.store.CO.WCO300.FrmST108_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmST108_ST',
	
	stores: {
        store_01: {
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
        },
        store_02: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST108_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST108_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST108_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST108_01_IUD'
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