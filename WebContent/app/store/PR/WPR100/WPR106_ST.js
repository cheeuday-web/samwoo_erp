/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 공정그룹별 작업자등록
 * 파  일  명 : WPR106_ST.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.01.31
* 테  이  블 : 	
 * 참조 테이블: 
 * 수정이력 
 *    1. 2019.01.31
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 공정작업자를 등록하는 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR100.WPR106_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR106_ST',

    stores: {
        store_01: {		//공정그룹
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    //					create: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR106_01_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR106_01_LIST'
                    //					update: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR106_01_IUD',
                    //					destroy: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR106_01_IUD'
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
        storeCombo_01: {		// 생산팀 콤보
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
        store_02: { 	// 공정작업자
            fields: [
                { name: 'TEAM_LEADER_FLAG', type: 'bool' },
                { name: 'WORKER_NAME', type: 'string' },
                { name: 'DAYNIGHT_GBN', type: 'string' }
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
        cboStore_DAYNIGHT_GBN: {		// 주야구분
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                   CODE_ID1 : '317'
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
    }
});