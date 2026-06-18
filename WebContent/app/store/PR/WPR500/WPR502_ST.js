/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산계획vs실적[공정별]
 * 파  일  명 : WPR502_ST
 * 작  성  자 : 
 * 작  성  일 : 
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 생산계획vs실적[공정별] store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR500.WPR502_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR502',

    stores: {
        gridStore_01: {
            fields: [
                { name: 'PROD_DATE',	type: 'date',	dateWriteFormat: 'Ymd',	dateReadFormat: 'Ymd' },
                { name: 'ORDER_QTY', 	type: 'number' },
                { name: 'WORK_QTY', 	type: 'number' },
                { name: 'GOOD_QTY', 	type: 'number' },
                { name: 'BAD_QTY', 		type: 'number' },
                { name: 'REST_QTY', 	type: 'number' },
                { name: 'PROD_RATIO', 	type: 'number' },
                { name: 'FINAL_RATIO', 	type: 'number' },
                { name: 'PROD_STIME', 	type: 'date',	dateWriteFormat: 'Ymd',	dateReadFormat: 'YmdHi' },
                { name: 'PROD_ETIME', 	type: 'date',	dateWriteFormat: 'Ymd',	dateReadFormat: 'YmdHi' }
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR502_01_LIST'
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
        // STORE COMBO - FACTORY_CODE
        cboStore_Plant: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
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
					CODE_ID1: '132'
				},
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
        },
        // STORE COMBO - TPR101 (공정)
        cboStore_WorkCenter: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR502_StoreCombo_TPR101',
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
        cboStore_StateGbn: {
            data: [
                { CODE_ID: '0', CODE_NAME: '미수립' },
                { CODE_ID: '1', CODE_NAME: '진행중' },
                { CODE_ID: '2', CODE_NAME: '완료' },
                { CODE_ID: '3', CODE_NAME: '전체' }
            ]
        }
    }
});