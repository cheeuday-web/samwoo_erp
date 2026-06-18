/***************************************************************************
 * 프로그램명 : 인사급여>인사현황>사원명부
 * 파  일  명 : WHR206.js
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.18
 * 수정이력
 *
 * 설      명 : 사원명부 store
 ***************************************************************************/
Ext.define('iPlusERP.store.HR.WHR200.WHR206', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WHR206',

	stores: {
		// 메인 조회
		storeWHR206_01: {
			autoLoad: false,
			fields: [
				{
					name: 'RETIRE_DATE', type: 'date', dateWriteFormat: 'Ymd',
					// convert:function(value, records){
					// 	if (value) {
					// 		return new Date(value);
					// 	}
					// }
				},
				{
					name: 'JOIN_DATE', type: 'date', dateWriteFormat: 'Ymd',
					// convert: function (value, records) {
					// 	if (value) {
					// 		return new Date(value);
					// 	}
					// }
				},
				{ name: 'JOIN_DATE2', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
				{
					name: 'BIRTH_DATE', type: 'date', dateWriteFormat: 'Ymd',
					// convert: function (value, records) {
					// 	if (value) {
					// 		return new Date(value);
					// 	}
					// }
				},
				{
					name: 'PASSPORT_LIMIT_DATE', type: 'date', dateWriteFormat: 'Ymd',
					// convert: function (value, records) {
					// 	if (value) {
					// 		return new Date(value);
					// 	}
					// }
				},
				{
					name: 'WORK_END_DATE', type: 'date', dateWriteFormat: 'Ymd',
					// convert: function (value, records) {
					// 	if (value) {
					// 		return new Date(value);
					// 	}
					// }
				},
				{
					name: 'ADMISSION_DATE', type: 'date', dateWriteFormat: 'Ymd',
					// convert: function (value, records) {
					// 	if (value) {
					// 		return new Date(value);
					// 	}
					// }
				},
				{
					name: 'STAY_FROM_DATE', type: 'date', dateWriteFormat: 'Ymd',
					// convert: function (value, records) {
					// 	if (value) {
					// 		return new Date(value);
					// 	}
					// }
				},
				{
					name: 'STAY_TO_DATE', type: 'date', dateWriteFormat: 'Ymd',
					// convert: function (value, records) {
					// 	if (value) {
					// 		return new Date(value);
					// 	}
					// }
				},
				{
					name: 'WORK_CONTRACT_FROM_DATE', type: 'date', dateWriteFormat: 'Ymd',
					// convert: function (value, records) {
					// 	if (value) {
					// 		return new Date(value);
					// 	}
					// }

				},
				{
					name: 'WORK_CONTRACT_TO_DATE', type: 'date', dateWriteFormat: 'Ymd',
					// convert: function (value, records) {
					// 	if (value) {
					// 		return new Date(value);
					// 	}
					// }
				}
			],
			proxy: {
				type: 'ajax',
				api: {
					//					create: Ext.manifest.api_url + '/com/HR/WHR200/jvWHR206_01_IUD',
					read: Ext.manifest.api_url + '/com/HR/WHR200/jvWHR206_01_LIST',
					//					update: Ext.manifest.api_url + '/com/HR/WHR200/jvWHR206_01_IUD',
					//					destroy: Ext.manifest.api_url + '/com/HR/WHR200/jvWHR206_01_IUD'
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
		//사업장
		cboStore_Factory: {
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
		cboStore_Plant: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					CODE_ID1: '132'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		//급여지급군 설정
		storePayGroup: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/jvStoreCombo_TIN519'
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
		//급여형태설정
		storePayGroup: {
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
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode: true,
					rootProperty: 'data'
				}
			}
		},
		storePayType: {
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/jvStoreCombo_TIN518'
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

		getGridColumns: {	// 그리드양식
			autoLoad: false,
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/common/jvGrid_Columns_LIST'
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
				},
				listeners: {
					exception: function (proxy, response, operation) {
						var obj = Ext.JSON.decode(response.responseText);
						Ext.MessageBox.show({
							title: '에러',
							msg: obj.message,
							icon: Ext.MessageBox.ERROR,
							buttons: Ext.Msg.OK
						});
					}
				}
			}
		},

		storePractice: { //근무형태 선택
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

		storeBank: { //지급은행
			autoLoad: false,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		// 재직구분 store
		storeEMPLY_DVSN: {
			data: [
				{ CODE_ID: '0', CODE_NAME: '전체' },
				{ CODE_ID: '1', CODE_NAME: '재직' },
				{ CODE_ID: '2', CODE_NAME: '퇴직' },
			]
		},
		storeCOMBO_01: {
			data: [
				{ CODE_ID: '0', CODE_NAME: '남자' },
				{ CODE_ID: '1', CODE_NAME: '여자' }
			]
		},

		storeCOMBO_02: {
			data: [
				{ CODE_ID: '0', CODE_NAME: '내국인' },
				{ CODE_ID: '1', CODE_NAME: '외국인' }
			]
		},
		storeCOMBO_03: {
			data: [
				{ CODE_ID: '1', CODE_NAME: '기숙사' },
				{ CODE_ID: '2', CODE_NAME: '출퇴근' }
			]
		},
		storeCOMBO_04: {
			data: [
				{ CODE_ID: '0', CODE_NAME: '정규' },
				{ CODE_ID: '1', CODE_NAME: '외주' }
			]
		},
	},


})