/***************************************************************************
 * 프로그램명 : 영업관리 > 매출관리 > 세금계산서발행
 * 파  일  명 : WSA501_ST
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.02.25
 * 수정이력 
 *    1. 2019.02.25
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 세금계산서발행 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA500.WSA501_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA501_ST',

    stores: {
        cboStoreFactory: {
            // 사업장 콤보
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_01_COMBO',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // 거래명세서 발행내역
        storeTranscList: {
            autoLoad: false,
            fields: [
                { name: 'ELEC_TAX_FLAG', type: 'bool' },
                { name: 'ISSUE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'ACC_FORE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'SHIPPING_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'LEAVE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'ELEC_TAX_FLAG_C', type: 'bool' },
                { name: 'ISSUE_AMOUNT', type: 'float' },
                { name: 'ADD_AMOUNT', type: 'float' },
                { name: 'TOTAL_AMOUNT', type: 'float' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_01_IUD',
                    read: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_01_LIST',
                    update: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_01_IUD',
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

        // 출하내역
        storeShippingDetail: {
            autoLoad: false,
            fields: [
                { name: 'SALES_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'SHIPPING_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'ORDER_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'ISSUE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'ACC_FORE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'SHIPPING_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'LEAVE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'SELECT_CHECK', type: 'bool' },
                { name: 'DELETE', type: 'bool' },
                { name: 'SALES_QTY', type: 'number' },
                { name: 'SALES_UNIT_UPRICE', type: 'number' },
                { name: 'SALES_SUP_AMOUNT', type: 'number' },
                { name: 'SALES_VAT_AMOUNT', type: 'number' },
                { name: 'SALES_TOTAL_AMOUNT', type: 'number' },
                { name: 'ORDER_QTY', type: 'number'},
                { name: 'ORDER_UPRICE', type: 'number' },
                { name: 'ORDER_AMOUNT', type: 'number' },
                { name: 'ORDER_TAX', type: 'number' },
                { name: 'TOTAL_ORDER_AMOUNT', type: 'number' },
                { name: 'LOSSGAIN_AMOUNT', type: 'number' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_02_IUD',
                    read: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_02_LIST',
                    update: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_02_IUD',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_02_IUD',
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

        storeTaxbillDetail: {
            autoLoad: false,
            fields: [
                { name: 'SALES_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'SHIPPING_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'ORDER_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'ISSUE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'ACC_FORE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'SHIPPING_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'LEAVE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'SELECT_CHECK', type: 'bool' },
                { name: 'DELETE', type: 'bool' },
                { name: 'SALES_QTY', type: 'number' },
                { name: 'SALES_UNIT_UPRICE', type: 'number' },
                { name: 'SALES_SUP_AMOUNT', type: 'number' },
                { name: 'SALES_VAT_AMOUNT', type: 'number' },
                { name: 'SALES_TOTAL_AMOUNT', type: 'number' },
                { name: 'ORDER_QTY', type: 'number'},
                { name: 'ORDER_UPRICE', type: 'number' },
                { name: 'ORDER_AMOUNT', type: 'number' },
                { name: 'ORDER_TAX', type: 'number' },
                { name: 'TOTAL_ORDER_AMOUNT', type: 'number' },
                { name: 'LOSSGAIN_AMOUNT', type: 'number' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_03_LIST',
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

        // 세금계산서번호 생성
        store_TaxbillNo: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_GET_KEY',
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
        storeCombo_VatFlag: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '537',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        cboStore_CreditCode: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '503',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        storeCombo_VatInFlag: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '531',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        SalesChargeStore: {
            //영업담당자 스토어
            //			fields : [
            //				{name : 'CHECK_FLAG', type : 'bool' },
            //			],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_10_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        cboStore_SALES_UNIT: {
            // 매출단위 그리드 콤보
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreCombo_TCO101',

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
    },
});
