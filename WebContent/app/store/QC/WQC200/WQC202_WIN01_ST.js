/***************************************************************************
* 프로그램명 : 품질관리>제품검사>제품검사등록
 * 파  일  명 : WQC202_WIN01_ST.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2024.11.20
 * 수정이력 
 *    1. 2024.11.20
 *       - 수정자   : 박우재
 *       - 수정내역 : 

 * 설      명 : 제품검사등록 store
 ***************************************************************************/
Ext.define('iPlusERP.store.QC.WQC200.WQC202_WIN01_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WQC202_WIN01_ST',

    stores: {
        gridStore_01: {
            fields: [
                // { name: 'INSPECT_REQ_DATE', type: 'date', dateReadFormat: 'Ymd' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_WIN01_IUD',
                    read: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_WIN01_LIST',
                    update: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_WIN01_IUD',
                    destroy: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC202_WIN01_IUD',
                },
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
                //DB와 JAVA Servlet에서 오류 발생시 오류 메세지 처리----------------------------------------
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
    },
});
