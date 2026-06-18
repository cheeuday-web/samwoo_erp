/***************************************************************************
 * 프로그램명 : 품질관리>자재검사>부적합 품목 추적관리
 * 파  일  명 : WQC304_ST.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2024.12.17
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 부적합 품목 추적관리 화면 store
 ***************************************************************************/
Ext.define('iPlusERP.store.QC.WQC300.WQC304_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WQC304_ST',

    stores: {
        gridStore_01: {
            fields: [
                { name: 'TRACE_MNG_FLAG', type: 'bool' },
                { name: 'INSPECT_CNT', type: 'number' },
                { name: 'OK_CNT', type: 'number' },
                { name: 'NG_CNT', type: 'number' },
                // { name: 'INSPECT_DATE', type: 'date', dateReadFormat: 'Ymd' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC304_01_LIST',
                },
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

        gridStore_02: {
            fields: [
                { name: 'INSPECT_DATE', type: 'date', dateReadFormat: 'Ymd' },
                { name: 'FAKE_INPUT_DATE', type: 'date', dateReadFormat: 'Ymd' },
                { name: 'ORDER_QTY', type: 'number' },
                { name: 'FAKE_INPUT_QTY', type: 'number' },
                { name: 'INSPECT_QTY', type: 'number' },
                { name: 'GD_QTY', type: 'number' },
                { name: 'NGD_QTY', type: 'number' },
                { name: 'INSPECT_VALUE', type: 'number' },
                { name: 'FLAW_QTY', type: 'number' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC304_02_LIST',
                },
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
        storeCombo_01: {
            data: [
                { CODE_ID: '0', CODE_NAME: '전체' },
                { CODE_ID: '1', CODE_NAME: '부적합' },
            ],
        },
        storeCombo_02: {
            data: [
                { CODE_ID: '0', CODE_NAME: '전체' },
                { CODE_ID: '1', CODE_NAME: '중요품목' },
            ],
        },
    },
});
