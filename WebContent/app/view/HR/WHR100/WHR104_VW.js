/***************************************************************************
 * 프로그램명 : 인사급여 > 인사정보 > 인사부가정보관리
 * 파  일  명 : WHR104_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.09
 * 테  이  블 : 
 * 참조 테이블: 
 * 
 * 수정이력 
 * 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 인사부가정보 view   
 ***************************************************************************/
Ext.define('iPlusERP.view.HR.WHR100.WHR104_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WHR104_VW',

    controller: 'WHR104',
    viewModel: 'WHR104',

    layout: {
        type: 'border',
        align: 'stretch',
    },

    dockedItems: [
        {
            xtype: 'commonToolbar2',
        },
    ],

    tbar: [
        {
            xtype: 'fieldset',
            width: '100%',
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
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    itemId: 'tf_Dept',
                                    name: 'tf_Dept',
                                    fieldLabel: '부서',
                                    editable: false,
                                    enableKeyEvents: true,
                                    triggers: {
                                        search: {
                                            cls: 'x-form-search-trigger',
                                            handler: 'onOpenWindow',
                                        },
                                        clear: {
                                            cls: 'x-form-clear-trigger',
                                            hidden: true,
                                            hideOnReadOnly: false,
                                            handler: 'onClearTrigger',
                                        },
                                    },
                                },
                                {
                                    xtype: 'textfield',
                                    itemId: 'tf_DeptCode',
                                    hidden: true,
                                },
                            ],
                        },
                    ],
                },
                {
                    xtype: 'fieldcontainer',
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0',
                            },
                            items: [
                                {
                                    xtype: 'combo',
                                    itemId: 'cbo_Level',
                                    fieldLabel: '직위',
                                    enableKeyEvents: true,
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
                                    valueField: 'CODE_ID',
                                    bind: {
                                        store: '{storeCombo_Level}',
                                    },
                                },
                            ],
                        },
                    ],
                },
                {
                    xtype: 'fieldcontainer',
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            defaults: {
                                flex: 1,
                                margin: '0 5 0 0',
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    itemId: 'tf_EmployeeName',
                                    fieldLabel: '임직원명',
                                    enableKeyEvents: true,
                                    inputType: 'search',
                                    margin: '0 0 5 0',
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
            xtype: 'gridpanel',
            region: 'west',
            width: 520,
            split: true,
            itemId: 'grid_INSA',
            bind: {
                store: '{gridStore_INSA}',
            },
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                overItemCls: 'row-over-color-none',
                getRowClass: function (record) {
                    return 'boldText2';
                },
                // listeners: {
                //     refresh: function (dataview) {
                //         Ext.each(dataview.panel.columns, function (column) {
                //             if (column.autoSizeColumn == true) {
                //                 column.autoSize();
                //             }
                //         });
                //     }
                // }
            },
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    dataIndex: 'DEPARTMENT_NAME',
                    text: '부서',
                    width: 100,
                },
                {
                    dataIndex: 'EMPLOYEE_NO',
                    text: '사원<br>번호',
                    align: 'center',
                    width: 80,
                    // renderer: function (value, meta, record) {
                    //     meta.tdCls = 'fontImpotantCls';
                    //     return value;
                    // },
                },
                {
                    dataIndex: 'BASE_NAME',
                    text: '사원<br>이름',
                    width: 80,
                    align: 'center',
                },
                {
                    text: '영문이름',
                    width: 100,
                    dataIndex: 'ENGLISH_NAME',
                    hidden: true,
                },
                {
                    text: '닉네임',
                    width: 100,
                    dataIndex: 'NICK_NAME',
                    hidden: true,
                },
                {
                    dataIndex: 'LEVEL_NAME',
                    text: '직위',
                    align: 'center',
                    width: 100,
                },
                {
                    text: '인사부가정보 현황 (건)',
                    align: 'center',
                    columns: [
                        {
                            dataIndex: 'INSA_ADD_JOB',
                            text: '직무',
                            align: 'center',
                            minWidth: 50,
                            hidden: true,
                        },
                        {
                            dataIndex: 'INSA_ADD_EDU',
                            text: '교육',
                            align: 'center',
                            minWidth: 50,
                            hidden: true,
                        },
                        {
                            dataIndex: 'INSA_ADD_CAREER',
                            text: '경력',
                            align: 'center',
                            width: 50,
                        },
                        {
                            dataIndex: 'INSA_ADD_MILITARY',
                            text: '병역',
                            align: 'center',
                            width: 50,
                        },
                        {
                            dataIndex: 'INSA_ADD_PASSPORT',
                            text: '여권',
                            align: 'center',
                            width: 50,
                        },
                        {
                            dataIndex: 'INSA_ADD_ELEVEL',
                            text: '학력',
                            align: 'center',
                            width: 50,
                        },
                        {
                            dataIndex: 'INSA_ADD_LANGUAGE',
                            text: '외국어',
                            align: 'center',
                            width: 60,
                        },
                        {
                            dataIndex: 'INSA_ADD_DISPATCH',
                            text: '파견',
                            align: 'center',
                            width: 50,
                        },
                        {
                            dataIndex: 'INSA_ADD_UNION',
                            text: '노조',
                            align: 'center',
                            width: 50,
                        },
                        {
                            dataIndex: 'INSA_ADD_FILES',
                            text: '첨부',
                            align: 'center',
                            width: 50,
                        },
                    ],
                },
            ],
        },

        // tab 관련 내용
        {
            xtype: 'tabpanel',
            region: 'center',
            itemId: 'tab_Main',
            flex: 3,
            activeTab: 5,
            deferredRender: false,
            listeners: {
                beforetabchange: 'onBeforeTabChange',
            },
            items: [
                //////////////////////////////// hidden된 tab start/////////////////////////////////////
                {
                    title: '직무기술/목표카드',
                    itemId: 'tab01',
                    bodyPadding: '0 5',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    hidden: true,
                    items: [
                        {
                            xtype: 'tabpanel',
                            flex: 1,
                            ui: 'tabpanelCls_04',
                            items: [
                                {
                                    title: '직무기술',
                                    layout: {
                                        type: 'vbox',
                                        align: 'stretch',
                                    },
                                    scrollable: true,
                                    items: [
                                        {
                                            xtype: 'form',
                                            itemId: 'form_TBS',
                                            trackResetOnLoad: true, // form loadRecord시 초기값을 변경해줌
                                            layout: {
                                                type: 'vbox',
                                                align: 'stretch',
                                            },
                                            items: [
                                                {
                                                    xtype: 'fieldset',
                                                    margin: 0,
                                                    padding: '5 5 5 5',
                                                    style: 'background-color:#fff;',
                                                    items: [
                                                        {
                                                            xtype: 'fieldcontainer',
                                                            fieldLabel: '년도',
                                                            layout: 'hbox',
                                                            margin: '0 0 1 0',
                                                            items: [
                                                                {
                                                                    xtype: 'button',
                                                                    itemId: 'btn_Left_Year1',
                                                                    iconCls: 'x-fa fa-caret-left',
                                                                },
                                                                {
                                                                    xtype: 'datefield',
                                                                    name: 'IYEAR',
                                                                    labelAlign: 'right',
                                                                    labelSeparator: ' ',
                                                                    fieldStyle: 'text-align:center;',
                                                                    format: 'Y',
                                                                    width: 105,
                                                                    value: new Date(),
                                                                    editable: false,
                                                                    readOnly: true,
                                                                    fieldCls: 'textfieldCls',
                                                                },
                                                                {
                                                                    xtype: 'button',
                                                                    itemId: 'btn_Right_Year1',
                                                                    margin: '0 20 0 0',
                                                                    iconCls: 'x-fa fa-caret-right',
                                                                },
                                                                {
                                                                    xtype: 'textfield',
                                                                    name: 'HIST_SEQ',
                                                                    value: 1,
                                                                    hidden: true,
                                                                },
                                                                {
                                                                    xtype: 'textfield',
                                                                    name: 'COL_SEQ',
                                                                    value: 0,
                                                                    hidden: true,
                                                                },
                                                                {
                                                                    xtype: 'textfield',
                                                                    name: 'VIEW_SEQ',
                                                                    value: 0,
                                                                    hidden: true,
                                                                },
                                                                {
                                                                    xtype: 'textfield',
                                                                    name: 'SECTOR_CODE',
                                                                    hidden: true,
                                                                },
                                                                {
                                                                    xtype: 'textfield',
                                                                    name: 'SECTOR_NAME',
                                                                    fieldLabel: '부문',
                                                                    beforeLabelTextTpl: [
                                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                                    ],
                                                                    labelAlign: 'right',
                                                                    margin: '0 20 0 0',
                                                                    labelSeparator: ' ',
                                                                    flex: 1,
                                                                    fieldGubun: '101',
                                                                    fieldTag: 'SECTOR_CODE',
                                                                    editable: false,
                                                                    allowBlank: false,
                                                                    triggers: {
                                                                        search: {
                                                                            cls: 'x-fa fa-search fa-2x',
                                                                            handler: 'onOpenWindow',
                                                                        },
                                                                    },
                                                                },
                                                                {
                                                                    xtype: 'textfield',
                                                                    name: 'COL_NAME',
                                                                    margin: '0 20 0 0',
                                                                    flex: 1,
                                                                    fieldLabel: '항목명',
                                                                    beforeLabelTextTpl: [
                                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                                    ],
                                                                    labelAlign: 'right',
                                                                    labelSeparator: ' ',
                                                                    allowBlank: false,
                                                                },
                                                            ],
                                                        },
                                                        {
                                                            xtype: 'fieldcontainer',
                                                            layout: 'hbox',
                                                            margin: '0 0 1 0',
                                                            items: [
                                                                {
                                                                    xtype: 'textfield',
                                                                    name: 'FREQUENCY_TIME',
                                                                    margin: '0 20 0 0',
                                                                    fieldLabel: '주기(월)',
                                                                    beforeLabelTextTpl: [
                                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                                    ],
                                                                    labelAlign: 'right',
                                                                    labelSeparator: ' ',
                                                                    flex: 1,
                                                                    allowBlank: false,
                                                                },
                                                                {
                                                                    xtype: 'numberfield',
                                                                    name: 'PORTION',
                                                                    margin: '0 20 0 0',
                                                                    fieldLabel: '비율(%)',
                                                                    beforeLabelTextTpl: [
                                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                                    ],
                                                                    fieldStyle: 'text-align:right;',
                                                                    labelAlign: 'right',
                                                                    labelSeparator: ' ',
                                                                    format: '0,000',
                                                                    flex: 1,
                                                                    decimalPrecision: 0,
                                                                    value: 0,
                                                                    minValue: 0,
                                                                    maxValue: 100,

                                                                    hideTrigger: true,
                                                                    keyNavEnabled: false,
                                                                    mouseWheelEnabled: false,
                                                                    enableKeyEvents: true,
                                                                    allowBlank: false,
                                                                },
                                                                {
                                                                    xtype: 'numberfield',
                                                                    name: 'WEIGHTING',
                                                                    margin: '0 20 0 0',
                                                                    fieldLabel: '업무가중치',
                                                                    beforeLabelTextTpl: [
                                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                                    ],
                                                                    fieldStyle: 'text-align:right;',
                                                                    labelAlign: 'right',
                                                                    labelSeparator: ' ',
                                                                    flex: 1,
                                                                    format: '0,000',
                                                                    value: 0,
                                                                    decimalPrecision: 0,

                                                                    hideTrigger: true,
                                                                    keyNavEnabled: false,
                                                                    mouseWheelEnabled: false,
                                                                    enableKeyEvents: true,
                                                                    allowBlank: false,
                                                                },
                                                                {
                                                                    xtype: 'numberfield',
                                                                    name: 'DAY_PER_MONTH',
                                                                    fieldLabel: '업무시간(일/월)',
                                                                    beforeLabelTextTpl: [
                                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                                    ],
                                                                    fieldStyle: 'text-align:right;',
                                                                    labelAlign: 'right',
                                                                    labelSeparator: ' ',
                                                                    flex: 1,
                                                                    format: '0,000',
                                                                    value: 0,
                                                                    decimalPrecision: 0,

                                                                    hideTrigger: true,
                                                                    keyNavEnabled: false,
                                                                    mouseWheelEnabled: false,
                                                                    enableKeyEvents: true,
                                                                    allowBlank: false,
                                                                },
                                                                {
                                                                    xtype: 'checkboxfield',
                                                                    name: 'KPI_FLAG',
                                                                    fieldLabel: 'KPI 관리여부',
                                                                    labelAlign: 'right',
                                                                    labelSeparator: ' ',
                                                                    margin: '0 20 0 0',
                                                                    //                                                            		labelWidth: 140,
                                                                    value: true,
                                                                },
                                                            ],
                                                        },
                                                        {
                                                            xtype: 'fieldcontainer',
                                                            layout: 'hbox',
                                                            margin: 0,
                                                            items: [
                                                                {
                                                                    xtype: 'textfield',
                                                                    name: 'BIGO',
                                                                    flex: 1,
                                                                    fieldLabel: '비고',
                                                                    labelAlign: 'right',
                                                                    labelSeparator: ' ',
                                                                    margin: '0 20 0 0',
                                                                },
                                                            ],
                                                        },
                                                        {
                                                            xtype: 'fieldcontainer',
                                                            layout: 'hbox',
                                                            margin: 0, // 여기도 넣었어
                                                            items: [
                                                                {
                                                                    xtype: 'fieldcontainer',
                                                                    flex: 1,
                                                                    fieldLabel: '<span style="color:#43433E;font-weight:bold;">&nbsp;AS-IS</style>',
                                                                    beforeLabelTextTpl: [
                                                                        '<span style="color:red;font-weight:bold;" data-qtip="Required">*</span>',
                                                                    ],
                                                                    //                                                                    labelStyle: 'background-color:#43433E;',
                                                                    labelAlign: 'top',
                                                                    labelSeparator: ' ',
                                                                    items: [
                                                                        {
                                                                            xtype: 'component',
                                                                            html: '<textarea name="editorHR104_01" id="editorHR104_01"></textarea>',
                                                                            listeners: {
                                                                                // 필요시 render 관련 다시 확인하기
                                                                                // render: function () {
                                                                                //     CKEDITOR.replace('editorHR104_01', {
                                                                                //         height: 250,
                                                                                //         resize_enabled: false,
                                                                                //         allowedContent: true,
                                                                                //         toolbarStartupExpanded: false,
                                                                                //         filebrowserUploadUrl: 'image/upload.jsp?' + 'realUrl=' + imageUpload
                                                                                //     });
                                                                                //     CKEDITOR.on('dialogDefinition', function (ev) {
                                                                                //         var dialogName = ev.data.name;
                                                                                //         var dialogDefinition = ev.data.definition;
                                                                                //         switch (dialogName) {
                                                                                //             case 'image': //Image Properties dialog
                                                                                //                 // dialogDefinition.removeContents('info');
                                                                                //                 dialogDefinition.removeContents('Link');
                                                                                //                 dialogDefinition.removeContents('advanced');
                                                                                //                 break;
                                                                                //         }
                                                                                //     });
                                                                                // }
                                                                            },
                                                                        },
                                                                    ],
                                                                },
                                                                {
                                                                    xtype: 'fieldcontainer',
                                                                    layout: 'center',
                                                                    margin: '0 10 0 10',
                                                                    height: 300,
                                                                    items: [
                                                                        {
                                                                            xtype: 'button',
                                                                            iconCls: 'x-fa fa-arrow-right',
                                                                        },
                                                                    ],
                                                                },
                                                                {
                                                                    xtype: 'fieldcontainer',
                                                                    flex: 1,
                                                                    fieldLabel: '<span style="color:#35BAF6;font-weight:bold;">&nbsp;TO-BE</style>',
                                                                    beforeLabelTextTpl: [
                                                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                                                    ],
                                                                    //                                                                    labelStyle: 'background-color:#35BAF6;',
                                                                    labelAlign: 'top',
                                                                    labelSeparator: ' ',
                                                                    items: [
                                                                        {
                                                                            xtype: 'component',
                                                                            html: '<textarea name="editorHR104_02" id="editorHR104_02"></textarea>',
                                                                            listeners: {
                                                                                // 필요시 render 관련 다시 확인하기
                                                                                // render: function () {
                                                                                //     CKEDITOR.replace('editorHR104_02', {
                                                                                //         height: 250,
                                                                                //         resize_enabled: false,
                                                                                //         allowedContent: true,
                                                                                //         toolbarStartupExpanded: false,
                                                                                //         filebrowserUploadUrl: 'image/upload.jsp?' + 'realUrl=' + imageUpload
                                                                                //     });
                                                                                //     CKEDITOR.on('dialogDefinition', function (ev) {
                                                                                //         var dialogName = ev.data.name;
                                                                                //         var dialogDefinition = ev.data.definition;
                                                                                //         switch (dialogName) {
                                                                                //             case 'image': //Image Properties dialog
                                                                                //                 // dialogDefinition.removeContents('info');
                                                                                //                 dialogDefinition.removeContents('Link');
                                                                                //                 dialogDefinition.removeContents('advanced');
                                                                                //                 break;
                                                                                //         }
                                                                                //     });
                                                                                // }
                                                                            },
                                                                        },
                                                                    ],
                                                                },
                                                            ],
                                                        },
                                                    ],
                                                },
                                            ],
                                        },
                                        {
                                            xtype: 'gridpanel',
                                            title: '직무관리 현황',
                                            itemId: 'grid_03',
                                            flex: 1,
                                            minHeight: 300,
                                            bind: {
                                                store: '{gridStore_03}',
                                            },
                                            viewConfig: {
                                                emptyText: '<center>데이터가 없습니다.</center>',
                                                stripeRows: true,
                                                enableTextSelection: false,
                                                listeners: {
                                                    refresh: function (dataview) {
                                                        Ext.each(dataview.panel.columns, function (column) {
                                                            if (column.autoSizeColumn == true) {
                                                                column.autoSize();
                                                            }
                                                        });
                                                    },
                                                },
                                            },
                                            tbar: [
                                                {
                                                    xtype: 'fieldcontainer',
                                                    fieldLabel: '년도',
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                                                    labelWidth: 30,
                                                    layout: 'hbox',
                                                    items: [
                                                        {
                                                            xtype: 'button',
                                                            itemId: 'btn_Left_Year2',
                                                            iconCls: 'x-fa fa-caret-left',
                                                        },
                                                        {
                                                            xtype: 'datefield',
                                                            itemId: 'df_IYEAR2',
                                                            name: 'IYEAR2',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            fieldStyle: 'text-align:center;',
                                                            format: 'Y',
                                                            width: 105,
                                                            value: new Date(),
                                                            editable: false,
                                                            readOnly: true,
                                                            fieldCls: 'textfieldCls',
                                                        },
                                                        {
                                                            xtype: 'button',
                                                            itemId: 'btn_Right_Year2',
                                                            margin: '0 20 0 0',
                                                            iconCls: 'x-fa fa-caret-right',
                                                        },
                                                    ],
                                                },
                                            ],
                                            columns: [
                                                {
                                                    xtype: 'rownumberer',
                                                },
                                                {
                                                    xtype: 'gridcolumn',

                                                    dataIndex: 'SECTOR_NAME',
                                                    text: '부문',
                                                    width: 200,
                                                    menuDisabled: true,
                                                    sortable: false,
                                                },
                                                {
                                                    xtype: 'gridcolumn',

                                                    width: 200,
                                                    dataIndex: 'COL_NAME',
                                                    text: '항목명',
                                                    menuDisabled: true,
                                                    sortable: false,
                                                },
                                                {
                                                    width: 90,
                                                    dataIndex: 'FREQUENCY_TIME',
                                                    text: '주기(월)',
                                                    menuDisabled: true,
                                                    sortable: false,
                                                },
                                                {
                                                    xtype: 'numbercolumn',

                                                    width: 90,
                                                    align: 'end',
                                                    dataIndex: 'PORTION',
                                                    format: '0,000',
                                                    text: '비율(%)',
                                                    menuDisabled: true,
                                                    sortable: false,
                                                },
                                                {
                                                    xtype: 'numbercolumn',

                                                    align: 'end',
                                                    width: 90,
                                                    dataIndex: 'WEIGHTING',
                                                    format: '0,000',
                                                    text: '업무가중치',
                                                    menuDisabled: true,
                                                    sortable: false,
                                                },
                                                {
                                                    xtype: 'numbercolumn',

                                                    width: 120,
                                                    align: 'end',
                                                    dataIndex: 'DAY_PER_MONTH',
                                                    format: '0,000',
                                                    text: '업무시간(일/월)',
                                                    menuDisabled: true,
                                                    sortable: false,
                                                },
                                                {
                                                    xtype: 'checkcolumn',
                                                    dataIndex: 'KPI_FLAG',
                                                    text: 'KPI<br/>관리여부',

                                                    align: 'center',
                                                    width: 80,
                                                    menuDisabled: true,
                                                    sortable: false,
                                                },
                                                {
                                                    xtype: 'gridcolumn',

                                                    width: 200,
                                                    dataIndex: 'BIGO',
                                                    text: '비고',
                                                    menuDisabled: true,
                                                    sortable: false,
                                                },
                                            ],
                                        },
                                    ],
                                },
                                {
                                    title: '목표카드',
                                },
                                {
                                    title: '성과 피드백',
                                    layout: {
                                        type: 'vbox',
                                        align: 'stretch',
                                    },
                                    flex: 1,
                                    items: [
                                        {
                                            xtype: 'fieldset',
                                            style: 'background-color:#fff;',
                                            scrollable: true,
                                            flex: 1,
                                            items: [
                                                {
                                                    xtype: 'fieldcontainer',
                                                    fieldLabel: '년도',
                                                    labelAlign: 'right',
                                                    labelSeparator: ' ',
                                                    labelWidth: 50,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    flex: 1,
                                                    margin: 5,
                                                    items: [
                                                        {
                                                            xtype: 'button',
                                                            itemId: 'btn_Left_Year4',
                                                            iconCls: 'x-fa fa-caret-left',
                                                        },
                                                        {
                                                            xtype: 'datefield',
                                                            itemId: 'IYEAR4',
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            fieldStyle: 'text-align:center;',
                                                            format: 'Y',
                                                            width: 105,
                                                            value: new Date(),
                                                            editable: false,
                                                            readOnly: true,
                                                            fieldCls: 'textfieldCls',
                                                        },
                                                        {
                                                            xtype: 'button',
                                                            itemId: 'btn_Right_Year4',
                                                            margin: '0 20 0 0',
                                                            iconCls: 'x-fa fa-caret-right',
                                                        },
                                                    ],
                                                },
                                                {
                                                    xtype: 'fieldcontainer',
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    flex: 1,
                                                    items: [
                                                        {
                                                            xtype: 'fieldcontainer',
                                                            layout: {
                                                                type: 'vbox',
                                                                align: 'stretch',
                                                            },
                                                            flex: 1,
                                                            margin: 2,
                                                            items: [
                                                                {
                                                                    xtype: 'fieldcontainer',
                                                                    layout: {
                                                                        type: 'hbox',
                                                                        pack: 'end',
                                                                    },
                                                                    items: [
                                                                        {
                                                                            xtype: 'button',
                                                                            itemId: 'btn_ModeChange01',
                                                                            text: '에디터모드전환',
                                                                            enableToggle: true,
                                                                            margin: '0 5 0 0',
                                                                        },
                                                                        {
                                                                            xtype: 'button',
                                                                            itemId: 'btn_ContentReg',
                                                                            text: '저장',
                                                                            disabled: true,
                                                                        },
                                                                    ],
                                                                },
                                                                {
                                                                    xtype: 'fieldcontainer',
                                                                    flex: 1,
                                                                    minHeight: 500,
                                                                    fieldLabel: '<span style="color:#43433E;font-weight:bold;">&nbsp;성과자료</style>',
                                                                    labelAlign: 'top',
                                                                    labelSeparator: ' ',
                                                                    items: [
                                                                        {
                                                                            xtype: 'panel',
                                                                            itemId: 'viewMode_01',
                                                                            border: true,
                                                                            style: {
                                                                                borderColor: 'lightgrey',
                                                                                borderStyle: 'solid',
                                                                            },
                                                                            height: 450,
                                                                        },
                                                                        {
                                                                            xtype: 'panel',
                                                                            itemId: 'editMode_01',
                                                                            html: '<textarea name="editorHR104_03" id="editorHR104_03"></textarea>',
                                                                            hidden: true,
                                                                            listeners: {
                                                                                // 필요시 render 관련 다시 확인하기
                                                                                // afterrender: function () {
                                                                                //     CKEDITOR.replace('editorHR104_03', {
                                                                                //         height: 400,
                                                                                //         resize_enabled: false,
                                                                                //         allowedContent: true,
                                                                                //         toolbarStartupExpanded: false,
                                                                                //         filebrowserUploadUrl: 'image/upload.jsp?' + 'realUrl=' + imageUpload
                                                                                //     });
                                                                                //     CKEDITOR.on('dialogDefinition', function (ev) {
                                                                                //         var dialogName = ev.data.name;
                                                                                //         var dialogDefinition = ev.data.definition;
                                                                                //         switch (dialogName) {
                                                                                //             case 'image': //Image Properties dialog
                                                                                //                 // dialogDefinition.removeContents('info');
                                                                                //                 dialogDefinition.removeContents('Link');
                                                                                //                 dialogDefinition.removeContents('advanced');
                                                                                //                 break;
                                                                                //         }
                                                                                //     });
                                                                                // }
                                                                            },
                                                                        },
                                                                    ],
                                                                },
                                                            ],
                                                        },
                                                        {
                                                            xtype: 'fieldcontainer',
                                                            layout: {
                                                                type: 'vbox',
                                                                align: 'stretch',
                                                            },
                                                            flex: 1,
                                                            margin: 2,
                                                            items: [
                                                                {
                                                                    xtype: 'fieldcontainer',
                                                                    layout: {
                                                                        type: 'hbox',
                                                                        pack: 'end',
                                                                    },
                                                                    items: [
                                                                        {
                                                                            xtype: 'button',
                                                                            itemId: 'btn_ModeChange02',
                                                                            text: '에디터모드전환',
                                                                            enableToggle: true,
                                                                            margin: '0 5 0 0',
                                                                        },
                                                                        {
                                                                            xtype: 'button',
                                                                            itemId: 'btn_FeedbackReg',
                                                                            text: '저장',
                                                                            disabled: true,
                                                                        },
                                                                    ],
                                                                },
                                                                {
                                                                    xtype: 'fieldcontainer',
                                                                    flex: 1,
                                                                    fieldLabel: '<span style="color:#43433E;font-weight:bold;">&nbsp;피드백 의견</style>',
                                                                    labelAlign: 'top',
                                                                    labelSeparator: ' ',
                                                                    minHeight: 500,
                                                                    items: [
                                                                        {
                                                                            xtype: 'panel',
                                                                            itemId: 'viewMode_02',
                                                                            border: true,
                                                                            style: {
                                                                                borderColor: 'lightgrey',
                                                                                borderStyle: 'solid',
                                                                            },
                                                                            height: 450,
                                                                        },
                                                                        {
                                                                            xtype: 'panel',
                                                                            itemId: 'editMode_02',
                                                                            hidden: true,
                                                                            html: '<textarea name="editorHR104_04" id="editorHR104_04"></textarea>',
                                                                            listeners: {
                                                                                // 필요시 render 관련 다시 확인하기
                                                                                // afterrender: function () {
                                                                                //     CKEDITOR.replace('editorHR104_04', {
                                                                                //         height: 400,
                                                                                //         resize_enabled: false,
                                                                                //         allowedContent: true,
                                                                                //         toolbarStartupExpanded: false,
                                                                                //         filebrowserUploadUrl: 'image/upload.jsp?' + 'realUrl=' + imageUpload
                                                                                //     });
                                                                                //     CKEDITOR.on('dialogDefinition', function (ev) {
                                                                                //         var dialogName = ev.data.name;
                                                                                //         var dialogDefinition = ev.data.definition;
                                                                                //         switch (dialogName) {
                                                                                //             case 'image': //Image Properties dialog
                                                                                //                 // dialogDefinition.removeContents('info');
                                                                                //                 dialogDefinition.removeContents('Link');
                                                                                //                 dialogDefinition.removeContents('advanced');
                                                                                //                 break;
                                                                                //         }
                                                                                //     });
                                                                                // }
                                                                            },
                                                                        },
                                                                    ],
                                                                },
                                                                {
                                                                    xtype: 'checkboxfield',
                                                                    itemId: 'chk_AlarmFlag',
                                                                    boxLabel: '피드백 발생 알림',
                                                                },
                                                            ],
                                                        },
                                                    ],
                                                },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    title: '교육',
                    itemId: 'tab04',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    // hidden: true,
                    items: [
                        {
                            xtype: 'treepanel',
                            itemId: 'grid_Matrix',
                            title: '교육 마스터',
                            region: 'center',
                            flex: 1,
                            minHeight: 500,
                            rootVisible: false,
                            rowLines: true,
                            columnLines: true,
                            useArrows: true,
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: false,
                                toggleOnDblClick: false,
                                loadMask: false,
                            },
                            tbar: [
                                {
                                    xtype: 'fieldcontainer',
                                    layout: 'hbox',
                                    items: [
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_Left_Year3',
                                            iconCls: 'x-fa fa-caret-left',
                                        },
                                        {
                                            xtype: 'datefield',
                                            itemId: 'df_IYEAR',
                                            labelAlign: 'right',
                                            labelSeparator: ' ',
                                            fieldStyle: 'text-align:center;',
                                            format: 'Y',
                                            width: 105,
                                            value: new Date(),
                                            editable: false,
                                            readOnly: true,
                                            fieldCls: 'textfieldCls',
                                        },
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_Right_Year3',
                                            iconCls: 'x-fa fa-caret-right',
                                        },
                                    ],
                                },
                            ],
                            columns: [],
                        },
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_05',
                            title: '교육이수 실적 현황',
                            flex: 1,
                            bind: {
                                store: '{gridStore_05}',
                            },
                            tbar: [
                                {
                                    xtype: 'fieldcontainer',
                                    layout: 'hbox',
                                    items: [
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_Left_Year1',
                                            iconCls: 'x-fa fa-caret-left',
                                        },
                                        {
                                            xtype: 'datefield',
                                            itemId: 'grid05_df_IYEAR',
                                            labelAlign: 'right',
                                            labelSeparator: ' ',
                                            fieldStyle: 'text-align:center;',
                                            format: 'Y',
                                            width: 105,
                                            value: new Date(),
                                            editable: false,
                                            readOnly: true,
                                            fieldCls: 'textfieldCls',
                                        },
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_Right_Year1',
                                            margin: '0 20 0 0',
                                            iconCls: 'x-fa fa-caret-right',
                                        },
                                        {
                                            xtype: 'button',
                                            itemId: 'btnAdd_grid05',
                                            margin: '0 2 0 0',
                                            ui: 'btnCls_other2',
                                            text: '실적추가',
                                        },
                                        {
                                            xtype: 'button',
                                            itemId: 'btnDelete_grid05',
                                            ui: 'btnCls_other2',
                                            text: '실적삭제',
                                        },
                                    ],
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    align: 'center',
                                    width: 40,
                                    menuDisabled: true,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'EDU_GRADE_NAME',
                                    text: '교육직급',
                                    menuDisabled: true,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'IYEAR',
                                    text: '적용년도',
                                    menuDisabled: true,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'EDU_CATA_NAME1',
                                    text: '분야',
                                    width: 100,
                                    menuDisabled: true,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'EDU_CATA_NAME2',
                                    text: '부문',
                                    width: 100,
                                    menuDisabled: true,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'EDU_CATA_NAME3',
                                    text: '직무',
                                    width: 100,
                                    menuDisabled: true,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'EDU_NAME',
                                    text: '교육명',
                                    width: 150,
                                    menuDisabled: true,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'DONE_EDU_DATE',
                                    text: '교육일자',
                                    align: 'center',
                                    width: 200,
                                    menuDisabled: true,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'DONE_EDU_NAME',
                                    text: '이수 교육명',
                                    width: 200,
                                    menuDisabled: true,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'DONE_EDU_HOST',
                                    text: '교육주관',
                                    menuDisabled: true,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'DONE_EDU_HOUR',
                                    text: '교육기간',
                                    menuDisabled: true,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'DONE_EDU_LECTURER',
                                    text: '교육강사',
                                    menuDisabled: true,
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'DONE_EDU_HOUR_CNT',
                                    text: '총교육시간(H)',

                                    align: 'end',
                                    format: '0,000.0',
                                    width: 150,
                                    menuDisabled: true,
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'DONE_EDU_COST',
                                    text: '교육비용',

                                    align: 'end',
                                    format: '0,000',
                                    menuDisabled: true,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'DONE_EDU_PLACE',
                                    text: '교육장소',
                                    menuDisabled: true,
                                },
                            ],
                        },
                    ],
                },
                {
                    flex: 1,
                    title: '스케쥴',
                    hidden: true,
                },
                {
                    flex: 1,
                    title: '지출',
                    hidden: true,
                },
                {
                    title: '면담·인터뷰',
                    itemId: 'tab03',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    hidden: true,
                    items: [
                        {
                            xtype: 'gridpanel',
                            flex: 1,
                            columns: [
                                {
                                    xtype: 'rownumberer',

                                    width: 40,
                                    align: 'center',
                                },
                                {
                                    xtype: 'gridcolumn',

                                    width: 200,
                                    dataIndex: 'string',
                                    text: '면담일',
                                },
                                {
                                    xtype: 'gridcolumn',

                                    width: 200,
                                    dataIndex: 'string',
                                    text: '피면담자',
                                },
                                {
                                    xtype: 'gridcolumn',

                                    align: 'end',
                                    dataIndex: 'string',
                                    text: '면담분류',
                                },
                                {
                                    xtype: 'gridcolumn',

                                    width: 150,
                                    dataIndex: 'string',
                                    text: '면담내용',
                                },
                                {
                                    xtype: 'gridcolumn',

                                    dataIndex: 'string',
                                    text: '처리자',
                                },
                                {
                                    xtype: 'datecolumn',

                                    align: 'center',
                                    dataIndex: 'string',
                                    text: '처리일시',
                                },
                            ],
                            dockedItems: [
                                {
                                    xtype: 'toolbar',
                                    dock: 'top',
                                    padding: 0,
                                    layout: {
                                        type: 'hbox',
                                        padding: '10 0',
                                    },
                                    items: [
                                        {
                                            xtype: 'label',
                                            html: '<font color="red">※ 면담실적 등록된 내역이 조회됩니다.</font>',
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                //////////////////////////////// hidden된 tab end/////////////////////////////////////

                {
                    flex: 1,
                    title: '인사기본/명령정보',
                    itemId: 'tab00',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_01',
                            flex: 1.5,
                            bind: {
                                store: '{gridStore_01}',
                            },
                            selModel: 'cellmodel',
                            columnLines: true,
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                overItemCls: 'row-over-color-none',
                                getRowClass: function (record) {
                                    return 'boldText2';
                                },
                            },
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                            ],
                            tbar: [
                                '->',
                                {
                                    xtype: 'button',
                                    itemId: 'btn_UserInfo',
                                    text: '개인정보 변경요청',
                                    ui: 'btnCls_other2',
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btn_UserInfoConfirm',
                                    text: '개인정보 변경승인',
                                    ui: 'btnCls_other2',
                                    hidden: true,
                                },
                                {
                                    xtype: 'displayfield',
                                    itemId: 'df_Info',
                                    value: '<span style="color:red;">아래 인사기본정보에 변경된 사항을 확인하세요.</span>',
                                    margin: '0 0 -8 0',
                                    hidden: true,
                                },
                            ],
                            columns: [
                                {
                                    text: '상태',
                                    width: 100,
                                    align: 'center',
                                    dataIndex: 'REQ_FLAG',
                                    renderer: function (value) {
                                        if (value == '1') {
                                            value = '변경요청중';
                                        } else if (value == '2') {
                                            value = '변경완료';
                                        } else {
                                            value = '변경완료';
                                        }
                                        return value;
                                    },
                                },
                                {
                                    text: '부서',
                                    width: 120,
                                    align: 'center',
                                    dataIndex: 'DEPARTMENT_NAME',
                                },
                                {
                                    text: '사원번호',
                                    width: 70,
                                    align: 'center',
                                    dataIndex: 'EMPLOYEE_NO',
                                },
                                {
                                    text: '이름',
                                    width: 70,
                                    dataIndex: 'BASE_NAME',
                                },
                                {
                                    text: '영문이름',
                                    width: 100,
                                    dataIndex: 'ENGLISH_NAME',
                                },
                                {
                                    text: '닉네임',
                                    width: 100,
                                    dataIndex: 'NICK_NAME',
                                },
                                {
                                    text: '직위',
                                    width: 80,
                                    align: 'center',
                                    dataIndex: 'LEVEL_NAME',
                                },
                                {
                                    text: '성별',
                                    width: 80,
                                    align: 'center',
                                    dataIndex: 'SEX_FLAG',
                                    renderer: 'onrenderer_storeCombo_01',
                                    exportRenderer: true,
                                },
                                {
                                    xtype: 'datecolumn',
                                    text: '입사일자',
                                    width: 100,
                                    dataIndex: 'JOIN_DATE',
                                    cls: 'editColumnCls',
                                    exportRenderer: true,
                                },
                                {
                                    xtype: 'datecolumn',
                                    text: '퇴사일자',
                                    width: 100,
                                    dataIndex: 'RETIRE_DATE',
                                    cls: 'editColumnCls',
                                    exportRenderer: true,
                                },
                                {
                                    text: '주민등록번호',
                                    width: 120,
                                    align: 'center',
                                    dataIndex: 'IDENTIFICATION_NO',
                                    renderer: function (value) {
                                        value = value + '';
                                        if (Ext.util.Format.trim(value) != '') {
                                            value = value.substring(0, 6) + '-' + value.substring(6, 13);
                                        }
                                        return value;
                                    },
                                },
                                {
                                    xtype: 'datecolumn',
                                    text: '생일',
                                    minWidth: 80,
                                    dataIndex: 'BIRTH_DATE',
                                    cls: 'editColumnCls',
                                    exportRenderer: true,
                                    editor: {
                                        xtype: 'datefield',
                                    },
                                },
                                {
                                    xtype: 'gridcolumn',
                                    text: '양력<br/>/음력',
                                    minWidth: 60,
                                    align: 'center',
                                    dataIndex: 'BIRTH_LUNAR_GBN',
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_ID',
                                        allowBlank: false,
                                        editable: false,
                                        bind: {
                                            store: '{storeCOMBO_07}',
                                        },
                                    },
                                    renderer: 'onrenderer_storeCombo_07',
                                },
                                {
                                    text: '핸드폰',
                                    width: 100,
                                    align: 'center',
                                    dataIndex: 'HANDPHONE_NO',
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'textfield',
                                        maxLength: 20,
                                    },
                                    renderer: function (value, meta, record) {
                                        if (record.get('HANDPHONE_NO_FLAG') == '1') {
                                            meta.tdStyle = 'border:1px solid red;';
                                        }
                                        return value;
                                    },
                                },
                                {
                                    text: '자택전화',
                                    width: 100,
                                    align: 'center',
                                    dataIndex: 'TELEPHONE_NO',
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'textfield',
                                        maxLength: 20,
                                    },
                                    renderer: function (value, meta, record) {
                                        if (record.get('TELEPHONE_NO_FLAG') == '1') {
                                            meta.tdStyle = 'border:1px solid red;';
                                        }
                                        return value;
                                    },
                                },
                                {
                                    text: '우편번호',
                                    width: 100,
                                    align: 'center',
                                    dataIndex: 'ZIP_CODE',
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'textfield',
                                        name: 'tf_ZipCode',
                                        itemId: 'tf_ZipCode',
                                        editable: false,
                                        triggers: {
                                            search: {
                                                cls: 'x-form-search-trigger',
                                                handler: 'onOpenWindow',
                                            },
                                        },
                                    },
                                    renderer: function (value, meta, record) {
                                        if (record.get('ZIP_CODE_FLAG') == '1') {
                                            meta.tdStyle = 'border:1px solid red;';
                                        }
                                        return value;
                                    },
                                },
                                {
                                    text: '주소',
                                    width: 400,
                                    dataIndex: 'ADDRESS',
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'textfield',
                                        maxLength: 200,
                                    },
                                    renderer: function (value, meta, record) {
                                        if (record.get('ADDRESS_FLAG') == '1') {
                                            meta.tdStyle = 'border:1px solid red;';
                                        }
                                        return value;
                                    },
                                },
                                {
                                    text: '개인이메일',
                                    width: 150,
                                    dataIndex: 'E_MAIL',
                                    editor: {
                                        xtype: 'textfield',
                                        // vtype: 'email',
                                    },
                                    renderer: function (value, meta, record) {
                                        if (record.get('E_MAIL_FLAG') == '1') {
                                            meta.tdStyle = 'border:1px solid red;';
                                        }
                                        return value;
                                    },
                                },
                                {
                                    text: '급여지급군',
                                    width: 100,
                                    align: 'center',
                                    dataIndex: 'PAY_GROUP_CODE',
                                    renderer: 'onRenderer_storePayGroup',
                                    exportRenderer: true,
                                },
                                {
                                    text: '급여형태설정',
                                    width: 150,
                                    align: 'center',
                                    dataIndex: 'PAY_TYPE_CODE',
                                    renderer: 'onRenderer_storePayType',
                                    exportRenderer: true,
                                },
                                {
                                    xtype: 'checkcolumn',
                                    text: '실사용자<br>구분',
                                    width: 70,
                                    align: 'center',
                                    dataIndex: 'REAL_USER_GBN',
                                },
                                {
                                    xtype: 'checkcolumn',
                                    text: '메신저<br>사용',
                                    width: 70,
                                    align: 'center',
                                    dataIndex: 'MESSENGER_FLAG',
                                },
                                {
                                    xtype: 'checkcolumn',
                                    text: '고용보험<br>적용여부',
                                    width: 80,
                                    align: 'center',
                                    dataIndex: 'EMPMNTINS_YN',
                                },
                            ],
                        },
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_02',
                            flex: 2,
                            minHeight: 200,
                            bind: {
                                store: '{gridStore_02}',
                            },
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: false,
                                listeners: {
                                    refresh: function (dataview) {
                                        Ext.each(dataview.panel.columns, function (column) {
                                            if (column.autoSizeColumn == true) {
                                                column.autoSize();
                                            }
                                        });
                                    },
                                },
                            },
                            tbar: [
                                {
                                    xtype: 'label',
                                    html: '<font color="red"> ※ 인사명령 등록된 내역이 조회됩니다.</font>',
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                },
                                {
                                    xtype: 'datecolumn',
                                    dataIndex: 'RCD_DATE',
                                    text: '명령일',
                                },
                                {
                                    width: 150,
                                    dataIndex: 'RCD_NAME',
                                    text: '명령항목',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    width: 200,
                                    dataIndex: 'PRE_ITEM_NAME',
                                    text: '명령前',
                                },
                                {
                                    width: 200,
                                    dataIndex: 'POS_ITEM_NAME',
                                    text: '명령後',
                                },
                                {
                                    align: 'cetner',
                                    dataIndex: 'REG_MAN_NAME',
                                    text: '처리자',
                                },
                                {
                                    xtype: 'datecolumn',
                                    width: 120,
                                    dataIndex: 'OPTIME',
                                    format: 'Y-m-d H:i',
                                    text: '처리일시',
                                },
                            ],
                        },
                    ],
                },
                // hidden된 tab  start
                {
                    title: '명령/목표카드',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    hidden: true,
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_02',
                            flex: 1,
                            maxHeight: 200,
                            margin: '0 0 10 0',
                            padding: '10 0 0 0',
                            title: '인사명령',
                            bind: {
                                store: '{gridStore_02}',
                            },
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: false,
                                listeners: {
                                    refresh: function (dataview) {
                                        Ext.each(dataview.panel.columns, function (column) {
                                            if (column.autoSizeColumn == true) {
                                                column.autoSize();
                                            }
                                        });
                                    },
                                },
                            },
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    style: 'text-align:center;',
                                },
                                {
                                    xtype: 'datecolumn',

                                    align: 'center',
                                    dataIndex: 'RCD_DATE',
                                    format: 'Y-m-d',
                                    text: '명령일',
                                    menuDisabled: true,
                                    sortable: false,
                                },
                                {
                                    xtype: 'gridcolumn',

                                    width: 150,
                                    dataIndex: 'RCD_NAME',
                                    text: '명령항목',
                                    menuDisabled: true,
                                    sortable: false,
                                    autoSizeColumn: true,
                                },
                                {
                                    xtype: 'gridcolumn',

                                    width: 200,
                                    dataIndex: 'PRE_ITEM_NAME',
                                    text: '명령前',
                                    menuDisabled: true,
                                    sortable: false,
                                    autoSizeColumn: true,
                                },
                                {
                                    xtype: 'gridcolumn',

                                    width: 200,
                                    dataIndex: 'POS_ITEM_NAME',
                                    text: '명령後',
                                    menuDisabled: true,
                                    sortable: false,
                                    autoSizeColumn: true,
                                },
                                {
                                    xtype: 'gridcolumn',

                                    align: 'cetner',
                                    dataIndex: 'REG_MAN_NAME',
                                    text: '처리자',
                                    menuDisabled: true,
                                    sortable: false,
                                    autoSizeColumn: true,
                                },
                                {
                                    xtype: 'datecolumn',
                                    width: 120,

                                    align: 'center',
                                    dataIndex: 'OPTIME',
                                    format: 'Y-m-d H:i',
                                    text: '처리일시',
                                    menuDisabled: true,
                                    sortable: false,
                                },
                            ],
                            dockedItems: [
                                {
                                    xtype: 'toolbar',
                                    dock: 'top',
                                    padding: 0,
                                    layout: {
                                        type: 'hbox',
                                        padding: '10 0',
                                    },
                                    items: [
                                        {
                                            xtype: 'label',
                                            html: '<font color="red">※ 인사명령 등록된 내역이 조회됩니다.</font>',
                                        },
                                    ],
                                },
                            ],
                        },
                        {
                            xtype: 'gridpanel',
                            flex: 3,
                            padding: '10 0 0 0',
                            title: '목표카드',
                            columns: [
                                {
                                    xtype: 'numbercolumn',

                                    align: 'center',
                                    dataIndex: 'string',
                                    text: '년도',
                                },
                                {
                                    xtype: 'rownumberer',

                                    width: 40,
                                    align: 'center',
                                    dataIndex: 'string',
                                    text: 'No',
                                },
                                {
                                    xtype: 'gridcolumn',

                                    width: 200,
                                    dataIndex: 'string',
                                    text: '항목',
                                },
                                {
                                    xtype: 'gridcolumn',

                                    width: 200,
                                    dataIndex: 'string',
                                    text: '세부항목',
                                },
                                {
                                    xtype: 'gridcolumn',

                                    align: 'end',
                                    dataIndex: 'string',
                                    text: '가중치',
                                },
                                {
                                    xtype: 'gridcolumn',

                                    width: 150,
                                    dataIndex: 'string',
                                    text: '실적평가',
                                },
                                {
                                    xtype: 'numbercolumn',

                                    width: 70,
                                    align: 'end',
                                    dataIndex: 'string',
                                    text: '평가점수',
                                },
                                {
                                    xtype: 'gridcolumn',

                                    dataIndex: 'string',
                                    text: '처리자',
                                },
                                {
                                    xtype: 'datecolumn',

                                    align: 'center',
                                    dataIndex: 'string',
                                    text: '처리일시',
                                },
                            ],
                            dockedItems: [
                                {
                                    xtype: 'toolbar',
                                    dock: 'top',
                                    padding: 0,
                                    layout: {
                                        type: 'hbox',
                                        padding: '10 0',
                                    },
                                    items: [
                                        {
                                            xtype: 'fieldset',
                                            flex: 1,
                                            margin: 0,
                                            collapsible: true,
                                            title: '',
                                            layout: {
                                                type: 'vbox',
                                                align: 'stretch',
                                            },
                                            items: [
                                                {
                                                    xtype: 'fieldcontainer',
                                                    flex: 1,
                                                    margin: '0 0 1 0',
                                                    fieldLabel: 'Label',
                                                    hideLabel: true,
                                                    layout: {
                                                        type: 'hbox',
                                                        align: 'stretch',
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'button',
                                                            margin: 0,
                                                            padding: '0 5',
                                                            style: 'font-size:16px;',
                                                            iconCls: 'fa fa-caret-left',
                                                        },
                                                        {
                                                            xtype: 'textfield',
                                                            width: 80,
                                                            labelAlign: 'right',
                                                            labelSeparator: ' ',
                                                            labelWidth: 60,
                                                        },
                                                        {
                                                            xtype: 'button',
                                                            margin: '0 10 0 0',
                                                            padding: '0 5',
                                                            style: 'font-size:16px;',
                                                            iconCls: 'fa fa-caret-right',
                                                        },
                                                        {
                                                            xtype: 'label',
                                                            html: '<font color="red">※ 개인목표카드 등록된 내역이 조회됩니다.</font>',
                                                            padding: '5 0 0 0',
                                                        },
                                                    ],
                                                },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                // hidden된 tab end //
                {
                    title: '경력/병역/여권',
                    itemId: 'tab05',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_06',
                            title: '경력사항',
                            flex: 1,
                            bind: {
                                store: '{gridStore_06}',
                            },
                            selModel: 'cellmodel',
                            columnLines: true,
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                overItemCls: 'row-over-color-none',
                            },
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                            ],
                            tools: [
                                {
                                    xtype: 'button',
                                    itemId: 'btnAdd_grid06',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행추가',
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btnDelete_grid06',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행삭제',
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'DELETE_FLAG',
                                    text: '삭제',
                                    listeners: {
                                        beforecheckchange: function (column, rowIndex, checked, record) {
                                            var grid = column.up('grid');
                                            var store = grid.getStore();
                                            if (!record.get('CRRCPN') || record.get('CRRCPN') == '') {
                                                store.remove(record);
                                            }
                                        },
                                    },
                                },
                                {
                                    xtype: 'datecolumn',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>입사일자",
                                    width: 100,
                                    dataIndex: 'CRRETYMD',
                                    editor: {
                                        xtype: 'datefield',
                                        format: 'Ymd',
                                        allowBlank: false,
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    xtype: 'datecolumn',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>퇴사일자",
                                    width: 100,
                                    dataIndex: 'ERRRTYMD',
                                    editor: {
                                        xtype: 'datefield',
                                        format: 'Ymd',
                                        allowBlank: false,
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>직책명",
                                    width: 100,
                                    dataIndex: 'CRRJCKN',
                                    editor: {
                                        xtype: 'textfield',
                                        allowBlank: false,
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>회사명",
                                    width: 150,
                                    dataIndex: 'CRRCPN',
                                    editor: {
                                        xtype: 'textfield',
                                        allowBlank: false,
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>담당업무",
                                    width: 150,
                                    dataIndex: 'CRRJOB',
                                    editor: {
                                        xtype: 'textfield',
                                        allowBlank: false,
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    text: '비고',
                                    flex: 1,
                                    dataIndex: 'CRRMK',
                                    editor: {
                                        xtype: 'textfield',
                                    },
                                    cls: 'editColumnCls',
                                },
                            ],
                        },
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_10',
                            id: 'gridWHR104_VW_grid10',
                            title: '병역',
                            flex: 1,
                            bind: {
                                store: '{gridStore_10}',
                            },
                            selModel: 'cellmodel',
                            columnLines: true,
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                overItemCls: 'row-over-color-none',
                            },
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                            ],
                            tools: [
                                {
                                    xtype: 'button',
                                    itemId: 'btnAdd_grid10',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행추가',
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btnDelete_grid10',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행삭제',
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'DELETE_FLAG',
                                    text: '삭제',
                                    listeners: {
                                        beforecheckchange: function (column, rowIndex, checked, record) {
                                            var grid = column.up('grid');
                                            var store = grid.getStore();
                                            if (!record.get('MTSSBN') || record.get('MTSSBN') == '') {
                                                store.remove(record);
                                            }
                                        },
                                    },
                                },
                                {
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>병역구분",
                                    width: 100,
                                    align: 'center',
                                    dataIndex: 'MTSSERVICE',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_ID',
                                        editable: false,
                                        bind: {
                                            store: '{storeCOMBO_06}',
                                        },
                                    },
                                    renderer: 'onrenderer_storeCombo_06',
                                    cls: 'editColumnCls',
                                },
                                {
                                    text: '군별',
                                    width: 100,
                                    align: 'center',
                                    dataIndex: 'MTSARMY',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_ID',
                                        editable: false,
                                        bind: {
                                            store: '{storeArmy}',
                                        },
                                    },
                                    renderer: 'onrenderer_Army',
                                    cls: 'editColumnCls',
                                },
                                {
                                    text: '병과',
                                    width: 100,
                                    align: 'center',
                                    dataIndex: 'MTSARM',
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_ID',
                                        editable: false,
                                        bind: {
                                            store: '{storeArmy2}',
                                        },
                                    },
                                    renderer: 'onrenderer_Army2',
                                    cls: 'editColumnCls',
                                },
                                {
                                    text: '계급',
                                    width: 100,
                                    align: 'center',
                                    dataIndex: 'MTSRANK',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_ID',
                                        allowBlank: false,
                                        editable: false,
                                        bind: {
                                            store: '{storeRank}',
                                        },
                                    },
                                    cls: 'editColumnCls',
                                    renderer: 'onrenderer_Rank',
                                },
                                {
                                    text: '군번',
                                    width: 120,
                                    align: 'center',
                                    dataIndex: 'MTSNO',
                                    editor: {
                                        xtype: 'textfield',
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    text: '제대구분',
                                    width: 100,
                                    align: 'center',
                                    dataIndex: 'MTSGBN',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_ID',
                                        allowBlank: false,
                                        editable: false,
                                        bind: {
                                            store: '{storeUMB_CRD_TYP}',
                                        },
                                    },
                                    cls: 'editColumnCls',
                                    renderer: 'onrenderer_UMB_CRD_TYP',
                                },
                                {
                                    xtype: 'datecolumn',
                                    text: '입대일자',
                                    width: 110,
                                    dataIndex: 'MTSSYMD',
                                    editor: {
                                        xtype: 'datefield',
                                        enableKeyEvents: true,
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    xtype: 'datecolumn',
                                    text: '전역일자',
                                    width: 110,
                                    dataIndex: 'MTSEYMD',
                                    editor: {
                                        xtype: 'datefield',
                                        enableKeyEvents: true,
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    text: '비고',
                                    flex: 1,
                                    dataIndex: 'BIGO',
                                    editor: {
                                        xtype: 'textfield',
                                    },
                                    cls: 'editColumnCls',
                                },
                            ],
                        },
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_07',
                            id: 'gridWHR104_VW_grid07',
                            title: '여권/비자',
                            flex: 1,
                            bind: {
                                store: '{gridStore_07}',
                            },
                            selModel: 'cellmodel',
                            columnLines: true,
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                overItemCls: 'row-over-color-none',
                            },
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                            ],
                            tools: [
                                {
                                    xtype: 'button',
                                    itemId: 'btnAdd_grid07',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행추가',
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btnDelete_grid07',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행삭제',
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'DELETE_FLAG',
                                    text: '삭제',
                                    listeners: {
                                        beforecheckchange: function (column, rowIndex, checked, record) {
                                            var grid = column.up('grid');
                                            var store = grid.getStore();
                                            if (!record.get('EMPLOYEE_NO') || record.get('EMPLOYEE_NO') == '') {
                                                store.remove(record);
                                            }
                                        },
                                    },
                                },
                                {
                                    xtype: 'checkcolumn',
                                    text: '사용',
                                    width: 50,
                                    dataIndex: 'USE_FLAG',
                                },
                                {
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>구분",
                                    width: 100,
                                    align: 'center',
                                    dataIndex: 'PASSGBN',
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_ID',
                                        allowBlank: false,
                                        editable: false,
                                        bind: {
                                            store: '{storePASSPORT}',
                                        },
                                    },
                                    renderer: 'onrenderer_PassPort',
                                },
                                {
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>발급번호",
                                    width: 100,
                                    dataIndex: 'ISSUE_NO',
                                    editor: {
                                        xtype: 'textfield',
                                        allowBlank: false,
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    xtype: 'datecolumn',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>발급일자",
                                    width: 100,
                                    dataIndex: 'ISSUE_DATE',
                                    editor: {
                                        xtype: 'datefield',
                                        enableKeyEvents: true,
                                        allowBlank: false,
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    xtype: 'datecolumn',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>만기일자",
                                    width: 100,
                                    dataIndex: 'EXP_DATE',
                                    editor: {
                                        xtype: 'datefield',
                                        enableKeyEvents: true,
                                        allowBlank: false,
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    text: '비자종류',
                                    width: 80,
                                    align: 'center',
                                    dataIndex: 'VISA_TYPE',
                                    editor: {
                                        xtype: 'textfield',
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    text: '비자체류일',
                                    width: 100,
                                    align: 'end',
                                    dataIndex: 'MAX_STAY',
                                    editor: {
                                        xtype: 'textfield',
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    xtype: 'numbercolumn',
                                    text: '금액',
                                    width: 80,
                                    dataIndex: 'ISSUE_COST',
                                    editor: {
                                        xtype: 'numberfield',
                                    },
                                    renderer: function (value, meta) {
                                        return Number(value).toLocaleString('en');
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    text: '비고',
                                    flex: 1,
                                    dataIndex: 'PASSREFE',
                                    editor: {
                                        xtype: 'textfield',
                                    },
                                    cls: 'editColumnCls',
                                },
                                //
                                {
                                    text: '첨부파일(사본)',
                                    hidden: true,
                                    width: 120,
                                    dataIndex: 'DOCU_NAME',
                                    editor: {
                                        xtype: 'textfield',
                                        itemId: 'tf_DOCU_CODE',
                                        name: 'DOCU_NAME',
                                        editable: false,
                                        triggers: {
                                            search: {
                                                cls: 'x-form-search-trigger',
                                                handler: 'onFileUpload', //onUpload_File
                                            },
                                        },
                                        bind: {
                                            hidden: '{HIDDEN_FLAG}',
                                        },
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    xtype: 'actioncolumn',
                                    text: '다운로드/삭제',
                                    hidden: true,
                                    width: 150,
                                    align: 'center',
                                    cls: 'editColumnCls',
                                    items: [
                                        {
                                            iconCls: 'x-fa fa-cloud-upload',
                                            tooltip: '파일등록',
                                            style: 'margin:0 5px 0 0;',
                                            hidden: true,
                                            handler: 'onFileUpload',
                                        },
                                        {
                                            iconCls: 'x-fas fa-arrow-circle-down',
                                            tooltip: '다운로드',
                                            margin: '0 5 0 0',
                                            hidden: true,
                                            handler: 'onFileDownload',
                                        },
                                        {
                                            iconCls: 'x-fa fa-times',
                                            tooltip: '파일삭제',
                                            hidden: true,
                                            handler: 'onFileDelete',
                                        },
                                    ],
                                },
                                {
                                    xtype: 'form',
                                    itemId: 'formFile',
                                    //itemId: 'form',
                                    hidden: true,
                                    items: [
                                        {
                                            xtype: 'filefield',
                                            name: 'uploadFile',
                                            itemId: 'uploadFile',
                                            reference: 'ff_01', // 주석
                                            buttonText: replaceLocale('파일선택'),
                                            width: 70,
                                            buttonOnly: true,
                                            hideLabel: true,
                                            hidden: true,
                                            listeners: {
                                                change: 'uploadChange', //uploadChange
                                            },
                                        },
                                    ],
                                },
                                //
                            ],
                        },
                    ],
                },
                {
                    xtype: 'panel',
                    itemId: 'tab06',
                    title: '학력·연수/자격·면허/외국어',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_08',
                            id: 'gridWHR104_VW_grid08',
                            title: '학력·연수',
                            flex: 1,
                            bind: {
                                store: '{gridStore_08}',
                            },
                            selModel: 'cellmodel',
                            columnLines: true,
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                overItemCls: 'row-over-color-none',
                            },
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                            ],
                            tools: [
                                {
                                    xtype: 'button',
                                    itemId: 'btnAdd_grid08',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행추가',
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btnDelete_grid08',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행삭제',
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'DELETE_FLAG',
                                    text: '삭제',
                                    listeners: {
                                        beforecheckchange: function (column, rowIndex, checked, record) {
                                            var grid = column.up('grid');
                                            var store = grid.getStore();
                                            if (!record.get('SCLSBN') || record.get('SCLSBN') == '') {
                                                store.remove(record);
                                            }
                                        },
                                    },
                                },
                                {
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>학교구분명",
                                    width: 100,
                                    align: 'center',
                                    dataIndex: 'SCLGBN',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_ID',
                                        allowBlank: false,
                                        editable: false,
                                        bind: {
                                            store: '{storeSchool}',
                                        },
                                    },
                                    cls: 'editColumnCls',
                                    renderer: 'onrenderer_storeSchool',
                                },
                                {
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>학교명",
                                    width: 120,
                                    dataIndex: 'SCLNAME',
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'textfield',
                                        allowBlank: false,
                                    },
                                },
                                {
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>전공과목",
                                    width: 120,
                                    dataIndex: 'SCLDPTR',
                                    editor: {
                                        xtype: 'textfield',

                                        allowBlank: false,
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    xtype: 'datecolumn',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>입학일",
                                    width: 100,
                                    dataIndex: 'SCLSYMD',
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'datefield',
                                        allowBlank: false,
                                    },
                                },
                                {
                                    xtype: 'datecolumn',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>졸업일",
                                    width: 100,
                                    dataIndex: 'SCLEYMD',
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'datefield',
                                        allowBlank: false,
                                    },
                                },
                                {
                                    text: '비고',
                                    flex: 1,
                                    dataIndex: 'SCLRMK',
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'textfield',
                                    },
                                },
                            ],
                        },
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_15',
                            id: 'gridWHR104_VW_grid15',
                            title: '자격증',
                            flex: 1,
                            bind: {
                                store: '{gridStore_15}',
                            },
                            selModel: 'cellmodel',
                            columnLines: true,
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                overItemCls: 'row-over-color-none',
                            },
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                            ],
                            tools: [
                                {
                                    xtype: 'button',
                                    itemId: 'btnAdd_grid15',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행추가',
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btnDelete_grid15',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행삭제',
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'DELETE_FLAG',
                                    text: '삭제',
                                    listeners: {
                                        beforecheckchange: function (column, rowIndex, checked, record) {
                                            var grid = column.up('grid');
                                            var store = grid.getStore();
                                            if (!record.get('LCSSBN') || record.get('LCSSBN') == '') {
                                                store.remove(record);
                                            }
                                        },
                                    },
                                },
                                {
                                    xtype: 'datecolumn',
                                    dataIndex: 'LCSCYMD',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>취득일",
                                    width: 100,
                                    editor: {
                                        xtype: 'datefield',
                                        allowBlank: false,
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'LCSLCOD',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>자격/면허 명",
                                    width: 150,
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_ID',
                                        allowBlank: false,
                                        editable: false,
                                        bind: {
                                            store: '{storeCrtfc}',
                                        },
                                    },
                                    cls: 'editColumnCls',
                                    renderer: 'onrenderer_storeCrtfc',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'LCSNO',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>자격/면허번호",
                                    minWidth: 200,
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'textfield',
                                        allowBlank: false,
                                    },
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'LCSORGAN',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>발행기관",
                                    minWidth: 200,
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_ID',
                                        allowBlank: false,
                                        editable: false,
                                        bind: {
                                            store: '{storeISUER}',
                                        },
                                    },
                                    cls: 'editColumnCls',
                                    renderer: 'onrenderer_storeISUER',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'PAY_FLAG',
                                    text: '적용 여부',
                                    align: 'center',
                                    width: 100,
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_ID',
                                        allowBlank: false,
                                        editable: false,
                                        bind: {
                                            store: '{storeCOMBO_08}',
                                        },
                                    },
                                    renderer: 'onrenderer_storeCombo_08',
                                },
                                {
                                    xtype: 'datecolumn',
                                    dataIndex: 'LCSUYMD',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>유효기간(만료)",
                                    width: 150,
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'datefield',
                                        allowBlank: false,
                                    },
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'LCSUYMD_ALARM_FLAG',
                                    text: '만기시 알람',
                                    cls: 'editColumnCls',
                                    width: 100,
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'BIGO',
                                    text: '비고',
                                    width: 200,
                                    editor: {
                                        xtype: 'textfield',
                                    },
                                    cls: 'editColumnCls',
                                },
                            ],
                        },
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_09',
                            id: 'gridWHR104_VW_grid09',
                            title: '외국어',
                            flex: 1,
                            bind: {
                                store: '{gridStore_09}',
                            },
                            selModel: 'cellmodel',
                            columnLines: true,
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                overItemCls: 'row-over-color-none',
                            },
                            //                			selModel: 'cellmodel',
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                            ],
                            tools: [
                                {
                                    xtype: 'button',
                                    itemId: 'btnAdd_grid09',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행추가',
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btnDelete_grid09',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행삭제',
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'DELETE_FLAG',
                                    text: '삭제',
                                    listeners: {
                                        beforecheckchange: function (column, rowIndex, checked, record) {
                                            var grid = column.up('grid');
                                            var store = grid.getStore();
                                            if (!record.get('FRLSBN') || record.get('FRLSBN') == '') {
                                                store.remove(record);
                                            }
                                        },
                                    },
                                },
                                {
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>외국어명",
                                    width: 110,
                                    dataIndex: 'FRLFRL',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_ID',
                                        allowBlank: false,
                                        editable: false,
                                        bind: {
                                            store: '{storeLang}',
                                        },
                                    },
                                    cls: 'editColumnCls',
                                    renderer: 'onrenderer_storeLang',
                                },
                                {
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>독해력",
                                    width: 110,
                                    align: 'center',
                                    dataIndex: 'FRLCOMPR',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_ID',
                                        allowBlank: false,
                                        editable: false,
                                        bind: {
                                            store: '{storeCOMBO_05}',
                                        },
                                    },
                                    cls: 'editColumnCls',
                                    renderer: 'onrenderer_storeCombo_05',
                                },
                                {
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>작문력",
                                    width: 110,
                                    align: 'center',
                                    dataIndex: 'FRLWRITE',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_ID',
                                        allowBlank: false,
                                        editable: false,
                                        bind: {
                                            store: '{storeCOMBO_05}',
                                        },
                                    },
                                    cls: 'editColumnCls',
                                    renderer: 'onrenderer_storeCombo_05',
                                },
                                {
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>회화력",
                                    width: 110,
                                    align: 'center',
                                    dataIndex: 'FRLCONVE',
                                    editor: {
                                        xtype: 'combo',
                                        queryMode: 'local',
                                        displayField: 'CODE_NAME',
                                        valueField: 'CODE_ID',
                                        allowBlank: false,
                                        editable: false,
                                        bind: {
                                            store: '{storeCOMBO_05}',
                                        },
                                    },
                                    cls: 'editColumnCls',
                                    renderer: 'onrenderer_storeCombo_05',
                                },
                                {
                                    text: '비고',
                                    flex: 1,
                                    dataIndex: 'FRLLRMK',
                                    editor: {
                                        xtype: 'textfield',
                                    },
                                    cls: 'editColumnCls',
                                },
                            ],
                        },
                    ],
                },
                {
                    title: '파견/노조',
                    itemId: 'tab07',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_11',
                            title: '파견근무',
                            flex: 1,
                            bind: {
                                store: '{gridStore_11}',
                            },
                            selModel: 'cellmodel',
                            columnLines: true,
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                overItemCls: 'row-over-color-none',
                            },
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                            ],
                            tools: [
                                {
                                    xtype: 'button',
                                    itemId: 'btnAdd_grid11',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행추가',
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btnDelete_grid11',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행삭제',
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'DELETE_FLAG',
                                    text: '삭제',
                                    width: 50,
                                    listeners: {
                                        beforecheckchange: function (column, rowIndex, checked, record) {
                                            var grid = column.up('grid');
                                            var store = grid.getStore();
                                            if (!record.get('EMPLOYEE_NO') || record.get('EMPLOYEE_NO') == '') {
                                                store.remove(record);
                                            }
                                        },
                                    },
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'DISPATCH_COUNTRY',
                                    width: 200,
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>파견국가/도시",
                                    editor: {
                                        xtype: 'textfield',
                                        allowBlank: false,
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    xtype: 'datecolumn',
                                    dataIndex: 'DISPATCH_DATE',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>파견일",
                                    width: 100,
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'datefield',
                                        allowBlank: false,
                                    },
                                },
                                {
                                    xtype: 'datecolumn',
                                    dataIndex: 'RETURN_DATE',
                                    text: '복귀일',
                                    width: 100,
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'datefield',
                                    },
                                },
                                {
                                    dataIndex: 'BIGO',
                                    text: '비고',
                                    width: 500,
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'textfield',
                                    },
                                },
                            ],
                        },
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_12',
                            title: '노조가입',
                            flex: 1,
                            bind: {
                                store: '{gridStore_12}',
                            },
                            selModel: 'cellmodel',
                            columnLines: true,
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                overItemCls: 'row-over-color-none',
                            },
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                            ],
                            tools: [
                                {
                                    xtype: 'button',
                                    itemId: 'btnAdd_grid12',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행추가',
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btnDelete_grid12',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행삭제',
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    minWidth: 50,
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'DELETE_FLAG',
                                    text: '삭제',
                                    width: 50,
                                    listeners: {
                                        beforecheckchange: function (column, rowIndex, checked, record) {
                                            var grid = column.up('grid');
                                            var store = grid.getStore();
                                            if (!record.get('EMPLOYEE_NO') || record.get('EMPLOYEE_NO') == '') {
                                                store.remove(record);
                                            }
                                        },
                                    },
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'UNION_NAME',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>단체명",
                                    width: 300,
                                    editor: {
                                        xtype: 'textfield',
                                        allowBlank: false,
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    xtype: 'datecolumn',
                                    dataIndex: 'JOIN_DATE',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>가입일",
                                    width: 100,
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'datefield',
                                        allowBlank: false,
                                    },
                                },
                                {
                                    xtype: 'datecolumn',
                                    dataIndex: 'QUIT_DATE',
                                    text: '탈퇴일',
                                    width: 100,
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'datefield',
                                        format: 'Ymd',

                                        enableKeyEvents: true,
                                    },
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'BIGO',
                                    text: '비고',
                                    width: 300,
                                    cls: 'editColumnCls',
                                    editor: {
                                        xtype: 'textfield',
                                    },
                                },
                            ],
                        },
                    ],
                },
                {
                    title: '파일자료',
                    itemId: 'tab08',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_13',
                            title: '첨부파일',
                            flex: 1,
                            bind: {
                                store: '{gridStore_13}',
                            },
                            selModel: 'cellmodel',
                            columnLines: true,
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                overItemCls: 'row-over-color-none',
                            },
                            plugins: [
                                {
                                    ptype: 'cellediting',
                                    clicksToEdit: 1,
                                },
                            ],
                            tools: [
                                {
                                    xtype: 'button',
                                    itemId: 'btnAdd_grid13',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행추가',
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btnDelete_grid13',
                                    margin: '0 1 0 0',
                                    ui: 'btnCls_other2',
                                    text: '행삭제',
                                },
                            ],
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    width: 50,
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'DELETE_FLAG',
                                    text: '삭제',
                                    listeners: {
                                        beforecheckchange: function (column, rowIndex, checked, record) {
                                            var grid = column.up('grid');
                                            var store = grid.getStore();
                                            if (!record.get('EMPLOYEE_NO') || record.get('EMPLOYEE_NO') == '') {
                                                store.remove(record);
                                            }
                                        },
                                    },
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'COL_NAME',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>항목",
                                    width: 150,
                                    editor: {
                                        xtype: 'textfield',
                                        allowBlank: false,
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'DOCU_NAME',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>첨부파일", //파일명
                                    width: 200,
                                    editor: {
                                        xtype: 'textfield',
                                        itemId: 'tf_DOCU_CODE',
                                        name: 'DOCU_NAME',
                                        editable: false,
                                        triggers: {
                                            search: {
                                                cls: 'x-form-search-trigger',
                                                handler: 'onFileUpload', //onUpload_File
                                            },
                                        },
                                        bind: {
                                            hidden: '{HIDDEN_FLAG}',
                                        },
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    dataIndex: 'BIGO',
                                    text: "<span style='color:red;font-weight:bold' data-qtip='Required'>*</span>비고",
                                    minWidth: 200,
                                    editor: {
                                        xtype: 'textfield',
                                        allowBlank: false,
                                    },
                                    cls: 'editColumnCls',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'FILE_SIZE',
                                    text: '파일크기',
                                    minWidth: 80,
                                },
                                {
                                    dataIndex: 'FINAL_OPMAN_NAME',
                                    text: '등록자',
                                    align: 'center',
                                    minWidth: 100,
                                },
                                {
                                    xtype: 'datecolumn',
                                    dataIndex: 'FINAL_OPTIME',
                                    text: '등록일',
                                    minWidth: 100,
                                },
                                {
                                    xtype: 'actioncolumn',
                                    text: '다운로드', // 업로드/다운로드
                                    width: 100,
                                    align: 'center',
                                    items: [
                                        {
                                            iconCls: 'x-fas fa-arrow-circle-upload',
                                            tooltip: '파일등록',
                                            style: 'margin:0 5px 0 0;',
                                            handler: 'onFileUpload',
                                            hidden: true,
                                            getClass: function (v, meta, rec) {
                                                if (rec.get('DOCU_CODE') != '') {
                                                    return 'x-hide-display';
                                                } else {
                                                    return 'x-fa fa-cloud-upload';
                                                }
                                            },
                                        },
                                        {
                                            iconCls: 'far fa-arrow-alt-circle-down',
                                            margin: '0 5 0 0',
                                            handler: 'onDownLoad_FILE',
                                        },
                                        {
                                            xtype: 'textfield',
                                            name: 'DOCU_CODE',
                                            hidden: true,
                                        },
                                    ],
                                },
                                {
                                    xtype: 'form',
                                    itemId: 'formFile2',
                                    //itemId: 'form',
                                    hidden: true,
                                    items: [
                                        {
                                            xtype: 'filefield',
                                            name: 'uploadFile2',
                                            itemId: 'uploadFile2',
                                            reference: 'ff_02', // 주석
                                            buttonText: replaceLocale('파일선택'),
                                            width: 70,
                                            buttonOnly: true,
                                            hideLabel: true,
                                            hidden: true,
                                            listeners: {
                                                change: 'uploadChangeFile', //uploadChange
                                            },
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
});
