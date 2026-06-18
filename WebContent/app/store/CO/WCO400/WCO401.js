Ext.define('iPlusERP.store.CO.WCO400.WCO401', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO401',
	
	stores: {
		gridStore_Schedule: {
			fields: [
				{ name: 'USE_YN', type: 'bool' },
				{ name: 'CRON_NUMBER', type: 'number' },
				{ name: 'START_CRON', type: 'date', dateReadFormat: 'YmdHi' },
				{ name: 'START_CRON_DATE', type: 'date', dateReadFormat: 'Ymd' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO401_01_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
        gridStore_ScheduleExe: {
			fields: [
				{ name: 'SCHE_BGN', type: 'date', dateReadFormat: 'YmdHis' },
				{ name: 'SCHE_END', type: 'date', dateReadFormat: 'YmdHis' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO401_02_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		
		gridStore_ErrorLog: {
			fields: [
				{ name: 'REG_DT', type: 'date', dateReadFormat: 'YmdHis' },
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO400/jvWCO401_03_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		cboStore_Time: {
			data: [
        		{CODE_ID: '0000', CODE_NAME: '00:00'},
        		{CODE_ID: '0030', CODE_NAME: '00:30'},
        		{CODE_ID: '0100', CODE_NAME: '01:00'},
        		{CODE_ID: '0130', CODE_NAME: '01:30'},
        		{CODE_ID: '0200', CODE_NAME: '02:00'},
        		{CODE_ID: '0230', CODE_NAME: '02:30'},
        		{CODE_ID: '0300', CODE_NAME: '03:00'},
        		{CODE_ID: '0330', CODE_NAME: '03:30'},
        		{CODE_ID: '0400', CODE_NAME: '04:00'},
        		{CODE_ID: '0430', CODE_NAME: '04:30'},
        		{CODE_ID: '0500', CODE_NAME: '05:00'},
        		{CODE_ID: '0530', CODE_NAME: '05:30'},
        		{CODE_ID: '0600', CODE_NAME: '06:00'},
        		{CODE_ID: '0630', CODE_NAME: '06:30'},
        		{CODE_ID: '0700', CODE_NAME: '07:00'},
        		{CODE_ID: '0730', CODE_NAME: '07:30'},
        		{CODE_ID: '0800', CODE_NAME: '08:00'},
        		{CODE_ID: '0830', CODE_NAME: '08:30'},
        		{CODE_ID: '0900', CODE_NAME: '09:00'},
        		{CODE_ID: '0930', CODE_NAME: '09:30'},
        		{CODE_ID: '1000', CODE_NAME: '10:00'},
        		{CODE_ID: '1030', CODE_NAME: '10:30'},
        		{CODE_ID: '1100', CODE_NAME: '11:00'},
        		{CODE_ID: '1130', CODE_NAME: '11:30'},
        		{CODE_ID: '1200', CODE_NAME: '12:00'},
        		{CODE_ID: '1230', CODE_NAME: '12:30'},
        		{CODE_ID: '1300', CODE_NAME: '13:00'},
        		{CODE_ID: '1330', CODE_NAME: '13:30'},
        		{CODE_ID: '1400', CODE_NAME: '14:00'},
        		{CODE_ID: '1430', CODE_NAME: '14:30'},
        		{CODE_ID: '1500', CODE_NAME: '15:00'},
        		{CODE_ID: '1530', CODE_NAME: '15:30'},
        		{CODE_ID: '1600', CODE_NAME: '16:00'},
        		{CODE_ID: '1630', CODE_NAME: '16:30'},
        		{CODE_ID: '1700', CODE_NAME: '17:00'},
        		{CODE_ID: '1730', CODE_NAME: '17:30'},
        		{CODE_ID: '1800', CODE_NAME: '18:00'},
				{CODE_ID: '1830', CODE_NAME: '18:30'},
				{CODE_ID: '1900', CODE_NAME: '19:00'},
				{CODE_ID: '1930', CODE_NAME: '19:30'},
				{CODE_ID: '2000', CODE_NAME: '20:00'},
				{CODE_ID: '2030', CODE_NAME: '20:30'},
				{CODE_ID: '2100', CODE_NAME: '21:00'},
				{CODE_ID: '2130', CODE_NAME: '21:30'},
				{CODE_ID: '2200', CODE_NAME: '22:00'},
				{CODE_ID: '2230', CODE_NAME: '22:30'},
				{CODE_ID: '2300', CODE_NAME: '23:00'},
				{CODE_ID: '2330', CODE_NAME: '23:30'},
				{CODE_ID: '2400', CODE_NAME: '24:00'}
        	]
		},
    }
})