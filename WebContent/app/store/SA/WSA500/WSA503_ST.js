/***************************************************************************
 * 프로그램명 : 영업관리 > 매출관리 > 매출마감처리
 * 파  일  명 : WSA503_ST
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.02.21
 * 수정이력 
 *    1. 2020.08.06
 *       - 수정자   : 김남기
 *       - 수정내역 : 출하건 대신 수주건으로 저장하도록 전반적인 수정

 * 설      명 : 매출마감처리 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA500.WSA503_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA503',

    stores: {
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

        // 좌측 그리드
        storeSalesList: {
            autoLoad: false,
            fields: [
                // { name: 'ORDER_AMOUNT', type: 'number' },
                // { name: 'SUM_SALES_QTY', type: 'number' },
                // { name: 'REST_QTY', type: 'number' },
                // { name: 'REST_AMOUNT', type: 'number' },
                // { name: 'SHIPMENT_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                // { name: 'ORDER_UNIT_QTY', type: 'number' },
                // { name: 'ORDER_UNIT_UPRICE', type: 'number' },
                // { name: 'ORDER_AMOUNT', type: 'number' },
                // { name: 'VAT_AMOUNT', type: 'number' },
                // { name: 'TOTAL_AMOUNT', type: 'number' },
                // { name: 'CURRENCY_RATE', type: 'float' },
                // { name: 'ORDER_FOR_PRICE', type: 'float' },
                // { name: 'ORDER_FOR_AMOUNT', type: 'float' },
                { name: 'CNT', type: 'number' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA503_01_IUD',
                    read: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA503_01_LIST',
                    update: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA503_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA503_01_IUD',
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
        // 우측 그리드
        storeSalesInfo: {
            autoLoad: false,
            fields: [
                { name: 'SELECT_CHECK', type: 'bool' },
                { name: 'END_CHECK', type: 'bool' },
                { name: 'TAX_FLAG', type: 'bool' },
                { name: 'SHIPMENT_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                {
                    name: 'SALES_DATE',
                    type: 'date',
                    dateWriteFormat: 'Ymd',
                    dateReadFormat: 'Ymd',
                },
                { name: 'SALES_QTY', type: 'number' },
                { name: 'SALES_UNIT_UPRICE', type: 'number' },
                { name: 'SALES_SUP_AMOUNT', type: 'number' },
                { name: 'SALES_VAT_AMOUNT', type: 'number' },
                { name: 'SALES_TOTAL_AMOUNT', type: 'number' },
                { name: 'ORDER_UNIT_QTY', type: 'number' },
                { name: 'ORDER_UNIT_UPRICE', type: 'number' },
                { name: 'ORDER_AMOUNT', type: 'number' },
                { name: 'VAT_AMOUNT', type: 'number' },
                { name: 'TOTAL_AMOUNT', type: 'number' },

                { name: 'CURRENCY_APPLY_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'CURRENCY_RATE', type: 'float' },
                { name: 'ORDER_FOR_PRICE', type: 'float' },
                { name: 'ORDER_FOR_AMOUNT', type: 'float' },
                { name: 'SALES_CURRENCY_RATE', type: 'float' },
                { name: 'SALES_FOR_PRICE', type: 'float' },
                { name: 'SALES_FOR_AMOUNT', type: 'float' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA503_02_IUD',
                    read: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA503_02_LIST',
                    update: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA503_02_IUD',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA503_02_IUD',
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

        // 조회구분
        cboStoreRegFlag: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '126',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        cboStoreVatFlag: {
            //	부가세구분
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
        cboStoreVatInFlag: {
            //	부가세포함여부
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
        cboStoreSalesUnit: {
            // 매출단위 그리드 콤보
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
        storeCombo_Currency: {
            // 외화통화
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO110_01_LIST',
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
        store_Currency: {
            // 환율정보
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_GET_CURRENCY_RATE',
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
    },
});
