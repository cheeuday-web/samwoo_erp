/***************************************************************************
 * 프로그램명 : 인사급여>인사현황>인사증명서발부현황
 * 파  일  명 : WHR207.js
 * 작  성  자 : 조예찬
 * 작  성  일 : 2024.04.12
 * 수정이력
 *
 * 설      명 : 인사증명서발부현황 화면 store
 ***************************************************************************/
Ext.define('iPlusERP.store.HR.WHR200.WHR207_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR207',

	stores: {
		gridStore_01: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/HR/WHR200/jvWHR207_01_LIST'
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
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode: true,
					rootProperty: 'data'
				}
			}
		},
		storeCombo_Gubun: { // 증명서구분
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
});
