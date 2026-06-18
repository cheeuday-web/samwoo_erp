Ext.define('iPlusERP.store.PR.WPR110.WPR116_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR116_ST',

    stores: {
        gridStore_01: {
            fields: [
                { name: 'SELECT', type: 'bool' },
                { name: 'STANDARD_PRICE', type: 'number' },
                { name: 'SAFE_INVOICE', type: 'number' },
                { name: 'NOW_QTY1', type: 'number' },
                { name: 'NOW_QTY2', type: 'number' },

                { name: 'PER', type: 'number' },
                { name: 'AVG_QTY2', type: 'number' },
                { name: 'TOTALQTY1', type: 'number' },
                { name: 'TOTQTYPER', type: 'number' },
                { name: 'AVG_QTY1', type: 'number' },
                { name: 'AVGQTYPER', type: 'number' },

                { name: 'TOTM01QTY', type: 'number' },
                { name: 'TOTM02QTY', type: 'number' },
                { name: 'TOTM03QTY', type: 'number' },
                { name: 'TOTM04QTY', type: 'number' },
                { name: 'TOTM05QTY', type: 'number' },
                { name: 'TOTM06QTY', type: 'number' },
                { name: 'TOTM07QTY', type: 'number' },
                { name: 'TOTM08QTY', type: 'number' },
                { name: 'TOTM09QTY', type: 'number' },
                { name: 'TOTM10QTY', type: 'number' },
                { name: 'TOTM11QTY', type: 'number' },
                { name: 'TOTM12QTY', type: 'number' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR116_01_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR116_01_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR116_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR116_01_IUD',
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
            // 계정
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR116_01_COMBO',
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
            data: [
                { CODE_ID: '1', CODE_NAME: '붉은색  □ < 50%' },
                { CODE_ID: '2', CODE_NAME: '주황색  50% ≤ □ < 90%' },
                { CODE_ID: '3', CODE_NAME: '흰색    90% ≤ □ ≤ 120%' },
                { CODE_ID: '4', CODE_NAME: '붉은색  120% < □' },
            ],
        },
    },
});
