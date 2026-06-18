/***************************************************************************
 * 프로그램명 : 인사급여>인사정보>인사명령코드 등록
 * 파  일  명 : WHR901.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.06.28
 * 수정이력 
 *    1. 2019.06.28
 *       - 수정자   : 손다연
 *       - 수정내역 : 
 *    2. 2024.04.16
 *       - 수정자   : 김유진
 *       - 수정내역 : 
 * 
 * 설      명 : 인사명령코드 등록
 ***************************************************************************/

Ext.define('iPlusERP.store.HR.WHR900.WHR901', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR901',

	stores: {
		gridStore_01: {
			autoLoad: false,
			fields: [
				{ name: 'DONT_DELETE_FLAG', type: 'bool' },
				{ name: 'DELETE_FLAG', type: 'bool' }
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR901_01_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR901_01_LIST',
					update: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR901_01_IUD',
					destroy: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR901_01_IUD'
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
				}
			}
		},

		cboStore_STATUS: { // 근무상태
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '236'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		cboStore_CH_ITEM: { // 변경항목
			data: [
				{ CODE_ID: 'PLANT_CODE', CODE_NAME: '사업장' },
				{ CODE_ID: 'DEPARTMENT_CODE', CODE_NAME: '부서' },
				{ CODE_ID: 'JOIN_DATE', CODE_NAME: '입사일자' },
				{ CODE_ID: 'SUSPEND_DATE', CODE_NAME: '휴직일자' },
				{ CODE_ID: 'BACK_DATE', CODE_NAME: '복직일자' },
				{ CODE_ID: 'RETIRE_DATE', CODE_NAME: '퇴직일자' },
				{ CODE_ID: 'PRACTICE_FLAG', CODE_NAME: '근무상태' },
				{ CODE_ID: 'Pay_Group_Code', CODE_NAME: '급여지급군' },
				{ CODE_ID: 'Pay_Type_Code', CODE_NAME: '급여형태' },
				{ CODE_ID: 'JOB', CODE_NAME: '직무' },
				{ CODE_ID: 'GRADE', CODE_NAME: '직급' },
				{ CODE_ID: 'HO', CODE_NAME: '호봉' },
				{ CODE_ID: 'DUTY_CODE', CODE_NAME: '직책' },
				{ CODE_ID: 'Level_Code', CODE_NAME: '직위' },
				{ CODE_ID: 'SERVICE_PLACE', CODE_NAME: '근무지' },
				{ CODE_ID: 'RE_RETIRE_DATE', CODE_NAME: '재입사' }
			]
		},

		cboStore_REL_TYPE: { // 출현타입
			data: [
				{ CODE_ID: '001', CODE_NAME: '문자열' },
				{ CODE_ID: '002', CODE_NAME: '날짜형' },
				{ CODE_ID: '003', CODE_NAME: '숫자형' }
			]
		},

		cboStore_REL_TABLE: { // TABLE
			data: [
				{ CODE_ID: 'TCO101', CODE_NAME: '공통테이블' },
				{ CODE_ID: 'TIN122', CODE_NAME: '부서테이블' }
			]
		},

		cboStore_REL_D_CODE: { // 세부코드
			data: [
				{ CODE_ID: '132', CODE_NAME: '사업장' },
				{ CODE_ID: '236', CODE_NAME: '근무상태' },
				{ CODE_ID: '234', CODE_NAME: '직무' },
				{ CODE_ID: '205', CODE_NAME: '직급' },
				{ CODE_ID: '206', CODE_NAME: '직책' },
				{ CODE_ID: '207', CODE_NAME: '직위' },
				{ CODE_ID: '208', CODE_NAME: '근무지' }
			]
		}
	}
});