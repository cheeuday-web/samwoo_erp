Ext.define('iPlusERP.view.WGW001.FrmEA112', {
    extend: 'Ext.panel.Panel',
    xtype: 'FrmEA112',

    controller: 'FrmEA112',
    viewModel: {
        type: 'FrmEA112',
    },

    dockedItems: [
        {
            xtype: 'commonToolbar2',
        },
    ],
    layout: {
        type: 'hbox',
        align: 'stretch',
    },
    items: [
        {
            xtype: 'grid',
            itemId: 'gridFrmEA112_01',
            stateId: 'FrmEA112_gridFrmEA112_01',
            flex: 2,
            bind: {
                store: '{storeFrmEA112_01}',
            },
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
                                            text: replaceLocale('작성일'),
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
                                                        allowBlank: false,
                                                    },
                                                    {
                                                        xtype: 'datefield',
                                                        itemId: 'df_Search01_ToDate',
                                                        emptyText: 'To',
                                                        value: new Date(),
                                                        allowBlank: false,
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
                                            text: replaceLocale('기안일'),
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
                                                        // value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                                                        width: 130,
                                                        padding: '5 0',
                                                    },
                                                    {
                                                        xtype: 'datefield',
                                                        itemId: 'df_Search02_ToDate',
                                                        emptyText: 'To',
                                                        // value: new Date(),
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
                                            text: replaceLocale('검색어'),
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
                                                        itemId: 'tf_EA_EXE_ID',
                                                        emptyText: replaceLocale('관리번호'),
                                                        inputAttrTpl: "data-qtip='관리번호'",
                                                        inputType: 'search',
                                                        enableKeyEvents: true,
                                                    },
                                                    {
                                                        xtype: 'textfield',
                                                        itemId: 'tf_REG_MAN_NAME',
                                                        emptyText: replaceLocale('기안자'),
                                                        inputAttrTpl: "data-qtip='기안자'",
                                                        enableKeyEvents: true,
                                                        readOnlyCls: 'fieldReadOnlyCls',
                                                    },
                                                    {
                                                        xtype: 'textfield',
                                                        itemId: 'tf_TITLE_NAME',
                                                        emptyText: replaceLocale('제목'),
                                                        inputAttrTpl: "data-qtip='제목'",
                                                        inputType: 'search',
                                                        enableKeyEvents: true,
                                                    },
                                                    {
                                                        xtype: 'textfield',
                                                        itemId: 'tf_CUSTOMER_NAME',
                                                        emptyText: replaceLocale('거래처'),
                                                        inputAttrTpl: "data-qtip='거래처'",
                                                        enableKeyEvents: true,
                                                        hidden: true,
                                                    },
                                                    {
                                                        xtype: 'textfield',
                                                        itemId: 'tf_MATERIAL_CODE',
                                                        emptyText: replaceLocale('품목코드'),
                                                        inputAttrTpl: "data-qtip='품목코드'",
                                                        enableKeyEvents: true,
                                                        hidden: true,
                                                    },
                                                    {
                                                        xtype: 'textfield',
                                                        itemId: 'tf_MATERIAL_NAME',
                                                        emptyText: replaceLocale('품목명'),
                                                        inputAttrTpl: "data-qtip='품목명'",
                                                        enableKeyEvents: true,
                                                        hidden: true,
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
                                                        itemId: 'cbo_OWNER_FLAG',
                                                        emptyText: replaceLocale('소유자'),
                                                        inputAttrTpl: "data-qtip='소유자'",
                                                        queryMode: 'local',
                                                        displayField: 'CODE_NAME',
                                                        valueField: 'CODE_ID',
                                                        bind: {
                                                            store: '{cboStore_OWNER_FLAG}',
                                                        },
                                                        publishes: 'value',
                                                        editable: false,
                                                        forceSelection: true,
                                                        filterPickList: true,
                                                        value: '2',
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
            columns: [
                {
                    xtype: 'rownumberer',
                },
                {
                    text: replaceLocale('관리번호'),
                    align: 'center',
                    width: 110,
                    dataIndex: 'EA_EXE_ID',
                    renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        return value;
                    },
                },
                {
                    text: replaceLocale('결재상태'),
                    width: 70,
                    align: 'center',
                    dataIndex: 'STATUS_GBN_NAME',
                    renderer: 'onRendererGbnName',
                    filter: 'list',
                },
                {
                    text: '<i class="fas fa-paperclip"></i>',
                    dataIndex: 'DOCU_CNT',
                    width: 35,
                    align: 'center',
                    menuDisabled: true,
                    renderer: function (value) {
                        if (Number(value) > 0) {
                            value = '<i class="fas fa-paperclip"></i>';
                            return value;
                        }
                    },
                },
                {
                    text: replaceLocale('제목'),
                    flex: 1,
                    minWidth: 250,
                    dataIndex: 'EA_TITLE',
                    renderer: 'onRenderer_EA_TITLE',
                },
                {
                    xtype: 'actioncolumn',
                    text: replaceLocale('보기'),
                    items: [
                        {
                            iconCls: 'x-fas fa-search',
                            handler: 'onViewApp',
                        },
                    ],
                },
                {
                    text: replaceLocale('기안자'),
                    align: 'center',
                    dataIndex: 'REG_MAN_NAME',
                },
                {
                    xtype: 'datecolumn',
                    text: replaceLocale('기안일'),
                    dataIndex: 'TWF_DATE',
                },
            ],
        },
        {
            layout: { type: 'vbox', align: 'center', pack: 'center' },
            style: 'border-right:1px solid #eee;',
            bodyPadding: '200 5',
            items: [
                {
                    xtype: 'component',
                    html: '<i class="fa fa-angle-double-right fa-3x" aria-hidden="true"></i>',
                    cls: 'cpArrowCls',
                },
            ],
        },
        {
            xtype: 'grid',
            itemId: 'gridFrmEA112_02',
            stateId: 'FrmEA112_gridFrmEA112_02',
            title: '결재이력',
            ui: 'light',
            flex: 1,
            bind: {
                store: '{storeFrmEA112_02}',
            },
            viewConfig: {
                loadMask: false,
                enableTextSelection: true,
                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                overItemCls: 'row-over-color-none',
                getRowClass: function (record) {
                    return 'multilineGridCls';
                },
            },
            columns: [
                {
                    text: replaceLocale('사진'),
                    width: 80,
                    align: 'center',
                    dataIndex: 'BASE_NAME',
                    renderer: function (value, meta, record) {
                        var empNo = record.get('EMPLOYEE_NO').trim();

                        if (record.get('IMAGE_FLAG') == '1') {
                            value =
                                '<img class="setUserImage" src="' +
                                Ext.manifest.imageUrl +
                                'userImage/' +
                                empNo +
                                '.jpg" width="60" height="60" onerror="this.src=\'resources/images/user.png\'" />';
                        } else {
                            value = '<img class="setUserImage" src="resources/images/user.png" width="60" height="60" />';
                        }
                        return value;
                    },
                },
                {
                    text: replaceLocale('내용'),
                    flex: 1,
                    dataIndex: 'ANSWER_CNT',
                    renderer: 'rendererAnswerTime',
                },
                {
                    text: replaceLocale('구분'),
                    width: 50,
                    align: 'center',
                    dataIndex: 'ANSWER_GBN_NAME',
                    renderer: 'onRendererAnswerGbn',
                },
            ],
        },
    ],
});
