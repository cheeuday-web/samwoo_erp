Ext.define('iPlusERP.view.common.window.AddMaterial', {
  extend: 'Ext.window.Window',
  xtype: 'AddMaterial',
  title: replaceLocale('품목 선택'),
  controller: 'AddMaterial',
  viewModel: {
    type: 'AddMaterial',
  },

  width: '80%',
  height: '80%',

  layout: {
    type: 'hbox',
    align: 'stretch',
  },

  bodyPadding: 5,

  items: [
    {
      flex: 2,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      stateful: true,
      stateId:
        'AddMaterial_panel_V1' + window.sessionStorage.getItem('loginFlagUser'),
      items: [
        {
          xtype: 'grid',
          itemId: 'gridMain',
          stateId: 'AddMaterial_gridMain',
          columnLines: true,
          flex: 2,
          bind: {
            store: '{gridStoreMain}',
          },
          stateful: true,
          stateId:
            'AddMaterial_gridMain_V1' +
            window.sessionStorage.getItem('loginFlagUser'),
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
                                emptyText: '품목코드',
                                autoEl: {
                                  'data-qtip': '품목코드',
                                },
                                enableKeyEvents: true,
                              },
                              {
                                xtype: 'textfield',
                                itemId: 'SearchItemName',
                                emptyText: '품목명',
                                autoEl: {
                                  'data-qtip': '품목명',
                                },
                                enableKeyEvents: true,
                              },
                              {
                                xtype: 'textfield',
                                itemId: 'SearchItemSpec',
                                emptyText: '규격',
                                autoEl: {
                                  'data-qtip': '규격',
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
                                autoEl: {
                                  'data-qtip': '사업장',
                                },
                                queryMode: 'local',
                                displayField: 'CODE_NAME',
                                valueField: 'CODE_ID',
                                bind: {
                                  store: '{cboStore_Plant}',
                                },
                                editable: true,
                              },
                              {
                                xtype: 'tagfield',
                                itemId: 'cbo_MaterialFlag',
                                emptyText: replaceLocale('품목계정'),
                                autoEl: {
                                  'data-qtip': '품목계정',
                                },
                                queryMode: 'local',
                                displayField: 'CODE_NAME',
                                valueField: 'CODE_ID',
                                bind: {
                                  store: '{cboStore_MaterialFlag}',
                                },
                                publishes: 'value',
                                editable: true,
                                forceSelection: true,
                                filterPickList: true,
                              },
                              {
                                xtype: 'combobox',
                                itemId: 'cbo_itemKind1',
                                emptyText: '대분류',
                                autoEl: {
                                  'data-qtip': '대분류',
                                },
                                queryMode: 'local',
                                displayField: 'CODE_NAME',
                                valueField: 'CODE_ID',
                                bind: {
                                  store: '{storeCboItemKind1}',
                                },
                                editable: false,
                                forceSelection: true,
                              },
                              {
                                xtype: 'combobox',
                                itemId: 'cbo_itemKind2',
                                emptyText: '중분류',
                                autoEl: {
                                  'data-qtip': '중분류',
                                },
                                queryMode: 'local',
                                displayField: 'CODE_NAME',
                                valueField: 'CODE_ID',
                                bind: {
                                  store: '{storeCboItemKind2}',
                                },
                                editable: false,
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
                          flex: 1,
                        },
                        {
                          xtype: 'textfield',
                          itemId: 'tf_Search',
                          fieldLabel: replaceLocale('통합검색'),
                          emptyText: '품목코드, 품목명, 규격으로 검색',
                          enableKeyEvents: true,
                          flex: 2,
                          listeners: {
                            keyup: 'onKeyUp_Search',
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
              xtype: 'checkcolumn',
              text: replaceLocale('선택'),
              dataIndex: 'SELECT',
            },
            {
              text: replaceLocale('사업장'),
              align: 'center',
              width: 60,
              dataIndex: 'PLANT_NAME',
            },
            {
              text: replaceLocale('품목계정'),
              width: 70,
              align: 'center',
              dataIndex: 'MATERIAL_FLAG_NAME',
            },
            {
              text: '대분류',
              align: 'center',
              dataIndex: 'ITEM_KIND_NAME1',
            },
            {
              text: '중분류',
              align: 'center',
              dataIndex: 'ITEM_KIND_NAME2',
            },
            {
              dataIndex: 'MATERIAL_CODE',
              text: '품목코드',
              align: 'center',
              width: gColdWidth_MaterialCode,
              renderer: function (value, meta, record) {
                meta.tdCls = 'fontImpotantCls';
                return value;
              },
            },
            {
              dataIndex: 'MATERIAL_NAME',
              text: '품목명',
              width: gColdWidth_MaterialName,
              renderer: 'onRendererSearch',
            },
            {
              dataIndex: 'MATERIAL_SPEC',
              text: '규격',
              width: gColdWidth_MaterialSpec,
              renderer: 'onRendererSearch',
            },
            {
              dataIndex: 'PART_NO',
              text: 'Part No',
              width: gColdWidth_PartNo,
            },
            {
              dataIndex: 'MANUFACTORY',
              text: '제조사',
              width: gColdWidth_Manufactory,
            },
            {
              align: 'center',
              width: gColdWidth_Unit,
              dataIndex: 'UNIT_NAME',
              text: '단위',
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'LEAD_TIME',
              format: '0,000',
              text: '구매소요일',
            },
            {
              xtype: 'checkcolumn',
              text: '표준<br>BOM',
              dataIndex: 'BOM_FLAG',
              disabled: true,
            },
            {
              xtype: 'checkcolumn',
              text: '검사<br>여부',
              disabled: true,
              dataIndex: 'INSPECTFLAG',
            },
            {
              xtype: 'checkcolumn',
              text: 'LOT관리<br>여부',
              disabled: true,
              width: 70,
              dataIndex: 'LOT_FLAG',
            },
          ],
        },
        {
          xtype: 'grid',
          itemId: 'gridSub',
          flex: 1,
          title: '창고별 재고',
          stateId: 'AddMaterial_gridSub',
          bind: {
            store: '{gridStoreSub}',
          },
          stateful: true,
          stateId:
            'AddMaterial_gridSub_V1' +
            window.sessionStorage.getItem('loginFlagUser'),
          tools: [
            {
              xtype: 'displayfield',
              value:
                '<span style="font-weight;color:#000;">[기준일 : 현재일]</span>',
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              text: replaceLocale('품목계정'),
              width: 70,
              dataIndex: 'MATERIAL_FLAG_NAME',
            },
            {
              dataIndex: 'MATERIAL_CODE',
              width: gColdWidth_MaterialCode,
              align: 'center',
              text: replaceLocale('품목코드'),
            },
            {
              dataIndex: 'MATERIAL_NAME',
              width: gColdWidth_MaterialName,
              text: replaceLocale('품목명'),
            },
            {
              width: gColdWidth_MaterialSpec,
              dataIndex: 'MATERIAL_SPEC',
              text: replaceLocale('규격'),
            },
            {
              dataIndex: 'PART_NO',
              width: gColdWidth_PartNo,
              text: 'Part No',
            },
            {
              dataIndex: 'MANUFACTORY',
              width: gColdWidth_Manufactory,
              text: replaceLocale('제조사'),
            },
            {
              align: 'center',
              width: gColdWidth_Unit,
              dataIndex: 'MATERIAL_UNIT',
              text: replaceLocale('단위'),
            },
            {
              width: 150,
              dataIndex: 'WAREHOUSE_NAME',
              text: replaceLocale('창고'),
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'CUR_QTY',
              text: replaceLocale('현재고량'),
            },
          ],
        },
      ],
    },
    {
      width: 50,
      itemId: 'multiBtn',
      layout: { type: 'vbox', align: 'center', pack: 'center' },
      style: 'border-left:1px solid #eee;border-right:1px solid #eee;',
      items: [
        {
          xtype: 'button',
          itemId: 'btn_Right',
          iconCls: 'x-fa fa-angle-right',
          ui: 'btnCls_other2',
        },
        {
          xtype: 'button',
          itemId: 'btn_DoubleRight',
          margin: '5 0 20 0',
          iconCls: 'x-fa fa-angle-double-right',
          ui: 'btnCls_other2',
        },
        {
          xtype: 'button',
          itemId: 'btn_Left',
          margin: '5 0 0 0',
          iconCls: 'x-fa fa-angle-left',
          ui: 'btnCls_other2',
        },
        {
          xtype: 'button',
          itemId: 'btn_DoubleLeft',
          margin: '5 0 0 0',
          iconCls: 'x-fa fa-angle-double-left',
          ui: 'btnCls_other2',
        },
      ],
    },
    {
      xtype: 'grid',
      itemId: 'gridSelect',
      flex: 1,
      bind: {
        store: '{gridStoreSelect}',
      },
      stateful: true,
      stateId:
        'AddMaterial_gridSelect_V1_' +
        window.sessionStorage.getItem('loginFlagUser'),
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          xtype: 'checkcolumn',
          text: replaceLocale('삭제'),
          dataIndex: 'DELETE',
        },
        {
          text: replaceLocale('사업장'),
          align: 'center',
          width: 60,
          dataIndex: 'PLANT_NAME',
        },
        {
          text: replaceLocale('품목계정'),
          width: 70,
          align: 'center',
          dataIndex: 'MATERIAL_FLAG_NAME',
        },
        {
          text: '대분류',
          align: 'center',
          dataIndex: 'ITEM_KIND_NAME1',
        },
        {
          text: '중분류',
          align: 'center',
          dataIndex: 'ITEM_KIND_NAME2',
        },
        {
          dataIndex: 'MATERIAL_CODE',
          text: '품목코드',
          align: 'center',
          width: gColdWidth_MaterialCode,
        },
        {
          dataIndex: 'MATERIAL_NAME',
          text: '품목명',
          width: gColdWidth_MaterialName,
        },
        {
          dataIndex: 'MATERIAL_SPEC',
          text: '규격',
          width: gColdWidth_MaterialSpec,
        },
        {
          dataIndex: 'PART_NO',
          text: 'Part No',
          width: gColdWidth_PartNo,
        },
        {
          dataIndex: 'MANUFACTORY',
          text: '제조사',
          width: gColdWidth_Manufactory,
        },
        {
          align: 'center',
          width: gColdWidth_Unit,
          dataIndex: 'UNIT_NAME',
          text: '단위',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'LEAD_TIME',
          format: '0,000',
          text: '구매소요일',
        },
        {
          xtype: 'checkcolumn',
          text: '표준<br>BOM',
          dataIndex: 'BOM_FLAG',
          disabled: true,
        },
        {
          xtype: 'checkcolumn',
          text: '검사<br>여부',
          disabled: true,
          dataIndex: 'INSPECTFLAG',
        },
        {
          xtype: 'checkcolumn',
          text: 'LOT관리<br>여부',
          disabled: true,
          width: 70,
          dataIndex: 'LOT_FLAG',
        },
      ],
    },
  ],
  bbar: {
    ui: 'footer',
    items: [
      '->',
      {
        xtype: 'button',
        itemId: 'btn_Apply',
        text: replaceLocale('적용'),
      },
      {
        xtype: 'button',
        text: replaceLocale('닫기'),
        // ui: 'btnCls_other2',
        listeners: {
          click: function (btn) {
            btn.up('window').close();
          },
        },
      },
    ],
  },
});
