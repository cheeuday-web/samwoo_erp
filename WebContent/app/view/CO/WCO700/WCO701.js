Ext.define('iPlusERP.view.CO.WCO700.WCO701', {
  extend: 'Ext.panel.Panel',
  xtype: 'WCO701',
  controller: 'WCO701',
  viewModel: 'WCO701',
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
          layout: 'hbox',
          defaults: {
            margin: '0 5 5 0',
          },
          items: [
            {
              xtype: 'button',
              itemId: 'btn_SearchDate01',
              dfLink: 'df_Search01',
              text: '계획일',
              iconAlign: 'right',
              // iconCls: 'x-fa fa-caret-down',
              ui: 'btnCls_other3',
              ytype: true,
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
                    padding: '5 0',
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
              itemId: 'btn_SearchDate02',
              dfLink: 'df_Search02',
              text: '실행일',
              iconAlign: 'right',
              // iconCls: 'x-fa fa-caret-down',
              ui: 'btnCls_other3',
              ytype: true,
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
                    itemId: 'df_Search02_FromDate',
                    emptyText: 'From',
                    width: 130,
                    padding: '5 0',
                  },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search02_ToDate',
                    emptyText: 'To',
                    width: 130,
                  },
                  {
                    xtype: 'button',
                    itemId: 'btn_Apply2',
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
                    xtype: 'combobox',
                    itemId: 'cboBomFlag',
                    emptyText: 'BOM등록',
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{cboStore_01}',
                    },
                    autoEl: {
                      'data-qtip': 'BOM등록',
                    },
                    forceSelection: true,
                  },
                  {
                    xtype: 'combobox',
                    itemId: 'cboStopProd',
                    emptyText: '단종품 미포함',
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{cboStore_02}',
                    },
                    autoEl: {
                      'data-qtip': '단종품 미포함',
                    },
                    forceSelection: true,
                  },
                  {
                    xtype: 'combobox',
                    itemId: 'cbf_FileType',
                    emptyText: '품목계정',
                    autoEl: {
                      'data-qtip': '품목계정',
                    },
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    queryMode: 'local',
                    bind: {
                      store: '{cboStore_MaterialFlag}',
                    },
                  },
                  {
                    xtype: 'tagfield',
                    itemId: 'cbf_PLANT',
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
                    publishes: 'value',
                    forceSelection: true,
                    editable: true,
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
              xtype: 'tbspacer',
              flex: 1,
            },
            {
              xtype: 'textfield',
              itemId: 'tf_Search',
              fieldLabel: replaceLocale('품목통합검색'),
              flex: 1,
              checkChangeBuffer: 300,
              enableKeyEvents: true,
              emptyText: '품목코드, 품목명, 규격',
              inputType: 'search',
            },
          ],
        },
      ],
    },
  ],
  items: [
    {
      xtype: 'gridpanel',
      title: replaceLocale('도면문서 관리현황'),
      itemId: 'grid_01',
      flex: 1,
      bind: {
        store: '{store_01}',
      },

      selModel: {
        type: 'spreadsheet',
        columnSelect: true,
        extensible: false,
      },

      plugins: [
        {
          ptype: 'gridexporter',
        },
        {
          ptype: 'clipboard',
        },
      ],

      tools: [
        {
          xtype: 'button',
          itemId: 'btn_WCO700_Move',
          text: replaceLocale('제품별 문서등록으로 이동'),
          ui: 'btnCls_other2',
          listeners: {
            click: 'onBtn_WCO700_Move_Click',
          },
        },
      ],
    },
  ],
});
