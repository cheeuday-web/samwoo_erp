/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 불량코드 등록
 * 파  일  명 : WPR110_ST.js
 * 작  성  자 : 김창영
 * 작  성  일 : 2019.09.10
 * 테  이  블 : 	
 * 참조 테이블: 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 불량코드를 등록하는 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR100.WPR110_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR110',

    stores: {
        store_01: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR110_01_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR110_01_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR110_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR110_01_IUD'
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
