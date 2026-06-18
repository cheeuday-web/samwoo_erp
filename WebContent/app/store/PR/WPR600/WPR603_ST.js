/***************************************************************************
 * 프로그램명 : 생산/개발관리 > RFID 관리 > 파렛트 재고현황
 * 파  일  명 : WPR603_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.06.27
 * 테  이  블 : TMA810	
 * 참조 테이블: TCO101
 * 
 * 설      명 : 파렛트 재고현황 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR600.WPR603_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WPR603',


	stores: {
		// 파렛트 유형별
		storeWPR603_01: {
		    // groupField: ['GROUP_NAME'],
			grouper: {
				property: 'GROUP_NAME',
				direction: 'ASC',
				sorterFn: function (a, b) {
				   return a.get('PLANT_CODE') < b.get('PLANT_CODE') ? 1 : -1;
				}
			},
			autoLoad: false,
			fields: [
                { name: 'PLANT_CODE_COUNT',  type: 'number' },   // 사내(정남+장수)
				{ name: 'PLANT_CODE',  type: 'string' },   		 // 사업장
                { name: 'PALLET_TYPE_NAME',  type: 'string' },   // 파렛트 유형
                { name: 'CNT', type: 'number' },       			 // 출고
                { name: 'PLANT_CODE_SUM', type: 'number' }       // 합계
			],
			proxy: {
				type: 'ajax',
                url: Ext.manifest.api_url + '/com/PR/WPR600/jvWPR603_01_LIST',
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

		// 출고처별
		storeWPR603_02: {
			autoLoad: false,
			fields: [
            	{ name: 'PLANT_CODE',  type: 'string' },    // 사업장
                { name: 'IO_CUSTOMER',  type: 'string' },   // 출고처
                { name: 'IO_COUNT_SUM', type: 'number' },   // 재고량 합계
                { name: 'IO_CNT0', type: 'number' },        // 1개월 미만
				{ name: 'IO_CNT1', type: 'number' },        // 1개월 이상
				{ name: 'IO_CNT2', type: 'number' },        // 2개월 이상
				{ name: 'IO_CNT3', type: 'number' }         // 3개월 이상
			],
			proxy: {
				type: 'ajax',
                url: Ext.manifest.api_url + '/com/PR/WPR600/jvWPR603_02_LIST',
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
        // 사업장 (상세검색 조건조회)
        cboStore_SearchPlantCode: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					CODE_ID1: '132'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			},
			listeners: {
				load: function(dataStore, rows, bool) {
					dataStore.insert(0, {
					CODE_ID: '999',
					CODE_NAME: '전체'
					});
				},
				scope: this
			}
		},

		// 파렛트 상태 (출고처별 도움창(win)) => controller파일에서 사용
		cboStore_statusGbn: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					CODE_ID1: '348'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		// 파렛트 유형별
		rendererPalletType: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					CODE_ID1: '347'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			},
			listeners: {
				load: function (dataStore, rows, bool) {
					dataStore.insert(0, {
						CODE_ID: '999',
						CODE_NAME: '전체'
					});
				},
				scope: this
			}
		},
	}
})