/***************************************************************************
 * 프로그램명 : 생산관리>생산실적관리>생산입고집계
 * 파  일  명 : WPR508_ST
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.01.07
 * 수정이력 
 *    1. 2020.01.07
 *       - 수정자   : 손다연
 *       - 수정내역 : 
 * 설      명 : 생산입고집계 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR500.WPR508_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR508',

    stores: {
        gridStore_01: {
            fields: [
                {
                    name: 'TOTAL_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
                {
                    name: 'Q1_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
                {
                    name: 'Q2_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
                {
                    name: 'Q3_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
                {
                    name: 'Q4_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
                {
                    name: 'MONTH1_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
                {
                    name: 'MONTH2_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
                {
                    name: 'MONTH3_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
                {
                    name: 'MONTH4_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
                {
                    name: 'MONTH5_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
                {
                    name: 'MONTH6_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
                {
                    name: 'MONTH7_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
                {
                    name: 'MONTH8_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
                {
                    name: 'MONTH9_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
                {
                    name: 'MONTH10_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
                {
                    name: 'MONTH11_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
                {
                    name: 'MONTH12_QTY', type: 'float',
                    convert: function (value) {
                        return (value > 0) ? parseFloat(value) : null;
                    }
                },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/PR/WPR500/jvWPR508_01_LIST'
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
        }
    }
});