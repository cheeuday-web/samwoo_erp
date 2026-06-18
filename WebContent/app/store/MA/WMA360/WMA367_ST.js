Ext.define('iPlusERP.store.MA.WMA360.WMA367_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WMA367_ST',

    stores: {
        store_01: {
            autoLoad: false,
            fields: [
                { name: 'FAKE_INPUT_CNT', type: 'number' },
                { name: 'FAKE_INPUT_QTY', type: 'number' },
                { name: 'GD_QTY', type: 'number' },
                { name: 'NGD_QTY', type: 'number' },
                { name: 'NG_CNT', type: 'number' },
                { name: 'NGD_PER', type: 'number' },
                { name: 'NGD_PER2', type: 'number' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA367_01_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
                listeners: {
                    exception: function (proxy, response, operation) {
                        var obj = Ext.JSON.decode(response.responseText);
                        Ext.MessageBox.show({
                            title: '에러',
                            msg: obj.message,
                            icon: Ext.MessageBox.ERROR,
                            buttons: Ext.Msg.OK,
                        });
                    },
                },
            },
        },
        store_02: {
            autoLoad: false,
            fields: [
                { name: 'FAKE_INPUT_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'ORDER_QTY', type: 'number' },
                { name: 'FAKE_INPUT_QTY', type: 'number' },
                { name: 'GD_QTY', type: 'number' },
                { name: 'NGD_QTY', type: 'number' },
                { name: 'INPUT_QTY', type: 'number' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA367_02_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
                listeners: {
                    exception: function (proxy, response, operation) {
                        var obj = Ext.JSON.decode(response.responseText);
                        Ext.MessageBox.show({
                            title: '에러',
                            msg: obj.message,
                            icon: Ext.MessageBox.ERROR,
                            buttons: Ext.Msg.OK,
                        });
                    },
                },
            },
        },
        store_AggregationCriteria: {
            // 집계형식
            data: [
                { CODE_ID: '01', CODE_NAME: '발주업체' },
                { CODE_ID: '02', CODE_NAME: '제조업체' },
            ],
        },
        cboStorePlantCode: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        panelStore_WareHouse_02: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_LIST',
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
