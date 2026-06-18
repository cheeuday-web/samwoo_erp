/***************************************************************************
 * 프로그램명 : 기준정보>공통관리>사업장등록 
 * 파  일  명 : WCO108_ST.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.01.11
 * 수정이력 
 *    1. 2019.01.11
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 사업장등록 store
 ***************************************************************************/

Ext.define('iPlusERP.store.CO.WCO100.WCO107_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WCO107',
	
	stores: {
		store_01: {
			fields: [				
				{name: 'DELETE', type: 'bool'},
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO107_01_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO107_01_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO107_01_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO107_01_IUD'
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
        
        store_02: {
        	autoLoad: false,
			fields: [				
				{name: 'DELETE', type: 'bool'},
				{name: 'USE_FLAG', type: 'bool'},
				{name: 'SEARCH_COLUMN_VIEW_FLAG', type: 'bool'},
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO107_02_IUD',
					read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO107_02_LIST',
					update: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO107_02_IUD',
					destroy: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO107_02_IUD'
				},
				reader: {
					type: 'json',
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
        }
    }
});