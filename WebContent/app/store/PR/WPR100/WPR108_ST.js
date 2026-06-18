/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 공정절차 등록
 * 파  일  명 : WPR108_ST
 * 작  성  자 : 
 * 작  성  일 : 
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 공정그룹 등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR100.WPR108_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR108',

    stores: {
        storeWPR108_01: { // 공정코드 등록
            fields: [
                { name: 'DELETE', type: 'bool' },
                { name: 'DELETE_FLAG', type: 'bool' },
                { name: 'WORKCENTER_CODE', type: 'string' },
                { name: 'OUTORDER_FLAG', type: 'bool' },
                { name: 'PUR_OUTORDER_FLAG', type: 'bool' },
                { name: 'INSPECT_FLAG', type: 'bool' },
                { name: 'PACKING_FLAG', type: 'bool' },
                { name: 'STOCK_USE_FLAG', type: 'bool' },
                { name: 'PRE_WORK_STOCK_OUT', type: 'bool' },
                { name: 'LAST_WORK_FLAG', type: 'bool' },
                { name: 'PLAN_EQUIP_FLAG', type: 'bool' },
                { name: 'RESULT_EQUIP_FLAG', type: 'bool' },
                { name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHis', dateWriteFormat: 'YmdHis' }
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR101_01_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR101_01_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR101_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR101_01_IUD'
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
        gridStore_02: {
            fields: [
                { name: 'WORK_CNT', type: 'float' },
                { name: 'APPLY_CNT', type: 'float' },
                { name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHis', dateWriteFormat: 'YmdHis' }
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR102_01_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR102_01_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR102_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR102_01_IUD'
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
        gridStore_03: {
            fields: [
                { name: 'LAST_FLAG', type: 'bool' },
                { name: 'OUTORDER_FLAG', type: 'bool' },
                { name: 'INSPECT_FLAG', type: 'bool' },
                { name: 'CHANGE_TIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
                { name: 'PROD_RATIO', type: 'float' }
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR102_02_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR102_02_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR102_02_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR102_02_IUD'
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
        gridStore_04: {
            fields: [
                { name: 'WORK_CNT', type: 'float' },
                { name: 'APPLY_CNT', type: 'float' },
                { name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHis', dateWriteFormat: 'YmdHis' }
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR102_01_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR102_01_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR102_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR102_01_IUD'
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
        gridStore_05: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR102_03_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR102_03_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR102_03_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR102_03_IUD'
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

        // 사용구분
        cboStore_UseFlag: {
            // autoLoad: false,
            // proxy: {
            //     type: 'ajax',
            //     url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
            //     reader: {
            //         type: 'json',
            //         rootProperty: 'data'
            //     },
            //     writer: {
            //         type: 'json',
            //         writeAllFields: true,
            //         encode: true,
            //         rootProperty: 'data'
            //     }
            // }
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '122'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },

        // 공정그룹
        cboStore_WorkCenter: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR104_01_LIST'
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
        }
    }
});