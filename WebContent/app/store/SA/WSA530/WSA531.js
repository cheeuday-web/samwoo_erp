/***************************************************************************
 * 프로그램명 : 영업관리 > 수금관리 > 거래처기초잔액등록
 * 파  일  명 : WSA531
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.03.27
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 거래처기초잔액등록 WSA531
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA530.WSA531', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA531',	
	stores: {
        store_01: {
			autoLoad: false,
			fields: [
				{name: 'DELETE', type: 'bool'},
				{name: 'IWOL_AMOUNT', type: 'float'},
				{name: 'IWOL_ADD_AMOUNT', type: 'float'},
				
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/SA/WSA530/jvWSA531_01_IUD',
					read: Ext.manifest.api_url + '/com/SA/WSA530/jvWSA531_01_LIST',
					update: Ext.manifest.api_url + '/com/SA/WSA530/jvWSA531_01_IUD',
					destroy: Ext.manifest.api_url + '/com/SA/WSA530/jvWSA531_01_IUD'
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
        }
    }
});