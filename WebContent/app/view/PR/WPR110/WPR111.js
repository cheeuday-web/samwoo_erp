/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 제품별 공정설정
 * 파  일  명 : WPR111
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.13
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 제품별 공정설정 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR110.WPR111', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR111',

    controller: 'WPR111',
    viewModel: {
        type: 'WPR111'
    },
    layout: {
        type: 'hbox',
        align: 'stretch',
    },
    dockedItems: [
        {
            xtype: 'commonToolbar2',
        }
    ],
    tbar: [
        {
            xtype: 'fieldset',
            width: '100%',
            title: replaceLocale('대상품목'),
            collapsible: true,
            layout: {
                type: 'hbox',
                align: 'stretch'
            },
            defaults: {
                anchor: '100%',
                flex: 1,
                fieldDefaults: {
                    labelSeparator: ''
                }
            },
            items: [
                {
                    xtype: 'fieldcontainer',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                margin: '0 5 0 0'
                            },
                            items: [
                                {
                                    xtype: 'button',
                                    text: replaceLocale('선택사항'),
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: '5 0 0 0'
                                        },
                                        items: [
                                            {
                                                xtype: 'combo',
                                                itemId: 'cboPlant',
                                                emptyText: replaceLocale('사업장'),
                                                autoEl: {
                                                    'data-qtip': "사업장"
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboStore_Plant}'
                                                },
                                                editable: true
                                            },
                                            {
                                                xtype: 'tagfield',
                                                itemId: 'cbo_MaterialFlag',
                                                emptyText: replaceLocale('품목계정'),
                                                autoEl: {
                                                    'data-qtip': "품목계정"
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{cboStore_MaterialFlag}'
                                                },
                                                publishes: 'value',
                                                editable: true,
                                                forceSelection: true,
                                                filterPickList: true
                                            },
                                            {
                                                xtype: 'toolbar',
                                                padding: '5 0',
                                                items: [
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_OptionApply',
                                                        ui: 'btnCls_other2',
                                                        text: replaceLocale('적용하기')
                                                    },
                                                    '->',
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_OptionReset',
                                                        ui: 'btnCls_other3',
                                                        text: replaceLocale('초기화')
                                                    }
                                                ]
                                            }
                                        ]
                                    }
                                },
                                {
                                    xtype: 'textfield',
                                    itemId: 'tf_Search',
                                    fieldLabel: replaceLocale('통합검색'),
                                    emptyText: '품목코드, 품목명, 규격으로 검색',
                                    enableKeyEvents: true,
                                    flex: 2,
                                    listeners: {
                                        keyup: 'onKeyUp_Search'
                                    }
                                },
                                {
                                    xtype: 'displayfield',
                                    value: "☜ 대상품목을 선택한 후 공정절차를 등록합니다.",
                                    fieldStyle: 'font-weight:bold; font-size:14px; color:#FF696A'
                                },
                                {
                                    xtype: 'tbspacer',
                                    flex: 1
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btn_AddReqItem',
                                    margin: '0 5 0 0',
                                    hidden: true,
                                    text: replaceLocale('공정절차유형에서 공정 복사하기'),
                                    ui: 'btnCls_other2',
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btn_AddReqItem1',
                                    hidden: true,
                                    text: replaceLocale('다른 품목의 공정절차 복사하기'),
                                    ui: 'btnCls_other2',
                                },
                            ]
                        }
                    ]
                }
            ]
        }
    ],
    items: [
        {
            xtype: 'panel',
            layout: {
                type: 'vbox',
                align: 'stretch'
            },
            flex: 1,
            margin: '0 5 0 0',
            items: [
                {
                    xtype: 'gridpanel',
                    title: replaceLocale('품목정보'),
                    itemId: 'grid_01',
                    flex: 1,
                    columnLines: true,
                    scrollable: true,
                    selModel: 'cellmodel',
                    bind: {
                        store: '{gridStore_01}'
                    },
                    // viewConfig: {
                    //    enableTextSelection: true,
                    //    emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                    //    overItemCls: 'row-over-color-none'
                    // },
                    // plugins: [
                    // 	{
                    // 		ptype: 'gridexporter' // 플러그인 필수, 그리드 데이터 내보낼때 사용
                    // 	}
                    // ],
                    stateful: true,
                    stateId: "WPR111_VW_grid_01_v1" + window.sessionStorage.getItem("loginFlagUser"),
                    columns: [
                        {
                            xtype: 'rownumberer',
                            text: 'No',
                        },
                        {
                            xtype: 'gridcolumn',
                            itemdId: 'MATERIAL_CODE',
                            dataIndex: 'MATERIAL_CODE',
                            align: 'center',
                            width: 80,
                            text: replaceLocale('품목코드'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'MATERIAL_NAME',
                            width: 120,
                            text: replaceLocale('품목명'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'MATERIAL_SPEC',
                            width: 150,
                            text: replaceLocale('규격'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'PLANT_NAME',
                            width: 80,
                            text: replaceLocale('사업부'),
                        },
                        {
                            xtype: 'checkcolumn',
                            dataIndex: 'WORKORDER_FLAG',
                            width: 60,
                            text: replaceLocale('공정<br>절차'),
                            editor: null,
                            listeners: {
                                beforecheckchange: function (checkcolumn, rowIndex, checked, record) {
                                    return false; // 체크 동작 비활성화
                                }
                            }
                        },
                        {
                            xtype: 'checkcolumn',
                            dataIndex: 'LABORCOST_FLAG',
                            width: 60,
                            text: replaceLocale('노무비'),
                            editor: null,
                            listeners: {
                                beforecheckchange: function (checkcolumn, rowIndex, checked, record) {
                                    return false; // 체크 동작 비활성화
                                }
                            }
                        }
                    ]
                },
            ]
        },
        {
            xtype: 'panel',
            flex: 4,
            layout: {
                type: 'vbox',
                align: 'stretch'
            },
            scrollable: true,
            items: [
                {
                    xtype: 'panel',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    flex: 1,
                    scrollable: true,
                    items: [
                        {
                            xtype: 'grid',
                            itemId: 'grid_02',
                            title: replaceLocale('공정절차정보 등록'),
                            flex: 1.5,
                            bind: {
                                store: '{gridStore_02}'
                            },
                            selModel: 'cellmodel',
                            columnLines: true,
                            // viewConfig: {
                            //     enableTextSelection: true,
                            //     emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                            //     overItemCls: 'row-over-color-none'
                            // },
                            stateful: true,
                            stateId: "WPR111_VW_grid_02_v1" + window.sessionStorage.getItem("loginFlagUser"),
                            features: [
                                {
                                    ftype: 'summary',
                                    dock: 'top',
                                },
                            ],
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                                {
                                    ptype: 'gridexporter'
                                }
                            ],
                            tools: [
                                {
                                    xtype: 'button',
                                    itemId: 'onBtnNew',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행추가'
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'onBtnDelete',
                                    margin: '0 10 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행삭제'
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'onBtnFlowCopy',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '공정절차복사'
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    locked: true,
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'WORK_SEQ',
                                    locked: true,
                                    width: 50,
                                    align: 'center',
                                    format: '0,000',
                                    text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>공정<br>순서'),
                                    editor: {
                                        xtype: 'numberfield',
                                        decimalPrecision: 0,
                                    }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'MODULE_CODE',
                                    locked: true,
                                    cls: 'editColumnCls',
                                    text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>공정코드'),
                                    hidden: true
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'WORK_NAME',
                                    locked: true,
                                    cls: 'editColumnCls',
                                    width: 120,
                                    text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>공정명'),
                                    editor: {
                                        xtype: 'textfield',
                                        enableKeyEvents: true,
                                        selectOnFocus: true,
                                        editable: true,
                                        triggers: {
                                            search: {
                                                cls: 'x-form-search-trigger',
                                                handler: 'onSearchWorkCode'
                                            }
                                        },
                                        listeners: {
                                            keyup: 'onKeyUpMaterial',
                                            change: function (field, value) {
                                                if (field.getValue().length == 0) {
                                                    field.setCodeValue('');
                                                }
                                            }
                                        }
                                    }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'WORKCENTER_CODE',
                                    locked: true,
                                    width: 120,
                                    text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>작업장'),
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'WORKCENTER_NAME',
                                        valueField: 'WORKCENTER_CODE',
                                        bind: {
                                            store: '{cboStore_WorkCenter}'
                                        }
                                    },
                                    renderer: 'onRenderer_WorkCenter'
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'PROD_CODE',
                                    locked: true,
                                    width: 80,
                                    align: 'center',
                                    text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>품목코드'),
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'textfield',
                                        enableKeyEvents: true,
                                        selectOnFocus: true,
                                        editable: true,
                                        triggers: {
                                            search: {
                                                cls: 'x-form-search-trigger',
                                                handler: 'onSearchMaterial'
                                            }
                                        },
                                        listeners: {
                                            keyup: 'onKeyUpMaterial',
                                            change: function (field, value) {
                                                if (field.getValue().length == 0) {
                                                    field.setCodeValue('');
                                                }
                                            }
                                        }
                                    }
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'MATERIAL_NAME',
                                    width: 150,
                                    text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>공정생산품명')
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'MATERIAL_SPEC',
                                    width: 120,
                                    text: replaceLocale('규격'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'UNIT_NAME',
                                    width: 60,
                                    align: 'center',
                                    text: replaceLocale('단위')
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'PLANT_NAME',
                                    width: 80,
                                    align: 'center',
                                    text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>사업장')
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'REQ_QTY',
                                    cls: 'editColumnCls',
                                    text: replaceLocale('단위<br>소요량'),
                                    width: 80,
                                    format: '0,000',
									editor: {
							            xtype: 'numberfield',
							            // 중요: 타이핑 시 즉시 반응하도록 버퍼를 줄 수 있습니다.
							            checkChangeBuffer: 100, 
							            listeners: {
							                // 입력 값이 바뀔 때마다 컨트롤러 함수 호출
							                change: 'onGridChange2' 
							            }
							        }
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'OUT_SOURCING_FLAG',
                                    width: 60,
                                    cls: 'editColumnCls',
                                    text: replaceLocale('외주<br>공정'),
                                    editor: null,
                                    listeners: {
                                        beforecheckchange: function (checkcolumn, rowIndex, checked, record) {
                                            return false; // 체크 동작 비활성화
                                        },
                                    }
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'LAST_WORK_FLAG',
                                    width: 60,
                                    cls: 'editColumnCls',
                                    text: replaceLocale('최종<br>공정')
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'MAN_HOUR_UNIT',
                                    width: 70,
                                    format: '0,000.00',
                                    cls: 'editColumnCls',
                                    text: replaceLocale('단위공수<br>(sec)'),
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
                                            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                        }
                                    },
									editor: {
							            xtype: 'numberfield',
							            // 중요: 타이핑 시 즉시 반응하도록 버퍼를 줄 수 있습니다.
							            checkChangeBuffer: 100, 
							            listeners: {
							                // 입력 값이 바뀔 때마다 컨트롤러 함수 호출
							                change: 'onGridChange2' 
							            }
							        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'MAN_HOUR',
                                    width: 70,
                                    format: '0,000.00',
                                    //cls: 'editColumnCls',
                                    text: replaceLocale('합계공수<br>(sec)'),
                                    editor: null,
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
                                            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                                        }
                                    }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'MAN_RATE',
                                    cls: 'editColumnCls',
                                    width: 70,
                                    format: '0,000.00',
                                    text: replaceLocale('임율<br>(원/sec)'),
									editor: {
							            xtype: 'numberfield',
							            // 중요: 타이핑 시 즉시 반응하도록 버퍼를 줄 수 있습니다.
							            checkChangeBuffer: 100, 
							            listeners: {
							                // 입력 값이 바뀔 때마다 컨트롤러 함수 호출
							                change: 'onGridChange2' 
							            }
							        }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'LABOR_COST',
                                    editor: null,
                                    width: 70,
                                    format: '0,000.00',
                                    text: replaceLocale('조립비<br>(원)'),
                                    summaryType: 'sum',
                                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                        if (value > 0) {
                                            metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
                                            return value > 0 ? Ext.util.Format.number(value, '0,000.00') : '';
                                        }
                                    }
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'IN_MAN_RATE',
                                    cls: 'editColumnCls',
                                    width: 80,
                                    format: '0,000.00',
                                    editor: null,
                                    text: replaceLocale('사내임율<br>(원/sec)')

                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'OUT_MAN_RATE',
                                    cls: 'editColumnCls',
                                    width: 80,
                                    format: '0,000.00',
                                    editor: null,
                                    text: replaceLocale('외주임율<br>(원/sec)')

                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'CHANGE_MAN_NAME',
                                    align: 'center',
                                    text: replaceLocale('최종등록자'),
                                },
                                {
                                    text: replaceLocale('최종등록일'),
                                    width: 130,
                                    align: 'center',
                                    dataIndex: 'OPTIME2',
                                    renderer: function (value) {
                                        if (!value || value.length < 12) return value; // 유효성 검사

                                        // 12자리 문자열 → 날짜 포맷 변환
                                        var year = value.substring(0, 4);
                                        var month = value.substring(4, 6);
                                        var day = value.substring(6, 8);
                                        var hour = value.substring(8, 10);
                                        var minute = value.substring(10, 12);

                                        return year + '-' + month + '-' + day + ' ' + hour + ':' + minute;
                                    }
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'SELECT_FLAG',
                                    text: '선택',
                                    headerCheckbox: true,
                                    style: 'text-align:center;',
                                    align: 'center',
                                    width: 50,
                                    menuDisabled: true,
                                    sortable: false
                                },
                            ]
                        },
                        {
                            xtype: 'panel',
                            layout: {
                                type: 'hbox',
                                align: 'stretch'
                            },
                            flex: 1,
                            items: [
                                {
                                    xtype: 'grid',
                                    itemId: 'grid_03',
                                    title: replaceLocale('기타 노무비 등록'),
                                    flex: 1,
                                    bind: {
                                        store: '{gridStore_03}'
                                    },
                                    selModel: 'cellmodel',
                                    columnLines: true,
                                    // viewConfig: {
                                    //     enableTextSelection: true,
                                    //     emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                    //     overItemCls: 'row-over-color-none'
                                    // },
                                    stateful: true,
                                    stateId: "WPR111_VW_grid_03_v1" + window.sessionStorage.getItem("loginFlagUser"),
                                    features: [
                                        {
                                            ftype: 'summary',
                                            dock: 'top',
                                        },
                                    ],
                                    plugins: [
                                        {
                                            ptype: 'cellediting',
                                            clicksToEdit: 1,
                                        },
                                        {
                                            ptype: 'gridexporter'
                                        }
                                    ],
                                    columns: [
                                        {
                                            xtype: 'rownumberer',
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'COL_NAME',
                                            width: 150,
                                            text: replaceLocale('<span style="color:red;font-weight:bold" data-qtip="Required">*</span>기타노무비 항목명'),
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'MAN_HOUR',
											cls: 'editColumnCls',
                                            text: replaceLocale('공수(sec)'),
                                            format: '0,000.00',
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.00') : '';
                                                }
                                            },
											editor: {
									            xtype: 'numberfield',
									            // 중요: 타이핑 시 즉시 반응하도록 버퍼를 줄 수 있습니다.
									            checkChangeBuffer: 100, 
									            listeners: {
									                // 입력 값이 바뀔 때마다 컨트롤러 함수 호출
									                change: 'onGridChange3' 
									            }
									        }
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'MAN_RATE',
											cls: 'editColumnCls',
                                            text: replaceLocale('임율(원/sec)'),
                                            format: '0,000.00',
											editor: {
									            xtype: 'numberfield',
									            // 중요: 타이핑 시 즉시 반응하도록 버퍼를 줄 수 있습니다.
									            checkChangeBuffer: 100, 
									            listeners: {
									                // 입력 값이 바뀔 때마다 컨트롤러 함수 호출
									                change: 'onGridChange3' 
									            }
									        }
                                        },
                                        {
                                            xtype: 'numbercolumn',
                                            dataIndex: 'AMT',
                                            text: replaceLocale('금액(원)'),
                                            format: '0,000.00',
                                            editor: null,
                                            summaryType: 'sum',
                                            summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                                                if (value > 0) {
                                                    metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
                                                    return value > 0 ? Ext.util.Format.number(value, '0,000.00') : '';
                                                }
                                            }
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'PLANT_NAME',
                                            text: replaceLocale('사업장')
                                        },
                                        {
                                            xtype: 'gridcolumn',
                                            dataIndex: 'CHANGE_MAN_NAME',
                                            align: 'center',
                                            text: replaceLocale('최종등록자'),
                                        },
                                        {
                                            text: replaceLocale('최종등록일'),
                                            width: 130,
                                            align: 'center',
                                            dataIndex: 'OPTIME2',
                                            renderer: function (value) {

                                                console.log(value, value.length);
                                                if (!value || value.length < 12) return ''; // 유효성 검사

                                                // 12자리 문자열 → 날짜 포맷 변환
                                                var year = value.substring(0, 4);
                                                var month = value.substring(4, 6);
                                                var day = value.substring(6, 8);
                                                var hour = value.substring(8, 10);
                                                var minute = value.substring(10, 12);

                                                return year + '-' + month + '-' + day + ' ' + hour + ':' + minute;
                                            }
                                        }
                                    ]
                                },
                                {
                                    xtype: 'form',
                                    itemId: 'form_Main',
                                    title: replaceLocale('총 직접노무비 합계'),
                                    layout: {
                                        type: 'vbox',
                                        align: 'stretch'
                                    },
                                    items: [
                                        {
                                            xtype: 'fieldset',
                                            flex: 1,
                                            collapsible: false,
                                            width: 440,
                                            layout: {
                                                type: 'vbox',
                                                align: 'stretch'
                                            },
                                            items: [
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    margin: 10,
                                                    align: 'center',
                                                    fieldLabel: 'Label',
                                                    hideLabel: true,
                                                    layout: {
                                                        type: 'vbox',
                                                        align: 'stretch',
                                                        padding: '0 0 1px 0'
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'fieldcontainer',
                                                            layout: 'hbox',
                                                            items: [
                                                                {
                                                                    xtype: 'textfield',
                                                                    itemId: 'txtAssemblyFee',
                                                                    margin: '0 5 0 0',
                                                                    fieldLabel: '조립비 소계',
                                                                    width: 350,
                                                                    enableKeyEvents: true,
                                                                    editable: false,
                                                                    format: '0.00'
                                                                },
                                                                {
                                                                    xtype: 'displayfield',
                                                                    value: "원",
                                                                },
                                                            ]
                                                        },
                                                        {
                                                            xtype: 'fieldcontainer',
                                                            layout: 'hbox',
                                                            items: [
                                                                {
                                                                    xtype: 'textfield',
                                                                    itemId: 'txtLaborCost',
                                                                    margin: '0 5 0 0',
                                                                    fieldLabel: '기타노무비 소계',
                                                                    width: 350,
                                                                    enableKeyEvents: true,
                                                                    editable: false,
                                                                    format: '0.00'
                                                                },
                                                                {
                                                                    xtype: 'displayfield',
                                                                    value: "원",
                                                                },
                                                            ]
                                                        },
                                                        {
                                                            xtype: 'fieldcontainer',
                                                            layout: 'hbox',
                                                            items: [
                                                                {
                                                                    xtype: 'textfield',
                                                                    itemId: 'txtAllLaborCost',
                                                                    margin: '0 5 0 0',
                                                                    fieldLabel: '총 직접노무비',
                                                                    width: 350,
                                                                    enableKeyEvents: true,
                                                                    editable: false,
                                                                    format: '0.00'
                                                                },
                                                                {
                                                                    xtype: 'displayfield',
                                                                    value: "원",
                                                                },
                                                            ]
                                                        }
                                                    ]
                                                }
                                            ]
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
});