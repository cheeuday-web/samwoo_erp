/***************************************************************************
 * 프로그램명 : 경영관리 > 회계관리 > 지출결의서 내역 현황
 * 파  일  명 : WAC414_ST
 * 작  성  자 : 최소연
 * 작  성  일 : 2025.09
 * 테  이  블 :
 * 참조 테이블:
 * 설      명 : 지출 결의서 현황 Store
 ***************************************************************************/
Ext.define('iPlusERP.store.AC.WAC410.WAC414_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WAC414',

    stores: {
        store_01: {
            fields: [
                { name: 'TOTALAMT1', type: 'float' },
                { name: 'TOTALAMT2', type: 'float' },

                { name: 'TOTM01AMT1', type: 'float' },
                { name: 'TOTM01AMT2', type: 'float' },
                { name: 'TOTM02AMT1', type: 'float' },
                { name: 'TOTM02AMT2', type: 'float' },
                { name: 'TOTM03AMT1', type: 'float' },
                { name: 'TOTM03AMT2', type: 'float' },
                { name: 'TOTM04AMT1', type: 'float' },
                { name: 'TOTM04AMT2', type: 'float' },
                { name: 'TOTM05AMT1', type: 'float' },
                { name: 'TOTM05AMT2', type: 'float' },
                { name: 'TOTM06AMT1', type: 'float' },
                { name: 'TOTM06AMT2', type: 'float' },
                { name: 'TOTM07AMT1', type: 'float' },
                { name: 'TOTM07AMT2', type: 'float' },
                { name: 'TOTM08AMT1', type: 'float' },
                { name: 'TOTM08AMT2', type: 'float' },
                { name: 'TOTM09AMT1', type: 'float' },
                { name: 'TOTM09AMT2', type: 'float' },
                { name: 'TOTM10AMT1', type: 'float' },
                { name: 'TOTM10AMT2', type: 'float' },
                { name: 'TOTM11AMT1', type: 'float' },
                { name: 'TOTM11AMT2', type: 'float' },
                { name: 'TOTM12AMT1', type: 'float' },
                { name: 'TOTM12AMT2', type: 'float' },

                { name: 'BUNGI1AMT1', type: 'float' },
                { name: 'BUNGI1AMT2', type: 'float' },
                { name: 'BUNGI2AMT1', type: 'float' },
                { name: 'BUNGI2AMT2', type: 'float' },
                { name: 'BUNGI3AMT1', type: 'float' },
                { name: 'BUNGI3AMT2', type: 'float' },
                { name: 'BUNGI4AMT1', type: 'float' },
                { name: 'BUNGI4AMT2', type: 'float' }
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/AC/WAC410/jvWAC414_01_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        store_02: {
            fields: [
                { name: 'TOTALAMT1', type: 'float' },
                { name: 'TOTALAMT2', type: 'float' },

                { name: 'TOTM01AMT1', type: 'float' },
                { name: 'TOTM01AMT2', type: 'float' },
                { name: 'TOTM02AMT1', type: 'float' },
                { name: 'TOTM02AMT2', type: 'float' },
                { name: 'TOTM03AMT1', type: 'float' },
                { name: 'TOTM03AMT2', type: 'float' },
                { name: 'TOTM04AMT1', type: 'float' },
                { name: 'TOTM04AMT2', type: 'float' },
                { name: 'TOTM05AMT1', type: 'float' },
                { name: 'TOTM05AMT2', type: 'float' },
                { name: 'TOTM06AMT1', type: 'float' },
                { name: 'TOTM06AMT2', type: 'float' },
                { name: 'TOTM07AMT1', type: 'float' },
                { name: 'TOTM07AMT2', type: 'float' },
                { name: 'TOTM08AMT1', type: 'float' },
                { name: 'TOTM08AMT2', type: 'float' },
                { name: 'TOTM09AMT1', type: 'float' },
                { name: 'TOTM09AMT2', type: 'float' },
                { name: 'TOTM10AMT1', type: 'float' },
                { name: 'TOTM10AMT2', type: 'float' },
                { name: 'TOTM11AMT1', type: 'float' },
                { name: 'TOTM11AMT2', type: 'float' },
                { name: 'TOTM12AMT1', type: 'float' },
                { name: 'TOTM12AMT2', type: 'float' },

                { name: 'BUNGI1AMT1', type: 'float' },
                { name: 'BUNGI1AMT2', type: 'float' },
                { name: 'BUNGI2AMT1', type: 'float' },
                { name: 'BUNGI2AMT2', type: 'float' },
                { name: 'BUNGI3AMT1', type: 'float' },
                { name: 'BUNGI3AMT2', type: 'float' },
                { name: 'BUNGI4AMT1', type: 'float' },
                { name: 'BUNGI4AMT2', type: 'float' }
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/AC/WAC410/jvWAC414_02_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        store_03: {
            fields: [
                { name: 'TOTALAMT1', type: 'float' },
                { name: 'TOTALAMT2', type: 'float' },

                { name: 'TOTM01AMT1', type: 'float' },
                { name: 'TOTM01AMT2', type: 'float' },
                { name: 'TOTM02AMT1', type: 'float' },
                { name: 'TOTM02AMT2', type: 'float' },
                { name: 'TOTM03AMT1', type: 'float' },
                { name: 'TOTM03AMT2', type: 'float' },
                { name: 'TOTM04AMT1', type: 'float' },
                { name: 'TOTM04AMT2', type: 'float' },
                { name: 'TOTM05AMT1', type: 'float' },
                { name: 'TOTM05AMT2', type: 'float' },
                { name: 'TOTM06AMT1', type: 'float' },
                { name: 'TOTM06AMT2', type: 'float' },
                { name: 'TOTM07AMT1', type: 'float' },
                { name: 'TOTM07AMT2', type: 'float' },
                { name: 'TOTM08AMT1', type: 'float' },
                { name: 'TOTM08AMT2', type: 'float' },
                { name: 'TOTM09AMT1', type: 'float' },
                { name: 'TOTM09AMT2', type: 'float' },
                { name: 'TOTM10AMT1', type: 'float' },
                { name: 'TOTM10AMT2', type: 'float' },
                { name: 'TOTM11AMT1', type: 'float' },
                { name: 'TOTM11AMT2', type: 'float' },
                { name: 'TOTM12AMT1', type: 'float' },
                { name: 'TOTM12AMT2', type: 'float' },

                { name: 'BUNGI1AMT1', type: 'float' },
                { name: 'BUNGI1AMT2', type: 'float' },
                { name: 'BUNGI2AMT1', type: 'float' },
                { name: 'BUNGI2AMT2', type: 'float' },
                { name: 'BUNGI3AMT1', type: 'float' },
                { name: 'BUNGI3AMT2', type: 'float' },
                { name: 'BUNGI4AMT1', type: 'float' },
                { name: 'BUNGI4AMT2', type: 'float' }
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/AC/WAC410/jvWAC414_03_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        store_04: {
            fields: [
                { name: 'TOTALAMT1', type: 'float' },
                { name: 'TOTALAMT2', type: 'float' },

                { name: 'TOTM01AMT1', type: 'float' },
                { name: 'TOTM01AMT2', type: 'float' },
                { name: 'TOTM02AMT1', type: 'float' },
                { name: 'TOTM02AMT2', type: 'float' },
                { name: 'TOTM03AMT1', type: 'float' },
                { name: 'TOTM03AMT2', type: 'float' },
                { name: 'TOTM04AMT1', type: 'float' },
                { name: 'TOTM04AMT2', type: 'float' },
                { name: 'TOTM05AMT1', type: 'float' },
                { name: 'TOTM05AMT2', type: 'float' },
                { name: 'TOTM06AMT1', type: 'float' },
                { name: 'TOTM06AMT2', type: 'float' },
                { name: 'TOTM07AMT1', type: 'float' },
                { name: 'TOTM07AMT2', type: 'float' },
                { name: 'TOTM08AMT1', type: 'float' },
                { name: 'TOTM08AMT2', type: 'float' },
                { name: 'TOTM09AMT1', type: 'float' },
                { name: 'TOTM09AMT2', type: 'float' },
                { name: 'TOTM10AMT1', type: 'float' },
                { name: 'TOTM10AMT2', type: 'float' },
                { name: 'TOTM11AMT1', type: 'float' },
                { name: 'TOTM11AMT2', type: 'float' },
                { name: 'TOTM12AMT1', type: 'float' },
                { name: 'TOTM12AMT2', type: 'float' },

                { name: 'BUNGI1AMT1', type: 'float' },
                { name: 'BUNGI1AMT2', type: 'float' },
                { name: 'BUNGI2AMT1', type: 'float' },
                { name: 'BUNGI2AMT2', type: 'float' },
                { name: 'BUNGI3AMT1', type: 'float' },
                { name: 'BUNGI3AMT2', type: 'float' },
                { name: 'BUNGI4AMT1', type: 'float' },
                { name: 'BUNGI4AMT2', type: 'float' }
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/AC/WAC410/jvWAC414_04_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        store_05: {
            fields: [
                { name: 'TOTALAMT1', type: 'float' },
                { name: 'TOTALAMT2', type: 'float' },

                { name: 'TOTM01AMT1', type: 'float' },
                { name: 'TOTM01AMT2', type: 'float' },
                { name: 'TOTM02AMT1', type: 'float' },
                { name: 'TOTM02AMT2', type: 'float' },
                { name: 'TOTM03AMT1', type: 'float' },
                { name: 'TOTM03AMT2', type: 'float' },
                { name: 'TOTM04AMT1', type: 'float' },
                { name: 'TOTM04AMT2', type: 'float' },
                { name: 'TOTM05AMT1', type: 'float' },
                { name: 'TOTM05AMT2', type: 'float' },
                { name: 'TOTM06AMT1', type: 'float' },
                { name: 'TOTM06AMT2', type: 'float' },
                { name: 'TOTM07AMT1', type: 'float' },
                { name: 'TOTM07AMT2', type: 'float' },
                { name: 'TOTM08AMT1', type: 'float' },
                { name: 'TOTM08AMT2', type: 'float' },
                { name: 'TOTM09AMT1', type: 'float' },
                { name: 'TOTM09AMT2', type: 'float' },
                { name: 'TOTM10AMT1', type: 'float' },
                { name: 'TOTM10AMT2', type: 'float' },
                { name: 'TOTM11AMT1', type: 'float' },
                { name: 'TOTM11AMT2', type: 'float' },
                { name: 'TOTM12AMT1', type: 'float' },
                { name: 'TOTM12AMT2', type: 'float' },

                { name: 'BUNGI1AMT1', type: 'float' },
                { name: 'BUNGI1AMT2', type: 'float' },
                { name: 'BUNGI2AMT1', type: 'float' },
                { name: 'BUNGI2AMT2', type: 'float' },
                { name: 'BUNGI3AMT1', type: 'float' },
                { name: 'BUNGI3AMT2', type: 'float' },
                { name: 'BUNGI4AMT1', type: 'float' },
                { name: 'BUNGI4AMT2', type: 'float' }
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/AC/WAC410/jvWAC414_05_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // 선택사항 > 사업장 (tagfield)
        Gsb_TCO101_Lv: {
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

        // 선택사항 > 구분 (tagfield) =>   A.BUDGET_CTRL_FLAG = '1' 조건으로 데이터가 없음
        onGsb_TAT101_Lv: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTAT101_Lv',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // 선택사항 > 결재상태(tagfield)
        tagStore_Authorization: {
            data: [
                { CODE_ID: 0, CODE_NAME: '신청전' },
                { CODE_ID: 1, CODE_NAME: '결재중' },
                { CODE_ID: 2, CODE_NAME: '승인' },
                { CODE_ID: 3, CODE_NAME: '반송' },
            ],
        },

        cboStore_CURRENCY: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '101',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        cboStore_PLANT: {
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
