/***************************************************************************
 * 프로그램명 : 인사급여 > 인사정보 > 부서등록 > 부서 생성 win창
 * 파  일  명 : WHR102_WIN01Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.17
 * 테  이  블 : 
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 부서 생성 win창 store
 ***************************************************************************/
Ext.define('iPlusERP.store.HR.WHR100.WHR102_WIN01', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR102_WIN01',

	stores: {
		// 원가구분
		store_01: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '220'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		}
	}
})