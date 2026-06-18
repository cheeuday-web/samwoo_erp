Ext.define('iPlusERP.store.MA.WMA100.WMA127_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WMA127_ST',
	
	stores: {
		store_01: {

			autoLoad: false,
			fields:[
				{ 
					name : 'NOW_QTY', 
					type: 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'SAFE_NOW_PER', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'NOW_OUTPUT_PER', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'LASTYEAR_OUTPUT_AVG', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'OUTPUT_AVG', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'OUTPUT_QTY', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'LEAD_TIME', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'NOW_OUTAVG_PER', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'MOHTH_01', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'MOHTH_02', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'MOHTH_03', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'MOHTH_04', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'MOHTH_01', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'MOHTH_05', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'MOHTH_06', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'MOHTH_07', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'MOHTH_08', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'MOHTH_09', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'MOHTH_10', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'MOHTH_11', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				},
				{ 
					name : 'MOHTH_12', 
					type : 'number',
					convert : function(v, record) {
						return (v != null && v != 0 ? v : null);
						}
				}
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/MA/WMA100/jvWMA127_01_IUD',
					read: Ext.manifest.api_url + '/com/MA/WMA100/jvWMA127_01_LIST',
					update: Ext.manifest.api_url + '/com/MA/WMA100/jvWMA127_01_IUD',
					destroy: Ext.manifest.api_url + '/com/MA/WMA100/jvWMA127_01_IUD'
					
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
				},
				//DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
				listeners: {
					exception: function(proxy, response, operation){
						var obj = Ext.JSON.decode(response.responseText);
						Ext.MessageBox.show({
							title: '에러',
							msg: obj.message,
							icon: Ext.MessageBox.ERROR,
							buttons: Ext.Msg.OK
						});		
					}
				}
			}
        },
        storeCombo_01: { // 계정
        	autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_01_COMBO',
				extraParams: {
					TAC_CODE: 'A0402',
					DR_CR_FLAG: '0'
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
		cboStore_Plant: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '132'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		}
	}
});