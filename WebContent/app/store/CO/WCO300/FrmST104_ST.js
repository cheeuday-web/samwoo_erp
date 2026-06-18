Ext.define('iPlusERP.store.CO.WCO300.FrmST104_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmST104_VM',
	
	stores: {
        store_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST104_02_IUD',
					read: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST104_02_LIST',
					update: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST104_02_IUD',
					destroy: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST104_02_IUD'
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
		storeCombo_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101'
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
        storeCombo_02: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101'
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
        storeCombo_03: {
        	data: [
				{CODE_SEQ: '01', CODE_NAME: '사업장'},
				{CODE_SEQ: '02', CODE_NAME: '부서'},
        		{CODE_SEQ: '03', CODE_NAME: '사원'},
        		{CODE_SEQ: '04', CODE_NAME: '날짜'},
        		{CODE_SEQ: '05', CODE_NAME: 'TEXT'},
        		{CODE_SEQ: '06', CODE_NAME: '체크'},
        		{CODE_SEQ: '07', CODE_NAME: 'Action'}
        	]
        }
    }
})