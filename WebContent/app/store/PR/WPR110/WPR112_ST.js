/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 자재임율일괄변경
 * 파  일  명 : WPR112_ST
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.13
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 자재임율일괄변경 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR110.WPR112_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR112',

    stores: {
        gridStore_01: {
            fields: [
                { name: 'ROHS_FLAG', type: 'bool' },
                { name: 'FLOWINOUT', type: 'bool' },
                { name: 'INSPECT_FLAG', type: 'bool' },
                { name: 'LOT_FLAG', type: 'bool' },
                { name: 'STD_BOM_USE', type: 'bool' },
                { name: 'SAFE_INVOICE_CALL_FLAG', type: 'bool' },

            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR112_01_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR112_01_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR112_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR112_01_IUD',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                },
                //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
                listeners: {
                    exception: function (proxy, response, operation) {
                        var obj = Ext.JSON.decode(response.responseText);
                        Ext.MessageBox.show({
                            title: '에러',
                            msg: obj.message,
                            icon: Ext.MessageBox.ERROR,
                            buttons: Ext.Msg.OK
                        });
                    }
                }
            }
        },

        gridStore_02: {
            fields: [
                { name: 'OUT_MAN_RATE', type: 'float' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR112_02_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR112_02_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR112_02_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR112_02_IUD',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                },
                //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
                listeners: {
                    exception: function (proxy, response, operation) {
                        var obj = Ext.JSON.decode(response.responseText);
                        Ext.MessageBox.show({
                            title: '에러',
                            msg: obj.message,
                            icon: Ext.MessageBox.ERROR,
                            buttons: Ext.Msg.OK
                        });
                    }
                }
            }
        },

        // COMBO STORE 회사명
        storeCombo_Factory: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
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
        }
    }
});