// 표준BOM 현황
Ext.define('iPlusERP.view.CO.WCO500.WCO504_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WCO504_VW',
  controller: 'WCO504_CT',
  viewModel: 'WCO504_ST',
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
                  text: '선택사항',
                  iconAlign: 'right',
                  // iconCls: 'x-7fa fa-caret-down',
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
                        itemId: 'combo_01',
                        emptyText: '품목계정',
                        autoEl: {
                          'data-qtip': '품목계정',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        queryMode: 'local',
                        bind: {
                          store: '{storeCombo_01}',
                        },
                        value: '1120402',
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'combo_05',
                        emptyText: '사용구분',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        queryMode: 'local',
                        bind: {
                          store: '{storeCombo_05}',
                        },
                        value: '0',
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'combo_02',
                        emptyText: '대분류',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        queryMode: 'local',
                        bind: {
                          store: '{storeCombo_02}',
                        },
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'combo_03',
                        emptyText: '중분류',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        queryMode: 'local',
                        bind: {
                          store: '{storeCombo_03}',
                        },
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'combo_04',
                        emptyText: '소분류',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        queryMode: 'local',
                        bind: {
                          store: '{storeCombo_04}',
                        },
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'combo_05',
                        emptyText: '사용구분',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        queryMode: 'local',
                        bind: {
                          store: '{storeCombo_05}',
                        },
                        value: '0',
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'cbo_SearchGubun',
                        emptyText: '조회구분',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        queryMode: 'local',
                        bind: {
                          store: '{cboStore_SearchGubun}',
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
                  labelAlign: 'right',
                  labelSeparator: ' ',
                  labelWidth: 90,
                  flex: 2,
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
      title: '표준BOM 현황',
      itemId: 'grid_Material',
      flex: 1,
      minHeight: 200,
      bind: '{gridStore_Material}',
      stateful: true,
      stateId:
        'WCO504_grid_Material_V1' +
        window.sessionStorage.getItem('loginFlagUser'),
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
          dataIndex: 'STANDARD_PRICE',
          format: '0,000.####',
          text: '표준단가',
          width: 80,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'LEAD_TIME',
          text: '구매소요일',
          width: 80,
        },

        {
          xtype: 'gridcolumn',
          text: '내/외자',
          align: 'center',
          width: 50,
          dataIndex: 'FLOWINOUT',
          renderer: 'onRenderer_FLOWINOUT',
        },
        {
          xtype: 'checkcolumn',
          text: '안전재고 미달<br>팝업알림',
          disabled: true,
          width: 120,
          dataIndex: 'SAFE_INVOICE_CALL_FLAG',
        },
        {
          xtype: 'checkcolumn',
          text: '검사<br>여부',
          disabled: true,
          dataIndex: 'INSPECTFLAG',
        },
        {
          xtype: 'checkcolumn',
          text: '단종<br>여부',
          disabled: true,
          dataIndex: 'NOT_PUR_FLAG',
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'NOT_PUR_PLAN_DATE',
          text: '단종예정일',
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'NOT_PUR_DATE',
          text: '단종일',
        },
        {
          xtype: 'checkcolumn',
          text: 'LOT관리<br>여부',
          disabled: true,
          width: 100,
          dataIndex: 'LOT_FLAG',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ETC',
          text: '비고',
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
              sortableColumns: false,
              stateful: true,
              stateId:
                'WCO504_grid_BOM_V1' +
                window.sessionStorage.getItem('loginFlagUser'),
              viewConfig: {
                enableTextSelection: true,
                emptyText:
                  '<center>' +
                  replaceLocale('데이터가 없습니다.') +
                  '</center>',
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
                  locked: true,
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'BOM_LEVEL',
                  text: '레벨',
                  width: 50,
                  locked: true,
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
                  xtype: 'gridcolumn',
                  align: 'center',
                  width: 80,
                  dataIndex: 'UNIT_NAME',
                  text: '단위',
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
                  xtype: 'gridcolumn',
                  dataIndex: 'ETC',
                  text: '비고',
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'LEAD_TIME',
                  text: '구매소요일',
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'SAFE_INVOICE',
                  text: '안전재고',
                },
                {
                  xtype: 'checkcolumn',
                  dataIndex: 'INSPECTFLAG',
                  disabled: true,
                  text: '입고</br>검사',
                },
                {
                  dataIndex: 'CUSTOMER_NAME',
                  text: '구매거래처',
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'INPUT_UPRICE',
                  text: '구매단가',
                },
                // {
                //     xtype: 'datecolumn',
                //     dataIndex: 'NOT_PUR_PLAN_DATE',
                //     text: '단종예정일',
                // },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'REG_MAN_NAME',
                  align: 'center',
                  text: '최종등록자',
                },
                {
                  xtype: 'datecolumn',
                  align: 'center',
                  dataIndex: 'REG_TIME',
                  text: '최종등록일',
                },
                {
                  xtype: 'checkcolumn',
                  dataIndex: 'DELETE_FLAG',
                  disabled: true,
                  text: '삭제</br>여부',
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
              sortableColumns: false,
              viewConfig: {
                enableTextSelection: true,
                emptyText:
                  '<center>' +
                  replaceLocale('데이터가 없습니다.') +
                  '</center>',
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
                  xtype: 'gridcolumn',
                  align: 'center',
                  width: 80,
                  dataIndex: 'UNIT_NAME',
                  text: '단위',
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
                  xtype: 'gridcolumn',
                  dataIndex: 'ETC',
                  text: '비고',
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'LEAD_TIME',
                  text: '구매소요일',
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'SAFE_INVOICE',
                  text: '안전재고',
                },
                {
                  xtype: 'checkcolumn',
                  dataIndex: 'INSPECTFLAG',
                  disabled: true,
                  text: '입고</br>검사',
                },
                {
                  xtype: 'datecolumn',
                  dataIndex: 'NOT_PUR_PLAN_DATE',
                  text: '단종예정일',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'REG_MAN_NAME',
                  align: 'center',
                  text: '최종등록자',
                },
                {
                  xtype: 'datecolumn',
                  align: 'center',
                  dataIndex: 'REG_TIME',
                  text: '최종등록일',
                },
                {
                  xtype: 'checkcolumn',
                  dataIndex: 'DELETE_FLAG',
                  disabled: true,
                  text: '삭제</br>여부',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
});
