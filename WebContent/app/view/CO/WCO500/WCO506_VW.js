// 표준BOM 현황
Ext.define('iPlusERP.view.CO.WCO500.WCO506_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WCO506_VW',

    controller: 'WCO506_CT',
    viewModel: 'WCO506_ST',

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
            scrollable: true,
            layout: {
                type: 'hbox',
                align: 'stretch',
            },
            defaults: {
                anchor: '100%',
                flex: 1,
                margin: '0 10 0 0',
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
                            items: [
                                {
                                    xtype: 'combobox',
                                    fieldLabel: '품목계정',
                                    itemId: 'combo_01',
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
                                    valueField: 'CODE_ID',
                                    bind: {
                                        store: '{storeCombo_01}',
                                    },
                                    value: '1120402',
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            items: [
                                {
                                    xtype: 'combobox',
                                    itemId: 'combo_05',
                                    fieldLabel: '사용구분',
                                    displayField: 'CODE_NAME_FULL',
                                    valueField: 'CODE_ID2',
                                    bind: {
                                        store: '{storeCombo_05}',
                                    },
                                    value: '0',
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
                                    xtype: 'textfield',
                                    itemId: 'tf_Search',
                                    fieldLabel: '통합검색',
                                    emptyText: '',
                                    inputType: 'search',
                                    flex: 1,
                                    checkChangeBuffer: 300,
                                    enableKeyEvents: true,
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
                            items: [
                                {
                                    xtype: 'combobox',
                                    itemId: 'combo_02',
                                    fieldLabel: '대분류',
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
                                    valueField: 'CODE_ID',
                                    bind: {
                                        store: '{storeCombo_02}',
                                    },
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            items: [
                                {
                                    xtype: 'combobox',
                                    itemId: 'combo_03',
                                    fieldLabel: '중분류',
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
                                    valueField: 'CODE_ID',
                                    bind: {
                                        store: '{storeCombo_03}',
                                    },
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            items: [
                                {
                                    xtype: 'combobox',
                                    itemId: 'combo_04',
                                    fieldLabel: '소분류',
                                    queryMode: 'local',
                                    displayField: 'CODE_NAME',
                                    valueField: 'CODE_ID',
                                    bind: {
                                        store: '{storeCombo_04}',
                                    },
                                },
                            ],
                        },
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            hidden: true,
                            items: [
                                {
                                    xtype: 'combobox',
                                    itemId: 'cbo_SearchGubun',
                                    fieldLabel: '조회구분',
                                    displayField: 'CODE_NAME',
                                    valueField: 'CODE_ID',
                                    bind: {
                                        store: '{cboStore_SearchGubun}',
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
            title: '표준BOM 구매원가현황',
            itemId: 'grid_Material',
            flex: 1,
            minHeight: 200,
            bind: '{gridStore_Material}',
            viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: true,
                enableTextSelection: true,
                getRowClass: function (record) {
                    return record.get('DELETE_FLAG') == '0' ? '' : 'RowFontColor1';
                },
            },
            tools: [
                {
                    xtype: 'button',
                    itemId: 'btn_Move_WCO503_VW',
                    text: '표준BOM 등록으로 바로가기',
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
                    align: 'center',
                    width: 80,
                    dataIndex: 'MATERIAL_FLAG_NAME',
                    text: '품목</br>계정',
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_CODE',
                    text: '품목코드',
                    align: 'center',
                    width: gColdWidth_MaterialCode,
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_NAME',
                    text: '품목명',
                    width: gColdWidth_MaterialName,
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MATERIAL_SPEC',
                    text: '규격',
                    width: gColdWidth_MaterialSpec,
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'PART_NO',
                    text: 'Part No',
                    width: gColdWidth_PartNo,
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'MANUFACTORY',
                    text: '제조사',
                    width: gColdWidth_Manufactory,
                },
                {
                    xtype: 'gridcolumn',
                    align: 'center',
                    width: 80,
                    dataIndex: 'UNIT_NAME',
                    text: '단위',
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'SAFE_INVOICE',
                    text: '안전재고',
                    width: 80,
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'LEAD_TIME',
                    text: '구매소요일',
                    width: 80,
                },
                {
                    xtype: 'numbercolumn',
                    dataIndex: 'STANDARD_PRICE',
                    text: '표준단가',
                    width: 80,
                },
            ],
        },
        {
            xtype: 'tabpanel',
            itemId: 'tabpanel_Main',
            flex: 2,
            activeTab: 0,
            items: [
                {
                    title: '표준BOM(Bill of Material)등록',
                    layout: {
                        type: 'vbox',
                        align: 'stretch',
                    },
                    tbar: [
                        {
                            xtype: 'segmentedbutton',
                            margin: '0 5 0 0',
                            items: [
                                {
                                    itemId: 'btn_ViewGrid',
                                    iconCls: 'x-fa fa-table',
                                    text: '그리드보기',
                                    ui: 'default-small',
                                    pressed: true,
                                },
                                {
                                    itemId: 'btn_ViewTree',
                                    iconCls: 'x-fa fa-sitemap',
                                    ui: 'default-small',
                                    text: '트리보기',
                                },
                            ],
                        },
                        {
                            xtype: 'button',
                            itemId: 'btn_Move_WCO505_VW',
                            ui: 'btnCls_other2',
                            margin: '0 5 0 0',
                            text: 'BOM역전개로 이동',
                        },
                        {
                            xtype: 'button',
                            ui: 'btnCls_other2',
                            text: '자재재고',
                            margin: '0 5 0 0',
                            hidden: true,
                        },
                        {
                            xtype: 'button',
                            ui: 'btnCls_other2',
                            text: '엑셀파일 복사해서 입력하기',
                            margin: '0 5 0 0',
                            hidden: true,
                        },
                        {
                            xtype: 'tbspacer',
                            flex: 1,
                        },
                        {
                            xtype: 'textfield',
                            itemId: 'tf_Search2',
                            fieldLabel: '문자열검색',
                            flex: 1,
                            checkChangeBuffer: 300,
                            enableKeyEvents: true,
                            inputType: 'search',
                        },
                        {
                            xtype: 'textfield',
                            itemId: 'tf_Search3',
                            fieldLabel: '문자열검색',
                            hidden: true,
                            flex: 1,
                            checkChangeBuffer: 300,
                            enableKeyEvents: true,
                            inputType: 'search',
                        },
                    ],
                    items: [
                        {
                            xtype: 'gridpanel',
                            itemId: 'grid_BOM',
                            flex: 1,
                            bind: {
                                store: '{gridStore_BOM}',
                            },
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                getRowClass: function (record) {
                                    if (record.get('DELETE_FLAG') == '1') {
                                        return 'RowFontColor1';
                                    } else {
                                        if (record.get('OWNER_ITEM_FLAG') == '1') {
                                            return 'RowBackColor5';
                                        }
                                    }
                                },
                            },
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    align: 'center',
                                    dataIndex: 'BOM_LEVEL',
                                    text: '레벨',
                                    width: 50,
                                    renderer: function (value, meta, record) {
                                        meta.tdStyle = 'font-weight:bold;';
                                        return value;
                                    },
                                },
                                {
                                    xtype: 'gridcolumn',
                                    align: 'center',
                                    width: 80,
                                    dataIndex: 'MATERIAL_FLAG_NAME',
                                    text: '품목</br>계정',
                                    renderer: 'onRenderer_Search',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'CHILD_CODE',
                                    text: '품목코드',
                                    align: 'center',
                                    width: gColdWidth_MaterialCode,
                                    renderer: 'onRenderer_Search',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'MATERIAL_NAME',
                                    text: '품목명',
                                    width: gColdWidth_MaterialName,
                                    renderer: 'onRenderer_Search',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'MATERIAL_SPEC',
                                    text: '규격',
                                    width: gColdWidth_MaterialSpec,
                                    renderer: 'onRenderer_Search',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'PART_NO',
                                    text: 'Part No',
                                    width: gColdWidth_PartNo,
                                    renderer: 'onRenderer_Search',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'MANUFACTORY',
                                    text: '제조사',
                                    width: gColdWidth_Manufactory,
                                    renderer: 'onRenderer_Search',
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'NEED_QUNTINITY',
                                    format: '0,000.###',
                                    text: '소요량',
                                    editor: {
                                        xtype: 'numberfield',
                                        decimalPrecision: 3,
                                    },
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'INPUT_UPRICE',
                                    text: '구매단가',
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'NEED_AMT',
                                    text: '구매금액',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'CUSTOMER_NAME',
                                    align: 'center',
                                    widht: 200,
                                    text: '구매처',
                                },
                                {
                                    xtype: 'datecolumn',
                                    align: 'center',
                                    dataIndex: 'LAST_DATE',
                                    text: '최근입고일',
                                },
                            ],
                        },
                        {
                            xtype: 'treepanel',
                            itemId: 'tree_BOM',
                            flex: 1,
                            rootVisible: true,
                            rowLines: true,
                            useArrows: true,
                            hidden: true,
                            cls: 'treeClsDept',
                            viewConfig: {
                                enableTextSelection: true,
                                emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
                                getRowClass: function (record) {
                                    if (record.get('DELETE_FLAG') == '1') {
                                        return 'RowFontColor1';
                                    } else {
                                        if (record.get('OWNER_ITEM_FLAG') == '1') {
                                            return 'RowBackColor5';
                                        }
                                    }
                                },
                            },
                            columns: [
                                {
                                    xtype: 'treecolumn',
                                    text: '품목명',
                                    width: 300,
                                    sortable: false,
                                    dataIndex: 'MATERIAL_NAME',
                                    renderer: 'onRenderer_Search2',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    align: 'center',
                                    width: 80,
                                    dataIndex: 'MATERIAL_FLAG_NAME',
                                    text: '품목</br>계정',
                                    renderer: 'onRenderer_Search',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'CHILD_CODE',
                                    text: '품목코드',
                                    align: 'center',
                                    width: gColdWidth_MaterialCode,
                                    renderer: 'onRenderer_Search',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'MATERIAL_NAME',
                                    text: '품목명',
                                    width: gColdWidth_MaterialName,
                                    renderer: 'onRenderer_Search',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'MATERIAL_SPEC',
                                    text: '규격',
                                    width: gColdWidth_MaterialSpec,
                                    renderer: 'onRenderer_Search',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'PART_NO',
                                    text: 'Part No',
                                    width: gColdWidth_PartNo,
                                    renderer: 'onRenderer_Search',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'MANUFACTORY',
                                    text: '제조사',
                                    width: gColdWidth_Manufactory,
                                    renderer: 'onRenderer_Search',
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'NEED_QUNTINITY',
                                    format: '0,000.###',
                                    text: '소요량',
                                    editor: {
                                        xtype: 'numberfield',
                                        decimalPrecision: 3,
                                    },
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'INPUT_UPRICE',
                                    text: '구매단가',
                                },
                                {
                                    xtype: 'numbercolumn',
                                    dataIndex: 'NEED_AMT',
                                    text: '구매금액',
                                },
                                {
                                    xtype: 'gridcolumn',
                                    dataIndex: 'CUSTOMER_NAME',
                                    align: 'center',
                                    widht: 200,
                                    text: '구매처',
                                },
                                {
                                    xtype: 'datecolumn',
                                    align: 'center',
                                    dataIndex: 'LAST_DATE',
                                    text: '최근입고일',
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
});
