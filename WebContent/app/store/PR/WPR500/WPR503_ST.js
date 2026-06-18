/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산계획vs실적[공정별]
 * 파  일  명 : WPR503_ST
 * 작  성  자 : 
 * 작  성  일 : 
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 생산계획vs실적[공정별] store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR500.WPR503_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR503',

    stores: {
        gridStore_01: {
            fields: [
                { name: 'ORDER_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'DIRECT_DUE_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'DELIVERY_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PROD_RESULT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'DIVIDED', type: 'bool' },
                { name: 'OUT_SOURCING_FLAG', type: 'bool' },
                { name: 'LAST_WORK_FLAG', type: 'bool' },
                { name: 'MATERIAL_EXISTS_FLAG', type: 'bool' },
                { name: 'INPUT_FLAG', type: 'bool' },
                { name: 'ORDER_QTY', type: 'number' },
                { name: 'WORK_QTY', type: 'number' },
                { name: 'GOOD_QTY', type: 'number' },
                { name: 'BAD_QTY', type: 'number' },
                { name: 'DIRECT_ORDER_QTY', type: 'number' },
                { name: 'PROD_QTY', type: 'number' },
                { name: 'FLAW_QTY', type: 'number' }
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR503_01_LIST'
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
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR503_StoreCombo_TPR101',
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