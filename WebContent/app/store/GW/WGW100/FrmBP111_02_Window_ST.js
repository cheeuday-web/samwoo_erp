/***************************************************************************
 * 프로그램명 : 일정관리 > 일정목록 
 * 파  일  명 : FrmBP111_02_Window_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.8.17
 * 테  이  블 : TCO741 , TIN114	
 * 참조 테이블: 
 * 
 * 설      명 : 일정 목록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.GW.WGW100.FrmBP111_02_Window_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.FrmBP111_02_Window',

    stores: {
        // 일정목록 grid
        storeFrmBP111_02_Win: {
            fields: [
                { name: 'SELECT', type: 'bool' },
                { name: 'START_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Y-m-d' },
                { name: 'END_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Y-m-d' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/GroupWare/W0012/jvFrmBP111_02_Window_IUD',
                    read: Ext.manifest.api_url + '/com/GroupWare/W0012/jvFrmBP111_02_Window_LIST',
                    update: Ext.manifest.api_url + '/com/GroupWare/W0012/jvFrmBP111_02_Window_IUD',
                    destroy: Ext.manifest.api_url + '/com/GroupWare/W0012/jvFrmBP111_02_Window_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    //그리드 row의 모든값 전송
                    writeAllFields: true,
                    //필수속성값
                    encode: true,
                    //server (request param id)
                    rootProperty: 'items'
                }
            }
        },

        storeCombo_01: {
            data: [
                { CODE_ID: 0, CODE_NAME: '개인일정' }
            ]
        },

        storeCombo_02: {
            data: [
                { CODE_ID: '0', CODE_NAME: '일반' }
            ]
        },

        // 일정목록 grid > 시간 
        cboTime: {
            data: [
                { CODE_SEQ: '0800', CODE_NAME: '08:00' },
                { CODE_SEQ: '0830', CODE_NAME: '08:30' },
                { CODE_SEQ: '0900', CODE_NAME: '09:00' },
                { CODE_SEQ: '0930', CODE_NAME: '09:30' },
                { CODE_SEQ: '1000', CODE_NAME: '10:00' },
                { CODE_SEQ: '1030', CODE_NAME: '10:30' },
                { CODE_SEQ: '1100', CODE_NAME: '11:00' },
                { CODE_SEQ: '1130', CODE_NAME: '11:30' },
                { CODE_SEQ: '1200', CODE_NAME: '12:00' },
                { CODE_SEQ: '1230', CODE_NAME: '12:30' },
                { CODE_SEQ: '1300', CODE_NAME: '13:00' },
                { CODE_SEQ: '1330', CODE_NAME: '13:30' },
                { CODE_SEQ: '1400', CODE_NAME: '14:00' },
                { CODE_SEQ: '1430', CODE_NAME: '14:30' },
                { CODE_SEQ: '1500', CODE_NAME: '15:00' },
                { CODE_SEQ: '1530', CODE_NAME: '15:30' },
                { CODE_SEQ: '1600', CODE_NAME: '16:00' },
                { CODE_SEQ: '1630', CODE_NAME: '16:30' },
                { CODE_SEQ: '1700', CODE_NAME: '17:00' },
                { CODE_SEQ: '1730', CODE_NAME: '17:30' },
                { CODE_SEQ: '1800', CODE_NAME: '18:00' },
                { CODE_SEQ: '1830', CODE_NAME: '18:30' },
                { CODE_SEQ: '1900', CODE_NAME: '19:00' },
                //        		{CODE_SEQ: '1930', CODE_NAME: '19:30'},
                //        		{CODE_SEQ: '2000', CODE_NAME: '20:00'},
                //        		{CODE_SEQ: '2030', CODE_NAME: '20:30'},
                //        		{CODE_SEQ: '2100', CODE_NAME: '21:00'},
                //        		{CODE_SEQ: '2130', CODE_NAME: '21:30'},
                //        		{CODE_SEQ: '2200', CODE_NAME: '22:00'},
                //        		{CODE_SEQ: '2230', CODE_NAME: '22:30'},
                //        		{CODE_SEQ: '2300', CODE_NAME: '23:00'},
                //        		{CODE_SEQ: '2330', CODE_NAME: '23:30'},
                //        		{CODE_SEQ: '2400', CODE_NAME: '24:00'}
            ]
        },

        // 일정목록 grid > 시간 
        cboTime2: {
            data: [
                { CODE_SEQ: '0800', CODE_NAME: '08:00' },
                { CODE_SEQ: '0830', CODE_NAME: '08:30' },
                { CODE_SEQ: '0900', CODE_NAME: '09:00' },
                { CODE_SEQ: '0930', CODE_NAME: '09:30' },
                { CODE_SEQ: '1000', CODE_NAME: '10:00' },
                { CODE_SEQ: '1030', CODE_NAME: '10:30' },
                { CODE_SEQ: '1100', CODE_NAME: '11:00' },
                { CODE_SEQ: '1130', CODE_NAME: '11:30' },
                { CODE_SEQ: '1200', CODE_NAME: '12:00' },
                { CODE_SEQ: '1230', CODE_NAME: '12:30' },
                { CODE_SEQ: '1300', CODE_NAME: '13:00' },
                { CODE_SEQ: '1330', CODE_NAME: '13:30' },
                { CODE_SEQ: '1400', CODE_NAME: '14:00' },
                { CODE_SEQ: '1430', CODE_NAME: '14:30' },
                { CODE_SEQ: '1500', CODE_NAME: '15:00' },
                { CODE_SEQ: '1530', CODE_NAME: '15:30' },
                { CODE_SEQ: '1600', CODE_NAME: '16:00' },
                { CODE_SEQ: '1630', CODE_NAME: '16:30' },
                { CODE_SEQ: '1700', CODE_NAME: '17:00' },
                { CODE_SEQ: '1730', CODE_NAME: '17:30' },
                { CODE_SEQ: '1800', CODE_NAME: '18:00' },
                { CODE_SEQ: '1830', CODE_NAME: '18:30' },
                { CODE_SEQ: '1900', CODE_NAME: '19:00' },
                { CODE_SEQ: '1930', CODE_NAME: '19:30' },
                { CODE_SEQ: '2000', CODE_NAME: '20:00' },
                //        		{CODE_SEQ: '2030', CODE_NAME: '20:30'},
                //        		{CODE_SEQ: '2100', CODE_NAME: '21:00'},
                //        		{CODE_SEQ: '2130', CODE_NAME: '21:30'},
                //        		{CODE_SEQ: '2200', CODE_NAME: '22:00'},
                //        		{CODE_SEQ: '2230', CODE_NAME: '22:30'},
                //        		{CODE_SEQ: '2300', CODE_NAME: '23:00'},
                //        		{CODE_SEQ: '2330', CODE_NAME: '23:30'},
                //        		{CODE_SEQ: '2400', CODE_NAME: '24:00'}
            ]
        }
    }
})