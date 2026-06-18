/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 표준단가대비 제조원가
 * 파  일  명 : WSA423_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.
 * 테  이  블 : 
 * 참조 테이블:
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 표준단가대비 제조원가 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA420.WSA423_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WSA423',

	stores: {

		storeMaterialItem: {
			autoLoad: false,
			fields: [
				{ name: 'COST_CONFIRM_TIME', type: 'date', dateWriteFormat: 'YmdHi', dateReadFormat: 'YmdHi' },
				{ name: 'PRICE_PER', type: 'number' },
				{ name: 'SHIPPING_UPRICE', type: 'number' },
				{ name: 'STANDARD_PRICE', type: 'number' },
				{ name: 'LABOR_COST', type: 'number' },
				{ name: 'LABOR_COST1', type: 'number' },
				{ name: 'LABOR_COST2', type: 'number' },
				{ name: 'LABOR_COST_TOT', type: 'number' },
				{ name: 'T_LABOR_COST', type: 'number' },
				{ name: 'T_LABOR_COST1', type: 'number' },
				{ name: 'T_LABOR_COST2', type: 'number' },
				{ name: 'T_LABOR_COST_TOT', type: 'number' },
				{ name: 'SPRICE_NCF', type: 'bool' },
			],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA423_01_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},


		storeMaterialItemSub1: {
			autoLoad: false,
			fields: [
				{ name: 'DELETE_FLAG', type: 'bool' }, // 비율
				{ name: 'SUB_ASSY_FLAG', type: 'bool' }, // 비율
				{ name: 'NEED_QUANTITY', type: 'number' }, // 소요량
				{ name: 'UNIT_WEIGHT', type: 'number' }, // 처리수량(사용자가 입력한 수량)
				{ name: 'INPUT_UPRICE', type: 'number' }, // 처리예정수량
				{ name: 'AF_INPUT_UPRICE', type: 'number' }, // 실제처리예정수량
				{ name: 'PRICE', type: 'number' }, // 가용재고
				{ name: 'AMOUNT', type: 'number' }, // 가용재고
				{ name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi' }, // 가용재고
			],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA423_02_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		storeMaterialItemSub2: {
			autoLoad: false,
			fields: [
				{ name: 'LAST_WORK_FLAG', type: 'bool' }, // 비율
				{ name: 'OUT_SOURCING_FLAG', type: 'bool' }, // 비율
				{ name: 'REQ_QTY', type: 'number' }, // 소요량
				{ name: 'MAN_HOUR', type: 'number' }, // 처리수량(사용자가 입력한 수량)
				{ name: 'MAN_RATE', type: 'number' }, // 처리예정수량
				{ name: 'LABOR_COST', type: 'number' }, // 실제처리예정수량
				{ name: 'IN_MAN_RATE', type: 'number' }, // 가용재고
				{ name: 'OUT_MAN_RATE', type: 'number' }, // 가용재고
				{ name: 'OPTIME2', type: 'date', dateReadFormat: 'YmdHi' }, // 가용재고
			],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA423_02_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		storeMaterialItemSub3: {
			autoLoad: false,
			fields: [
				{ name: 'MAN_HOUR', type: 'number' }, // 실제처리예정수량
				{ name: 'MAN_RATE', type: 'number' }, // 가용재고
				{ name: 'AMT', type: 'number' }, // 가용재고
				{ name: 'OPTIME2', type: 'date', dateReadFormat: 'YmdHi' }, // 가용재고
			],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA423_02_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		storeMaterialItemPrice: {
			autoLoad: false,
			fields: [
				{ name: 'SHIPPING_QTY', type: 'number' },
				{ name: 'SHIPPING_UPRICE', type: 'number' },
				{ name: 'SHIPPING_DATE', type: 'date', dateReadFormat: 'Ymd' }
			],
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA423_03_LIST',
				reader: {
					type: 'json',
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

		cboStore_MAT_GBN: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_01_COMBO',
				extraParams: {
					SYS_ID: window.localStorage.getItem('sysId'),
					LANG_CD: window.localStorage.getItem('lang'),
					TAC_CODE: 'A0403',
					DR_CR_FLAG: '0'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		}
	}
});