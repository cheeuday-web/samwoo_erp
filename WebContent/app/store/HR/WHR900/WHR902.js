/***************************************************************************
 * 프로그램명 : 인사급여>인사정보>인사명령처리
 * 파  일  명 : WHR902.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.07.04
 * 수정이력 
 *    1. 2019.07.04
 *       - 수정자   : 손다연
 *       - 수정내역 : 
  *    2. 2024.04.16
 *       - 수정자   : 김유진
 *       - 수정내역 : 

 * 설      명 : 인사명령처리 store
 ***************************************************************************/

Ext.define('iPlusERP.store.HR.WHR900.WHR902', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WHR902',

    stores: {
        gridStore_01: {
            autoLoad: false,
            fields: [{ name: 'SELECT', type: 'bool' }],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR902_01_LIST',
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
        gridStore_02: {
            autoLoad: false,
            fields: [
                { name: 'RCD_DATE', type: 'date', dateWriteFormat: 'Ymd' },
                { name: 'DELETE', type: 'bool' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR902_02_IUD',
                    read: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR902_02_LIST',
                    update: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR902_02_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR902_02_IUD',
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
            fields: [{ name: 'DELETE_FLAG', type: 'bool' }],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR902_03_LIST',
                    update: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR902_03_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR902_03_IUD',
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
        storeCombo_Plant: {
            // 사업장 콤보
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
            },
        },
    },
});
