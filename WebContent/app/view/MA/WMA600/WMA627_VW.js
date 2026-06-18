/***************************************************************************
 * 프로그램명 : 구매관리 > 재고관리 > 실재고조사 등록(CNT)
 * 파  일  명 : WMA367_VW
 * 작  성  자 : 김정홍
 * 작  성  일 : 2025.01.22
 * 테  이  블 : 
 * 참조 테이블:
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 실재고조사 등록(CNT) view
 ***************************************************************************/
Ext.define('iPlusERP.view.MA.WMA600.WMA627_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WMA627',
    controller: 'WMA627_CT',
    viewModel: 'WMA627_ST',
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
                type: 'vbox',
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
                                    xtype: 'datefield',
                                    itemId: 'df_base_date',
                                    name: 'BASE_DATE',
                                    fieldLabel: replaceLocale('기준일'),
                                    format: 'Y/m/d',
                                    value: new Date(),
                                    readOnly: true,
                                    readOnlyCls: 'fieldReadOnlyCls',
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btn_SearchDate01',
                                    dfLink: 'df_Search01',
                                    text: replaceLocale('실사등록일'),
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    ytype: true,
                                    hidden: true,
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
                                                itemId: 'df_Search01_FromDate',
                                                emptyText: 'From',
                                                width: 130,
                                                value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                            },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search01_ToDate',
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
                                    text: '검색어',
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
                                                xtype: 'textfield',
                                                itemId: 'SearchItem',
                                                emptyText: '품목통합검색',
                                                autoEl: {
                                                    'data-qtip': '품목통합검색',
                                                },
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'SearchManufactory',
                                                emptyText: '제조사',
                                                autoEl: {
                                                    'data-qtip': '제조사',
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
                                    menu: {
                                        plain: true,
                                        defaults: {
                                            padding: '5 0 0 0',
                                        },
                                        items: [
                                            {
                                                xtype: 'tagfield',
                                                itemId: 'cbo_WareHouse',
                                                emptyText: replaceLocale('창고'),
                                                autoEl: {
                                                    'data-qtip': '창고',
                                                },
                                                queryMode: 'local',
                                                displayField: 'WAREHOUSE_NAME',
                                                valueField: 'WAREHOUSE_CODE',
                                                bind: {
                                                    store: '{panelStore_WareHouse}',
                                                },
                                                publishes: 'value',
                                                editable: true,
                                                forceSelection: true,
                                                filterPickList: true,
                                            },
                                            {
                                                xtype: 'tagfield',
                                                itemId: 'cboMatCataGbn',
                                                emptyText: replaceLocale('품목계정'),
                                                autoEl: {
                                                    'data-qtip': '품목계정',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME',
                                                valueField: 'CODE_ID',
                                                bind: {
                                                    store: '{storeCombo_01}',
                                                },
                                                publishes: 'value',
                                                forceSelection: true,
                                                editable: true,
                                                filterPickList: true,
                                            },
                                            {
                                                xtype: 'toolbar',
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
            xtype: 'tabpanel',
            flex: 1,
            margin: '0 10 0 10',
            activeTab: 0,
            tbar: [
                '->',
                {
                    xtype: 'button',
                    itemId: 'btn_Open_WMA622',
                    text: replaceLocale('재고조회'),
                    ui: 'btnCls_other2',
                    handler: function () {
                        var Open_WMA622 = Ext.create('iPlusERP.view.MA.WMA600.WMA622_VW', {});
                        Open_WMA622.showWindowFlag = true;

                        var Window = Ext.create('Ext.window.Window', {
                            title: '재고현황',
                            width: '80%',
                            height: '80%',
                            layout: 'fit',
                            items: [Open_WMA622],
                        });

                        Window.show();
                    },
                },
            ],
            items: [
                {
                    xtype: 'panel',
                    title: replaceLocale('실사재고 등록'),
                    itemId: 'panel_01',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    items: [
                        {
                            xtype: 'grid',
                            itemId: 'grid_01',
                            flex: 1,
                            bind: {
                                store: '{store_01}',
                            },
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: false,
                                enableTextSelection: true,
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
                                    xtype: 'checkcolumn',
                                    dataIndex: 'SAVE_FLAG',
                                    text: replaceLocale('저장<br/>선택'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('품목계정'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('품목코드'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('품목명'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('규격'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('제조사'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('단위'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('창고'),
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: '',
                                    text: replaceLocale('현재고량'),
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: '',
                                    text: replaceLocale('실재고량'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('차이'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('비고'),
                                },
                                // {
                                //     xtype: 'numbercolumn',
                                //     dataIndex: 'TOTALQTY',
                                //     text: replaceLocale('합계'),
                                //     renderer: function (value, metaData, record, rowIdx, colIdx, store, view) {
                                //         metaData.style = 'color:blue;';

                                //         if (!value || Math.round(value) == 0) {
                                //             return '';
                                //         }

                                //         return Math.round(value)
                                //             .toString()
                                //             .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                                //     },
                                // },
                            ],
                        },
                    ],
                },
                {
                    xtype: 'panel',
                    title: '실사재고 현황',
                    itemId: 'panel_02',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    items: [
                        {
                            xtype: 'gridpanel',
                            flex: 1,
                            itemId: 'grid_02',
                            bind: {
                                store: '{store_02}',
                            },
                            plugins: [
                                {
                                    ptype: 'gridexporter',
                                },
                            ],
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: false,
                                enableTextSelection: true,
                            },
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    text: replaceLocale('No'),
                                },
                                {
                                    xtype: 'checkcolumn',
                                    dataIndex: 'DELETE_FLAG',
                                    text: replaceLocale('삭제<br/>선택'),
                                },
                                {
                                    xtype: 'datecolumn',
                                    dataIndex: '',
                                    text: replaceLocale('실사등록일'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('품목계정'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('품목코드'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('품목명'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('규격'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('제조사'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('단위'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('창고명'),
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: '',
                                    text: replaceLocale('현재고<br/>저장시'),
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: '',
                                    text: replaceLocale('실재고량'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('차이'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('비고'),
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: '',
                                    text: replaceLocale('등록자'),
                                },
                                {
                                    xtype: 'datecolumn',
                                    dataIndex: '',
                                    text: replaceLocale('등록일시'),
                                    format: 'Y-m-d',
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
});
