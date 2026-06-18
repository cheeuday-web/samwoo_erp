Ext.define('iPlusERP.store.HR.WHR310.WHR316_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WHR316_ST',

    stores: {
        store_01: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR316_01_IUD',
                    read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR316_01_LIST',
                    update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR316_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR316_01_IUD',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    //그리드 row의 모든값 전송
                    writeAllFields: true,
                    //필수속성값
                    encode: true,
                    //server (request param id)
                    rootProperty: 'data',
                },
            },
        },
        store_02: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR316_02_IUD',
                    read: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR316_02_LIST',
                    update: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR316_02_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR316_02_IUD',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    //그리드 row의 모든값 전송
                    writeAllFields: true,
                    //필수속성값
                    encode: true,
                    //server (request param id)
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
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '131',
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
            }, //
        },
        storeCombo_01: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    url: Ext.manifest.api_url + '/com/common/jvStoreCombo_TCO101',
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
        cboStore_CHUL_GBN1: {
            //근무형태 선택
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '256',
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
        cboStore_CHUL_GBN2: {
            //근무형태 선택
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '256',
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
        cboStore_HD_GBN: {
            //근무형태 선택
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '255',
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
    },
});
