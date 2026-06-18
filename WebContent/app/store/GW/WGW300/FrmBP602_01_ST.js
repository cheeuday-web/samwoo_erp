Ext.define('iPlusERP.store.GW.WGW300.FrmBP602_01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmBP602_01',

	stores: {
		formStore_Comment: {
			fields: [
				{ name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP602_01_04_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		// 첨부파일
		gridStore_File: {
			fields: [
				{ name: 'ACTION_FLAG', type: 'bool' }
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP602_01_01_IUD',
					read: Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP602_01_01_LIST',
					update: Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP602_01_01_IUD',
					destroy: Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP602_01_01_IUD'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode: true,
					rootProperty: 'data'
				}
			}
		},
	}
})