/***************************************************************************
 * 프로그램명 : 기준정보 > 전자결재관리 > 기안서서식 관리
 * 파  일  명 : FrmST101_ST
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.07.31
 * 테  이  블 : TSA317	
 * 참조 테이블: TSA317D, TIN114
 * 
 * 설      명 : 기안서서식 관리 store
 ***************************************************************************/
Ext.define('iPlusERP.store.CO.WCO300.FrmST101_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.FrmST101',

    stores: {
        // 구분 combo
        cboStore_CATA_GBN: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST102_01_COMBO_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            },
            listeners: {
                load: function (dataStore, rows, bool) {
                    dataStore.insert(0, {
                        CODE_ID2: '999',
                        CODE_NAME_FULL: '전체'
                    });
                },
                scope: this
            }

        },

        // CATA_GBN_CODE combo
        cboStore_CATA_GBN_CODE: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvFrmEA101_Window_02_COMBO_LIST',
                extraParams: {
                    GBN: '999',
                    EABUS_NO: '001'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        }

    },

})