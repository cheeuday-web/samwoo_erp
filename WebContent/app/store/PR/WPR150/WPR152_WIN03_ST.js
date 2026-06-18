/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 대분류 도움화면
 * 파  일  명 : WPR152_WIN03_ST.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.26
 * 수정이력 
 *    1. 2020.02.26
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 대분류 도움화면 store
 ***************************************************************************/

Ext.define('iPlusERP.store.PR.WPR150.WPR152_WIN03_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WPR152_WIN03_ST',
	
	stores: {
		gridStore_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_WIN03_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_WIN03_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_WIN03_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_WIN03_IUD'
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