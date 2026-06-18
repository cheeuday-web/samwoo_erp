/***************************************************************************
 * 프로그램명 : 구매관리 > 자재출고관리 > 월별출고집계
 * 파  일  명 : WMA502_ST
 * 작  성  자 : 김정홍
 * 작  성  일 : 2025.01.09
 * 테  이  블 : 
 * 참조 테이블:
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 월별출고집계 store
 ***************************************************************************/
Ext.define('iPlusERP.store.MA.WMA500.WMA502_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WMA502_ST',
    stores: {
        store_01: {
            autoLoad: false,
            fields: [
                { name: 'TOTALQTY', type: 'number' }, // 합계
                { name: 'TOTALAMT', type: 'number' },
                { name: 'MM01QTY', type: 'number' }, // 1월
                { name: 'MM01AMT', type: 'number' },
                { name: 'MM02QTY', type: 'number' }, // 2월
                { name: 'MM02AMT', type: 'number' },
                { name: 'MM03QTY', type: 'number' }, // 3월
                { name: 'MM03AMT', type: 'number' },
                { name: 'MM04QTY', type: 'number' }, // 4월
                { name: 'MM04AMT', type: 'number' },
                { name: 'MM05QTY', type: 'number' }, // 5월
                { name: 'MM05AMT', type: 'number' },
                { name: 'MM06QTY', type: 'number' }, // 6월
                { name: 'MM06AMT', type: 'number' },
                { name: 'MM07QTY', type: 'number' }, // 7월
                { name: 'MM07AMT', type: 'number' },
                { name: 'MM08QTY', type: 'number' }, // 8월
                { name: 'MM08AMT', type: 'number' },
                { name: 'MM09QTY', type: 'number' }, // 9월
                { name: 'MM09AMT', type: 'number' },
                { name: 'MM10QTY', type: 'number' }, // 10월
                { name: 'MM10AMT', type: 'number' },
                { name: 'MM11QTY', type: 'number' }, // 11월
                { name: 'MM11AMT', type: 'number' },
                { name: 'MM12QTY', type: 'number' }, // 12월
                { name: 'MM12AMT', type: 'number' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA502_01_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                listeners: {
                    exception: function (proxy, response, operation) {
                        var obj = Ext.JSON.decode(response.responseText);
                        Ext.MessageBox.show({
                            title: '에러',
                            msg: obj.message,
                            icon: Ext.MessageBox.ERROR,
                            buttons: Ext.Msg.OK,
                        });
                    },
                },
            },
        },
        panelStore_MaterialFlag: {
            // 품목계정
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/MA/WMA500/jvWMA502_01_COMBO',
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
        panelStore_WareHouse_01: {
            // 출고창고
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_LIST',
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
        panelStore_WareHouse_02: {
            // 입고창고
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO103_01_LIST',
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
        cboStorePlantCode: {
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
    },
});
