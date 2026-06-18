/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 점검이력 탭 점검항목설정 도움화면
 * 파  일  명 : WPR152_WIN05_ST.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.27
 * 수정이력 
 *    1. 2020.02.27
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 점검이력 탭 점검항목설정 도움화면 store
 ***************************************************************************/

Ext.define('iPlusERP.store.PR.WPR150.WPR152_WIN05_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WPR152_WIN05_ST',
	
	stores: {
		gridStore_01: {
			fields: [
				{ name: 'SELECT_FLAG',	type: 'bool' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_WIN05_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_WIN05_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_WIN05_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR152_WIN05_IUD'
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