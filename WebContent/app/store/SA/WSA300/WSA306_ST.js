/***************************************************************************
 * 프로그램명 : 영업관리 > 견적관리 > 견적현황
 * 파  일  명 : WSA306_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.10.17
 * 테  이  블 : TSA301 
 * 참조 테이블: TSA302, TIN114
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 견적현황 Store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA300.WSA306_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA306',

    stores: {
        // 견적현황 grid
        storeEstimateItem: {
            autoLoad: false,
            fields: [
                { name: 'ESTIMATE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' }, // 견적작성일
                { name: 'EST_APP_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' }, // 견적제출일
                { name: 'ESTIMATE_QTY', type: 'int' },
                { name: 'ESTIMATE_AMOUNT', type: 'int' },
                { name: 'TOTAL_AMT', type: 'int' },
                { name: 'ENG_VERSION', type: 'bool' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA306_01_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'items',
                },
            },
        },

        // 선택사항 => 수주상태 cbo
        cboForFlag: {
            data: [
                { CODE_ID: '999', CODE_NAME: '전체' },
                { CODE_ID: '0', CODE_NAME: '원화' },
                { CODE_ID: '1', CODE_NAME: '외화' },
            ],
        },
        // 선택사항 => 수주상태 cbo
        cboEngVersion: {
            data: [
                { CODE_ID: '999', CODE_NAME: '전체' },
                { CODE_ID: '0', CODE_NAME: '한글' },
                { CODE_ID: '1', CODE_NAME: '영문' },
            ],
        },
    },
});
