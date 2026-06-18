Ext.define('iPlusERP.store.GW.WGW000.FrmEA123_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmEA123',

	stores: {
		storeFrmEA123_01: {
			// groupField: 'STATUS_GBN_NAME',
			fields: [
				{ name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd' }, // 기안일,
				{ name: 'STATUS_GBN_NAME', type: 'string', sortable: true } // 기안일
			],
			autoLoad: false,
			// grouper: {
			// 	property: 'STATUS_GBN_NAME',
			// 	direction: 'ASC',
			// 	sorterFn: function (a, b) {
			// 		return a.get('STATUS_GBN') < b.get('STATUS_GBN') ? 1 : -1;
			// 	}
			// },
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0001/jvFrmEA123_01_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		storeFrmEA123_02: {
			fields: [
				{ name: 'OPEN_TIME', type: 'date', dateReadFormat: 'YmdHi' }, // 최초열람일시
				{ name: 'EXE_TIME', type: 'date', dateReadFormat: 'YmdHi' } // 결재일시
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0001/jvFrmEA121_02_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		cboStore_EABUS_NO: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA121_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
	}
})