/***************************************************************************
 * 프로그램명 : 구매자재>구매등록>구매요청 등록 
 * 파  일  명 : WMA127_ST.js
 * 작  성  자 : 최종윤
 * 작  성  일 : 2018.11.21
 * 수정이력 
 *    1. 2018.11.21
 *       - 수정자   : 최종윤
 *       - 수정내역 : 

 * 설      명 : 구매요청화면 store
 ***************************************************************************/
Ext.define('iPlusERP.store.EIS.WEIS410.WEIS411_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WEIS411_ST',
	
	stores: {
		store_01:{
			
			autoLoad: false,
			fields:[
//				{name : 'CHECK_FLAG', type : 'bool' },
//				{name : 'FAKE_FLAG', type : 'bool' },
//				{name : 'INSPECT_FLAG', type : 'bool'},
//				{name : 'INPUT_FLAG', type : 'bool' },
//				{name : 'INSPECTFLAG', type : 'bool' },
//				{name : 'INSPECT_CONF_FLAG', type : 'bool' },
//				{name : 'PRINT_FLAG', type : 'bool' },
//				{name : 'ORDER_UPRICE'		, type : 'number' },
//				{name : 'ORDER_QTY'			, type : 'number' },
//				{name : 'ORDER_AMOUNT'		, type : 'number' },
//				{name : 'FAKE_INPUT_QTY'	, type : 'number' },
//				{name : 'FAKE_INPUT_UPRICE', type : 'number' },
//				{name : 'FAKE_INPUT_AMOUNT', type : 'number' },
//				{name : 'EXPIRE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'},
//				{name : 'MANUFACTURE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'},
				{name : 'APPLY_MONTH', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd'}
			],
			proxy: {
				type: 'ajax',
				api: {
//					create: Ext.manifest.api_url + '/com/EIS/WEIS410/jvWMA301_01_IUD',
//					update: Ext.manifest.api_url + '/com/EIS/WEIS410/jvWMA301_01_IUD',
//					destroy: Ext.manifest.api_url + '/com/EIS/WEIS410/jvWMA301_01_IUD',
					read: Ext.manifest.api_url + '/com/EIS/WEIS410/jvWEIS411_01_LIST'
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
		store_02:{
			
			autoLoad: false,
			fields:[
				{name : 'APPLY_MONTH', type: 'date', dateWriteFormat: 'Ym', dateReadFormat: 'Ym'},
				{name: 'INCREASE_AMT', type: 'float'},
				{name: 'DECREASE_AMT', type: 'float'},
				{name: 'DIFF_AMT', type: 'float'},
				{name: 'REMARK', type: 'float'},
			],
			proxy: {
				type: 'ajax',
				api: {
//					create: Ext.manifest.api_url + '/com/EIS/WEIS410/jvWMA301_01_IUD',
//					update: Ext.manifest.api_url + '/com/EIS/WEIS410/jvWMA301_01_IUD',
//					destroy: Ext.manifest.api_url + '/com/EIS/WEIS410/jvWMA301_01_IUD',
					read: Ext.manifest.api_url + '/com/EIS/WEIS410/jvWEIS411_02_LIST'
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
		storeCombo_Factory: { // 회사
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
        },
        storeCombo_Unit: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
//				api: {
//					read: Ext.manifest.api_url + '/com/common/jvStoreCombo_TCO101'
//				},
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '518'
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
		chartStore_01: {
			fields: [
				{name: 'TOTM01QTY', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'TOTM02QTY', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'TOTM03QTY', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'TOTALQTY', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/EIS/WEIS410/jvWEIS411_03_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode : true,
					rootProperty: 'data'
				},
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
		chartStore_02: {
			fields: [
				{name: 'TOTM01QTY', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'TOTM02QTY', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'TOTM03QTY', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }},
				{name: 'TOTALQTY', type: 'float', convert: function (value) { return (value > 0) ? parseFloat(value) : null; }}
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/EIS/WEIS410/jvWEIS411_04_LIST'
				},
				reader: {
					type: 'json',
					rootProperty: 'data',
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode : true,
					rootProperty: 'data'
				},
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
		cboStore_Session_Temp: { //기간구분에 따라 cboStore_Session에서 가져옴 
			data: [
				{SESS: '01', SESS_NAME: '1월'},
				{SESS: '02', SESS_NAME: '2월'},
				{SESS: '03', SESS_NAME: '3월'},
				{SESS: '04', SESS_NAME: '4월'},
				{SESS: '05', SESS_NAME: '5월'},
				{SESS: '06', SESS_NAME: '6월'},
				{SESS: '07', SESS_NAME: '7월'},
				{SESS: '08', SESS_NAME: '8월'},
				{SESS: '09', SESS_NAME: '9월'},
				{SESS: '10', SESS_NAME: '10월'},
				{SESS: '11', SESS_NAME: '11월'},
				{SESS: '12', SESS_NAME: '12월'},
			]
		},  
	}
});