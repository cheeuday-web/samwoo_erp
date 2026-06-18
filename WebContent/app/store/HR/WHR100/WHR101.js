/***************************************************************************
 * 프로그램명 : 인사급여 > 인사정보 > 임직원등록
 * 파  일  명 : WHR101
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.05
 * 테  이  블 : 
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : WHR101 store
 ***************************************************************************/
Ext.define('iPlusERP.store.HR.WHR100.WHR101', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WHR101',

    stores: {
        // 메인 조회
        storeF_IN_101_01: {
            autoLoad: false,
            fields: [
                { name: 'RETIRE_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'JOIN_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'JOIN_DATE2', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'BIRTH_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'PASSPORT_LIMIT_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'WORK_END_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'ADMISSION_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'STAY_FROM_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'STAY_TO_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'WORK_CONTRACT_FROM_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'WORK_CONTRACT_TO_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'DISABILITY_FLAG', type: 'bool' }, //장애구분
                { name: 'REAL_USER_GBN', type: 'bool' }, //실사용자구분
                { name: 'KT_DEFAULT_FLAG', type: 'bool' }, //기본근태적용
                { name: 'PAYCAL_FLAG', type: 'bool' }, //급여사용구분
                { name: 'MESSENGER_FLAG', type: 'bool' }, //메신져사용구분
                { name: 'EMPMNTINS_YN', type: 'bool' }, //고용보험적용구분
                { name: 'DWELL_GBN', type: 'bool' }, //거주구분(사용X)
                { name: 'BOOK_FLAG', type: 'bool' }, //book사용여부
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR101_01_IUD',
                    read: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR101_01_LIST',
                    update: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR101_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR101_01_IUD',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    //그리드 row의 모든값 전송
                    writeAllFields: true,
                    //필수속성값
                    encode: true,
                    //server (request param id)
                    rootProperty: 'data',
                },
            },
        },

        book_store: {
            fields: [{ name: 'USERMAN', type: 'bool' }],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/CO/A0116/jvFrmST109_01_IUD',
                    read: Ext.manifest.api_url + '/com/CO/A0116/jvFrmST109_01_LIST',
                    update: Ext.manifest.api_url + '/com/CO/A0116/jvFrmST109_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/CO/A0116/jvFrmST109_01_IUD',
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
            },
        },

        storeGetCountBtn: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_02_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
                writer: {
                    type: 'json',
                    //그리드 row의 모든값 전송
                    writeAllFields: true,
                    //필수속성값
                    encode: true,
                    //server (request param id)
                    rootProperty: 'data',
                },
            },
        },
        // TO_DO 확인해보기
        // //급여지급군 설정
        // storePayGroup: {
        // 	autoLoad: false,
        // 	proxy: {
        // 		type: 'ajax',
        // 		api: {
        // 			read: Ext.manifest.api_url + '/com/common/jvStoreCombo_TIN519'
        // 		},
        // 		reader: {
        // 			type: 'json',
        // 			rootProperty: 'data'
        // 		},
        // 		writer: {
        // 			type: 'json',
        // 			writeAllFields: true,
        // 			encode : true,
        // 			rootProperty: 'data'
        // 		}
        // 	}
        // },
        // //급여형태설정
        // storePayGroup: {
        // 	autoLoad: false,
        // 	proxy: {
        // 		type: 'ajax',
        // 		api: {
        // 			read: Ext.manifest.api_url + '/com/common/jvStoreCombo_TIN519'
        // 		},
        // 		reader: {
        // 			type: 'json',
        // 			rootProperty: 'data'
        // 		},
        // 		writer: {
        // 			type: 'json',
        // 			writeAllFields: true,
        // 			encode : true,
        // 			rootProperty: 'data'
        // 		}
        // 	}
        // },

        storePayType: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/jvStoreCombo_TIN518',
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
            },
        },

        storePractice: {
            //근무형태 선택
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '236',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        storeBank: {
            //지급은행
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '103',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        cboStore_Factory: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '131',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // 직위관련 콤보
        cboStore_Level: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '207',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        cboStore_Plant: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '132',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        storeCOMBO_01: {
            data: [
                { CODE_ID: '0', CODE_NAME: '남자' },
                { CODE_ID: '1', CODE_NAME: '여자' },
            ],
        },

        storeCOMBO_02: {
            data: [
                { CODE_ID: '0', CODE_NAME: '내국인' },
                { CODE_ID: '1', CODE_NAME: '외국인' },
            ],
        },

        storeCOMBO_03: {
            data: [
                { CODE_ID: '1', CODE_NAME: '기숙사' },
                { CODE_ID: '2', CODE_NAME: '출퇴근' },
            ],
        },

        storeCOMBO_04: {
            data: [
                { CODE_ID: '0', CODE_NAME: '정규' },
                { CODE_ID: '1', CODE_NAME: '외주' },
            ],
        },

        storeLastSchoolCareer: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '202',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
    },
});
