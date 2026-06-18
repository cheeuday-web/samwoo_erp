/***************************************************************************
 * 프로그램명 : 기준정보 > 전자결재관리 > 기안업무구분등록 window 
 * 파  일  명 : FrmST102_01_Window_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.07.28
 * 테  이  블 : TSA317D	
 * 
 * 설      명 : 기안업무구분등록window store
 ***************************************************************************/
Ext.define('iPlusERP.store.CO.WCO300.FrmST102_01_Window_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.FrmST102_01_Window',


    stores: {
        storeFrmST102_01_Win: {
            autoLoad: false,
            fields: [
                { name: 'DELETE', type: 'bool' },
                { name: 'CATA_CODE', type: 'int' },    // 코드
                { name: 'CODE_NAME', type: 'string' }, // 분류
                { name: 'VIEW_SEQ', type: 'int' },
                { name: 'CODE_ID', type: 'int' },
                { name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' }  // 등록일시
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST102_01_Win_IUD',
                    read: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST102_01_Win_LIST',
                    update: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST102_01_Win_IUD',
                    destroy: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST102_01_Win_IUD',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'items'
                }
            },
            // listeners: {
            //     load: function (dataStore, rows, bool) {
            //         dataStore.removeAt(0);
            //     },
            //     scope: this
            // }
        },
    },

})