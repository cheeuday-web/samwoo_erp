Ext.define('iPlusERP.store.CO.WCO300.WCO304_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WCO304_ST',

    stores: {
        gridStore_Material: {
            // 메인 스토어
            fields: [
                { name: 'INSPECTFLAG', type: 'bool' },
                { name: 'LOT_FLAG', type: 'bool' },
                { name: 'SAFE_INVOICE_CALL_FLAG', type: 'bool' },
                { name: 'NOT_PUR_FLAG', type: 'bool' },
                { name: 'STOCK_USE_FLAG', type: 'bool' },
                { name: 'SUBUL_USE_FLAG', type: 'bool' },
                { name: 'BOM_FLAG', type: 'bool' },
                { name: 'NOT_PUR_PLAN_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'NOT_PUR_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'OPTIME1', type: 'date', dateReadFormat: 'YmdHis', dateWriteFormat: 'Ymd' },
                { name: 'OPTIME2', type: 'date', dateReadFormat: 'YmdHis', dateWriteFormat: 'Ymd' },
                { name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHis', dateWriteFormat: 'Ymd' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO304_01_IUD',
                    read: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO304_01_LIST',
                    update: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO304_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO304_01_IUD',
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
        storeCombo_01: {
            // 계정
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_01_COMBO',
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
                url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_02_COMBO',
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
                url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_03_COMBO',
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
                url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_04_COMBO',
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
        storeCombo_05: {
            // 사용구분
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '122',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data',
                },
            },
        },
        cboStore_SearchGubun: {
            // 조회구분
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '128',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data',
                },
            },
        },
        storeCombo_17: {
            // 내자/외자
            data: [
                { CODE_ID: '1', CODE_NAME: '내자' },
                { CODE_ID: '2', CODE_NAME: '외자' },
            ],
        },
        cboStore_Plant: {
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
    },
});
