/***************************************************************************
 * 프로그램명 : 인사급여 > 인사정보 > 부서등록
 * 파  일  명 : WHR102.js
 * 작  성  자 : 조예찬
 * 작  성  일 : 2024.04.12
 * 테  이  블 : 
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 2024.04.17
 *       - 수정자   : 김유진
 *       - 수정내역 : 

 * 설      명 : 임직원등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.HR.WHR100.WHR102', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR102',

	stores: {
		// grid
		storeWHR102_02: {
			autoLoad: false,
			fields: [
				{ name: 'RETIRE_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{ name: 'CHANGE_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
				{ name: 'JOIN_DATE', type: 'date', dateReadFormat: 'YmdHis', dateWriteFormat: 'YmdHis' }
			],
			//    		remoteSort: true,
			//    		groupField: 'DEPARTMENT_NAME',
			grouper: {
				sortProperty: [
					'VIEW_SEQ',
					'DEPARTMENT_CODE',
				],
				groupFn: function (record) {
					return record.get('DEPARTMENT_NAME').trim();
				}
			},
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR102_02_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR102_02_LIST',
					update: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR102_02_IUD',
					destroy: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR102_02_IUD'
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
		},

		// 마스터
		storeCOMBO_01: {
			data: [
				{ CODE_ID: '', CODE_NAME: '없음' },
				{ CODE_ID: '0', CODE_NAME: 'VVIP' },
				{ CODE_ID: '1', CODE_NAME: 'VIP' }
			]
		},

		// 사업장
		storeCombo_Plant: {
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
	}
})