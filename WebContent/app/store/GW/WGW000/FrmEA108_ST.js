Ext.define('iPlusERP.store.GW.WGW000.FrmEA108_ST', { // 연락
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmEA108',

	stores: {
		gridStoreAppInit: {
			data: [
				{ SIGN1: '', SIGN2: '', SIGN3: '', SIGN4: '', SIGN5: '', SIGN6: '', SIGN7: '', SIGN8: '', SIGN9: '', SIGN10: '' },
				{ SIGN1: '', SIGN2: '', SIGN3: '', SIGN4: '', SIGN5: '', SIGN6: '', SIGN7: '', SIGN8: '', SIGN9: '', SIGN10: '' },
				{ SIGN1: '', SIGN2: '', SIGN3: '', SIGN4: '', SIGN5: '', SIGN6: '', SIGN7: '', SIGN8: '', SIGN9: '', SIGN10: '' },
				{ SIGN1: '', SIGN2: '', SIGN3: '', SIGN4: '', SIGN5: '', SIGN6: '', SIGN7: '', SIGN8: '', SIGN9: '', SIGN10: '' }
			]
		},

		formStoreMain: {
			fields: [
				{ name: 'REG_DATE', type: 'date', dateReadFormat: 'Ymd' },
				{ name: 'TWF_DATE', type: 'date', dateReadFormat: 'Ymd' },
				{ name: 'OPTIME2', type: 'date', dateReadFormat: 'YmdHi' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA131_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		gridStoreApp: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA132_APP_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		gridStoreReply: {
			autoLoad: false,
			fields: [
				{ name: 'TOP_VIEW_FLAG', type: 'bool' }
			],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA133_REPLY_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		gridStoreDocu: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA141_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		tagStore_Receiver: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA132_DIS_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		tagStore_Ref: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA132_REF_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		emptyStore_App: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/GroupWare/Cmn/jvStoreFunction_TEA132_APP_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		cboStore_CATA_GBN: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST102_01_Win_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			},
			listeners: {
				load: function (dataStore, rows, bool) {
					dataStore.insert(0, {
						CODE_ID: '999',
						CODE_NAME: '전체'
					});
				},
				scope: this
			}
		},

		cboStore_CATA_GBN_CODE: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvFrmEA101_Window_02_COMBO_LIST',
				extraParams: {
					GBN: '999',
					EABUS_NO: '001'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		// 보관함
		cboStore_KEEP: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GET_KEEP_LIST',
				extraParams: {
					EMPLOYEE_NO: window.sessionStorage.getItem('loginFlagUser'),
					DELETE_FLAG: '0'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		}
	}
})