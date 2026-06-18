Ext.define('iPlusERP.store.HR.WHR300.WHR313_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR313_ST',

	stores: {
		store_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR313_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR313_LIST',
					update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR313_IUD',
					destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR313_IUD'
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
					encode : true,
					//server (request param id)
					rootProperty: 'data'
				}
			}
        },
        
        //회사 설정
        storeCombo_01: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',

				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '131'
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
        
        //급여형태 설정
        storeCombo_02: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreCombo_TIN518',

				extraParams: {
					FACTORY_CODE: '000001'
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
   
        //급여지급군 설정
        storeCombo_03: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreCombo_TIN519',

				extraParams: {
					FACTORY_CODE: '000001'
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

        //근무조설정
        storeCombo_04: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreCombo_TIN310',

				extraParams: {
					FACTORY_CODE: '000001'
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
        
        storeCombo_05: {
        	data: [
        		{CODE_ID: '0', CODE_NAME: '남자'},
        		{CODE_ID: '1', CODE_NAME: '여자'}
        	]
        }
    }
});