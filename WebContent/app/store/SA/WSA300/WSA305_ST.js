/***************************************************************************
 * 프로그램명 : 영업관리 > 견적관리 > 견적서 작성 
 * 파  일  명 : WSA305_ST.js
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.26
 * 테  이  블 : TSA301, TSA302
 * 참조 테이블: TIN114, TCO403
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 견적서 작성 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA300.WSA305_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA305',

    stores: {
        // 견적 정보
        // 견적서 등록및 변경 form
        storeEstimateInfor: {
            autoLoad: false,
            fields: [
                { name: 'ESTIMATE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' }, // 등록일
                { name: 'EST_APP_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' }, // 견적일
                { name: 'ESTIMATE_AMOUNT', type: 'number' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA305_03_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'items',
                },
            },
        },

        // 견적서 등록및 변경 form
        storeFormMain: {
            autoLoad: false,
            fields: [],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA305_01_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'items',
                },
            },
        },

        // 품목 추가 grid
        storeMaterial: {
            autoLoad: false,
            fields: [
                { name: 'ESTIMATE_QTY', type: 'number' },
                { name: 'STANDARD_PRICE', type: 'number' },
                { name: 'ESTIMATE_UPRICE', type: 'number' },
                { name: 'ESTIMATE_AMOUNT', type: 'number' },
                { name: 'SELECT', type: 'bool' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA305_02_IUD',
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA305_02_LIST',
                    update: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA305_02_IUD',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA305_02_IUD',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'items',
                },
            },
        },

        // 단가단위
        cboStore_PriceUnit: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO305_01_COMBO',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data',
                },
            },
        },

        // 선택사항 => 사업장 cbo
        cboStorePlantCode: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '132', //301
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // 선택사항 => 수주구분 cbo
        cboStoreOrderGbn: {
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

        // 단위
        cboStoreItemUnit: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '106',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // 선택사항 => 수주상태 cbo
        cboStoreOrderStatus: {
            data: [
                { CODE_ID: '0', CODE_NAME: '미정' },
                { CODE_ID: '1', CODE_NAME: '확정' },
                { CODE_ID: '2', CODE_NAME: '취소' },
            ],
        },

        // 선택사항 => 수주상태 cbo
        cboStorePoint: {
            data: [
                { CODE_ID: '0', CODE_NAME: '0자리' },
                { CODE_ID: '2', CODE_NAME: '2자리' },
                { CODE_ID: '3', CODE_NAME: '3자리' },
            ],
        },

        storeCombo_OrderGbn: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '504',
                },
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
                    CODE_ID1: '132',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // form => Incoterms (cbo)
        cboStoreIncoterms: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '542',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // form => 통화 (cbp)
        cboStoreCurrencyCode: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '101',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
    },
});
