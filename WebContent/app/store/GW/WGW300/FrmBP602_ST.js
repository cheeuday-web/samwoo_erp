Ext.define('iPlusERP.store.GW.WGW300.FrmBP602_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmBP602',

	stores: {
		gridStore_Issue: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP601_01_LIST2',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		gridStore_IssueList: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0045/jvFrmBP602_01_LIST',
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

		cboStore_Status: {
			data: [
				{ CODE_ID: '00', CODE_NAME: '전체' },
				{ CODE_ID: '01', CODE_NAME: '진행' },
				{ CODE_ID: '02', CODE_NAME: '완료' },
				{ CODE_ID: '03', CODE_NAME: '보류' }
			]
		}
	}
})