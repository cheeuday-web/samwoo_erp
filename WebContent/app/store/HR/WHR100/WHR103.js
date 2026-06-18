/***************************************************************************
 * 프로그램명 : 인사급여>인사정보>증명서발급
 * 파  일  명 : WHR103_ST.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.05.07
 * 수정이력 
 *    1. 2019.05.07
 *       - 수정자   : 손다연
 *       - 수정내역 : 
 *    2. 2024.04.15
 *       - 수정자   : 김유진
 *       - 수정내역 :  
 * 설      명 : 증명서발급 화면 store
 ***************************************************************************/
Ext.define('iPlusERP.store.HR.WHR100.WHR103', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR103',

	stores: {
		gridStore_01: {
			autoLoad: false,
			fields: [
				{ name: 'WORKER_FLAG', type: 'bool' },
				{ name: 'RETIRED_FLAG', type: 'bool' }
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR103_01_LIST'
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
		gridStore_02: {
			autoLoad: false,
			fields: [
				{ name: 'DELETE_FLAG', type: 'bool' },
				{ name: 'CER_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' }
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR103_02_LIST'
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
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '131'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		storeCombo_CER_GBN: { // 증명서구분
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '222'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		get_MaxNewCode: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR103_get_MaxCerNo'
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
		}
	}
});