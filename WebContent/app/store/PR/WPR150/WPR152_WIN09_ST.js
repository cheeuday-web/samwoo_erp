/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 중분류 도움화면
 * 파  일  명 : WPR152_WIN04_ST.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.26
 * 수정이력 
 *    1. 2020.02.26
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 중분류 도움화면 store
 ***************************************************************************/

Ext.define('iPlusERP.store.PR.WPR150.WPR152_WIN09_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WPR152_WIN09_ST',
	
	stores: {
		store_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {					
					read: Ext.manifest.api_url + '/com/common/window/jvWPR152_13_window_LIST',					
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
				}
			}
        },
        
        store_02: {
        	fields: [
				{name: 'SELECT', type: 'bool'},
				{name: 'DELETE', type: 'bool'},
				{name: 'CODE_NAME_FULL', type: 'bool'},
				{name: 'CODE_ID2', type: 'bool'},
			],
			autoLoad: false,
			proxy: {
				type: 'ajax',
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
    }
});