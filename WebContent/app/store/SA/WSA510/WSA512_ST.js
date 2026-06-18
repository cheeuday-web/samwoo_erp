/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>미발행 세금계산서 현황
 * 파  일  명 : WSA512_ST.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.26
 * 수정이력 
 *    1. 2019.04.26
 *       - 수정자   : 박선희
 *       - 수정내역 : 
 *    1. 2023.06.23
 *       - 수정자   : 김기형
 *       - 수정내역 : 레이아웃 수정

 * 설      명 : 미발행 세금계산서 현황 STORE
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA510.WSA512_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA512_ST',

    stores: {
        store_01: {
            fields: [
                {
                    name: 'SHIPPING_UPRICE',
                    type: 'number',
                },
                {
                    name: 'SHIPPING_AMOUNT',
                    type: 'number',
                },
                {
                    name: 'SHIPPING_QTY',
                    type: 'number',
                },
                {
                    name: 'SHIPPING_TOT_AMOUNT',
                    type: 'number',
                },
                {
                    name: 'SHIPPING_TAX_AMOUNT',
                    type: 'number',
                },
                {
                    name: 'SALES_TOTAL_AMOUNT',
                    type: 'number',
                },
                {
                    name: 'ISSUED_QTY',
                    type: 'number',
                },
                {
                    name: 'UNISSUED_QTY',
                    type: 'number',
                },
                { name: 'ORDER_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' }, //
                { name: 'SHIPPING_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' }, //
                { name: 'LEAVE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' }, //
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA510/jvWSA512_01_LIST',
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
    },
});
