/***************************************************************************
 * 프로그램명 : 구매자재>재고관리>BOM별 가용재고현황
 * 파  일  명 : WMA625_ST.js
 * 작  성  자 : 김정홍 
 * 작  성  일 : 2025.01.07
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 
 *       

 * 설      명 : BOM별 가용재고현황 store
 ***************************************************************************/
Ext.define('iPlusERP.store.MA.WMA620.WMA625_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WMA625_ST',
    stores: {
        gridStore_Material: {
            autoLoad: false,
            fields: [
                { name: 'BOM_FLAG', type: 'bool' },
                { name: 'NOW_QTY', type: 'number' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/MA/WMA620/jvWMA625_01_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        gridStore_02: {
            autoLoad: false,
            fields: [
                { name: 'NOW_QTY', type: 'number' },
                { name: 'NEED_QUANTITY', type: 'number' },
                { name: 'INPUT_UPRICE', type: 'number' },
                { name: 'UNIT_WEIGHT', type: 'number' },
                { name: 'DELETE_FLAG', type: 'bool' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/MA/WMA620/jvWMA625_02_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        // 사업장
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
            // 품목계정
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/MA/WMA620/jvWMA625_01_COMBO',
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
        storeCombo_02: {
            // 대분류
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/MA/WMA620/jvWMA625_02_COMBO',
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
        storeCombo_03: {
            // 중분류
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/MA/WMA620/jvWMA625_03_COMBO',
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
        storeCombo_04: {
            // 소분류
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/MA/WMA620/jvWMA625_04_COMBO',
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
