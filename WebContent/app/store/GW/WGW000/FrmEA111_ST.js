Ext.define('iPlusERP.store.GW.WGW000.FrmEA111_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmEA111',

	stores: {
		storeFrmEA111_01: {
			autoLoad: false,
			fields: [
				{ name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd' } // 기안일
			],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0081/jvFrmEA111_02_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		storeFrmEA111_02: {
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
		// 선택사항 > 기안업무구분
		onGetGbn_TSA317: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvFrmEA101_Window_01_COMBO_LIST',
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