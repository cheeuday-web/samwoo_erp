Ext.define('iPlusERP.store.MA.WMA600.WMA627_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WMA627_ST',

    stores: {
        store_01: {
            autoLoad: false,
            fields: [
                { name: 'SAVE_FLAG', type: 'bool' },
                { name: '', type: 'number' },
                { name: '', type: 'number' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA627_01_IUD',
                    update: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA627_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA627_01_IUD',
                    read: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA627_01_LIST',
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
        store_02: {
            autoLoad: false,
            fields: [
                { name: 'DELETE_FLAG', type: 'bool' },
                { name: '', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: '', type: 'number' },
                { name: '', type: 'number' },
                { name: '', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA627_01_IUD',
                    update: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA627_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA627_01_IUD',
                    read: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA627_02_LIST',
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
        panelStore_WareHouse: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_LIST', // 만들어야 돼 창고가 달라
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
            // 품목계정
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/MA/WMA620/jvWMA627_01_COMBO',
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
