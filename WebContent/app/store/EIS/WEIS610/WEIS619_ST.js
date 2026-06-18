/***************************************************************************
 * 프로그램명 : 경영자정보>영업팀>매출그룹별 매출내역
 * 파  일  명 : WEIS618_ST.js
 * 작  성  자 : 유은조
 * 작  성  일 : 2023.02.27
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 
 *    2. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 거래처제품별 단가변동추이 store
 ***************************************************************************/
Ext.define('iPlusERP.store.EIS.WEIS610.WEIS619_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WEIS619',
	
	stores: {
		store_01:{
			
			autoLoad: false,
			fields: [
			],

			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/EIS/WEIS610/jvWEIS619_01_LIST'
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
		cboStore_FactoryInfo: { // 사업장
        	autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_FactoryInfo',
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
        },
        cboStore_Agg_Cust: { //집계거래처
        	autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '520'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
        },
	}
});