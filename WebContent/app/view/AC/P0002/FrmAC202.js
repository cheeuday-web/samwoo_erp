Ext.define('iPlusERP.view.AC.P0002.FrmAC202', {
    extend: 'Ext.panel.Panel',
    xtype: 'FrmAC202',
    controller: 'FrmAC202_CT',
    viewModel: {
        type: 'FrmAC202_ST',
    },
    dockedItems: [
        {
            xtype: 'commonToolbar2',
        },
    ],
    layout: {
        type: 'border',
        align: 'stretch',
    },
    items: [
        {
            xtype: 'treepanel',
            flex: 1.5,
            region: 'west',
            margin: '0 10 0 0',
            itemId: 'mainGrid',
            excelTitle: '계정코드현황',
            bind: {
                store: '{store_MainList}',
            },
            checkPropagation: 'both',
            rootVisible: false,
            rowLines: true,
            useArrows: true,
            plugins: [
                {
                    ptype: 'cellediting',
                    clicksToEdit: 1,
                },
                {
                    ptype: 'gridexporter',
                },
            ],
            viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: false,
                enableTextSelection: true,
            },
            tbar: [
                {
                    xtype: 'combobox',
                    margin: '0 25px 0 0',
                    fieldLabel: '계정구분',
                    itemId: 'serchActCode',
                    labelAlign: 'right',
                    labelSeparator: ' ',
                    labelWidth: 90,
                    editable: false,
                    queryMode: 'local',
                    displayField: 'ACT_NAME',
                    valueField: 'ACT_CODE',
                    bind: {
                        store: '{storeCombo_ActGBN}',
                    },
                    value: '0',
                },
                {
                    xtype: 'textfield',
                    margin: '0 25px 0 0',
                    itemId: 'serchActame',
                    fieldLabel: '계정명',
                    enableKeyEvents: true,
                    labelAlign: 'right',
                    labelSeparator: ' ',
                    labelWidth: 90,
                    checkChangeBuffer: 300,
                    enableKeyEvents: true,
                    emptyText: 'Enter로 검색하세요.',
                    triggers: {
                        clear: {
                            cls: 'x-form-clear-trigger',
                            handler: 'onClearTriggerClick',
                            hidden: true,
                        },
                    },
                },
                '->',
                //				{
                //				    xtype: 'button',
                //				    itemId : 'btn_Add',
                //					margin: '0 1 0 0',
                //					text: '계정추가',
                //					ui: 'btnCls_other2'
                //				}
                //				{
                //				    xtype: 'button',
                //				    itemId : 'btn_HisitemAdd',
                //					margin: '0 1 0 0',
                //					text: '계정삭제',
                //					ui: 'btnCls_other2'
                //				}
            ],
            columns: [
                {
                    xtype: 'treecolumn',
                    style: 'text-align:center;',
                    dataIndex: 'ACT_CODE',
                    width: 200,
                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>계정코드',
                    editor: {
                        xtype: 'textfield',
                        itemId: 'col_ActCode',
                        emptyText: '계정코드 필수입력',
                        selectOnFocus: true,
                    },
                    exportStyle: {
                        width: 200,
                    },
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    align: 'center',
                    dataIndex: 'CAP_CODE',
                    text: '호환계정코드',
                    editor: {
                        xtype: 'textfield',
                        itemId: 'col_CapCode',
                        selectOnFocus: true,
                    },
                    exportStyle: {
                        alignment: { horizontal: 'center' },
                        width: 160,
                    },
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',

                    width: 150,
                    dataIndex: 'ACT_NAME',
                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>계정과목명(한글)',
                    editor: {
                        xtype: 'textfield',
                        emptyText: '계정명 필수입력',
                        selectOnFocus: true,
                    },
                    renderer: 'onRenderer_Search2',
                    exportRenderer: true,
                    exportStyle: {
                        width: 300,
                    },
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    hidden: true,
                    dataIndex: 'ACT_CNAME',
                    width: 150,
                    text: '출력명',
                    editor: {
                        xtype: 'textfield',
                        selectOnFocus: true,
                    },
                    exportStyle: {
                        width: 300,
                    },
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 80,
                    align: 'center',
                    dataIndex: 'ACT_DC_FLAG',
                    text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>차대구분',
                    editor: {
                        xtype: 'combo',
                        itemId: 'cboActDcFlag',
                        queryMode: 'local',
                        displayField: 'ACT_DC_NAME',
                        valueField: 'ACT_DC_FLAG',
                        emptyText: '필수입력',
                        editable: false,
                        allowBlank: false,
                        bind: {
                            store: '{cboStore_DcFlag}',
                        },
                    },
                    renderer: 'onRenderer_ActDcFlag',
                    exportRenderer: true,
                    exportStyle: {
                        alignment: { horizontal: 'center' },
                        width: 120,
                    },
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 100,
                    dataIndex: 'ACT_KIND',
                    text: '계정속성',
                    editor: {
                        xtype: 'combo',
                        itemId: 'cboActKind',
                        queryMode: 'local',
                        displayField: 'CODE_NAME_FULL',
                        valueField: 'CODE_ID2',
                        editable: false,
                        allowBlank: false,
                        bind: {
                            store: '{cboStore_ActKind}',
                        },
                    },
                    renderer: 'onRenderer_ActKind',
                    exportRenderer: true,
                    exportStyle: {
                        width: 140,
                    },
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 70,
                    hidden: true,
                    dataIndex: 'COST_TYPE',
                    text: '원가유형',
                    editor: {
                        xtype: 'combo',
                        itemId: 'cboCostType',
                        queryMode: 'local',
                        displayField: 'CODE_NAME_FULL',
                        valueField: 'CODE_ID2',
                        editable: false,
                        allowBlank: false,
                        bind: {
                            store: '{cboStore_CostType}',
                        },
                    },
                    renderer: 'onRenderer_CostType',
                    exportRenderer: true,
                    exportStyle: {
                        width: 120,
                    },
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    dataIndex: 'ACT_REP_NAME',
                    hidden: true,
                    text: '관련계정',
                    editor: {
                        xtype: 'textfield',
                        itemId: 'col_ActRepName',
                        enableKeyEvents: true,
                        triggers: {
                            search: {
                                cls: 'x-fa fa-search',
                                hideOnReadOnly: false,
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
                    exportStyle: {
                        width: 140,
                    },
                },
                {
                    xtype: 'checkcolumn',
                    style: 'text-align:center;',
                    width: 70,
                    dataIndex: 'USE_FLAG',
                    text: '계정사용',
                },
                {
                    xtype: 'checkcolumn',
                    style: 'text-align:center;',
                    width: 70,
                    dataIndex: 'ACT_USE_FLAG',
                    text: '전표입력<br>계정',
                },
                {
                    xtype: 'checkcolumn',
                    style: 'text-align:center;',
                    width: 70,
                    dataIndex: 'VOTE_FLAG',
                    text: '지출결의<br>사용',
                },
                {
                    xtype: 'checkcolumn',
                    style: 'text-align:center;',
                    width: 70,
                    dataIndex: 'CUST_MAND_FLAG',
                    text: '거래처<br>입력필수',
                },
                {
                    xtype: 'checkcolumn',
                    style: 'text-align:center;',
                    width: 70,
                    dataIndex: 'COST_FLAG',
                    text: '원가항목<br>입력필수',
                },
                {
                    xtype: 'checkcolumn',
                    style: 'text-align:center;',
                    width: 70,
                    dataIndex: 'PJT_FLAG',
                    text: '프로젝트<br>입력필수',
                },
                {
                    xtype: 'checkcolumn',
                    style: 'text-align:center;',
                    width: 70,
                    dataIndex: 'BUDGET_CTRL_FLAG',
                    text: '예산통제',
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 70,
                    dataIndex: 'BUDGET_GBN_FLAG',
                    text: '예산통제<br>구분',
                    editor: {
                        xtype: 'combo',
                        itemId: 'cboBudgetGbnFlag',
                        queryMode: 'local',
                        displayField: 'CODE_NAME_FULL',
                        valueField: 'CODE_ID2',
                        editable: false,
                        allowBlank: false,
                        bind: {
                            store: '{cboStore_BudgetGbnFlag}',
                        },
                    },
                    renderer: 'onRenderer_BudgetGbnFlag',
                    exportRenderer: true,
                    exportStyle: {
                        width: 140,
                    },
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 70,
                    dataIndex: 'BUDGET_CONTROL',
                    text: '통제기간',
                    editor: {
                        xtype: 'combo',
                        itemId: 'cboBudgetControl',
                        queryMode: 'local',
                        displayField: 'CODE_NAME_FULL',
                        valueField: 'CODE_ID2',
                        editable: false,
                        allowBlank: false,
                        bind: {
                            store: '{cboStore_BudgetControl}',
                        },
                    },
                    renderer: 'onRenderer_BudgetControl',
                    exportRenderer: true,
                    exportStyle: {
                        width: 120,
                    },
                },
                //                {
                //                    xtype: 'checkcolumn',
                //                    style: 'text-align:center;',
                //                    width: 70,
                //                    dataIndex: 'string',
                //                    text: '사후원가사용'
                //                },
                //                {
                //                    xtype: 'checkcolumn',
                //                    style: 'text-align:center;',
                //                    width: 70,
                //                    dataIndex: 'string',
                //                    text: '사후원가직접입력'
                //                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 150,
                    dataIndex: 'ACT_CNAME',
                    text: '지출결의계정설명',
                    editor: {
                        xtype: 'textfield',
                        selectOnFocus: true,
                    },
                    exportStyle: {
                        width: 300,
                    },
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 150,
                    dataIndex: 'ACT_ENAME',
                    text: '계정과목명(다국어)',
                    editor: {
                        xtype: 'textfield',
                        selectOnFocus: true,
                    },
                    exportStyle: {
                        width: 500,
                    },
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 120,
                    dataIndex: 'ACT_IFRS_NAME',
                    text: 'IFRS계정과목',
                    editor: {
                        xtype: 'textfield',
                        selectOnFocus: true,
                    },
                    exportStyle: {
                        width: 400,
                    },
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    width: 120,
                    dataIndex: 'ACT_IFRS_CNAME',
                    text: 'IFRS출력명',
                    editor: {
                        xtype: 'textfield',
                        selectOnFocus: true,
                    },
                    exportStyle: {
                        width: 400,
                    },
                },
            ],
        },
        {
            xtype: 'panel',
            flex: 1,
            region: 'center',
            layout: {
                type: 'vbox',
                align: 'stretch',
            },
            items: [
                {
                    xtype: 'gridpanel',
                    flex: 1,
                    itemId: 'detailGrid2',
                    title: '지출결의 상세내역',
                    excelTitle: '지출결의 상세내역',
                    bind: {
                        store: '{store_detailList2}',
                    },
                    plugins: [
                        {
                            ptype: 'cellediting',
                            clicksToEdit: 1,
                        },
                        {
                            ptype: 'gridexporter',
                        },
                    ],
                    columns: [
                        {
                            xtype: 'actioncolumn',
                            text: '추가',
                            width: 50,
                            align: 'center',
                            menuDisabled: true,
                            sortable: false,
                            items: [
                                {
                                    iconCls: 'x-far fa-plus-square',
                                    handler: 'onAdd_jcRowAdd',
                                },
                            ],
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 120,
                            style: 'text-align:center;',
                            dataIndex: 'COL_NAME',
                            text: '세목명',
                            editor: {
                                xtype: 'textfield',
                                selectOnFocus: true,
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 300,
                            style: 'text-align:center;',
                            dataIndex: 'COL_DESC',
                            text: '세목내용',
                            editor: {
                                xtype: 'textfield',
                                selectOnFocus: true,
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 120,
                            style: 'text-align:center;',
                            dataIndex: 'DEPT_DESC',
                            text: '편성부서',
                            editor: {
                                xtype: 'textfield',
                                selectOnFocus: true,
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 120,
                            style: 'text-align:center;',
                            dataIndex: 'AMT_LIMT',
                            text: '견적금액구분',
                            editor: {
                                xtype: 'textfield',
                                selectOnFocus: true,
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 120,
                            style: 'text-align:center;',
                            dataIndex: 'CONFIRM_DESC',
                            text: '전결자',
                            editor: {
                                xtype: 'textfield',
                                selectOnFocus: true,
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 120,
                            style: 'text-align:center;',
                            dataIndex: 'REMARK',
                            text: '비고',
                            editor: {
                                xtype: 'textfield',
                                selectOnFocus: true,
                            },
                        },
                        {
                            xtype: 'actioncolumn',
                            text: replaceLocale('삭제'),
                            style: 'text-align:center;',
                            align: 'center',
                            width: 50,
                            items: [
                                {
                                    iconCls: 'x-fas fa-minus-square',
                                    handler: 'onDelete_grid02_row',
                                },
                            ],
                        },
                    ],
                },
                {
                    xtype: 'gridpanel',
                    flex: 1,
                    hidden: true,
                    itemId: 'detailGrid',
                    title: '관리항목',
                    excelTitle: '관리항목',
                    bind: {
                        store: '{store_detailList}',
                    },
                    plugins: [
                        {
                            ptype: 'cellediting',
                            clicksToEdit: 1,
                        },
                        {
                            ptype: 'gridexporter',
                        },
                    ],
                    columns: [
                        {
                            xtype: 'checkcolumn',
                            style: 'text-align:center;',
                            width: 50,
                            dataIndex: 'USE_FLAG',
                            text: '사용<br>여부',
                        },
                        {
                            xtype: 'checkcolumn',
                            style: 'text-align:center;',
                            width: 50,
                            dataIndex: 'ACT_SUBKEY_FLAG',
                            text: '필수<br>입력',
                        },
                        {
                            xtype: 'gridcolumn',
                            width: 120,
                            style: 'text-align:center;',
                            dataIndex: 'SUBKEY_NAME',
                            text: '항목구분',
                            exportStyle: {
                                width: 200,
                            },
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 60,
                            dataIndex: 'ACT_SUB_DC_FLAG',
                            text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>적용<br>구분',
                            editor: {
                                xtype: 'combo',
                                itemId: 'cboActSubDcFlag',
                                queryMode: 'local',
                                displayField: 'ACT_SUB_DC_NAME',
                                valueField: 'ACT_SUB_DC_FLAG',
                                emptyText: '필수입력',
                                editable: false,
                                allowBlank: false,
                                bind: {
                                    store: '{storeCombo_SubDCFlag}',
                                },
                            },
                            renderer: 'onRenderer_SubDcFlag',
                            exportRenderer: true,
                            exportStyle: {
                                width: 120,
                            },
                        },
                        {
                            xtype: 'checkcolumn',
                            style: 'text-align:center;',
                            width: 50,
                            dataIndex: 'IWOL_FLAG',
                            text: '이월<br>여부',
                        },
                    ],
                },
                {
                    xtype: 'gridpanel',
                    flex: 0.5,
                    title: '적요항목',
                    itemId: 'jukyoGrid',
                    bind: {
                        store: '{store_jukyoList}',
                    },
                    plugins: [
                        {
                            ptype: 'cellediting',
                            clicksToEdit: 1,
                        },
                        {
                            ptype: 'gridexporter',
                        },
                    ],
                    viewConfig: {
                        emptyText: '<center>데이터가 없습니다.</center>',
                        stripeRows: true,
                        plugins: [
                            {
                                ptype: 'gridviewdragdrop',
                            },
                        ],
                        listeners: {
                            drop: 'ondrop',
                        },
                    },
                    columns: [
                        {
                            xtype: 'rownumberer',
                            style: 'text-align:center;',
                            width: 30,
                            align: 'center',
                            dataIndex: '',
                            text: 'No',
                        },
                        {
                            xtype: 'actioncolumn',
                            text: '추가',
                            width: 40,
                            align: 'center',
                            menuDisabled: true,
                            sortable: false,
                            items: [
                                {
                                    iconCls: 'x-fa fa-plus-square-o',
                                    handler: 'onAdd_JukyoRow',
                                },
                            ],
                        },
                        {
                            xtype: 'actioncolumn',
                            text: '삭제',
                            width: 40,
                            align: 'center',
                            menuDisabled: true,
                            sortable: false,
                            items: [
                                {
                                    iconCls: 'x-fa fa-minus-square-o',
                                    handler: 'onDel_JukyoRow',
                                },
                            ],
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            width: 240,
                            dataIndex: 'JY_CONTENT',
                            text: '적요내역',
                            editor: {
                                xtype: 'textfield',
                                selectOnFocus: true,
                            },
                        },
                    ],
                },
            ],
        },
    ],
});
