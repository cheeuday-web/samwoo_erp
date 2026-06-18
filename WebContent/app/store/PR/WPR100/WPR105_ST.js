/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 중지항목 등록
 * 파  일  명 : WPR105_ST
 * 작  성  자 : 박선희
 * 작  성  일 : 2018.12.28
 * 수정이력 
 *    1. 2018.12.28
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 중지항목등록 store
 ***************************************************************************/

Ext.define('iPlusERP.store.PR.WPR100.WPR105_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR105',

    stores: {
        storeWPR105_01: {
            autoLoad: false,
            fields: [
                { name: 'DELETE_FLAG', type: 'bool' },
                { name: 'WORK_STOP_CODE', type: 'string' },
                { name: 'WORK_STOP_NAME', type: 'string' },
                { name: 'WORK_STOP_DESC', type: 'string' },
                { name: 'WORKCENTER_NAME', type: 'string' },
                { name: 'WORK_NAME', type: 'string' },
                { name: 'LINE_CODE', type: 'string' },
                { name: 'WORK_CODE', type: 'string' }
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR105_01_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR105_01_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR105_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR105_01_IUD'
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
                    rootProperty: 'data'
                },
                //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
                // listeners: {
                //     exception: function (proxy, response, operation) {
                //         var obj = Ext.JSON.decode(response.responseText);
                //         Ext.MessageBox.show({
                //             title: '에러',
                //             msg: obj.message,
                //             icon: Ext.MessageBox.ERROR,
                //             buttons: Ext.Msg.OK
                //         });
                //     }
                // }
            }
        }
    }
});
