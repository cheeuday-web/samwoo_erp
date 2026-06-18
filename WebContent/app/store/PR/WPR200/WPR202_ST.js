/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 사급자재등록
 * 파  일  명 : WPR202_ST
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.14
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 사급자재등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR200.WPR202_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR202',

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
                url: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR202_01_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },
        gridStoreOutSourcingList: {
            fields: [
                { name: 'DELETE', type: 'bool' },
                { name: 'MATERIAL_FLAG', type: 'string' },
                { name: 'MATERIAL_CODE', type: 'string' },
                { name: 'MATERIAL_NAME', type: 'string' },
                { name: 'MATERIAL_SPEC', type: 'string' },
                { name: 'MANUFACTORY', type: 'string' },
                { name: 'PART_NO', type: 'string' },
                { name: 'UNIT_NAME', type: 'string' },
                { name: 'UNIT_WEIGHT', type: 'number' },
                { name: 'QTYPERUNIT', type: 'number' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR202_02_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR202_02_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR202_02_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR200/jvWPR202_02_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'TPR801DVO'
                }
            }
        },
        storeCombo_01: {	// 사업장 콤보
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_01_COMBO',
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