Ext.define('iPlusERP.store.HR.WHR300.WHR311_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR311_VM',
	
	stores: {
		store_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR311_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR311_LIST',
					update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR311_IUD',
					destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR311_IUD'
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
        storeCombo_GIJUN: {        	
        	data: [
				{CODE : '001', CODE_NAME: '주간'},
				{CODE : '002', CODE_NAME: '야간'}
        	]
        },
        storeCombo_HHMM: {
			data: [
				{CODE_SEQ: '0000', CODE_NAME: '00:00'},
				{CODE_SEQ: '0030', CODE_NAME: '00:30'},
				{CODE_SEQ: '0100', CODE_NAME: '01:00'},
	    		{CODE_SEQ: '0130', CODE_NAME: '01:30'},
				{CODE_SEQ: '0200', CODE_NAME: '02:00'},
				{CODE_SEQ: '0230', CODE_NAME: '02:30'},
				{CODE_SEQ: '0300', CODE_NAME: '03:00'},
	    		{CODE_SEQ: '0330', CODE_NAME: '03:30'},
	    		{CODE_SEQ: '0400', CODE_NAME: '04:00'},
	    		{CODE_SEQ: '0430', CODE_NAME: '04:30'},
	    		{CODE_SEQ: '0500', CODE_NAME: '05:00'},
	    		{CODE_SEQ: '0530', CODE_NAME: '05:30'},
	    		{CODE_SEQ: '0600', CODE_NAME: '06:00'},
	    		{CODE_SEQ: '0630', CODE_NAME: '06:30'},
	    		{CODE_SEQ: '0700', CODE_NAME: '07:00'},
	    		{CODE_SEQ: '0730', CODE_NAME: '07:30'},
				{CODE_SEQ: '0800', CODE_NAME: '08:00'},
				{CODE_SEQ: '0830', CODE_NAME: '08:30'},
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
	    		]
			}
    }
});