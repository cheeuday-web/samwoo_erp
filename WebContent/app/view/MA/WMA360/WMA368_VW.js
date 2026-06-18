/***************************************************************************
 * 프로그램명 : 구매관리 > 자재입고관리 > 매입처별 업체평가 등록
 * 파  일  명 : WMA368_VW.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2025.01.16
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 매입처별 업체평가 등록
 ***************************************************************************/
Ext.define('iPlusERP.view.MA.WMA368.WMA368_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WMA368',
    controller: 'WMA368_CT',
    viewModel: {
        type: 'WMA368_ST',
    },

    layout: {
        type: 'vbox',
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
                                    xtype: 'button',
                                    ytype: true,
                                    text: replaceLocale('검색어'),
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: '5 0 0 0',
                                        },
                                        items: [
                                            {
                                                xtype: 'textfield',
                                                itemId: 'searchCust',
                                                emptyText: replaceLocale('거래처통합검색'),
                                                autoEl: {
                                                    'data-qtip': '거래처통합검색',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'searchBussNo',
                                                emptyText: replaceLocale('사업자번호'),
                                                autoEl: {
                                                    'data-qtip': '사업자번호',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'toolbar',
                                                padding: '5 0',
                                                items: [
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_Search',
                                                        ui: 'btnCls_other2',
                                                        text: replaceLocale('검색'),
                                                    },
                                                    '->',
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_SearchReset',
                                                        ui: 'btnCls_other3',
                                                        text: replaceLocale('초기화'),
                                                    },
                                                ],
                                            },
                                        ],
                                    },
                                },
                                {
                                    xtype: 'button',
                                    text: replaceLocale('선택사항'),
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: '5 0 0 0',
                                        },
                                        items: [
                                            {
                                                xtype: 'combobox',
                                                itemId: 'combo_01',
                                                emptyText: replaceLocale('거래처대분류'),
                                                autoEl: {
                                                    'data-qtip': '거래처대분류',
                                                },
                                                queryMode: 'local',
                                                displayField: 'KIND_NAME1',
                                                valueField: 'KIND_CODE1',
                                                bind: {
                                                    store: '{cboStore_BUSINESS_KIND1}',
                                                },
                                                value: '002',
                                                forceSelection: true,
                                                enableKeyEvents: true,
                                                readOnly: true,
                                            },
                                            {
                                                xtype: 'combobox',
                                                itemId: 'combo_02',
                                                emptyText: replaceLocale('거래처소분류'),
                                                autoEl: {
                                                    'data-qtip': '거래처소분류',
                                                },
                                                queryMode: 'local',
                                                displayField: 'KIND_NAME2',
                                                valueField: 'KIND_CODE2',
                                                bind: {
                                                    store: '{cboStore_BUSINESS_KIND2}',
                                                },
                                                forceSelection: true,
                                                enableKeyEvents: true,
                                                triggers: {
                                                    clear: {
                                                        cls: 'x-form-clear-trigger',
                                                        hidden: true,
                                                        hideOnReadOnly: false,
                                                        handler: 'onClearTriggerClick',
                                                    },
                                                },
                                            },
                                            {
                                                xtype: 'toolbar',
                                                padding: '5 0',
                                                items: [
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_OptionApply',
                                                        ui: 'btnCls_other2',
                                                        text: replaceLocale('적용하기'),
                                                    },
                                                    '->',
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_OptionReset',
                                                        ui: 'btnCls_other3',
                                                        text: replaceLocale('초기화'),
                                                    },
                                                ],
                                            },
                                        ],
                                    },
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
            itemId: 'grid_01',
            flex: 1,
            bind: {
                store: '{gridStore_01}',
            },
            viewConfig: {
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                overItemCls: 'row-over-color-none',
            },
            plugins: [
                {
                    ptype: 'gridexporter',
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                    text: replaceLocale('No'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'CUSTOMER_CODE',
                    text: replaceLocale('거래처코드'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'CUSTOMER_NAME',
                    text: replaceLocale('거래처명'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'CODE_NAME_FULL1',
                    text: replaceLocale('거래처구분1'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'CODE_NAME_FULL2',
                    text: replaceLocale('거래처구분2'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'BUSINESS_NO',
                    text: replaceLocale('사업자번호'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'LEVEL_NAME',
                    text: replaceLocale('매입처등급'),
                },
                {
                    xtype: 'datecolumn',
                    dataIndex: 'MAX_INSPECT_DATE',
                    text: replaceLocale('최종평가일'),
                    format: 'Y-m-d',
                },
            ],
        },
        {
            xtype: 'panel',
            flex: 1.2,
            layout: {
                type: 'hbox',
                align: 'stretch',
            },
            items: [
                {
                    xtype: 'gridpanel',
                    itemId: 'grid_02',
                    title: replaceLocale('업체평가 등록'),
                    flex: 0.7,
                    bind: {
                        store: '{gridStore_02}',
                    },
                    selModel: 'cellmodel',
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
                        {
                            ptype: 'gridexporter',
                        },
                    ],
                    tbar: [
                        {
                            xtype: 'datefield',
                            itemId: 'df_Inspect_Date',
                            name: 'INSPECT_DATE',
                            fieldLabel: replaceLocale('평가일'),
                            value: new Date(),
                            labelAlign: 'right',
                            labelSeparator: ' ',
                            labelWidth: 40,
                            altFormats: 'Ymd',
                            format: 'Y-m-d',
                            editable: false,
                        },
                        '->',
                        {
                            xtype: 'button',
                            itemId: 'btn_save',
                            text: replaceLocale('평가저장'),
                            ui: 'btnCls_other2',
                        },
                        {
                            xtype: 'button',
                            itemId: 'btn_Set',
                            text: replaceLocale('평가항목설정'),
                            ui: 'btnCls_other2',
                        },
                    ],
                    columns: [
                        {
                            xtype: 'rownumberer',
                            text: replaceLocale('No'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'INSPECT_NAME',
                            text: replaceLocale('평가항목'),
                            width: 200,
                            editor: null,
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'INSPECT_RESULT',
                            text: replaceLocale('평가결과'),
                            editor: {
                                xtype: 'textfield',
                            },
                            cls: 'editColumnCls',
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'INSPECT_COMMENT',
                            text: replaceLocale('조치사항'),
                            width: 150,
                            editor: {
                                xtype: 'textfield',
                            },
                            cls: 'editColumnCls',
                        },
                    ],
                },
                {
                    xtype: 'fieldcontainer',
                    layout: 'center',
                    width: 30,
                },
                {
                    xtype: 'grid',
                    itemId: 'grid_03',
                    flex: 1,
                    title: replaceLocale('업체평가 이력'),
                    bind: {
                        store: '{gridStore_03}',
                    },
                    viewConfig: {
                        emptyText: '<center>데이터가 없습니다.</center>',
                        stripeRows: true,
                        enableTextSelection: true,
                    },
                    plugins: [
                        {
                            ptype: 'gridexporter',
                        },
                    ],
                    tbar: [
                        '->',
                        {
                            xtype: 'button',
                            itemId: 'onDelete_grid03',
                            text: replaceLocale('삭제'),
                            ui: 'btnCls_other2',
                        },
                    ],
                    columns: [
                        {
                            xtype: 'rownumberer',
                            text: replaceLocale('No'),
                            width: 50,
                        },
                        {
                            xtype: 'checkcolumn',
                            dataIndex: 'CHECK_FLAG',
                            text: replaceLocale('선택'),
                            width: 50,
                        },
                        {
                            xtype: 'datecolumn',
                            dataIndex: 'INSPECT_DATE',
                            text: replaceLocale('평가일'),
                            format: 'Y-m-d',
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'BASE_NAME',
                            text: replaceLocale('작성자'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'INSPECT_SCOPE',
                            text: replaceLocale('평가구분'),
                            width: 100,
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'INSPECT_NAME',
                            text: replaceLocale('평가항목'),
                            width: 200,
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'INSPECT_RESULT',
                            text: replaceLocale('평가결과'),
                        },
                        {
                            xtype: 'gridcolumn',
                            dataIndex: 'INSPECT_COMMENT',
                            text: replaceLocale('조치사항'),
                            width: 150,
                        },
                    ],
                },
            ],
        },
    ],
});
