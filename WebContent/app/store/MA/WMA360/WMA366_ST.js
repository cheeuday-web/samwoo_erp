Ext.define('iPlusERP.store.MA.WMA360.WMA366_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WMA366_ST',

    stores: {
        store_01: {
            autoLoad: false,
            fields: [
                { name: 'TOTALQTY', type: 'number' },
                { name: 'TOTM01QTY', type: 'number' },
                { name: 'TOTM02QTY', type: 'number' },
                { name: 'TOTM03QTY', type: 'number' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA366_01_LIST',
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
                { name: 'ORDER_CNT', type: 'number' },
                { name: 'OK_CNT', type: 'number' },
                { name: 'NONOK_CNT', type: 'number' },
                { name: 'OK_PER', type: 'number' },
                { name: 'NONOK_PER', type: 'number' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA366_02_LIST',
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
        store_03: {
            autoLoad: false,
            fields: [
                { name: 'CHECK_FLAG', type: 'bool' },
                { name: 'ORDER_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'ORDER_QTY', type: 'number' },
                { name: 'ORDER_UPRICE', type: 'number' },
                { name: 'ESTIMATE_UPRICE', type: 'number' },
                { name: 'DELIVERY_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'INPUT_QTY', type: 'number' },
                { name: 'MIN_INPUT_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'MAX_INPUT_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'OVER_DATE', type: 'number' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA366_03_IUD',
                    update: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA366_03_IUD',
                    destroy: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA366_03_IUD',
                    read: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA366_03_LIST',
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
        chartStore_01: {
            autoLoad: false,
            fields: [
                { name: 'TOTM01QTY', type: 'number' },
                { name: 'TOTM02QTY', type: 'number' },
                { name: 'TOTM03QTY', type: 'number' },
            ],
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA366_04_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        cboStore_AggregationFormat: {
            // 집계형식
            data: [
                { CODE_ID: '01', CODE_NAME: '3년간 미준수 발주품목건수' },
                { CODE_ID: '02', CODE_NAME: '3년간 미준수 발주금액' },
                { CODE_ID: '03', CODE_NAME: '3년간 미준수 초과일수' },
                { CODE_ID: '04', CODE_NAME: '3년간 미준수 품목' },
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
        cboStore_StatusGbn: {
            data: [
                { STATUS_GBN: 0, STATUS_GBN_NAME: '미정' },
                { STATUS_GBN: 1, STATUS_GBN_NAME: '확정' },
            ],
        },
    },
});
