/***************************************************************************
 * 프로그램명 : 영업관리 > 수금관리 > 채권잔액(월별)
 * 파  일  명 : WSA534
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.03.27
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 채권잔액(월별) WSA534
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA530.WSA534', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA534',	
	
	stores: {
		gridStore_01: {
			fields: [
				{name: 'TOTAL_AMOUNT', 	type: 'number' },
				{name: 'AMOUNT0', 		type: 'number' },
				{name: 'AMOUNT1', 		type: 'number' },
				{name: 'AMOUNT2', 		type: 'number' },
				{name: 'AMOUNT3', 		type: 'number' },
				{name: 'AMOUNT4', 		type: 'number' },
				{name: 'AMOUNT5', 		type: 'number' },
				{name: 'AMOUNT6', 		type: 'number' },
				{name: 'AMOUNT7', 		type: 'number' },
				{name: 'AMOUNT8', 		type: 'number' },
				{name: 'AMOUNT9', 		type: 'number' },
				{name: 'AMOUNT10', 		type: 'number' },
				{name: 'AMOUNT11', 		type: 'number' },
				{name: 'AMOUNT12', 		type: 'number' }
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA530/jvWSA534_01_LIST'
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
		},
		
	    cboStore_Factory: {
	    	autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',

				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '131'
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
				}
			}
	    },
	    
        storeCombo_Plant: { // 사업장
			autoLoad: true,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101"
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
				}
			}
        }
    }
});