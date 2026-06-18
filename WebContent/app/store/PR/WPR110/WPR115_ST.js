/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 기타 노무비 항목 등록
 * 파  일  명 : WPR114_ST
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.13
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 기타 노무비 항목 등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR110.WPR115_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR115',

    stores: {
        store_01: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR115_01_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR115_01_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR115_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR115_01_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    //그리드 row의 모든값 전송
                    writeAllFields: true,
                    //필수속성값
                    encode: true,
                    //server (request param id)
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

        storeCombo_01: {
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
        /*store_02: { 	// 공정작업자
            fields: [
                {name: 'TEAM_LEADER_FLAG', type: 'bool'}
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR106_01_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR106_02_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR106_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR106_01_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode : true,
                    rootProperty: 'data'
                },
                //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
                listeners: {
                    exception: function(proxy, response, operation){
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
        cboStore_DAYNIGHT_GBN: {		// 주야구분
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreCombo_TCO101',
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode : true,
                    rootProperty: 'data'
                },
                //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
                listeners: {
                    exception: function(proxy, response, operation){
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
        },*/
    }
});
