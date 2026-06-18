Ext.define('iPlusERP.store.GW.WGW000.FrmEA112_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmEA112',

	stores: {
		storeFrmEA112_01: {
			autoLoad: false,
			fields: [
				{ name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd' } // 기안일
			],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0081/jvFrmEA112_02_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		storeFrmEA112_02: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0081/jvFrmEA111_04_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		cboStore_OWNER_FLAG: {
			data: [
				{ CODE_ID: '1', CODE_NAME: '기안자' },
				{ CODE_ID: '2', CODE_NAME: '결재자' }
			]
		}
	}
})