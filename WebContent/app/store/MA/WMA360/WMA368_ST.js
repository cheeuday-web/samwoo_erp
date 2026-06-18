Ext.define('iPlusERP.store.MA.WMA360.WMA368_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WMA368_ST',

    stores: {
        gridStore_01: {
            autoLoad: false,
            fields: [{ name: 'MAX_INSPECT_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' }],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA368_01_LIST',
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
        gridStore_02: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA368_02_IUD',
                    update: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA368_02_IUD',
                    destroy: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA368_02_IUD',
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
        gridStore_03: {
            autoLoad: false,
            fields: [
                { name: 'CHECK_FLAG', type: 'bool' },
                { name: 'INSPECT_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA368_03_LIST',
                    create: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA368_03_IUD',
                    update: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA368_03_IUD',
                    destroy: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA368_03_IUD',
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
        cboStore_BUSINESS_KIND1: {
            //거래처대분류
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA368_COMBO_01',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        cboStore_BUSINESS_KIND2: {
            //거래처소분류
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/MA/WMA360/jvWMA368_COMBO_02',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
    },
});
