/***************************************************************************
 * 프로그램명 : 인사급여>인사현황>사원명부
 * 파  일  명 : WHR206_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.18
 * 수정이력 
 

 * 설      명 : 사원명부 View
 ***************************************************************************/
Ext.define('iPlusERP.view.HR.WHR200.WHR206_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WHR206_VW',

    viewModel: 'WHR206',
    controller: 'WHR206',

    dockedItems: [
        {
            xtype: 'commonToolbar2',
        },
    ],
    layout: 'fit',

    tbar: [
        {
            xtype: 'fieldset',
            flex: 1,
            title: replaceLocale('상세검색'),
            collapsible: true,
            layout: {
                type: 'hbox',
                align: 'stretch',
            },
            defaults: {
                anchor: '100%',
                flex: 1,
                fieldDefaults: {
                    labelSeparator: '',
                },
            },
            items: [
                {
                    xtype: 'fieldcontainer',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                margin: '0 5 0 0',
                            },
                            items: [
                                {
                                    xtype: 'button',
                                    itemId: 'btn_SearchDate01',
                                    dfLink: 'df_Search01',
                                    text: '입사일',
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        items: [
                                            { text: '기본', gubun: '00', handler: 'onBtn_Menu_Click' },
                                            { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
                                            { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
                                            { text: '1개월', gubun: '03', handler: 'onBtn_Menu_Click' },
                                            { text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
                                            { xtype: 'menuseparator' },
                                            { text: '직접입력' },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search01_ToDate', //WHR206_VW_JOINDATE_FROM
                                                emptyText: 'From',
                                                width: 130,
                                                value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                padding: '5 0',
                                            },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search01_FromDate', //WHR206_VW_JOINDATE_TO
                                                emptyText: 'To',
                                                width: 130,
                                                value: new Date(),
                                            },
                                            {
                                                xtype: 'button',
                                                itemId: 'btn_Apply',
                                                margin: 5,
                                                gubun: '05',
                                                ui: 'btnCls_other2',
                                                text: '적용하기',
                                            },
                                        ],
                                    },
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btn_SearchDate02',
                                    dfLink: 'df_Search02',
                                    text: '퇴사일',
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        items: [
                                            { text: '기본', gubun: '00', handler: 'onBtn_Menu_Click' },
                                            { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
                                            { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
                                            { text: '1개월', gubun: '03', handler: 'onBtn_Menu_Click' },
                                            { text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
                                            { xtype: 'menuseparator' },
                                            { text: '직접입력' },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search02_ToDate', //WHR206_VW_JOINDATE_FROM
                                                emptyText: 'From',
                                                width: 130,
                                                //value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                padding: '5 0',
                                            },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search02_FromDate', // WHR206_VW_JOINDATE_TO
                                                emptyText: 'To',
                                                width: 130,
                                                //value: new Date()
                                            },
                                            {
                                                xtype: 'button',
                                                itemId: 'btn_Apply2',
                                                margin: 5,
                                                gubun: '05',
                                                ui: 'btnCls_other2',
                                                text: '적용하기',
                                            },
                                        ],
                                    },
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btn_SearchDate03',
                                    dfLink: 'df_Search03',
                                    text: '근무기간산정기준',
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        items: [
                                            { text: '기본', gubun: '00', handler: 'onBtn_Menu_Click' },
                                            { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
                                            { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
                                            { text: '1개월', gubun: '03', handler: 'onBtn_Menu_Click' },
                                            { text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
                                            { xtype: 'menuseparator' },
                                            { text: '직접입력' },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search03_ToDate', //WHR206_VW_STDDATE
                                                emptyText: 'From',
                                                width: 130,
                                                //value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                padding: '5 0',
                                            },
                                            // {
                                            // 	xtype: 'datefield',
                                            // 	itemId: 'df_Search02_FromDate', // WHR206_VW_JOINDATE_TO
                                            // 	emptyText: 'To',
                                            // 	width: 130,
                                            // 	//value: new Date()
                                            // },
                                            {
                                                xtype: 'button',
                                                itemId: 'btn_Apply3',
                                                margin: 5,
                                                gubun: '05',
                                                ui: 'btnCls_other2',
                                                text: '적용하기',
                                            },
                                        ],
                                    },
                                },
                                {
                                    xtype: 'button',
                                    text: '선택사항',
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: '5 0 0 0',
                                        },
                                        items: [
                                            {
                                                xtype: 'combobox',
                                                itemId: 'cb_FactoryCode',
                                                emptyText: '회사명',
                                                autoEl: {
                                                    'data-qtip': '회사명',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboStore_Factory}',
                                                },
                                                forceSelection: true,
                                            },
                                            {
                                                xtype: 'combobox',
                                                itemId: 'cb_PlantCode',
                                                emptyText: '사업장',
                                                autoEl: {
                                                    'data-qtip': '사업장',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboStore_Plant}',
                                                },
                                                forceSelection: true,
                                            },
                                            {
                                                xtype: 'combobox',
                                                itemId: 'tf_EMPLU_DVSN',
                                                emptyText: '재직구분',
                                                autoEl: {
                                                    'data-qtip': '재직구분',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{storeEMPLY_DVSN}',
                                                },
                                                value: '1',
                                                forceSelection: true,
                                            },
                                            // {
                                            // 	xtype: 'tagfield',
                                            // 	itemId: 'tf_EMPLU_DVSN', //itemId 변경하기
                                            // 	emptyText: '재직구분',
                                            // 	emptyText: '재직구분',
                                            // 	autoEl: {
                                            // 		'data-qtip': '재직구분',
                                            // 	},
                                            // 	queryMode: 'local',
                                            // 	displayField: 'CODE_NAME',
                                            // 	valueField: 'CODE_ID',
                                            // 	bind: {
                                            // 		store: '{storeEMPLY_DVSN}',
                                            // 	},
                                            // 	publishes: 'value',
                                            // 	value: '1', //기본 셋팅 재직
                                            // 	forceSelection: true,
                                            // 	filterPickList: true,
                                            // 	editable: true,
                                            // },
                                            {
                                                xtype: 'toolbar',
                                                padding: '5 0',
                                                items: [
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_OptionApply',
                                                        ui: 'btnCls_other2',
                                                        text: '적용하기',
                                                    },
                                                    '->',
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_OptionReset',
                                                        ui: 'btnCls_other3',
                                                        text: '초기화',
                                                    },
                                                ],
                                            },
                                        ],
                                    },
                                },
                                {
                                    xtype: 'tbspacer',
                                    flex: 1,
                                },
                                {
                                    xtype: 'textfield',
                                    itemId: 'tf_Search',
                                    fieldLabel: '통합검색',
                                    emptyText: replaceLocale('이름, 영문이름, 임직원번호, 부서, 주소'),
                                    //emptyText: '수주번호, 영업담당자, 수주처, 폼목코드, 품목명, 규격, Part No, 제조사',
                                    flex: 1,
                                    inputType: 'search',
                                    checkChangeBuffer: 300,
                                    enableKeyEvents: true,
                                },
                                {
                                    xtype: 'button',
                                    margin: '0 1 0 0',
                                    itemId: 'btn_Grid_init',
                                    text: '그리드 양식 초기화',
                                    ui: 'btnCls_other2',
                                    hidden: true,
                                },
                                {
                                    xtype: 'button',
                                    margin: '0 5 0 0',
                                    itemId: 'btn_Grid',
                                    text: '그리드 양식저장',
                                    ui: 'btnCls_other2',
                                    hidden: true,
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],

    items: [
        {
            xtype: 'grid',
            itemId: 'grid',
            flex: 1,
            bind: {
                store: '{storeWHR206_01}',
            },
            selModel: 'cellmodel',
            columnLines: true,
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                overItemCls: 'row-over-color-none',
                getRowClass: function (record) {
                    if (record.get('RETIRE_DATE')) {
                        return 'textChangeColor_red'; // 퇴직자 (빨간색으로 표현)
                    }
                },
            },
            plugins: [
                // {
                //     ptype: 'cellediting',
                //     clicksToEdit: 1,
                // },
                {
                    ptype: 'gridexporter',
                },
                {
                    ptype: 'gridfilters',
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                    width: 50,
                },
                {
                    text: '부서',
                    width: 110,
                    dataIndex: 'DEPARTMENT_NAME',
                },
                {
                    text: '사진',
                    width: 80,
                    align: 'center',
                    renderer: 'onrendererPictuerColumn',
                },
                {
                    text: '사원번호',
                    width: 80,
                    align: 'center',
                    dataIndex: 'EMPLOYEE_NO',
                },
                {
                    text: '이름',
                    width: 120,
                    align: 'center',
                    dataIndex: 'BASE_NAME',
                },
                {
                    text: '영문이름',
                    width: 100,
                    align: 'left',
                    dataIndex: 'ENGLISH_NAME',
                },
                // {
                // 	text: "닉네임",
                // 	width: 100,
                // 	align: 'left',
                // 	menuDisabled: false,
                // 	sortable: true,
                // 	draggable: true,
                // 	//locked: true,
                // 	dataIndex: 'NICK_NAME'
                // },
                {
                    text: '직위',
                    width: 70,
                    align: 'center',
                    dataIndex: 'LEVEL_NAME',
                },
                {
                    text: '성별',
                    width: 80,
                    align: 'center',
                    dataIndex: 'SEX_FLAG',
                    //					editor: {
                    //						xtype: 'combo',
                    //						queryMode: 'local',
                    //						displayField: 'CODE_NAME',
                    //						valueField: 'CODE_ID',
                    //						allowBlank: false,
                    //						editable: false,
                    //						bind: {
                    //							store: '{storeCOMBO_01}'
                    //						}
                    //					},
                    renderer: 'onrenderer_storeCombo_01',
                    exportRenderer: true,
                },
                {
                    xtype: 'datecolumn',
                    text: '입사일자',
                    width: 100,
                    dataIndex: 'JOIN_DATE',
                    editor: null,
                    //					editor: {
                    //						xtype: 'datefield',
                    //						format: 'Ymd',
                    //						selectOnFocus: true,
                    //						allowBlank: false
                    //					},
                    exportRenderer: true,
                },
                //                {
                //                	xtype: 'datecolumn',
                //                    text: "연차적용<br>입사일자",
                //					width: 100,
                //					align: 'center',
                //					format: 'Y-m-d',
                //					style: 'text-align:center;',
                //					menuDisabled: false,
                //					sortable: true,
                //					draggable: true,
                //					dataIndex: 'JOIN_DATE2',
                ////					editor: {
                ////						xtype: 'datefield',
                ////						format: 'Ymd',
                ////						selectOnFocus: true,
                ////						allowBlank: false
                ////					},
                //					exportRenderer: true
                //                },
                {
                    xtype: 'datecolumn',
                    text: '퇴사일자',
                    width: 100,
                    dataIndex: 'RETIRE_DATE',
                    editor: null,
                    //					editor: {
                    //						xtype: 'datefield',
                    //						format: 'Ymd',
                    //						selectOnFocus: true
                    //					},
                    exportRenderer: true,
                },
                {
                    text: '주민등록번호',
                    width: 120,
                    align: 'center',
                    dataIndex: 'IDENTIFICATION_NO',
                    //					editor: {
                    //						xtype: 'textfield',
                    //						selectOnFocus: true,
                    //				        minLength: 13,
                    //				        maxLength: 13
                    //					},
                    renderer: 'onrenderer_IdentificationFormat',
                    exportRenderer: true,
                },
                {
                    text: '핸드폰',
                    width: 120,
                    align: 'center',
                    dataIndex: 'HANDPHONE_NO',
                },
                {
                    text: '자택전화',
                    width: 120,
                    align: 'center',
                    dataIndex: 'TELEPHONE_NO',
                },
                {
                    text: '우편번호',
                    width: 100,
                    align: 'center',
                    dataIndex: 'ZIP_CODE',
                    renderer: function (value, meta) {
                        return value;
                    },
                },
                {
                    text: '주소',
                    width: 400,
                    align: 'left',
                    dataIndex: 'ADDRESS',
                    renderer: function (value) {
                        return Ext.util.Format.trim(value);
                    },
                },
                {
                    text: '개인이메일',
                    width: 200,
                    dataIndex: 'E_MAIL',
                },
                {
                    text: replaceLocale('최종학력'),
                    width: 80,
                    align: 'center',
                    dataIndex: 'LAST_SCHOOL_CAREER_NAME',
                },
                {
                    text: replaceLocale('전공'),
                    width: 80,
                    align: 'center',
                    dataIndex: 'MAJOR_NAME',
                },
                {
                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>" + replaceLocale('급여지급군'),
                    width: 95,
                    align: 'center',
                    hidden: true,
                    dataIndex: 'PAY_GROUP_CODE',
                    editor: {
                        xtype: 'combo',
                        queryMode: 'local',
                        displayField: 'Ji_Group_Name',
                        valueField: 'Ji_Group_Code',
                        allowBlank: false,
                        editable: false,
                        bind: {
                            store: '{storePayGroup}',
                        },
                    },
                    cls: 'editColumnCls',
                    renderer: 'onRenderer_storePayGroup',
                    exportRenderer: true,
                },
                //                {
                //                    text: "급여지급군",
                //                    width: 100,
                //					style: 'text-align:center;',
                //					align: 'center',
                //					menuDisabled: false,
                //					sortable: true,
                //					draggable: true,
                //					dataIndex: 'PAY_GROUP_CODE',
                ////					editor: {
                ////						xtype: 'combo',
                ////						queryMode: 'local',
                ////						displayField: 'Ji_Group_Name',
                ////						valueField: 'Ji_Group_Code',
                ////						allowBlank: false,
                ////						editable: false,
                ////						bind: {
                ////							store: '{storePayGroup}'
                ////						}
                ////					},
                //					renderer: 'onRenderer_storePayGroup',
                //					exportRenderer: true
                //                },
                //                {
                //                    text: "급여형태설정",
                //                    width: 150,
                //					style: 'text-align:center;',
                //					align: 'center',
                //					menuDisabled: false,
                //					sortable: true,
                //					draggable: true,
                //					dataIndex: 'PAY_TYPE_CODE',
                ////					editor: {
                ////						xtype: 'combo',
                ////						queryMode: 'local',
                ////						displayField: 'PAY_TYPE_NAME',
                ////						valueField: 'PAY_TYPE_CODE',
                ////						allowBlank: false,
                ////						editable: false,
                ////						bind: {
                ////							store: '{storePayType}'
                ////						}
                ////					},
                //					renderer: 'onRenderer_storePayType',
                //					exportRenderer: true
                //                },
                {
                    text: '근무형태',
                    width: 100,
                    align: 'center',
                    dataIndex: 'PART_TIME_FLAG',
                    //					editor: {
                    //						xtype: 'combo',
                    //						queryMode: 'local',
                    //						displayField: 'CODE_NAME',
                    //						valueField: 'CODE_ID',
                    //						allowBlank: false,
                    //						editable: false,
                    //						bind: {
                    //							store: '{storeCOMBO_04}'
                    //						}
                    //					},
                    renderer: 'onrenderer_storeCombo_04',
                    exportRenderer: true,
                },
                //                {
                //                	text: '지급은행',
                //                	width: 140,
                //                	style: 'text-align:center;',
                //                	align: 'center',
                //                	menuDisabled: false,
                //                	sortable: true,
                //                	draggable: true,
                //                	dataIndex: 'BANKCODE',
                ////                	editor: {
                ////                		xtype: 'combo',
                ////                		queryMode: 'local',
                ////                		displayField: 'CODE_NAME_FULL',
                ////                		valueField: 'CODE_ID2',
                ////                		allowBlank: false,
                ////                		editable: false,
                ////                		bind: {
                ////                			store: '{storeBank}'
                ////                		}
                ////                	},
                //                	renderer: 'onRenderer_storeBank',
                //                	exportRenderer: true
                //                },
                //                {
                //                	text: '지급계좌',
                //                	width: 180,
                //                	style: 'text-align:center;',
                //                	align: 'center',
                //                	menuDisabled: false,
                //                	sortable: true,
                //                	draggable: true,
                //                	editable: true,
                //                	dataIndex: 'ACCT_CODE',
                //          		},
                {
                    text: '실부서',
                    width: 100,
                    align: 'center',
                    dataIndex: 'PROD_DEPT_NAME',
                },
                {
                    text: '근무지',
                    width: 100,
                    align: 'center',
                    dataIndex: 'SPLACE_NAME',
                },
                {
                    text: '사업장',
                    itemId: 'WHR206_VW_PLANT_CODE',
                    width: 120,
                    align: 'center',
                    dataIndex: 'PLANT_CODE_NAME',
                },
                //                {
                //                    text: '외주업장명',
                //                    itemId : 'WHR206_VW_OUTCUST_CODE_GBN',
                //                    width: 120,
                //					style: 'text-align:center;',
                //					align: 'center',
                //					menuDisabled: false,
                //					sortable: true,
                //					draggable: true,
                //					hidden:true,
                //					//locked: true,
                //					dataIndex: 'OUTCUST_CODE_GBN_NAME',
                //                },
                {
                    text: '공제대상부양가족',
                    columns: [
                        {
                            xtype: 'numbercolumn',
                            text: '총인원',
                            width: 90,
                            hidden: true,
                            dataIndex: 'FAMILY_CNT',
                            format: '00',
                            editor: null,
                            //                            editor: {
                            //                            	xtype: 'numberfield',
                            //                            	fieldStyle: 'text-align:right;',
                            //                            	decimalPrecision: 0,
                            //                            	selectOnFocus: true,
                            //                            	hideTrigger: true,
                            //                            	keyNavEnabled: false,
                            //                            	mouseWheelEnabled: false
                            //                            }
                        },
                        {
                            xtype: 'numbercolumn',
                            text: '20세이하',
                            width: 80,
                            dataIndex: 'FMT20_CNT',
                            format: '00',
                            //                            editor: {
                            //                            	xtype: 'numberfield',
                            //                            	fieldStyle: 'text-align:right;',
                            //                            	decimalPrecision: 0,
                            //                            	selectOnFocus: true,
                            //                            	hideTrigger: true,
                            //                            	keyNavEnabled: false,
                            //                            	mouseWheelEnabled: false
                            //                            }
                        },
                    ],
                },
                {
                    text: '내.외국인',
                    width: 100,
                    align: 'center',
                    dataIndex: 'NATIVE_GBN',
                    //					editor: {
                    //						xtype: 'combo',
                    //						queryMode: 'local',
                    //						displayField: 'CODE_NAME',
                    //						valueField: 'CODE_ID',
                    //						allowBlank: false,
                    //						editable: false,
                    //						bind: {
                    //							store: '{storeCOMBO_02}'
                    //						}
                    //					},
                    renderer: 'onrenderer_storeCombo_02',
                    exportRenderer: true,
                },

                {
                    text: '국적',
                    width: 100,
                    align: 'center',
                    dataIndex: 'NATIONALITY_NAME',
                },
                {
                    xtype: 'datecolumn',
                    text: '생일',
                    width: 100,
                    editor: null,
                    dataIndex: 'BIRTH_DATE',
                    //					editor: {
                    //						xtype: 'datefield',
                    //						format: 'Ymd',
                    //						selectOnFocus: true
                    //					},
                    exportRenderer: true,
                },
                {
                    text: '여권번호',
                    width: 100,
                    align: 'center',
                    hidden: true,
                    dataIndex: 'PASSPORT_NO',
                    editor: null,
                },
                {
                    xtype: 'datecolumn',
                    text: '여권만료일',
                    width: 100,
                    align: 'center',
                    editor: null,
                    dataIndex: 'PASSPORT_LIMIT_DATE',
                    //					editor: {
                    //						xtype: 'datefield',
                    //						format: 'Ymd',
                    //						selectOnFocus: true
                    //					},
                    exportRenderer: true,
                },
                {
                    xtype: 'datecolumn',
                    text: '취업기간만료일',
                    width: 100,
                    editor: null,
                    dataIndex: 'WORK_END_DATE',
                    //					editor: {
                    //						xtype: 'datefield',
                    //						format: 'Ymd',
                    //						selectOnFocus: true
                    //					},
                    exportRenderer: true,
                },
                {
                    xtype: 'datecolumn',
                    text: '입국일',
                    width: 100,
                    editor: null,
                    dataIndex: 'ADMISSION_DATE',
                    //					editor: {
                    //						xtype: 'datefield',
                    //						format: 'Ymd',
                    //						selectOnFocus: true
                    //					},
                    exportRenderer: true,
                },

                {
                    text: '체류기간',
                    columns: [
                        {
                            xtype: 'datecolumn',
                            text: '시작일',
                            width: 100,
                            editor: null,
                            dataIndex: 'STAY_FROM_DATE',
                            //        					editor: {
                            //        						xtype: 'datefield',
                            //        						format: 'Ymd',
                            //        						selectOnFocus: true
                            //        					},
                            exportRenderer: true,
                        },
                        {
                            xtype: 'datecolumn',
                            text: '종료일',
                            width: 100,
                            editor: null,
                            dataIndex: 'STAY_TO_DATE',
                            //        					editor: {
                            //        						xtype: 'datefield',
                            //        						format: 'Ymd',
                            //        						selectOnFocus: true
                            //        					},
                            exportRenderer: true,
                        },
                    ],
                },

                {
                    text: '근로계약기간',
                    columns: [
                        {
                            xtype: 'datecolumn',
                            text: '시작일',
                            width: 100,
                            editor: null,
                            dataIndex: 'WORK_CONTRACT_FROM_DATE',
                            //        					editor: {
                            //        						xtype: 'datefield',
                            //        						format: 'Ymd',
                            //        						selectOnFocus: true
                            //        					},
                            exportRenderer: true,
                        },
                        {
                            xtype: 'datecolumn',
                            text: '종료일',
                            width: 100,
                            editor: null,
                            dataIndex: 'WORK_CONTRACT_TO_DATE',
                            //        					editor: {
                            //        						xtype: 'datefield',
                            //        						format: 'Ymd',
                            //        						selectOnFocus: true
                            //        					},
                            exportRenderer: true,
                        },
                    ],
                },
                {
                    text: '직급',
                    width: 100,
                    dataIndex: 'GRADE_NAME',
                    hidden: true,
                },
                {
                    xtype: 'numbercolumn',
                    text: '호봉',
                    width: 50,
                    dataIndex: 'HO',
                    format: '00',
                    editor: null,
                    hidden: true,
                },
                {
                    text: '근무상태',
                    width: 100,
                    align: 'center',
                    dataIndex: 'PRACTICE_FLAG',
                    //					editor: {
                    //						xtype: 'combo',
                    //						queryMode: 'local',
                    //						displayField: 'CODE_NAME_FULL',
                    //						valueField: 'CODE_ID2',
                    //						allowBlank: false,
                    //						editable: false,
                    //						bind: {
                    //							store: '{storePractice}'
                    //						}
                    //					},
                    renderer: 'onrenderer_storePractice',
                    exportRenderer: true,
                },
                {
                    text: '기본근태<br>적용',
                    width: 70,
                    align: 'center',
                    dataIndex: 'KT_DEFAULT_FLAG',
                },
                {
                    text: '실사용자<br>구분',
                    width: 70,
                    align: 'center',
                    dataIndex: 'REAL_USER_GBN',
                },
                //                {
                //                    text: '메신저<br>사용',
                //                    width: 70,
                //					style: 'text-align:center;',
                //					align: 'center',
                //					menuDisabled: false,
                //					sortable: true,
                //					draggable: true,
                //					dataIndex: 'MESSENGER_FLAG',
                //                },
                //                {
                //                    text: '급여<br>사용',
                //                    width: 50,
                //					style: 'text-align:center;',
                //					align: 'center',
                //					menuDisabled: false,
                //					sortable: true,
                //					draggable: true,
                //					dataIndex: 'PAYCAL_FLAG',
                //                },
                {
                    text: '거주구분',
                    width: 100,
                    align: 'center',
                    hidden: true,
                    dataIndex: 'DWELL_GBN',
                },
                {
                    text: '장애인',
                    width: 70,
                    align: 'center',
                    dataIndex: 'DISABILITY_FLAG',
                    hidden: true,
                },
                //                {
                //                    text: '고용보험<br>적용여부',
                //                    width: 80,
                //					style: 'text-align:center;',
                //					align: 'center',
                //					menuDisabled: false,
                //					sortable: true,
                //					draggable: true,
                //					dataIndex: 'EMPMNTINS_YN',
                //                },
                {
                    text: '근무기간',
                    width: 100,
                    dataIndex: 'WORKTERM_DATE',
                },
            ],
        },
    ],
});
