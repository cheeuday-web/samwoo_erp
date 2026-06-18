/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>구매단가 현황
 * 파  일  명 : WCO326_ST.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2025.01.06
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 구매단가현황 조회
 ***************************************************************************/
Ext.define('iPlusERP.store.CO.WCO320.WCO326_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WCO326_ST',

    stores: {
        // 메인
        gridStore_Material: {
            autoLoad: false,
            fields: [
                { name: 'DEFAULT_CUST', type: 'bool' }, // 기본
                { name: 'APPLY_DATE', type: 'date', dateReadFormat: 'Ymd' }, // 적용일
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/CO/WCO320/jvWCO326_01_LIST',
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
                url: Ext.manifest.api_url + '/com/CO/WCO320/jvWCO326_01_COMBO',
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
                url: Ext.manifest.api_url + '/com/CO/WCO320/jvWCO326_02_COMBO',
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
                url: Ext.manifest.api_url + '/com/CO/WCO320/jvWCO326_03_COMBO',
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
                url: Ext.manifest.api_url + '/com/CO/WCO320/jvWCO326_04_COMBO',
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
