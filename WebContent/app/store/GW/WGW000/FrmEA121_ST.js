Ext.define('iPlusERP.store.GW.WGW000.FrmEA121_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmEA121',

	stores: {
		storeFrmEA121_01: {
			fields: [
				{name: 'ARRIVAL_TIME', type: 'date', dateReadFormat: 'YmdHi'}, // 도착일시
				{name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd'} // 기안일
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/W0001/jvFrmEA121_01_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		storeFrmEA121_02: {
			fields: [
				{name: 'OPEN_TIME', type: 'date', dateReadFormat: 'YmdHi'}, // 최초열람일시
				{name: 'EXE_TIME', type: 'date', dateReadFormat: 'YmdHi'} // 결재일시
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
		}
	}
})