/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 공정그룹 등록
 * 파  일  명 : WPR104_ST.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2018.11.26
 * 테  이  블 : TPR101	
 * 참조 테이블: 
 * 수정이력 
 *    1. 2018.11.26
 *       - 수정자   : 박선희
 *       - 수정내역 : 
 *    2. 2023.08.08
 *       - 수정자   : 김유진
 *       - 수정내역 :

 * 설      명 : 작업장을 등록하는 store
 ***************************************************************************/
Ext.define('iPlusERP.store.PR.WPR100.WPR104_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WPR104',

    stores: {
        storeWPR104_01: {
            fields: [
                { name: 'DELETE_FLAG', type: 'bool' },
                { name: 'OUTORDER_FLAG', type: 'bool' },
                { name: 'WORKCENTER_CODE', type: 'string' },
                { name: 'PROD_DEPT_CODE', type: 'string' },
                { name: 'VIEW_SEQ', type: 'int' },
                { name: 'WORKCENTER_DESC', type: 'string' },
                { name: 'FACTORY_CODE', type: 'string' },
                { name: 'PLANT_CODE', type: 'string' },
                { name: 'OPTIME', type: 'date' }
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR104_01_IUD',
                    read: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR104_01_LIST',
                    update: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR104_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR104_01_IUD'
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
        storeCombo_01: {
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
        }
    }
});