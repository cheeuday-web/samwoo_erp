/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > PackingList현황
 * 파  일  명 : WSA416_ST
 * 작  성  자 : 김정홍
 * 작  성  일 : 
 * 테  이  블 : 
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : PackingList현황 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA410.WSA416_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA416_ST',

    stores: {
        // Packing List 현황
        storePackingList: {
            autoLoad: false,
            fields: [
                { name: 'CHECK', type: 'bool' }, //선택
                { name: 'PACKING_NO', type: 'string' },
                { name: 'MATERIAL_CODE', type: 'string' },
                { name: 'MATERIAL_NAME', type: 'string' },
                { name: 'SHIP_ORDER_QTY', type: 'number' }, // 출고의뢰량
                { name: 'PACKING_QTY', type: 'number' }, // Packing수량
                { name: 'BOX_QTY', type: 'number' }, // BOX 수량
                { name: 'CT_NO', type: 'string' },
                { name: 'BOX_SIZE', type: 'string' },
                { name: 'BOX_WEIGHT', type: 'string' },
                { name: 'SHIP_REQ_DATE', type: 'date', dateReadFormat: 'Ymd' }, // 출고요청일
                { name: 'CUSTOMER_NAME', type: 'string' },
                { name: 'CONSIGNEE', type: 'string' },
                { name: 'REMARK', type: 'string' },
                { name: 'BIGO', type: 'string' },
                { name: 'PACKING_DATE', type: 'date', dateReadFormat: 'Ymd' }, //검사일
                { name: 'INSPECT_DATE', type: 'date', dateReadFormat: 'Ymd' }, //검사일
                // { name: 'GD_FLAG1', type: 'bool' }, // 품명
                // { name: 'GD_FLAG2', type: 'bool' }, // 수량
                // { name: 'GD_FLAG3', type: 'bool' }, // 성적서
                { name: 'BAR_CODE_PRINT_LAST_TIME', type: 'date', dateReadFormat: 'YmdHis' }, // 바코드출력일
                { name: 'BASE_NAME', type: 'string' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA410/jvWSA416_01_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // 선택사항 => 사업장 cbo
        cboStorePlantCode: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '132', //301
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // 선택사항 => 수주구분 cbo
        cboStoreOrderGbn: {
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

        // 선택사항 => 수주상태 cbo
        cboStoreOrderStatus: {
            data: [
                { CODE_ID: '0', CODE_NAME: '미정' },
                { CODE_ID: '1', CODE_NAME: '확정' },
                { CODE_ID: '2', CODE_NAME: '취소' },
            ],
        },
    },
});
