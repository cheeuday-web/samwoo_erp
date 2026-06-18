Ext.define('iPlusERP.store.GW.WGW400.FrmBP115_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmBP115_VM',

	stores: {
		store_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_00_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					//그리드 row의 모든값 전송
					writeAllFields: true,
					//필수속성값
					encode: true,
					//server (request param id)
					rootProperty: 'data'
				}
			}
		},
		store_02: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_04_IUD',
					read: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_04_LIST',
					update: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_04_IUD',
					destroy: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_04_IUD'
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
		store_03: {
			fields: [
				{ name: 'VIEW_TIME', type: 'date', dateReadFormat: 'YmdHi' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_03_IUD',
					read: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_03_LIST',
					update: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_03_IUD',
					destroy: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_03_IUD'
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
		onDID102_Lv: {
			fields: [
				{ name: 'SELECT_TV_FLAG', type: 'bool' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/A0234/jvWDI104_01_IUD',
					read: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_05_LIST',
					update: Ext.manifest.api_url + '/com/CO/A0234/jvWDI104_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/A0234/jvWDI104_01_IUD'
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

		cboStore_Gubun: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '',
					GUBUN: '2'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		gridStore_AuthVd: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_01_CreateAuthVd',
					read: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_01_AuthVdList',
					update: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_01_CreateAuthVd',
					destroy: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_01_CreateAuthVd',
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
		gridStore_Vd: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO301_01_LIST',
				extraParams: {
					USR_CLS: 'S',
					COMP_CD: 'ALL',
					USE_FLAG: 'ALL',
					MOL_CLS: 'ALL',
					SEARCH_NAME: '',
					SEARCH_GBN: '02'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		}
	}
})