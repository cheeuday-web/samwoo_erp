/***************************************************************************
 * 프로그램명 : 생산/개발관리 > RFID 관리 > 파렛트 등록
 * 파  일  명 : WPR601_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.06.21
 * 테  이  블 : TMA810	
 * 참조 테이블: TMA815, TIN114, TCO101
 * 
 * 설      명 : 파렛트 등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR600.WPR601_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WPR601',


	stores: {
		storeWPR601_01: {
			autoLoad: false,
			fields: [
				{ name: 'FACTORY_CODE', type: 'string' },
				{ name: 'PLANT_CODE', type: 'string' },    // 사업장
				{ name: 'PALLET_CODE', type: 'string' },   // 파렛트번호
				{ name: 'PALLET_TYPE', type: 'string' },   // 파렛트유형
				{ name: 'STATUS_GBN', type: 'string' },    // 파렛트상태
				{ name: 'STATUS_CHANGE_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' }, // 파렛트 상태 변경일
				{ name: 'INPUT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },         // 구매일
				{ name: 'OPMAN_CODE', type: 'string' },    // 등록자
				{ name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHis', dateWriteFormat: 'YmdHis' }  ,     // 등록일시
				{ name: 'DELETE', type: 'bool'}            // 삭제 여부
			],
			proxy: {
				type: 'ajax',
				api: {
					create: Ext.manifest.api_url + '/com/PR/WPR600/jvWPR601_01_IUD',
					read: Ext.manifest.api_url + '/com/PR/WPR600/jvWPR601_01_LIST',
					update: Ext.manifest.api_url + '/com/PR/WPR600/jvWPR601_01_IUD',
					destroy: Ext.manifest.api_url + '/com/PR/WPR600/jvWPR601_01_IUD'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode: true,
					rootProperty: 'items'
				}
			}
		},

		// 사업장 (상세검색 조회조건)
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
				load: function (dataStore, rows, bool) {
					dataStore.insert(0, {
						CODE_ID: '999',
						CODE_NAME: '전체'
					});
				},
				scope: this
			}
		},

		// 사업장 (그리드 컬럼)
		cboStore_plantCode: {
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
			}
		},

		// 파렛트 유형 (상세검색 조회조건)
		cboStore_SearchPalletType: {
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

		// 파렛트 상태 (상세검색 조회조건)
		cboStore_SearchStatusGbn: {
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
		// 파렛트 상태 (그리드 컬럼)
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
		}
	}
})