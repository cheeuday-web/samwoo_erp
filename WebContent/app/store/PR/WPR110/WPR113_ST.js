/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 제품별 공정 현황
 * 파  일  명 : WPR113_ST
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.13
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 제품별 공정 현황 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR110.WPR113_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR113',

    stores: {
        gridStore_01: {
            fields: [
               { name: 'LABOR_COST', type: 'number' },
			   { name: 'SETTING_FLAG', type: 'bool' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR113_01_LIST',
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
//				{ name: 'OPTIME2', type: 'date', dateReadFormat: 'YmdHi' },
				{ name: 'LAST_WORK_FLAG', type: 'bool' },
				{ name: 'OUT_SOURCING_FLAG', type: 'bool' },
                { name: 'REQ_QTY', type: 'float' },
                { name: 'MAN_HOUR', type: 'float' },
                { name: 'MAN_RATE', type: 'float' },
                { name: 'MAN_HOUR', type: 'number' },
                { name: 'MAN_RATE', type: 'number' },
                { name: 'LABOR_COST', type: 'number' },
                { name: 'IN_MAN_RATE', type: 'number' },
                { name: 'OUT_MAN_RATE', type: 'number' },
                { name: 'OUT_MAN_RATE', type: 'number' }
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR113_02_LIST',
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

        gridStore_03: {
            fields: [
                { name: 'AMT', type: 'number' },
                { name: 'MAN_RATE', type: 'number' },
                { name: 'MAN_HOUR', type: 'number' }
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR113_03_LIST'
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