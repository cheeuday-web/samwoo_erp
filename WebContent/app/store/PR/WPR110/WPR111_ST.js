/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 제품별 공정설정
 * 파  일  명 : WPR111_ST
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.13
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 제품별 공정설정 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR110.WPR111_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR111',

    stores: {
        gridStore_01: {
            fields: [
                { name: 'WORKORDER_FLAG', type: 'float' },
                { name: 'LABORCOST_FLAG', type: 'float' }                
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR111_01_LIST'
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
               // { name: 'OPTIME2', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'LABOR_COST', type: 'float' },
				{ name: 'WORK_SEQ', type: 'number' },
                { name: 'OUT_SOURCING_FLAG', type: 'bool' },
                { name: 'LAST_WORK_FLAG', type: 'bool' },
                { name: 'MAN_HOUR', type: 'number' },
                { name: 'MAN_RATE', type: 'number' },
                { name: 'LABOR_COST', type: 'number' },
                { name: 'IN_MAN_RATE', type: 'number' },
                { name: 'OUT_MAN_RATE', type: 'number' },
                { name: 'OUT_MAN_RATE', type: 'number' },
               // { name: 'OPTIME2', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
					create: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR111_01_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR111_02_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR111_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR111_01_IUD'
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
                { name: 'AMT', type: 'float' },
                { name: 'MAN_RATE', type: 'number' },
                { name: 'MAN_HOUR', type: 'number' },
                //{ name: 'OPTIME2', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {                    
                    create: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR111_03_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR111_03_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR111_03_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR111_03_IUD'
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
        
        cboStore_MaterialFlag: {
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetMaterialFlag',
				extraParams: {
					TAC_CODE: 'A0403',
					DR_CR_FLAG: '0',
					OPMAN_CODE: window.sessionStorage.getItem('loginFlagUser')
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		
        cboStore_Plant: { 
			autoLoad: true,
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
				extraParams: {
					CODE_ID1: '132'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		},
		
		// 공정그룹
        cboStore_WorkCenter: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR104_01_LIST'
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
        }
    }
});