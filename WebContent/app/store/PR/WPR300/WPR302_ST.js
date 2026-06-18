/***************************************************************************
 * 프로그램명 : 생산관리 > 생산계획관리 > 생산계획등록
 * 파  일  명 : WPR302_ST
 * 작  성  자 : 
 * 작  성  일 : 
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 생산계획등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR300.WPR302_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR302_ST',

    stores: {
        gridStore_Order: {
            fields: [
                { name: 'M_ORDER_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'M_DELIVERY_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'DELIVERY_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'Ymd' },
                { name: 'PO_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PROD_START_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PROD_END_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'ESTIMATE_PRICE', type: 'float' },
                { name: 'NEGO_AMOUNT', type: 'float' },
                { name: 'ORDER_UNIT_QTY', type: 'float' },
                { name: 'BOXCAN_QTY', type: 'float' },
                { name: 'PALLETE_QTY', type: 'float' },
                { name: 'KG_QTY', type: 'float' },
                { name: 'ORDER_UPRICE_QTY', type: 'float' },
                { name: 'ORDER_PRICE', type: 'float' },
                { name: 'ORDER_AMOUNT', type: 'float' },
                { name: 'ORDER_FOR_PRICE', type: 'float' },
                { name: 'ORDER_FOR_AMOUNT', type: 'float' },
                { name: 'VAT_AMOUNT', type: 'float' },
                { name: 'TOTAL_AMOUNT', type: 'float' },
                { name: 'striSAVE_TIME_STOCK_QTYng', type: 'float' },
                { name: 'SHIPPING_QTY', type: 'float' },
                { name: 'BOM_FLAG', type: 'bool' },
                { name: 'CONFIRM_BOM_FLAG', type: 'bool' },
                { name: 'DIVIDED', type: 'bool' }
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR302_01_LIST'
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
        gridStore_Work: {
            fields: [
                { name: 'SELECT', type: 'bool' },
                { name: 'DELETE', type: 'bool' },
                { name: 'LAST_FLAG', type: 'bool' },
                { name: 'CREATE_FLAG', type: 'bool' },
                { name: 'OUTORDER_FLAG', type: 'bool' },
                //{ name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHis', dateWriteFormat: 'Ymd' },
                { name: 'START_WORK_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'END_WORK_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PRODPLAN_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'WORK_QTY', type: 'float' },
                { name: 'PROD_GOOD_QTY', type: 'float' }

            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR302_02_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR302_02_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR302_02_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR300/jvWPR302_02_IUD'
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
        gridStore_EstimatedStock: {
            autoLoad: false,

            proxy: {
              type: "ajax",
              url: Ext.manifest.api_url + "/com/MA/Cmn/jvInfo_Plan_stock_LIST",
              reader: {
                type: "json",
                rootProperty: "data",
              },
            },
          },
        storeCombo_01: {	// 사업장 콤보
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA400/jvWSA401_01_COMBO'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                }
            }
        },
        storeCombo_OrderGbn: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_COMBO_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        storeCombo_ProdGbn: {
            autoLoad: true,
            data: [
                { CODE_ID: '0', CODE_NAME: '미등록' },
                { CODE_ID: '1', CODE_NAME: '등록' },
				{ CODE_ID: '3', CODE_NAME: '취소' },
                { CODE_ID: '2', CODE_NAME: '전체' },
            ],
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
        }
    }
});