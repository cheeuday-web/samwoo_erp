/***************************************************************************
 * 프로그램명 : 영업관리 > 수금관리 > 매출/수금현황(매출원장)
 * 파  일  명 : WSA533_ST
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.03.27
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 매출/수금현황(매출원장) WSA533
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA530.WSA533', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA533',	
	stores: {
        store_01: {
			autoLoad: false,
			fields: [
				{name : 'REPAY_DATE', type: 'date', dateWriteFormat: 'Ymd',
					convert : function(v, record) {
						return (v != null && v != '' ? new Date(v) : null);
					}
				},
				{name: 'IWOL_AMOUNT', type: 'float'},
				{name: 'CASH_AMOUNT', type: 'float'},
				{name: 'BILL_AMOUNT', type: 'float'},
				{name: 'AMOUNT', type: 'float'}
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA530/jvWSA533_01_LIST'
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
        store_02: {
			autoLoad: false,
			fields: [
				{name : 'REPAY_DATE', type: 'date', dateWriteFormat: 'Ymd',
					convert : function(v, record) {
						return (v != null && v != '' ? new Date(v) : null);
					}
				}
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA530/jvWSA533_02_LIST'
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