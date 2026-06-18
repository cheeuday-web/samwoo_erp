Ext.define('iPlusERP.store.CO.WCO200.WCO209_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO209',
	
	stores: {
		cboStore_V001: { //지역담당자
	        	autoLoad: true,
	        	proxy: {
	        		type: 'ajax',
	        		url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
	        		extraParams: {
	            	   SYS_ID: window.localStorage.getItem('sysId'),
	            	   LANG_CD: window.localStorage.getItem('lang'),
	            	   CODE_ID1 : 'V001'
	        		},
	        		reader: {
	        			type: 'json',
	        			rootProperty: 'data'
	        		}
	        	}
	        }, 
    }
});