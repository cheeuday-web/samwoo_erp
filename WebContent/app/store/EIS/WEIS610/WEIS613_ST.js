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
Ext.define('iPlusERP.store.EIS.WEIS610.WEIS613_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WEIS613',
	
	stores: {
		store_01:{
			
			autoLoad: false,
			fields: [
				{name : 'SLIP_AMT01', type : 'number'},
				{name : 'SLIP_AMT02', type : 'number'},
				{name : 'SLIP_AMT03', type : 'number'},
				{name : 'SLIP_AMT04', type : 'number'},
				{name : 'SLIP_AMT05', type : 'number'},
				{name : 'SLIP_AMT06', type : 'number'},
				{name : 'SLIP_AMT07', type : 'number'},
				{name : 'SLIP_AMT08', type : 'number'},
				{name : 'SLIP_AMT09', type : 'number'},
				{name : 'SLIP_AMT10', type : 'number'},
				{name : 'SLIP_AMT11', type : 'number'},
				{name : 'SLIP_AMT12', type : 'number'},
				{name : 'SLIP_AMT_TOT', type : 'number'},
				{name : 'SALES_ADD_AMT', type : 'number'},
				
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url  + '/com/EIS/WEIS610/jvWEIS613_01_LIST'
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
			fields: [
				{name : 'SLIP_AMT', type : 'number'},
				
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url  + '/com/EIS/WEIS610/jvWEIS613_02_LIST'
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
		store_03:{
			
			autoLoad: false,
			fields: [
				{name : 'SLIP_AMT01', type : 'number'},
				{name : 'SLIP_AMT02', type : 'number'},
				{name : 'SLIP_AMT03', type : 'number'},
				{name : 'SLIP_AMT04', type : 'number'},
				{name : 'SLIP_AMT05', type : 'number'},
				{name : 'SLIP_AMT06', type : 'number'},
				{name : 'SLIP_AMT07', type : 'number'},
				{name : 'SLIP_AMT08', type : 'number'},
				{name : 'SLIP_AMT09', type : 'number'},
				{name : 'SLIP_AMT10', type : 'number'},
				{name : 'SLIP_AMT11', type : 'number'},
				{name : 'SLIP_AMT12', type : 'number'},
				{name : 'SLIP_AMT_TOT', type : 'number'},
				
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url  + '/com/EIS/WEIS610/jvWEIS613_03_LIST'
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
		cboStore_FactoryInfo: {
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url  + '/com/common/jvStoreFunction_Get_FactoryInfo',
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
		cboStore_UnitGbn: { //기간구분에 따라 cboStore_Session에서 가져옴 
			data: [

				{CODE: '0', CODENAME: '원'},
				{CODE: '1', CODENAME: '십원'},
				{CODE: '2', CODENAME: '백원'},
				{CODE: '3', CODENAME: '천원'},
				{CODE: '4', CODENAME: '만원'},
				{CODE: '5', CODENAME: '십만원'},
				{CODE: '6', CODENAME: '백만원'},
				{CODE: '7', CODENAME: '천만원'}
			]
		}
	}
});