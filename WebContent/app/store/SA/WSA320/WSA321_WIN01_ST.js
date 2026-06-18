/***************************************************************************
 * 프로그램명 : 생산 CPAA현황 WIN
 * 파  일  명 : WSA321_WIN01_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2019.04.03
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 생산 CPAA현황 WIN
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA320.WSA321_WIN01_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA321_WIN01',

	stores: {
		storeCapaList: {
			autoLoad: false,
			fields: [
				{ name: 'PROD_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' }, // 일자
				{ name: 'STD_CAPA0', type: 'number' },
				{ name: 'PLAN_CAPA0', type: 'number' },
				{ name: 'REST_CAPA0', type: 'number' },
				{ name: 'STD_CAPA1', type: 'number' },
				{ name: 'PLAN_CAPA1', type: 'number' },
				{ name: 'REST_CAPA1', type: 'number' },
				{ name: 'STD_CAPA2', type: 'number' },
				{ name: 'PLAN_CAPA2', type: 'number' },
				{ name: 'REST_CAPA2', type: 'number' },
				{ name: 'CAPA_RATIO0', type: 'number' },
				{ name: 'CAPA_RATIO1', type: 'number' },
				{ name: 'CAPA_RATIO2', type: 'number' },
				{ name: 'WORKER_CNT0', type: 'number' },
				{ name: 'WORKER_CNT1', type: 'number' },
				{ name: 'WORKER_CNT2', type: 'number' }
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/SA/WSA320/jvWSA321_WIN_01_LIST',
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		storeCombo_Plant: {
	      autoLoad: true,
	      proxy: {
	        type: 'ajax',
	        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
	        extraParams: {
	          CODE_ID1: '132',
	        },
	        reader: {
	          type: 'json',
	          rootProperty: 'data',
	        },
	      },
	    },
	},
	
});