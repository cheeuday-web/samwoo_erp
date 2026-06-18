/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>구매단가 현황
 * 파  일  명 : WCO326_VW.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2025.01.06
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 
 *       

 * 설      명 : 구매단가현황
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO320.WCO326_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WCO326_VW',
    controller: 'WCO326_CT',
    viewModel: {
        type: 'WCO326_ST',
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
                                    text: '검색어',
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
                                                itemId: 'tf_MaterialCode',
                                                emptyText: '품목코드검색',
                                                autoEl: {
                                                    'data-qtip': '품목코드검색',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'tf_MaterialName',
                                                emptyText: '품목명검색',
                                                autoEl: {
                                                    'data-qtip': '품목명검색',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'tf_MaterialSpec',
                                                emptyText: '규격검색',
                                                autoEl: {
                                                    'data-qtip': '규격검색',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'CUSTOMER_NAME',
                                                emptyText: '거래처검색',
                                                autoEl: {
                                                    'data-qtip': '거래처검색',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'MANUFACTORY',
                                                emptyText: '제조사검색',
                                                autoEl: {
                                                    'data-qtip': '제조사검색',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'PART_NO',
                                                emptyText: 'Part No',
                                                autoEl: {
                                                    'data-qtip': 'Part No',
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
                                                        text: '검색',
                                                    },
                                                    '->',
                                                    {
                                                        xtype: 'button',
                                                        itemId: 'btn_SearchReset',
                                                        ui: 'btnCls_other3',
                                                        text: '초기화',
                                                    },
                                                ],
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
                                                xtype: 'tagfield',
                                                itemId: 'cboPlant',
                                                emptyText: replaceLocale('사업장'),
                                                autoEl: {
                                                    'data-qtip': '사업장',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{storeCombo_Plant}',
                                                },
                                                publishes: 'value',
                                                forceSelection: true,
                                                editable: true,
                                            },
                                            {
                                                xtype: 'combobox',
                                                itemId: 'cboMatCataGbn',
                                                emptyText: '품목계정',
                                                autoEl: {
                                                    'data-qtip': '품목계정',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{storeCombo_01}',
                                                },
                                                forceSelection: true,
                                            },
                                            {
                                                xtype: 'combobox',
                                                itemId: 'ITEM_KIND1',
                                                emptyText: '대분류',
                                                autoEl: {
                                                    'data-qtip': '대분류',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{storeCombo_02}',
                                                },
                                                forceSelection: true,
                                            },
                                            {
                                                xtype: 'combobox',
                                                itemId: 'ITEM_KIND2',
                                                emptyText: '중분류',
                                                autoEl: {
                                                    'data-qtip': '중분류',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{storeCombo_03}',
                                                },
                                                forceSelection: true,
                                            },
                                            {
                                                xtype: 'combobox',
                                                itemId: 'ITEM_KIND3',
                                                emptyText: '소분류',
                                                autoEl: {
                                                    'data-qtip': '소분류',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{storeCombo_04}',
                                                },
                                                forceSelection: true,
                                            },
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
                            ],
                        },
                    ],
                },
            ],
        },
    ],
    items: [
        {
            xtype: 'panel',
            flex: 1,
            layout: 'fit',
            items: [
                {
                    xtype: 'gridpanel',
                    excelTitle: '품목',
                    itemId: 'grid_Material',
                    bind: {
                        store: '{gridStore_Material}',
                    },
                    viewConfig: {
                        emptyText: '<center>데이터가 없습니다.</center>',
                        stripeRows: true,
                        enableTextSelection: true,
                    },
                    plugins: [
                        {
                            ptype: 'gridexporter', // 플러그인 필수, 그리드 데이터 내보낼때 사용
                        },
                    ],
                    tools: [
                        {
                            xtype: 'button',
                            itemId: 'btn_Move_WCO315_VW',
                            text: '구매단가등록으로 이동',
                            margin: '0 5 0 0',
                            ui: 'btnCls_other2',
                        },
                    ],
                    columns: [
                        {
                            xtype: 'rownumberer',
                            text: 'No',
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'left',
                            style: 'text-align:center;',
                            dataIndex: 'ITEM_KIND_NAME1',
                            text: '대분류명',
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            style: 'text-align:center;',
                            dataIndex: 'MATERIAL_CODE',
                            text: '품목코드',
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'left',
                            style: 'text-align:center;',
                            dataIndex: 'MATERIAL_NAME',
                            text: '품목명',
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'left',
                            style: 'text-align:center;',
                            dataIndex: 'MATERIAL_SPEC',
                            text: '규격',
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'left',
                            style: 'text-align:center;',
                            dataIndex: 'MANUFACTORY',
                            text: '제조사',
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            style: 'text-aling:centerl',
                            dataIndex: 'PART_NO',
                            text: 'Part No',
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'left',
                            style: 'text-aling:center;',
                            dataIndex: 'PLANT_NAME',
                            text: '사업장',
                        },
                        {
                            xtype: 'checkcolumn',
                            width: 50,
                            dataIndex: 'DEFAULT_CUST',
                            text: '기본',
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'left',
                            style: 'text-align:center;',
                            dataIndex: 'CUSTOMER_NAME',
                            text: '거래처',
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            style: 'text-align:center;',
                            dataIndex: 'INPUT_UPRICE',
                            format: '0,000.00',
                            text: '원화단가',
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'left',
                            style: 'text-aling:center;',
                            dataIndex: 'CURRENCY_NAME',
                            text: '통화명',
                        },
                        {
                            xtype: 'numbercolumn',
                            align: 'end',
                            style: 'text-align:center;',
                            dataIndex: 'FOR_UPRICE',
                            format: '0,000',
                            text: '외화단가',
                        },
                        {
                            xtype: 'datecolumn',
                            align: 'center',
                            style: 'text-align:center;',
                            dataIndex: 'APPLY_DATE',
                            format: 'Y-m-d',
                            text: '적용일',
                        },
                        {
                            xtype: 'gridcolumn',
                            aling: 'center',
                            width: 200,
                            style: 'text-align:cneter;',
                            dataIndex: 'OPTION_CNT',
                            text: '단가적용 예외사항',
                        },
                        {
                            xtype: 'gridcolumn',
                            align: 'center',
                            style: 'text-aling:center;',
                            dataIndex: 'LIKE_EA_EXE_ID',
                            text: '관련기안번호',
                        },
                    ],
                },
            ],
        },
    ],
});
