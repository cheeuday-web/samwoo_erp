/***************************************************************************
 * 프로그램명 : 생산관리 > 생산계획관리 > 수주 현황
 * 파  일  명 : WSA326_VW
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.25
 * 테  이  블 : 	
 * 참조 테이블: 
 * 수정이력 
 *    1. 2019.04.25
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 수주현황 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR100.WSA326_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WSA326_VW',

    // controller: 'WSA326',
    // viewModel: {
    //     type: 'WSA322'  // 수주현황 STORE WSA322
    // },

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
                                    itemId: 'btn_SearchDate01',
                                    dfLink: 'df_Search01',
                                    text: replaceLocale('수주일'),
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        items: [
                                            { text: replaceLocale('기본'), gubun: '00', handler: 'onBtn_Menu_Click' },
                                            { text: replaceLocale('1일'), gubun: '01', handler: 'onBtn_Menu_Click' },
                                            { text: replaceLocale('1주'), gubun: '02', handler: 'onBtn_Menu_Click' },
                                            { text: replaceLocale('1개월'), gubun: '03', handler: 'onBtn_Menu_Click' },
                                            { text: replaceLocale('1년'), gubun: '04', handler: 'onBtn_Menu_Click' },
                                            { xtype: 'menuseparator' },
                                            { text: replaceLocale('직접입력') },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search01_FromDate',
                                                emptyText: 'From',
                                                value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                width: 130,
                                                padding: '5 0',
                                            },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search01_ToDate',
                                                emptyText: 'To',
                                                value: new Date(),
                                                width: 130,
                                            },
                                            {
                                                xtype: 'button',
                                                itemId: 'btn_Apply',
                                                margin: 5,
                                                gubun: '05',
                                                ui: 'btnCls_other2',
                                                text: replaceLocale('적용하기'),
                                            },
                                        ],
                                    },
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btn_SearchDate02',
                                    dfLink: 'df_Search02',
                                    text: replaceLocale('납기일'),
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        items: [
                                            { text: replaceLocale('기본'), gubun: '00', handler: 'onBtn_Menu_Click' },
                                            { text: replaceLocale('1일'), gubun: '01', handler: 'onBtn_Menu_Click' },
                                            { text: replaceLocale('1주'), gubun: '02', handler: 'onBtn_Menu_Click' },
                                            { text: replaceLocale('1개월'), gubun: '03', handler: 'onBtn_Menu_Click' },
                                            { text: replaceLocale('1년'), gubun: '04', handler: 'onBtn_Menu_Click' },
                                            { xtype: 'menuseparator' },
                                            { text: replaceLocale('직접입력') },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search02_FromDate',
                                                emptyText: 'From',
                                                value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                width: 130,
                                                padding: '5 0',
                                            },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search02_ToDate',
                                                emptyText: 'To',
                                                value: new Date(),
                                                width: 130,
                                            },
                                            {
                                                xtype: 'button',
                                                itemId: 'btn_Apply',
                                                margin: 5,
                                                gubun: '05',
                                                ui: 'btnCls_other2',
                                                text: replaceLocale('적용하기'),
                                            },
                                        ],
                                    },
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btn_SearchDate03',
                                    dfLink: 'df_Search03',
                                    text: replaceLocale('반입일'),
                                    iconAlign: 'right',
                                    // iconCls: 'x-fa fa-caret-down',
                                    ui: 'btnCls_other3',
                                    hidden: true,
                                    ytype: true,
                                    menu: {
                                        plain: true,
                                        items: [
                                            { text: replaceLocale('기본'), gubun: '00', handler: 'onBtn_Menu_Click' },
                                            { text: replaceLocale('1일'), gubun: '01', handler: 'onBtn_Menu_Click' },
                                            { text: replaceLocale('1주'), gubun: '02', handler: 'onBtn_Menu_Click' },
                                            { text: replaceLocale('1개월'), gubun: '03', handler: 'onBtn_Menu_Click' },
                                            { text: replaceLocale('1년'), gubun: '04', handler: 'onBtn_Menu_Click' },
                                            { xtype: 'menuseparator' },
                                            { text: replaceLocale('직접입력') },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search03_FromDate',
                                                emptyText: 'From',
                                                value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                width: 130,
                                                padding: '5 0',
                                            },
                                            {
                                                xtype: 'datefield',
                                                itemId: 'df_Search03_ToDate',
                                                emptyText: 'To',
                                                value: new Date(),
                                                width: 130,
                                            },
                                            {
                                                xtype: 'button',
                                                itemId: 'btn_Apply',
                                                margin: 5,
                                                gubun: '05',
                                                ui: 'btnCls_other2',
                                                text: replaceLocale('적용하기'),
                                            },
                                        ],
                                    },
                                },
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
                                                itemId: 'serchCustName',
                                                emptyText: replaceLocale('거래처통합검색'),
                                                inputAttrTpl: "data-qtip='거래처통합검색'",
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'SearchItem',
                                                emptyText: replaceLocale('품목통합검색'),
                                                inputAttrTpl: "data-qtip='품목통합검색'",
                                                enableKeyEvents: true,
                                            },
                                            { xtype: 'menuseparator' },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'serchOrderNo',
                                                emptyText: replaceLocale('수주번호'),
                                                inputAttrTpl: "data-qtip='수주번호'",
                                                enableKeyEvents: true,
                                            },
                                            {
                                                xtype: 'textfield',
                                                itemId: 'serchPoNo',
                                                emptyText: replaceLocale('PO/No'),
                                                inputAttrTpl: "data-qtip='PO/No'",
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
                                                xtype: 'combo',
                                                itemId: 'cboPlant',
                                                emptyText: replaceLocale('사업장'),
                                                inputAttrTpl: "data-qtip='사업장'",
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME_FULL',
                                                valueField: 'CODE_ID2',
                                                // bind: {
                                                //     store: '{storeCombo_Plant}'
                                                // },
                                                forceSelection: true,
                                            },
                                            {
                                                xtype: 'tagfield',
                                                itemId: 'cboOrderGbn2',
                                                emptyText: replaceLocale('회계구분'),
                                                autoEl: {
                                                    'data-qtip': '회계구분',
                                                },
                                                queryMode: 'local',
                                                displayField: 'CODE_NAME_FULL',
                                                valueField: 'CODE_ID2',
                                                // bind: {
                                                //     store: '{cboStore_EABUS_NO}'
                                                // },
                                                publishes: 'value',
                                                editable: true,
                                                forceSelection: true,
                                                filterPickList: true,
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
                                {
                                    xtype: 'button',
                                    text: replaceLocale('영업부서'),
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
                                                xtype: 'treepanel',
                                                width: 250,
                                                checkPropagation: 'both',
                                                rootVisible: true,
                                                rowLines: true,
                                                useArrows: true,
                                                animate: true,
                                                hideHeaders: true,
                                                cls: 'salesTree',
                                                columns: [
                                                    {
                                                        xtype: 'treecolumn',
                                                        text: '영업부서명',
                                                        //flex: 1,
                                                        dataIndex: 'DEPARTMENT_NAME',
                                                    },
                                                ],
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
                                {
                                    xtype: 'tbspacer',
                                    width: 400,
                                },
                                {
                                    xtype: 'textfield',
                                    itemId: 'tf_Search',
                                    fieldLabel: replaceLocale('통합검색'),
                                    emptyText: replaceLocale('수주번호, 영업담당자, 수주처, 폼목코드, 품목명, 규격, Part No, 제조사, S/No, C/S No, PO/No'),
                                    labelAlign: 'right',
                                    width: '100%',
                                    checkChangeBuffer: 300,
                                    enableKeyEvents: true,
                                    triggers: {
                                        clear: {
                                            cls: 'x-form-clear-trigger',
                                            handler: 'onClearTriggerClick',
                                            hidden: true,
                                        },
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
            title: replaceLocale('수주현황'),
            flex: 1,
            // bind: {
            //     store: '{store_01}'
            // },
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
                {
                    ptype: 'gridexporter',
                },
            ],
            features: [
                {
                    ftype: 'summary',
                    dock: 'bottom',
                },
            ],
            tools: [
                {
                    xtype: 'button',
                    itemId: 'btn_Move_WSA311',
                    text: '수주등록으로 이동',
                    ui: 'btnCls_other2',
                },
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                    locked: true,
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                        return '합계';
                    },
                },
                {
                    xtype: 'gridcolumn',
                    align: 'center',
                    dataIndex: 'ORDER_STATUS',
                    text: replaceLocale('수주</br>상태'),
                    locked: true,
                    menuDisabled: true,
                    draggable: false,
                    autoSizeColumn: true,
                    renderer: function (value, meta, record) {
                        if (value == '01') {
                            // 진행
                            meta.tdStyle = 'background-color:#3867E8;;color:#fff;';
                            value = '진행';
                        } else if (value == '02') {
                            // 종결
                            meta.tdStyle = 'background-color:#03CF5D;;color:#fff;';
                            value = '완료';
                        } else if (value == '03') {
                            meta.tdStyle = 'background-color:red;;color:#fff;';
                            value = '지연';
                        }
                        return value;
                    },
                    exportRenderer: function (value, meta, record) {
                        if (value == '01') {
                            // 진행
                            value = '진행';
                        } else if (value == '02') {
                            // 종결
                            value = '완료';
                        } else if (value == '03') {
                            value = '지연';
                        }
                        return value;
                    },
                },
                {
                    xtype: 'gridcolumn',
                    align: 'center',
                    dataIndex: 'M_ORDER_NO',
                    width: 120,
                    text: replaceLocale('수주번호'),
                    autoSizeColumn: true,
                    locked: true,
                },
                {
                    xtype: 'gridcolumn',
                    align: 'center',
                    dataIndex: 'M_SALE_CHARGE_NAME',
                    width: 90,
                    text: replaceLocale('영업담당자'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'ORDER_GUBUN_NAME1',
                    align: 'left',
                    width: 70,
                    text: replaceLocale('수주구분<br>(대)'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'ORDER_GUBUN_NAME2',
                    align: 'left',
                    width: 70,
                    text: replaceLocale('수주구분<br>(중)'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'ORDER_GUBUN_NAME3',
                    align: 'left',
                    width: 70,
                    text: replaceLocale('수주구분<br>(소)'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'M_ORDER_GBN',
                    align: 'center',
                    width: 70,
                    text: replaceLocale('회계구분'),
                    renderer: 'onRenderer_OrderGbn',
                },
                {
                    xtype: 'datecolumn',
                    align: 'center',
                    format: 'Y-m-d',
                    dataIndex: 'M_ORDER_DATE',
                    width: 80,
                    text: replaceLocale('수주일'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'M_CUSTOMER_NAME',
                    width: 120,
                    text: replaceLocale('수주처'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'ITEM_CODE',
                    text: replaceLocale('품목코드'),
                    align: 'center',
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_NAME',
                    text: replaceLocale('품목명'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_SPEC',
                    text: replaceLocale('규격'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'PART_NO',
                    text: replaceLocale('Part No'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MANUFACTORY',
                    text: replaceLocale('제조사'),
                },
                {
                    xtype: 'gridcolumn',
                    align: 'center',
                    dataIndex: 'ORDER_UNIT_NAME',
                    width: 60,
                    text: replaceLocale('단위'),
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'ORDER_UNIT_QTY',
                    text: replaceLocale('수량'),
                    width: 60,
                    summaryType: 'sum',
                    summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                        if (value > 0) {
                            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
                            return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
                        }
                    },
                },
                {
                    xtype: 'datecolumn',
                    format: 'Y-m-d',
                    dataIndex: 'DELIVERY_DATE',
                    width: 80,
                    text: replaceLocale('납기일'),
                    renderer: function (value, meta, record) {
                        if (record.get('DELIVERY_DATE') < value) {
                            meta.tdStyle = 'color:red;';
                        }
                        return Ext.util.Format.date(value, 'Y/m/d');
                    },
                },
                {
                    xtype: 'gridcolumn',
                    width: 250,
                    dataIndex: 'REMARK',
                    text: replaceLocale('비고'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'M_DEL_CUST_NAME',
                    width: 120,
                    text: replaceLocale('납품처'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'M_SAL_CUST_NAME',
                    width: 120,
                    text: replaceLocale('매출처'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'SERIAL_NO',
                    text: replaceLocale('S/No'),
                    autoSizeColumn: true,
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'PRODUCT_SERIAL_NO',
                    text: replaceLocale('제조번호'),
                    autoSizeColumn: true,
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'CS_NO',
                    text: replaceLocale('C/S No'),
                    autoSizeColumn: true,
                },
                {
                    xtype: 'datecolumn',
                    dataIndex: 'PO_DATE',
                    width: 80,
                    format: 'Y-m-d',
                    text: replaceLocale('PO일자'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'PO_NO',
                    width: 80,
                    text: replaceLocale('PO/No'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'PR',
                    width: 80,
                    text: replaceLocale('PR'),
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'CUST_ITEM_CODE',
                    width: 100,
                    text: replaceLocale('업체품목코드'),
                },
                {
                    xtype: 'gridcolumn',
                    text: replaceLocale('사업장'),
                    width: 80,
                    dataIndex: 'PLANT_NAME',
                },
                {
                    xtype: 'gridcolumn',
                    align: 'center',
                    dataIndex: 'OPMAN_NAME',
                    width: 90,
                    text: replaceLocale('최종수정자'),
                },
                {
                    xtype: 'datecolumn',
                    dataIndex: 'OPTIME',
                    format: 'Y-m-d H:i',
                    width: 120,
                    text: replaceLocale('최종수정일시'),
                },
            ],
        },
    ],
});
