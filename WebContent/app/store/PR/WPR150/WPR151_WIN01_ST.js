/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>설비등록 - 상태 도움화면
 * 파  일  명 : WPR151_ST.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.04.08
 * 수정이력 
 *    1. 2019.04.08
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 설비등록 - 상태 도움화면 store
 ***************************************************************************/

Ext.define('iPlusERP.store.PR.WPR150.WPR151_WIN01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WPR151_WIN01_ST',
	
	stores: {
		gridStore_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR151_WIN01_LIST'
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