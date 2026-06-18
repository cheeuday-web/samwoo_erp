Ext.define('iPlusERP.store.CO.WCO800.WCO802_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO802_ST',
	
	stores: {
        store_01: {
        	fields: [
        		{name: 'CHECK_FLAG', type: 'bool'},
        		{name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd' },
        	],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO802_01_LIST'
				},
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
        store_02: {
        	fields: [
        		{name: 'CHECK_FLAG', type: 'bool'},
        		{name: 'OPEN_START_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
        		{name: 'OPEN_END_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
        		{name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd' },
//        		{
//					name: 'OPEN_START_DATE', type: 'date', dateWriteFormat: 'Ymd',
//					convert:function(value, records){
//						if (value) {
//							return new Date(value);
//						}
//	                }
//				},
//        		{
//					name: 'OPEN_END_DATE', type: 'date', dateWriteFormat: 'Ymd',
//					convert:function(value, records){
//						if (value) {
//							return new Date(value);
//						}
//	                }
//				}
        	],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO802_02_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO802_02_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO802_02_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO802_02_IUD'
				},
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
        storeCombo_02:{
        	data: [
	    		{CODE_SEQ: '0900', CODE_NAME: '09:00'},
	    		{CODE_SEQ: '0930', CODE_NAME: '09:30'},
	    		{CODE_SEQ: '1000', CODE_NAME: '10:00'},
	    		{CODE_SEQ: '1030', CODE_NAME: '10:30'},
	    		{CODE_SEQ: '1100', CODE_NAME: '11:00'},
	    		{CODE_SEQ: '1130', CODE_NAME: '11:30'},
	    		{CODE_SEQ: '1200', CODE_NAME: '12:00'},
	    		{CODE_SEQ: '1230', CODE_NAME: '12:30'},
	    		{CODE_SEQ: '1300', CODE_NAME: '13:00'},
	    		{CODE_SEQ: '1330', CODE_NAME: '13:30'},
	    		{CODE_SEQ: '1400', CODE_NAME: '14:00'},
	    		{CODE_SEQ: '1430', CODE_NAME: '14:30'},
	    		{CODE_SEQ: '1500', CODE_NAME: '15:00'},
	    		{CODE_SEQ: '1530', CODE_NAME: '15:30'},
	    		{CODE_SEQ: '1600', CODE_NAME: '16:00'},
	    		{CODE_SEQ: '1630', CODE_NAME: '16:30'},
	    		{CODE_SEQ: '1700', CODE_NAME: '17:00'},
	    		{CODE_SEQ: '1730', CODE_NAME: '17:30'},
	    		{CODE_SEQ: '1800', CODE_NAME: '18:00'},
	    		{CODE_SEQ: '1830', CODE_NAME: '18:30'},
	    		{CODE_SEQ: '1900', CODE_NAME: '19:00'},
	    		{CODE_SEQ: '1930', CODE_NAME: '19:30'},
	    		{CODE_SEQ: '2000', CODE_NAME: '20:00'},
	    		{CODE_SEQ: '2030', CODE_NAME: '20:30'},
	    		{CODE_SEQ: '2100', CODE_NAME: '21:00'},
	    		{CODE_SEQ: '2130', CODE_NAME: '21:30'},
	    		{CODE_SEQ: '2200', CODE_NAME: '22:00'},
	    		{CODE_SEQ: '2230', CODE_NAME: '22:30'},
	    		{CODE_SEQ: '2300', CODE_NAME: '23:00'},
	    		{CODE_SEQ: '2330', CODE_NAME: '23:30'},
	    		{CODE_SEQ: '2400', CODE_NAME: '24:00'}
	    		]
        },
        storeCombo_TV:{
			autoLoad: true,
			proxy: {
                type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO800_01_LIST',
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
		}
    }
})