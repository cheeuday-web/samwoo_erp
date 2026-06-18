/***************************************************************************
 * 프로그램명 : 영업관리 > 매출관리 > 세금계산서발행
 * 파  일  명 : WSA501_WIN03_ST.js
 * 작  성  자 : 김남기
 * 작  성  일 : 2020.07.02
 * 수정이력 
 *    1. 2020.07.02
 *       - 수정자   : 김남기
 *       - 수정내역 : 

 * 설      명 : 세금계산서발행에서 전자세금계산서 발행 담당자 선택 Store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA500.WSA501_WIN03_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA501_WIN03_ST',
	
	stores: {
		store_01: { //그리드 스토어
			autoLoad: false,
			fields: [
				{name: 'CUST_DEFAULT', type: 'bool'}
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_WIN03_IUD',
					read: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_WIN03_LIST',
					update: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_WIN03_IUD',
					destroy: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_WIN03_IUD'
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
    }
});