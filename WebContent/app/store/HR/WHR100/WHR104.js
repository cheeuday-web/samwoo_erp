/***************************************************************************
 * 프로그램명 : 인사급여 > 인사정보 >  인사부가정보관리
 * 파  일  명 : WHR104
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.09
 * 테  이  블 : 
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : WHR104 store
 ***************************************************************************/
Ext.define('iPlusERP.store.HR.WHR100.WHR104', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WHR104',

    stores: {

        // 인사기본정보
        gridStore_INSA: {
            fields: [
                { name: 'JOIN_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'RETIRE_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'BIRTH_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PASSPORT_LIMIT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'WORK_END_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'ADMISSION_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'STAY_FROM_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'STAY_TO_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'WORK_CONTRACT_FROM_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'WORK_CONTRACT_TO_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'DISABILITY_FLAG', type: 'bool' }, 	//장애구분
                { name: 'REAL_USER_GBN', type: 'bool' },		//실사용자구분
                { name: 'KT_DEFAULT_FLAG', type: 'bool' },	//기본근태적용
                { name: 'PAYCAL_FLAG', type: 'bool' },		//급여사용구분
                { name: 'MESSENGER_FLAG', type: 'bool' },		//메신져사용구분
                { name: 'EMPMNTINS_YN', type: 'bool' },		//고용보험적용구분
                { name: 'DWELL_GBN', type: 'bool' },			//거주구분(사용X)
                { name: 'DOCUCENTER_FLAG', type: 'bool' },			//문서중앙사용REAL_USER_GBN
                { name: 'EMPMNTINS_YN', type: 'bool' }
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_01_IUD',
                    read: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_01_LIST',
                    update: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_01_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        // 인사기본정보
        gridStore_01: {
            fields: [
                { name: 'JOIN_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'RETIRE_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'BIRTH_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'PASSPORT_LIMIT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'WORK_END_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'ADMISSION_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'STAY_FROM_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'STAY_TO_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'WORK_CONTRACT_FROM_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'WORK_CONTRACT_TO_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'DISABILITY_FLAG', type: 'bool' }, 	//장애구분
                { name: 'REAL_USER_GBN', type: 'bool' },		//실사용자구분
                { name: 'KT_DEFAULT_FLAG', type: 'bool' },	//기본근태적용
                { name: 'PAYCAL_FLAG', type: 'bool' },		//급여사용구분
                { name: 'MESSENGER_FLAG', type: 'bool' },		//메신져사용구분
                { name: 'EMPMNTINS_YN', type: 'bool' },		//고용보험적용구분
                { name: 'DWELL_GBN', type: 'bool' },			//거주구분(사용X)
                { name: 'DOCUCENTER_FLAG', type: 'bool' },			//문서중앙사용
                { name: 'EMPMNTINS_YN', type: 'bool' }
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_01_IUD',
                    read: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_01_LIST',
                    update: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_01_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        // 인사명령
        gridStore_02: {
            fields: [
                { name: 'RCD_DATE', type: 'date', dateReadFormat: 'Y-m-d', dateWriteFormat: 'Ymd' },
                { name: 'OPTIME', type: 'date', dateReadFormat: 'Y-m-d H:i:s', dateWriteFormat: 'Ymd' }
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR902_03_IUD',
                    read: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR902_03_LIST',
                    update: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR902_03_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/WHR900/jvWHR902_03_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        // 직무기술
        gridStore_03: {
            fields: [
                { name: 'PORTION', type: 'number' },
                { name: 'WEIGHTING', type: 'number' },
                { name: 'DAY_PER_MONTH', type: 'number' },
                { name: 'KPI_FLAG', type: 'bool' }
            ],
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST107_01_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        // 성과 피드백
        storeTBS513: {
            fields: [
                { name: 'FEEDBACK_FLAG', type: 'bool' }
            ],
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_14_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        // 면담,인터뷰
        gridStore_04: {
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_01_IUD2',
                    read: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_01_LIST',
                    update: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_01_IUD2',
                    destroy: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_01_IUD2'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        // 전체교육 매트릭스 => 사용하는 부분이 없어서 우선 주석처리함
        // gridStore_Matrix: {
        //     type: 'tree',
        //     root: {
        //         text: '테스트',
        //         expanded: true
        //     },
        //     proxy: {
        //         type: 'ajax',
        //         url: Ext.manifest.api_url + '/com/GroupWare/W0115/jvFrmST107_02_LIST',
        //         reader: {
        //             type: 'json',
        //             rootProperty: 'data'
        //         },
        //         writer: {
        //             type: 'json',
        //             writeAllFields: true,
        //             encode: true,
        //             rootProperty: 'data'
        //         }
        //     }
        // },

        // 사용 안함
        // gridStore_EduResult: {
        //     proxy: {
        //         type: 'ajax',
        //         api: {
        //             create: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_01_IUD2',
        //             read: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_01_LIST',
        //             update: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_01_IUD2',
        //             destroy: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_01_IUD2'
        //         },
        //         reader: {
        //             type: 'json',
        //             rootProperty: 'data'
        //         },
        //         writer: {
        //             type: 'json',
        //             writeAllFields: true,
        //             encode: true,
        //             rootProperty: 'data'
        //         }
        //     }
        // },

        // 교육 (hidden 처리됨)
        gridStore_05: {
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_09_LIST',
                    destroy: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_09_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        // 경력
        gridStore_06: {
            fields: [
                { name: 'DELETE_FLAG', type: 'bool' },
                { name: 'CRRETYMD', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'ERRRTYMD', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd', defaultValue: '' }
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_04_Window_IUD',
                    read: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_04_Window_LIST',
                    update: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_04_Window_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_04_Window_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },


        // 여권,비자
        gridStore_07: {
            fields: [
                { name: 'DELETE_FLAG', type: 'bool' },
                { name: 'ISSUE_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'EXP_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'USE_FLAG', type: 'bool' },
                { name: 'ISSUE_COST', type: 'number' }
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_08_Window_IUD',
                    read: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_08_Window_LIST',
                    update: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_08_Window_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_08_Window_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        // 학력
        gridStore_08: {
            fields: [
                { name: 'DELETE_FLAG', type: 'bool' },
                { name: 'SCLSYMD', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'SCLEYMD', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_03_Window_IUD',
                    read: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_03_Window_LIST',
                    update: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_03_Window_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_03_Window_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        // 외국어
        gridStore_09: {
            fields: [
                { name: 'DELETE_FLAG', type: 'bool' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_05_Window_IUD',
                    read: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_05_Window_LIST',
                    update: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_05_Window_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_05_Window_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        // 병역
        gridStore_10: {
            autoLoad: false,
            fields: [
                { name: 'DELETE_FLAG', type: 'bool' },
                { name: 'MTSSYMD', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'MTSEYMD', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' }
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_07_Window_IUD',
                    read: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_07_Window_LIST',
                    update: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_07_Window_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/E0001/jvF_IN_101_07_Window_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        // 파견근무
        gridStore_11: {
            fields: [
                { name: 'DISPATCH_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'RETURN_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd', defaultValue: '' },
                { name: 'DELETE_FLAG', type: 'bool' }
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_11_IUD',
                    read: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_11_LIST',
                    update: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_11_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_11_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        // 노조가입
        gridStore_12: {
            fields: [
                { name: 'JOIN_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'QUIT_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd', defaultValue: '' },
                { name: 'DELETE_FLAG', type: 'bool' }
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_12_IUD',
                    read: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_12_LIST',
                    update: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_12_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_12_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        // 파일자료
        gridStore_13: {
            fields: [
                { name: 'FINAL_OPTIME', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' }
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_13_IUD',
                    read: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_13_LIST',
                    update: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_13_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_13_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        // 자격증
        gridStore_15: {
            fields: [
                { name: 'LCSCYMD', type: 'date', dateReadFormat: 'Y-m-d', dateWriteFormat: 'Ymd' },
                { name: 'LCSUYMD', type: 'date', dateReadFormat: 'Y-m-d', dateWriteFormat: 'Ymd' },
                { name: 'LCSUYMD_ALARM_FLAG', type: 'bool' },
                { name: 'DELETE_FLAG', type: 'bool' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_15_IUD',
                    read: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_15_LIST',
                    update: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_15_IUD',
                    destroy: Ext.manifest.api_url + '/com/HR/WHR100/jvWHR104_15_IUD'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        storeFunction_HeadDept: { // 부서장 정보 가져오기
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_HEAD_DEPT',
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        storePractice: { //근무형태 선택
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '236'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },

        storeBank: { //지급은행
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '103'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },

        //급여지급군 설정
        storePayGroup: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/jvStoreCombo_TIN519'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        // 확인하기
        storePayType: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/jvStoreCombo_TIN518'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        storeSector: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/window/jvFrmSY113_Window_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        storeKPI: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/window/jvFrmSY113_Window_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                },
                writer: {
                    type: 'json',
                    writeAllFields: true,
                    encode: true,
                    rootProperty: 'data'
                }
            }
        },

        // 직위
        storeCombo_Level: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '207'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },

        // 여권 구분
        storePASSPORT: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '290'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },

        // 계급
        storeRank: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '212'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },

        // 군별
        storeArmy: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '210'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },

        // 병과
        storeArmy2: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '211'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },

        // 제대유형
        storeUMB_CRD_TYP: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '217'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },

        // 학교구분
        storeSchool: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '202'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },

        // 자격증 구분
        storeCrtfc: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '230'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },

        // 산업공단 구분
        storeISUER: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '233'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },

        // 외국어명
        storeLang: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    SYS_ID: window.localStorage.getItem('sysId'),
                    LANG_CD: window.localStorage.getItem('lang'),
                    CODE_ID1: '231'
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            }
        },


        storeCOMBO_01: {
            data: [
                { CODE_ID: '0', CODE_NAME: '남자' },
                { CODE_ID: '1', CODE_NAME: '여자' }
            ]
        },

        storeCOMBO_02: {
            data: [
                { CODE_ID: '0', CODE_NAME: '내국인' },
                { CODE_ID: '1', CODE_NAME: '외국인' }
            ]
        },

        storeCOMBO_03: {
            data: [
                { CODE_ID: '1', CODE_NAME: '기숙사' },
                { CODE_ID: '2', CODE_NAME: '출퇴근' }
            ]
        },

        storeCOMBO_04: {
            data: [
                { CODE_ID: '0', CODE_NAME: '정규' },
                { CODE_ID: '1', CODE_NAME: '외주' }
            ]
        },

        storeCOMBO_05: {
            data: [
                { CODE_ID: '1', CODE_NAME: '상' },
                { CODE_ID: '2', CODE_NAME: '중' },
                { CODE_ID: '3', CODE_NAME: '하' }
            ]
        },

        storeCOMBO_06: {
            data: [
                { CODE_ID: '1', CODE_NAME: '현역' },
                { CODE_ID: '2', CODE_NAME: '병역특례' },
                { CODE_ID: '3', CODE_NAME: '면제' }
            ]
        },

        storeCOMBO_07: {
            data: [
                { CODE_ID: '0', CODE_NAME: '양력' },
                { CODE_ID: '1', CODE_NAME: '음력' }
            ]
        },

        storeCOMBO_08: {
            data: [
                { CODE_ID: '0', CODE_NAME: '미적용' },
                { CODE_ID: '1', CODE_NAME: '적용' }
            ]
        }
    }
});