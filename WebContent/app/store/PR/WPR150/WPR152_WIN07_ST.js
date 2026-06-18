/***************************************************************************
 * 프로그램명 : 생산관리 > 자산관리 > 자산등록
 * 파  일  명 : WPR152_WIN07_ST.js
 * 작  성  자 : 안재홍
 * 작  성  일 : 2020.03.04
 * 수정이력 
 *    1. 2020.03.04
 *       - 수정자   : 안재홍
 *       - 수정내역 : 

 * 설      명 : 인쇄 양식 선택 도움창 window store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR150.WPR152_WIN07_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WPR152_WIN07_ST',
	
	stores: {
	    cboStore_printFlag:{
	    	data: [
		    		{PRINT_FLAG: '1', PRINT_FLAG_NAME: '(시설장비, 제조장비설비) 대장'},
		    		{PRINT_FLAG: '2', PRINT_FLAG_NAME: '검사장비 이력리스트'}
	    		]
	    
	    	}
		}
});