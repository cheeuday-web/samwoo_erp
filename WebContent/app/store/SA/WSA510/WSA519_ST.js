/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>품목별 매출원장
 * 파  일  명 : WSA519_ST.js
 * 작  성  자 : 오정연
 * 작  성  일 : 2025.04.07
 * 수정이력 
 *    1. 2025.04.07
 *       - 수정자   : 오정연
 *       - 수정내역 : 

 * 설      명 : 품목별 매출원장 조회 및 변경하는 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA510.WSA519_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA519_ST',
    stores: {//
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
        store_01: {
            fields: [
                 { name: 'TRDATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA510/jvWSA519_01_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
				writer: {
					type: 'json',
					writeAllFields: true,
					encode : true,
					rootProperty: 'data'
				}
            },
        },
          // 회사 콤보
          cboStoreFactory: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_01_COMBO',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                    totalProperty: 'totalCount',
                },
            },
        },
    },
});
