/***************************************************************************
 * 프로그램명 : 인사급여>급여통제>인사급여 마감등록
 * 파  일  명 : WHR441_ST.js
 * 작  성  자 : 안재홍
 * 작  성  일 : 2020.01.06
 * 수정이력 
 *    1. 2020.01.06
 *       - 수정자   : 안재홍
 *       - 수정내역 : 

 * 설      명 : 인사급여 마감등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.HR.WHR400.WHR441_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR441_ST',
	
	stores: {
		store_01: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/HR/WHR400/jvWHR441_01_IUD',
					update: Ext.manifest.api_url + '/com/HR/WHR400/jvWHR441_01_IUD',
					destroy: Ext.manifest.api_url + '/com/HR/WHR400/jvWHR441_01_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR400/jvWHR441_01_LIST'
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
        }
	}
});