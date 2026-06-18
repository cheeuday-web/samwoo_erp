/***************************************************************************
 * 프로그램명 : 영업관리> 수주관리> order 등록
 * 파  일  명 : WSA312_ST.js
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.29
 * 테  이  블 : TSA307, TSA308, TCO403, TCO101, TCO106
 * 참조 테이블: TIN114, TIN122, TCO601, TCO102, TSA112, TSA308D, TSA308A, TSA406, TZPR112, TZPR113
 *
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : order 등록 화면 store
 ***************************************************************************/
Ext.define('iPlusERP.store.SA.WSA310.WSA312_ST', {
    extend: 'Ext.app.ViewModel',
    alias: 'viewmodel.WSA312',

    stores: {
        // gridCustInfor (수주 정보조회)
        storeCustInfor: {
            autoLoad: false,
            fields: [
                { name: 'ORDER_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' },
                { name: 'OPTIME', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
                { name: 'OPTIME2', type: 'date', dateReadFormat: 'YmdHi', dateWriteFormat: 'YmdHi' },
                { name: 'F_AMOUNT', type: 'number' },
                { name: 'F_AMOUNT2', type: 'number' },
                { name: 'ORDER_AMOUNT', type: 'number' },
                { name: 'TRANSHIP', type: 'boolean' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_IUD',
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_LIST',
                    update: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_IUD',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // tab => 수주품목 grid
        storeOrderItem: {
            autoLoad: false,
            fields: [
                { name: 'DELIVERY_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' }, // 납기일
                { name: 'DIVIDED', type: 'bool' },
                { name: 'SUB_ASSY_FLAG', type: 'bool' },
                { name: 'DELETE', type: 'bool' },
                { name: 'PROD_END_FLAG', type: 'bool' },
                { name: 'SELECT', type: 'boolean' },
                { name: 'SELECT', type: 'bool' }, // 선택
                { name: 'MATERIAL_NAME', type: 'string' }, // 품목명
                { name: 'SAVE_TIME_STOCK_QTY', type: 'number' }, // CNT
                { name: 'SAVE_TIME_STOCK_QTY2', type: 'number' }, // CA
                { name: 'ORDER_QTY', type: 'number' }, // 수주량
                { name: 'STD_UPRICE', type: 'number' }, // 표준단가
                { name: 'ORDER_PRICE', type: 'number' }, // 수주단가
                //{ name: 'ORDER_QTY', type: 'number' }, 				// 공급가액
                { name: 'F_UPRICE', type: 'number' }, // 외화단가 (Buyer)
                { name: 'F_AMOUNT', type: 'number' }, // 외화금액 (Buyer)
                { name: 'F_UPRICE2', type: 'number' }, // 외화단가 (Consignee)
                { name: 'F_AMOUNT2', type: 'number' }, // 수주단가 (Consignee)
                { name: 'CHANGE_CNT', type: 'number' }, // 변경차수
                { name: 'LABOR_COST', type: 'number' }, // 재료비
                { name: 'LABOR_COST1', type: 'number' }, // 조립비
                { name: 'LABOR_COST2', type: 'number' }, // 기타노무비
                { name: 'SUM_COST', type: 'number' }, // 합계
                { name: 'SHIP_ORDER_QTY', type: 'number' }, // 출고의뢰수량
                { name: 'COST_RATE', type: 'number' }, //%
                { name: 'PARENT_ORDER_SEQNO', type: 'number' },
                { name: 'ORDER_SEQNO', type: 'number' },
                { name: 'CUST_ORDER_NO', type: 'string' },
                { name: 'CONSIGNEE_ORDER_NO', type: 'string' },
                { name: 'PARENT_ITEM_CODE', type: 'string' },
                { name: 'DESC1', type: 'string' },
                { name: 'DESC2', type: 'string' },
                { name: 'BOM_QTY', type: 'float' },
            ],
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_IUD',
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_02_LIST',
                    update: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_IUD',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_IUD',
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

        // Consignee => 영업정보 - 업종 (cbo)
        cboStoreCustItemcode: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_COMBO_LIST2',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // form => 수주상태 (cbo)
        cboStoreOrderStatus: {
            data: [
                { CODE_ID: '0', CODE_NAME: '미정' },
                { CODE_ID: '1', CODE_NAME: '확정' },
                { CODE_ID: '2', CODE_NAME: '취소' },
            ],
        },

        // form => Incoterms (cbo)
        cboStoreIncoterms: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '542',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // form => Incoterms (textfield)
        tf_StoreIncoterms2: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '815',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        // 선택사항 => 사업장 cbo
        cboStorePlantCode: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '132', //301
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // form => 결재조건 (cbo)
        cboStorePAYMENT_CODTN: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '805',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // form => 결재조건2 (cbo)
        cboStorePAYMENT_CODTN2: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '806',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // form => 결재조건 (textfield)
        tf_StorePAYMENT_CODTN: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '805',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // form => 수주구분 (cbo)
        cboStoreOrderGbn: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_COMBO_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // form => Loading (textfield)
        tf_StoreLoading: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '813',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // form => Destination (textfield)
        tf_StoreDestination: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '814',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // form => 통화 (cbp)
        cboStoreCurrencyCode: {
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

        // 선택사항 => 확장여부 (cbo)
        cboStore_Expansion: {
            data: [
                { CODE_ID: false, CODE_NAME: '미확장' },
                { CODE_ID: true, CODE_NAME: '확장' },
            ],
        },

        // 선택사항 => 수주구분(대)
        cboStore_GBN4: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '520',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // 선택사항 => 수주구분(중)
        cboStore_GBN5: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '521',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // 선택사항 => 수주구분(소)
        cboStore_GBN6: {
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GetTCO101',
                extraParams: {
                    CODE_ID1: '522',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        // 선택사항 => 수주구분(소)
        storeWareHouse: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_02_COMBO_LIST',
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },

        ///////////////////////////////////////////////////////////
        getGridColumns: {
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/common/jvGrid_Columns_LIST',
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
        gridStore_OrderHistory: {
            //수주이력 내역스토어
            fields: [{ name: 'CHECK_FLAG', type: 'bool' }],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_04_LIST',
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
        gridStore_FileList: {
            //수주이력 내역스토어
            //			fields : [
            //				{name : 'CHECK_FLAG', type : 'bool' },
            //			],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_06_LIST',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_05_IUD',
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
        gridStore_TaxPlan: {
            // 계산서 발행예정
            fields: [
                { name: 'TAX_PLAN_DATE', type: 'date', dateWriteFormat: 'Ymd', dateReadFormat: 'Ymd' },
                { name: 'TAX_PLAN_AMOUNT', type: 'float' },
            ],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_13_IUD',
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_13_LIST',
                    update: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_13_IUD',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_13_IUD',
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
            data: [
                { TAX_PLAN_DATE: null, TAX_PLAN_AMOUNT: 0, TAX_PLAN_BIGO: '' },
                { TAX_PLAN_DATE: null, TAX_PLAN_AMOUNT: 0, TAX_PLAN_BIGO: '' },
                { TAX_PLAN_DATE: null, TAX_PLAN_AMOUNT: 0, TAX_PLAN_BIGO: '' },
            ],
        },
        SalesChargeStore: {
            //영업담당자 스토어
            //			fields : [
            //				{name : 'CHECK_FLAG', type : 'bool' },
            //			],
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_10_LIST',
                },
                reader: {
                    type: 'json',
                    rootProperty: 'data',
                },
            },
        },
        EmptyStore: {
            // 통보사원리스트 store
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    read: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO109_02_LIST',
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
        HStore: {
            // 통보이력관리 store
            autoLoad: false,
            proxy: {
                type: 'ajax',
                api: {
                    create: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_13_IUD',
                    //					read: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_13_LIST',
                    update: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_13_IUD',
                    destroy: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_13_IUD',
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
        store_Currency: {
            // 환율정보
            autoLoad: false,
            proxy: {
                type: 'ajax',
                url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_GET_CURRENCY_RATE',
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
    },
});
