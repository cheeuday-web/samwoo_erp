/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산실적 금액집계
 * 파  일  명 : WPR512_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.02.26
 * 테  이  블 : 
 * 참조 테이블:
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 생산실적 금액집계 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR500.WPR512_ST', {
	extend: 'Ext.app.ViewModel',
	alias: 'viewmodel.WPR512',

	stores: {
		// Order 현황 grid
		storeOrderItem: {
			autoLoad: false,
			fields: [
				{ name: 'ORDER_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' }, // 수주일
				{ name: 'DELIVERY_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' }, // 납기일
				{ name: 'PROD_RESULT_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' }, // 납기일
				{ name: 'OPTIME', type: 'date', dateWriteFormat: 'YmdHi', dateReadFormat: 'YmdHi' }, // 등록일
				{ name: 'STD_UPRICE', type: 'number' }, 		    // 표준단가
				{ name: 'F_UPRICE', type: 'number' },   			// 외화단가 (Buyer)
				{ name: 'F_AMOUNT', type: 'number' },   			// 외화금액 (Buyer)
				{ name: 'F_UPRICE2', type: 'number' },  			// 외화단가 (Consignee)
				{ name: 'F_AMOUNT2', type: 'number' },   			// 수주단가 (Consignee)
				{ name: 'CHANGE_CNT', type: 'number' }, 			// 변경차수
				{ name: 'DIRECT_MATERIAL_AMT', type: 'number' }, 	    	// 재료비
				{ name: 'LINE_COST', type: 'number' }, 	   	 	// 조립비
				{ name: 'ORDER_QTY', type: 'number' }, 	    	// 수주량
				{ name: 'DIRECT_MATERIAL_AMT', type: 'number' }, 	    	// 재료비
				{ name: 'LINE_AMT', type: 'number' }, 	   	 	// 조립비
				{ name: 'ETC_AMT', type: 'number' }, 	    	// 기타노무비
				{ name: 'PROD_QTY', type: 'number' },   			// 생산량
				{ name: 'GD_QTY', type: 'number' },   			// 생산량
				{ name: 'PROD_PLAN_QTY', type: 'number' },   			// 외화단가 (Buyer)
				{ name: 'DIRECT_ORDER_QTY', type: 'number' },   			// 외화단가 (Buyer)
				{ name: 'COST_SUM_UPRICE', type: 'number' }, 	    	// 기타노무비
				{ name: 'COST_SUM_AMT', type: 'number' }, 	    	// 기타노무비
				
				{ name: 'DIRECT_MATERIAL_RATIO', type: 'number' }, 	    	// 기타노무비
				{ name: 'LINE_RATIO', type: 'number' }, 	    	// 기타노무비
				{ name: 'ETC_RATIO', type: 'number' }, 	    	// 기타노무비
				
				{ name: 'QC_AMT', type: 'number' }, 	    	// 기타노무비
				{ name: 'PROD_AMT', type: 'number' }, 	    	// 기타노무비
				
				{ name: 'SUM_COST', type: 'number' }, 	    		// 합계
				{ name: 'SHIP_ORDER_QTY', type: 'number' }, 	    // 출고의뢰수량
				{ name: 'COST_RATE', type: 'number' }, 	        //%
				{ name: 'OUT_SOURCING_FLAG', type: 'bool' },
				{ name: 'LAST_WORK_FLAG', type: 'bool' },
				{ name: 'DIVIDED', type: 'bool' },
				
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR512_01_LIST',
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


		// 선택사항 => 사업장 cbo
		cboStorePlantCode: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					CODE_ID1: '132'//301
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		// 선택사항 => 수주구분 cbo
		cboStoreOrderGbn: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_COMBO_LIST',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},

		// 선택사항 => 수주상태 cbo
		cboStoreOrderStatus: {
			data: [
				{ CODE_ID: '0', CODE_NAME: '미정' },
				{ CODE_ID: '1', CODE_NAME: '확정' },
				{ CODE_ID: '2', CODE_NAME: '취소' }
			]
		},
		
		// 선택사항 => 수주상태 cbo
		cboStoreWorkGbn: {
			data: [
				{ CODE_ID: '0', CODE_NAME: '자체' },
				{ CODE_ID: '1', CODE_NAME: '외주' },
				{ CODE_ID: '2', CODE_NAME: '전체' },
			]
		},
		
		storeCombo_OrderGbn: {
			autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_COMBO_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
		},
		storeCombo_Plant: {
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
		}
	}
});
