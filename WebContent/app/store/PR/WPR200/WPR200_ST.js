/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 외주단가 등록
 * 파  일  명 : WPR200_ST
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.14
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 외주단가 등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR200.WPR200_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR200',

    stores: {
        gridStoreOutSourcing: {
            fields: [
                { name: 'APPLY_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'STANDARD_PRICE', type: 'number' },
                { name: 'OUTORDER_UPRICE', type: 'number' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR200_01_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },
        gridStoreOutSourcingList: {
            fields: [
                { name: 'REVISION_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'APPLY_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'OPTIME', type: 'date', dateWriteFormat: 'YmdHi', dateReadFormat: 'YmdHi' },
                { name: 'STANDARD_PRICE', type: 'number' },
                { name: 'OUTORDER_UPRICE', type: 'number' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR200_02_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },
        storeCombo_01: {	// 사업장 콤보
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_01_COMBO'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                }
            }
        },
        storeCombo_OrderGbn: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_01_COMBO',
                extraParams: {
                    TAC_CODE: 'A0403',
                    DR_CR_FLAG: '0'
                },
                reader: {
                    type: 'json',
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
                    CODE_ID1: '132'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },
        storeCombo_Plant2: {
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