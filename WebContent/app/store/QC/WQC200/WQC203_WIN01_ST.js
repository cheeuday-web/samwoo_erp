/***************************************************************************
 * 프로그램명 : 품질관리>제품검사>성적서등록 - 서류구비 팝업
 * 파  일  명 : WQC203_WIN01_ST.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.03.20
 * 수정이력 
 *    1. 2019.03.20
 *       - 수정자   : 손다연
 *       - 수정내역 : 
 * 설      명 : 첨부서류 등록/조회 화면 store
 ***************************************************************************/
Ext.define('iPlusERP.store.QC.WQC200.WQC203_WIN01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WQC203_WIN01_ST',
	
	stores: {
		gridStore_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC203_WIN01_LIST'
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