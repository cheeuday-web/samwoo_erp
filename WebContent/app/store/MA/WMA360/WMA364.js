Ext.define("iPlusERP.store.MA.WMA360.WMA364", {
    extend: "Ext.app.ViewModel",
    alias: "viewmodel.WMA364",

    stores: {
        store_01: {
            autoLoad: false,
            fields: [
                { name: "INPUT_DATE", type: "date" },
                { name: "INPUT_QTY", type: "number" },
                { name: "INPUT_UPRICE", type: "number" },
                { name: "INPUT_AMOUNT", type: "number" },
                { name: "EPOXY_THICK", type: "float" },
                { name: "DB_THICK", type: "float" },
            ],
            proxy: {
                type: "ajax",
                api: {
                    read: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA364_01_LIST",
                },
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
                writer: {
                    type: "json",
                    //그리드 row의 모든값 전송
                    writeAllFields: true,
                    //필수속성값
                    encode: true,
                    //server (request param id)
                    rootProperty: "data",
                },
                //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
                listeners: {
                    exception: function (proxy, response, operation) {
                        var obj = Ext.JSON.decode(response.responseText);
                        Ext.MessageBox.show({
                            title: "에러",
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
                { name: "INPUT_AMT", type: "number" },
                { name: "INPUT_VAT_AMT", type: "number" },
                { name: "INPUT_TOTAL_AMT", type: "number" },
            ],

            proxy: {
                type: "ajax",
                api: {
                    read: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA364_02_LIST",
                },
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
                writer: {
                    type: "json",
                    //그리드 row의 모든값 전송
                    writeAllFields: true,
                    //필수속성값
                    encode: true,
                    //server (request param id)
                    rootProperty: "data",
                },
                //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
                listeners: {
                    exception: function (proxy, response, operation) {
                        var obj = Ext.JSON.decode(response.responseText);
                        Ext.MessageBox.show({
                            title: "에러",
                            msg: obj.message,
                            icon: Ext.MessageBox.ERROR,
                            buttons: Ext.Msg.OK,
                        });
                    },
                },
            },
        },
        cboStore_Factory: {
            autoLoad: false,
            proxy: {
                type: "ajax",
                api: {
                    read: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
                },
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
                writer: {
                    type: "json",
                    writeAllFields: true,
                    encode: true,
                    rootProperty: "data",
                },
            },
        },
        cboStore_FakeRegType: {
            autoLoad: false,
            proxy: {
                type: "ajax",
                api: {
                    read: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
                },
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
                writer: {
                    type: "json",
                    writeAllFields: true,
                    encode: true,
                    rootProperty: "data",
                },
            },
        },
        panelStore_MaterialFlag: {
            autoLoad: false,
            proxy: {
                type: "ajax",
                url: Ext.manifest.api_url + "/com/CO/WCO300/jvWCO302_01_COMBO",
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
                writer: {
                    type: "json",
                    writeAllFields: true,
                    encode: true,
                    rootProperty: "data",
                },
            },
        },
        panelStore_WareHouse: {
            autoLoad: true,
            proxy: {
                type: "ajax",
                url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetWareHouse",
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
                writer: {
                    type: "json",
                    writeAllFields: true,
                    encode: true,
                    rootProperty: "data",
                },
            },
        },
        storeCombo_Plant: {
            autoLoad: true,
            // proxy: {
            //   type: "ajax",
            //   url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
            //   extraParams: {
            //     CODE_ID1: "131",
            //   },
            //   reader: {
            //     type: "json",
            //     rootProperty: "data",
            //   },
            // },
            proxy: {
                type: "ajax",
                url: Ext.manifest.api_url + "/com/common/jvStoreFunction_GetTCO101",
                extraParams: {
                    SYS_ID: window.localStorage.getItem("sysId"),
                    LANG_CD: window.localStorage.getItem("lang"),
                    CODE_ID1: "132",
                },
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
                listeners: {
                    load: function (store, records, successful, operation, eOpts) {
                        if (successful) {
                            // ✅ 임의 값 추가
                            store.insert(0, {
                                CODE_ID2: "999",
                                CODE_NAME_FULL: "전체",
                            });
                        }
                    },
                },
            },
        },
        cboStore_OrderGBN: {
            autoLoad: true,
            proxy: {
                type: "ajax",
                url: Ext.manifest.api_url + "/com/CO/WCO310/jvWCO315_01_COMBO",
                reader: {
                    type: "json",
                    rootProperty: "data",
                },
            },
        },
    },
});
