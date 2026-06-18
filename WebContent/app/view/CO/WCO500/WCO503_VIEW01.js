// 표준BOM 등록
Ext.define('iPlusERP.view.CO.WCO500.WCO503_VIEW01', {
  extend: 'Ext.panel.Panel',
  xtype: 'WCO503_VIEW01',
  controller: 'WCO503_VIEW01_CT',
  viewModel: 'WCO503_ST',
  layout: {
    type: 'vbox',
    align: 'stretch',
  },

  items: [
    {
      flex: 1,
      minWidth: 1200,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'component',
          itemId: 'cp_Depth',
        },
        {
          xtype: 'form',
          title: '표준BOM 보기',
          itemId: 'form_BOM',
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          bodyPadding: 5,
          items: [
            {
              xtype: 'fieldset',
              title: replaceLocale('품목정보'),
              layout: {
                type: 'vbox',
                align: 'stretch',
              },
              items: [
                {
                  xtype: 'fieldcontainer',
                  layout: 'hbox',
                  fieldDefaults: {
                    labelWidth: 90,
                  },
                  items: [
                    {
                      xtype: 'textfield',
                      name: 'MATERIAL_CODE',
                      fieldLabel: '제품코드',
                      labelAlign: 'right',
                      labelSeparator: ' ',
                      allowBlank: false,
                      editable: false,
                      readOnlyCls: 'fieldReadOnlyCls',
                      readOnly: true,
                      triggers: {
                        search: {
                          cls: 'x-form-search-trigger',
                          handler: 'onOpenWindow',
                        },
                      },
                    },
                    {
                      xtype: 'textfield',
                      name: 'MATERIAL_NAME',
                      fieldLabel: '품목명',
                      labelAlign: 'right',
                      labelSeparator: ' ',
                      readOnlyCls: 'fieldReadOnlyCls',
                      readOnly: true,
                    },
                    {
                      xtype: 'textfield',
                      name: 'MATERIAL_SPEC',
                      fieldLabel: '규격',
                      labelAlign: 'right',
                      labelSeparator: ' ',
                      readOnlyCls: 'fieldReadOnlyCls',
                      readOnly: true,
                    },
                    {
                      xtype: 'textfield',
                      name: 'MATERIAL_FLAG_NAME',
                      fieldLabel: '품목계정',
                      labelAlign: 'right',
                      labelSeparator: ' ',
                      readOnlyCls: 'fieldReadOnlyCls',
                      readOnly: true,
                    },
                    {
                      xtype: 'textfield',
                      name: 'UNIT_NAME',
                      fieldLabel: '단위',
                      labelAlign: 'right',
                      labelSeparator: ' ',
                      readOnlyCls: 'fieldReadOnlyCls',
                      readOnly: true,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          xtype: 'tabpanel',
          flex: 1,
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
                  xtype: 'fieldcontainer',
                  flex: 1,
                  layout: 'hbox',
                  defaults: {
                    margin: '0 1 0 0',
                  },
                  items: [
                    {
                      xtype: 'segmentedbutton',
                      items: [
                        {
                          itemId: 'btn_ViewGrid',
                          iconCls: 'x-fa fa-table',
                          text: '그리드보기',
                          pressed: true,
                        },
                        {
                          itemId: 'btn_ViewTree',
                          iconCls: 'x-fa fa-sitemap',
                          text: '트리보기',
                        },
                      ],
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_Move_WCO505_VW',
                      ui: 'btnCls_other2',
                      text: 'BOM역전개로 이동',
                    },
                    {
                      xtype: 'button',
                      ui: 'btnCls_other2',
                      text: '자재재고',
                      hidden: true,
                    },
                    {
                      xtype: 'button',
                      ui: 'btnCls_other2',
                      text: '엑셀파일 복사해서 입력하기',
                      hidden: true,
                    },
                    {
                      xtype: 'button',
                      ui: 'btnCls_other2',
                      text: '다른제품 표준BOM에서 복사',
                      hidden: true,
                    },
                    {
                      xtype: 'textfield',
                      itemId: 'tf_Search2',
                      fieldLabel: '문자열검색',
                      labelAlign: 'right',
                      labelSeparator: ' ',
                      labelWidth: 90,
                      flex: 1,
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
                    {
                      xtype: 'textfield',
                      itemId: 'tf_Search3',
                      fieldLabel: '문자열검색',
                      labelAlign: 'right',
                      labelSeparator: ' ',
                      labelWidth: 90,
                      flex: 1,
                      checkChangeBuffer: 300,
                      enableKeyEvents: true,
                      hidden: true,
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
              items: [
                {
                  xtype: 'treepanel',
                  itemId: 'tree_BOM',
                  flex: 1,
                  rootVisible: true,
                  rowLines: true,
                  useArrows: true,
                  hidden: true,
                  viewConfig: {
                    emptyText: '<center>데이터가 없습니다.</center>',
                    stripeRows: true,
                    enableTextSelection: false,
                    getRowClass: function (record) {
                      if (record.get('DELETE_FLAG') == '1') {
                        return 'RowFontColor1';
                      } else {
                        if (record.get('OWNER_ITEM_FLAG') == '1') {
                          return 'RowBackColor5';
                        }
                      }
                    },
                    listeners: {
                      refresh: function (dataview) {
                        Ext.each(dataview.panel.columns, function (column) {
                          column.menuDisabled = true;
                          column.sortable = false;
                          column.autoSize();
                        });
                      },
                    },
                  },
                  columns: [
                    {
                      xtype: 'treecolumn',
                      text: '구성품명',
                      width: 300,
                      style: 'text-align:center;',
                      align: 'left',
                      menuDisabled: true,
                      sortable: false,
                      dataIndex: 'MATERIAL_NAME',
                      renderer: 'onRenderer_Search2',
                    },
                    {
                      xtype: 'gridcolumn',
                      align: 'center',
                      minWidth: 50,
                      dataIndex: 'MATERIAL_FLAG_NAME',
                      text: '품목</br>계정',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MATERIAL_SPEC',
                      text: '규격',
                      renderer: 'onRenderer_Search2',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MANUFACTORY',
                      text: '제조사',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'PART_NO',
                      text: 'Part No.',
                    },
                    {
                      xtype: 'numbercolumn',
                      align: 'end',
                      dataIndex: 'NEED_QUNTINITY',
                      minWidth: 100,
                      format: '0,000.000',
                      text: '소요량',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'ETC',
                      text: '비고',
                    },
                    {
                      xtype: 'numbercolumn',
                      align: 'end',
                      dataIndex: 'LEAD_TIME',
                      text: '구매소요일',
                    },
                    {
                      xtype: 'numbercolumn',
                      align: 'end',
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
                      align: 'center',
                      dataIndex: 'NOT_PUR_PLAN_DATE',
                      text: '단종예정일',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'REG_MAN_NAME',
                      text: '최종등록자',
                    },
                    {
                      xtype: 'datecolumn',
                      align: 'center',
                      dataIndex: 'REG_TIME',
                      format: 'Y-m-d',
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
                  xtype: 'gridpanel',
                  itemId: 'grid_BOM',
                  flex: 1,
                  bind: {
                    store: '{gridStore_BOM}',
                  },
                  viewConfig: {
                    emptyText: '<center>데이터가 없습니다.</center>',
                    stripeRows: true,
                    enableTextSelection: true,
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
                      text: 'No',
                      width: 50,
                    },
                    {
                      xtype: 'gridcolumn',
                      align: 'center',
                      dataIndex: 'BOM_LEVEL',
                      text: '레벨',
                      renderer: function (value, meta, record) {
                        meta.tdStyle = 'font-weight:bold;';
                        return value;
                      },
                    },
                    {
                      xtype: 'gridcolumn',
                      align: 'center',
                      minWidth: 50,
                      dataIndex: 'MATERIAL_FLAG_NAME',
                      text: '품목</br>계정',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'CHILD_CODE',
                      text: '구성품코드',
                      renderer: 'onRenderer_Search',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MATERIAL_NAME',
                      text: '구성품명',
                      renderer: 'onRenderer_Search',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MATERIAL_SPEC',
                      text: '규격',
                      renderer: 'onRenderer_Search',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'MANUFACTORY',
                      text: '제조사',
                      renderer: 'onRenderer_Search',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'PART_NO',
                      text: 'Part No',
                      renderer: 'onRenderer_Search',
                    },
                    {
                      xtype: 'numbercolumn',
                      align: 'end',
                      dataIndex: 'NEED_QUNTINITY',
                      minWidth: 100,
                      format: '0,000.000',
                      text: '소요량',
                      editor: {
                        xtype: 'numberfield',
                        fieldStyle: 'text-align:right;',
                        decimalPrecision: 3,
                        selectOnFocus: true,
                        hideTrigger: true,
                        keyNavEnabled: false,
                        mouseWheelEnabled: false,
                      },
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'ETC',
                      text: '비고',
                    },
                    {
                      xtype: 'numbercolumn',
                      align: 'end',
                      dataIndex: 'LEAD_TIME',
                      text: '구매소요일',
                    },
                    {
                      xtype: 'numbercolumn',
                      align: 'end',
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
                      align: 'center',
                      dataIndex: 'NOT_PUR_PLAN_DATE',
                      text: '단종예정일',
                    },
                    {
                      xtype: 'gridcolumn',
                      dataIndex: 'REG_MAN_NAME',
                      text: '최종등록자',
                    },
                    {
                      xtype: 'datecolumn',
                      align: 'center',
                      dataIndex: 'REG_TIME',
                      format: 'Y-m-d',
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
    },
  ],
});
