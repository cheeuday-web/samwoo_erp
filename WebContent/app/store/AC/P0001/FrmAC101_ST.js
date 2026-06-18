/***************************************************************************
 * 프로그램명 : 회계관리>전표관리>전기제조원가명세서입력
 * 파  일  명 : FrmAC104_ST.js
 * 작  성  자 : 최종윤
 * 작  성  일 : 2019.01.14
 * 수정이력 
 *    1. 2019.01.14
 *       - 수정자   : 최종윤
 *       - 수정내역 : 

 * 설      명 : 전표등록화면 store
 ***************************************************************************/
Ext.define('iPlusERP.store.AC.P0001.FrmAC101_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.FrmAC101_ST',
	
	stores: {
	store_MainGrid: { //메인그리드 스토어
		autoLoad: false,	
		proxy: {
			type: 'ajax',
			api: {
				create: Ext.manifest.api_url + '/com/AC/P0001/jvFrmAC101_03_IUD',
				read: Ext.manifest.api_url + '/com/AC/P0001/jvFrmAC101_01_LIST',
				update: Ext.manifest.api_url + '/com/AC/P0001/jvFrmAC101_03_IUD',
				destroy:  Ext.manifest.api_url + '/com/AC/P0001/jvFrmAC101_03_IUD'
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
    },
    storeCombo_Plant : {
		proxy: {
			type: 'ajax',
			api: {
				read: Ext.manifest.api_url + '/com/common/jvStoreCombo_TCO101'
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
    },
    cboStore_DcFlag:{ //대차구분
    	data: [
	    		{ACT_DC_FLAG: '0', ACT_DC_FLAG_NAME: '입금'},
	    		{ACT_DC_FLAG: '1', ACT_DC_FLAG_NAME: '출금'},
	    		{ACT_DC_FLAG: '2', ACT_DC_FLAG_NAME: '차변'},
	    		{ACT_DC_FLAG: '3', ACT_DC_FLAG_NAME: '대변'}
    		]
    
    	}
	}
});