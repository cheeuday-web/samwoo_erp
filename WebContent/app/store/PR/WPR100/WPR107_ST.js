/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 불량항목등록
 * 파  일  명 : WPR107_WIN01_ST.js
 * 작  성  자 : 김창영
 * 작  성  일 : 2019.09.10
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 불량항목을 등록하는 Store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR100.WPR107_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR107',

    stores: {
        store_01: { // grid에 바인드 하는 store
            autoLoad: false, //자동으로 데이터 출력 false
            proxy: {
                type: 'ajax',
                api: {
                    //						create: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR107_01_IUD', // 저장 하기 위한 DB와 연결시켜주는 JAVA 
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR107_01_LIST', // 조회 하기 위한 DB와 연결시켜주는 JAVA
                    //						update: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR107_01_IUD',	// 수정 하기 위한 DB와 연결시켜주는 JAVA
                    //						destroy: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR107_01_IUD'	// 삭제 하기 위한 DB와 연결시켜주는 JAVA
                },
                reader: {
                    type: 'json', // data형식 json
                    rootProperty: 'data' // json의 rootProperty
                },
                writer: {
                    type: 'json',
                    //그리드 row의 모든값 전송
                    writeAllFields: true,
                    //필수속성값
                    encode: true,
                    //server (request param id)
                    rootProperty: 'data'
                }
            }
        },

        storeCombo_01: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101'		// 콤보에 출력되는 data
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

        storeCombo_02: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101'		// 콤보에 출력되는 data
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

        storeCombo_Work: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR101_01_LIST'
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
        store_02: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR107_02_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR107_02_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR107_02_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR107_02_IUD'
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

        store_03: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR107_03_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR107_03_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR107_03_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR107_03_IUD'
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

        store_04: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR107_04_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR107_04_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR107_04_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR107_04_IUD'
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
        }
    }
});
