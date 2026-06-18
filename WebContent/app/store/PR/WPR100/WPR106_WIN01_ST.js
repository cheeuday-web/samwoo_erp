/***************************************************************************
 * 프로그램명 : 생산관리>기초정보>불량항목등록 
 * 파  일  명 : WPR106_WIN01_ST.js
 * 작  성  자 : 김창영
 * 작  성  일 : 2019.10.08
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 불량항목을 등록하는 Window Store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR100.WPR106_WIN01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WPR106_WIN01_ST',

	stores: {
		store_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {					
					read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR106_03_LIST',					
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
   
	}
});