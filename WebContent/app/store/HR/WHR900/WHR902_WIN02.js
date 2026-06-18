/***************************************************************************
 * 프로그램명 : 인사급여>인사정보>인사명령처리 팝업2
 * 파  일  명 : WHR902_WIN02.js
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.19
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 인사명령처리 팝업2 store
 ***************************************************************************/
Ext.define('iPlusERP.store.HR.WHR900.WHR902_WIN02', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR902_WIN02',

	stores: {
		store_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR902_WIN02_01_LIST'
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
					encode: true,
					//server (request param id)
					rootProperty: 'data'
				}
			}
		}
	}
})