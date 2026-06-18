Ext.define('iPlusERP.store.CO.WCO300.WCO302_WIN02_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO302_WIN02_ST',
	
	stores: {
		gridStore_Material: {
//        	xclass: 'Ext.data.BufferedStore',
//            leadingBufferZone: 300,
//            pageSize: 100,
			fields: [
				{name: 'SELECT', type: 'bool'},
				{name: 'DELETE', type: 'bool'},
				{name: 'INSPECTFLAG', type: 'bool'},
				{name: 'LOT_FLAG', type: 'bool'}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_WIN02_01_LIST',
				},
            	extraParams: {
            		ITEM_GBN: '',
            	},
				reader: {
					type: 'json',
					rootProperty: 'data',
					totalProperty: 'totalCount'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode : true,
					rootProperty: 'data'
				}
			}
        },
        gridStore_SelectMaterial: {
        	fields: [
				{name: 'SELECT', type: 'bool'},
				{name: 'DELETE', type: 'bool'},
				{name: 'INSPECTFLAG', type: 'bool'},
				{name: 'LOT_FLAG', type: 'bool'},
				{
					name: 'SAFE_INVOICE', 
					type: 'number',
					convert: function (v, record) {
						return (v != null && v != 0 ? v : null);
					}
				},
				{
					name: 'STANDARD_PRICE', 
					type: 'number',
					convert: function (v, record) {
						return (v != null && v != 0 ? v : null);
					}
				}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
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
        storeCombo_01: { // 계정
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_01_COMBO',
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
        storeCombo_02: { // 대분류
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_02_COMBO',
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
        storeCombo_03: { // 중분류
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_03_COMBO',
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
        storeCombo_04: { // 소분류
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_04_COMBO',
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
        storeCombo_05: { // 사용구분
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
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
});