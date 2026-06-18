Ext.define('iPlusERP.view.MA.WM500.WMA528_REMAKE_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WMA528_REMAKE_VW',
  controller: 'WMA528_REMAKE_CT',
  viewModel: 'WMA528_REMAKE_ST',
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
      title: replaceLocale('상세검색'),
      flex: 1,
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
                  itemId: 'btn_SearchDate01',
                  dfLink: 'df_Search01',
                  text: '출고(요청)일',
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
                        format: 'Y-m-d',
                        width: 120,
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        editable: false,
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_ToDate',
                        emptyText: 'To',
                        format: 'Y-m-d',
                        width: 120,
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, 1),
                        editable: false,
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
                  text: '선택사항',
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  hidden: false,
                  menu: [
                    {
                      xtype: 'combobox',
                      itemId: 'cboPlant',
                      emptyText: '사업장',
                      autoEl: {
                        'data-qtip': '사업장',
                      },
                      queryMode: 'local',
                      displayField: 'CODE_NAME_FULL',
                      valueField: 'CODE_ID2',
                      bind: {
                        store: '{storeCombo_Plant}',
                      },
                      forceSelection: true,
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
                          iconCls: 'x-fa fa-refresh',
                          text: '초기화',
                        },
                      ],
                    },
                  ],
                },

                {
                  xtype: 'tbspacer',
                  flex: 1,
                },
                {
                  xtype: 'combo',
                  itemId: 'combo_Warehouse',
                  fieldLabel: '출고창고',
                  labelSeparator: '',
                  labelAlign: 'right',
                  labelWidth: 90,
                  editable: false,
                  queryMode: 'local',
                  displayField: 'WAREHOUSE_NAME',
                  valueField: 'WAREHOUSE_CODE',
                  bind: {
                    store: '{cboStore_Warehouse}',
                  },
                  enableKeyEvents: true,
                  editable: false,
                  value: '0',
                },
                {
                  xtype: 'textfield',
                  itemId: 'tf_Search',
                  fieldLabel: '품목통합검색',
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
  /*
  tbar: [
    {
      xtype: 'fieldset',
      title: '상세검색',
      flex: 1,
      layout: 'hbox',
      defaults: {
        margin: '0 5 5 0',
      },
      collapsible: true,
      items: [
        {
          xtype: 'button',
          itemId: 'btn_SearchDate01',
          dfLink: 'df_Search01',
          text: '출고(요청)일',
          iconAlign: 'right',
          // iconCls: 'x-fa fa-caret-down',
          ui: 'btnCls_other3',
          menu: [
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
              format: 'Y-m-d',
              width: 120,
              value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
              editable: false,
            },
            {
              xtype: 'datefield',
              itemId: 'df_Search01_ToDate',
              emptyText: 'To',
              format: 'Y-m-d',
              width: 120,
              value: Ext.Date.add(new Date(), Ext.Date.MONTH, 1),
              editable: false,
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
        {
          xtype: 'button',
          itemId: 'btn_SearchDate02',
          dfLink: 'df_Search02',
          text: '납기일',
          iconAlign: 'right',
          // iconCls: 'x-fa fa-caret-down',
          ui: 'btnCls_other3',
          hidden: true,
          menu: [
            { text: '기본', gubun: '00', handler: 'onBtn_Menu_Click' },
            { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
            { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
            { text: '1개월', gubun: '03', handler: 'onBtn_Menu_Click' },
            { text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
            { xtype: 'menuseparator' },
            { text: '직접입력' },
            {
              xtype: 'datefield',
              itemId: 'df_Search02_ToDate',
              emptyText: 'To',
              format: 'Y-m-d',
              width: 120,
              editable: false,
            },
            {
              xtype: 'datefield',
              itemId: 'df_Search02_FromDate',
              emptyText: 'From',
              format: 'Y-m-d',
              width: 120,
              editable: false,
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
        {
          xtype: 'button',
          ytype: true,
          text: '검색어',
          iconAlign: 'right',
          // iconCls: 'x-fa fa-caret-down',
          ui: 'btnCls_other3',
          hidden: true,
          menu: [
            {
              xtype: 'textfield',
              itemId: 'serchCustName',
              emptyText: '거래처통합검색',
              autoEl: {
                'data-qtip': '거래처통합검색',
              },
              enableKeyEvents: true,
            },
            {
              xtype: 'textfield',
              itemId: 'SearchItem',
              emptyText: '품목통합검색',
              autoEl: {
                'data-qtip': '품목통합검색',
              },
              enableKeyEvents: true,
            },
            { xtype: 'menuseparator' },
            {
              xtype: 'textfield',
              itemId: 'serchOrderNo',
              emptyText: '수주번호',
              autoEl: {
                'data-qtip': '수주번호',
              },
              enableKeyEvents: true,
            },
            {
              xtype: 'toolbar',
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
                  iconCls: 'x-fa fa-refresh',
                  text: '초기화',
                },
              ],
            },
          ],
        },
        {
          xtype: 'button',
          text: '선택사항',
          iconAlign: 'right',
          // iconCls: 'x-fa fa-caret-down',
          ui: 'btnCls_other3',
          hidden: false,
          menu: [
            {
              xtype: 'combobox',
              itemId: 'cboPlant',
              emptyText: '사업장',
              autoEl: {
                'data-qtip': '사업장',
              },
              queryMode: 'local',
              displayField: 'CODE_NAME_FULL',
              valueField: 'CODE_ID2',
              bind: {
                store: '{storeCombo_Plant}',
              },
              forceSelection: true,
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
                  iconCls: 'x-fa fa-refresh',
                  text: '초기화',
                },
              ],
            },
          ],
        },
        {
          xtype: 'tbspacer',
          flex: 1,
        },
        {
          xtype: 'combo',
          itemId: 'combo_Warehouse',
          fieldLabel: '출고창고',
          labelSeparator: '',
          labelAlign: 'right',
          labelWidth: 90,
          editable: false,
          queryMode: 'local',
          displayField: 'WAREHOUSE_NAME',
          valueField: 'WAREHOUSE_CODE',
          bind: {
            store: '{cboStore_Warehouse}',
          },
          enableKeyEvents: true,
          editable: false,
          value: '0',
        },
        {
          xtype: 'textfield',
          itemId: 'tf_Search',
          fieldLabel: '통합검색',
          emptyText: '품목코드, 품목명, 규격, 제조사, Part_No, 요청부서, 요청자, 연관번호',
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
              hidden: false,
            },
          },
        },
      ],
    },
  ],
  */

  /*
  dockedItems: [
    {
      xtype: 'commonToolbar4',
      baseParams: {
        MODULE_ID: 'D0000', // 프로그램 모듈 최상부모코드
        FORM_ID: 'WMA528_REMAKE_VW', // 프로그램 화면명
      },
    },
    {
      xtype: 'container',
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      margin: '0 5',
      items: [
        {
          xtype: 'fieldset',
          title: '상세검색',
          flex: 1,
          layout: 'hbox',
          defaults: {
            margin: '0 5 5 0',
          },
          collapsible: true,
          items: [
            {
              xtype: 'button',
              itemId: 'btn_SearchDate01',
              dfLink: 'df_Search01',
              text: '출고(요청)일',
              iconAlign: 'right',
              // iconCls: 'x-fa fa-caret-down',
              ui: 'btnCls_other3',
              menu: [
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
                  format: 'Y-m-d',
                  width: 120,
                  value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                  editable: false,
                },
                {
                  xtype: 'datefield',
                  itemId: 'df_Search01_ToDate',
                  emptyText: 'To',
                  format: 'Y-m-d',
                  width: 120,
                  value: Ext.Date.add(new Date(), Ext.Date.MONTH, 1),
                  editable: false,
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
            {
              xtype: 'button',
              itemId: 'btn_SearchDate02',
              dfLink: 'df_Search02',
              text: '납기일',
              iconAlign: 'right',
              // iconCls: 'x-fa fa-caret-down',
              ui: 'btnCls_other3',
              hidden: true,
              menu: [
                { text: '기본', gubun: '00', handler: 'onBtn_Menu_Click' },
                { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
                { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
                { text: '1개월', gubun: '03', handler: 'onBtn_Menu_Click' },
                { text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
                { xtype: 'menuseparator' },
                { text: '직접입력' },
                {
                  xtype: 'datefield',
                  itemId: 'df_Search02_ToDate',
                  emptyText: 'To',
                  format: 'Y-m-d',
                  width: 120,
                  editable: false,
                },
                {
                  xtype: 'datefield',
                  itemId: 'df_Search02_FromDate',
                  emptyText: 'From',
                  format: 'Y-m-d',
                  width: 120,
                  editable: false,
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
            {
              xtype: 'button',
              ytype: true,
              text: '검색어',
              iconAlign: 'right',
              // iconCls: 'x-fa fa-caret-down',
              ui: 'btnCls_other3',
              hidden: true,
              menu: [
                {
                  xtype: 'textfield',
                  itemId: 'serchCustName',
                  emptyText: '거래처통합검색',
                  autoEl: {
                    'data-qtip': '거래처통합검색',
                  },
                  enableKeyEvents: true,
                },
                {
                  xtype: 'textfield',
                  itemId: 'SearchItem',
                  emptyText: '품목통합검색',
                  autoEl: {
                    'data-qtip': '품목통합검색',
                  },
                  enableKeyEvents: true,
                },
                { xtype: 'menuseparator' },
                {
                  xtype: 'textfield',
                  itemId: 'serchOrderNo',
                  emptyText: '수주번호',
                  autoEl: {
                    'data-qtip': '수주번호',
                  },
                  enableKeyEvents: true,
                },
                {
                  xtype: 'toolbar',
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
                      iconCls: 'x-fa fa-refresh',
                      text: '초기화',
                    },
                  ],
                },
              ],
            },
            {
              xtype: 'button',
              text: '선택사항',
              iconAlign: 'right',
              // iconCls: 'x-fa fa-caret-down',
              ui: 'btnCls_other3',
              hidden: false,
              menu: [
                {
                  xtype: 'combobox',
                  itemId: 'cboPlant',
                  emptyText: '사업장',
                  autoEl: {
                    'data-qtip': '사업장',
                  },
                  queryMode: 'local',
                  displayField: 'CODE_NAME_FULL',
                  valueField: 'CODE_ID2',
                  bind: {
                    store: '{storeCombo_Plant}',
                  },
                  forceSelection: true,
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
                      iconCls: 'x-fa fa-refresh',
                      text: '초기화',
                    },
                  ],
                },
              ],
            },
            {
              xtype: 'tbspacer',
              flex: 1,
            },
            {
              xtype: 'combo',
              itemId: 'combo_Warehouse',
              fieldLabel: '출고창고',
              labelSeparator: '',
              labelAlign: 'right',
              labelWidth: 90,
              editable: false,
              queryMode: 'local',
              displayField: 'WAREHOUSE_NAME',
              valueField: 'WAREHOUSE_CODE',
              bind: {
                store: '{cboStore_Warehouse}',
              },
              enableKeyEvents: true,
              editable: false,
              value: '0',
            },
            {
              xtype: 'textfield',
              itemId: 'tf_Search',
              fieldLabel: '통합검색',
              emptyText: '품목코드, 품목명, 규격, 제조사, Part_No, 요청부서, 요청자, 연관번호',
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
                  hidden: false,
                },
              },
            },
          ],
        },
      ],
    },
  ],
  */
  items: [
    {
      xtype: 'grid',
      itemId: 'grid_OutExe1',
      flex: 1.5,
      bind: {
        store: '{gridStore_OutExe1}',
      },
      viewConfig: {
        emptyText: '<center>데이터가 없습니다.</center>',
        stripeRows: false,
        enableTextSelection: true,
        listeners: {
          refresh: function (dataview) {
            Ext.each(dataview.panel.columns, function (column) {
              if (column.autoSizeColumn === true) column.autoSize();
            });
          },
        },
      },
      features: [
        {
          ftype: 'summary',
          dock: 'bottom',
        },
      ],

      columns: [
        {
          xtype: 'rownumberer',
          width: gColdWidth_RowNumber3,
          text: 'No',
        },

        {
          xtype: 'checkcolumn',
          width: 40,
          dataIndex: 'SELECT',
          text: '선택',
          sortable: false,
          locked: true,
          headerCheckbox: true,
          listeners: {
            headercheckchange: function (column, checked, e, eOpts) {
              var grid = column.up('grid');
              var store = grid.getStore();

              store.each(function (record) {
                if (Number(record.get('LOT_CNT')) == 0 || Number(record.get('LOT_CNT')) > 1) {
                  record.set('SELECT', false);
                } else {
                  record.set('SELECT', true);
                }
              });
            },
          },
          renderer: function (value, meta, record) {
            if (Number(record.get('LOT_CNT')) == 0 || Number(record.get('LOT_CNT')) > 1) {
              meta.tdCls = 'x-item-disabled';
            }
            return new Ext.ux.CheckColumn().renderer(value);
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'OUTPUT_REQ_NO',
          width: gColdWidth_MainKeyNo,
          align: 'center',
          text: '출고의뢰번호',
          locked: true,
          hidden: true,
        },
        {
          xtype: 'datecolumn',
          align: 'center',
          format: 'Y-m-d',
          width: gColdWidth_Date,
          dataIndex: 'OUT_DATE',
          text: '출고요청일',
          locked: true,
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          text: '품목정보',
          locked: true,
          columns: [
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_CODE',
              text: '품목코드',
              width: gColdWidth_MaterialCode,
              align: 'center',
              locked: true,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_NAME',
              width: gColdWidth_MaterialName,
              text: '품목명',
              locked: true,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MATERIAL_SPEC',
              width: gColdWidth_MaterialSpec,
              text: '규격',
              locked: true,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'PART_NO',
              width: gColdWidth_PartNo,
              text: 'Part No',
              locked: true,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MANUFACTORY',
              width: gColdWidth_Manufactory,
              text: '제조사',
              locked: true,
            },
            {
              xtype: 'gridcolumn',
              width: gColdWidth_Unit,
              dataIndex: 'UNIT_NAME',
              text: '단위',
              align: 'center',
              locked: true,
            },
          ],
        },
        {
          xtype: 'numbercolumn',
          width: gColdWidth_Qty1,
          align: 'end',
          format: '0,000.0',
          dataIndex: 'SAVE_TIME_STOCK_QTY',
          text: '재고량',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_QTY',
          align: 'end',
          format: '0,000.0',
          width: gColdWidth_Qty1,
          text: '출고<br>의뢰량',
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'OUTPUT_QTY',
          align: 'end',
          format: '0,000.0',
          width: gColdWidth_Qty - 30,
          text: '기출고량',
          renderer: function (value, meta, record) {
            if (Number(value) > 0) {
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'OUTPUT_REMAIN_QTY',
          align: 'end',
          format: '0,000.0',
          width: gColdWidth_Qty - 30,
          text: '출고<br>잔량',
          renderer: function (value, meta, record) {
            if (Number(value) > 0) {
              meta.tdStyle = 'color : blue';
              return value > 0 ? Ext.util.Format.number(value, '0,000.0') : '';
            }
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'USE_NAME',
          width: 60,
          align: 'left',
          text: '사용용도',
          text: '사용<br>용도',
          autoSizeColumn: true,
          editor: {
            xtype: 'textfield',
            itemId: 'col_useName',
            editable: false,
            triggers: {
              search: {
                cls: 'x-form-search-trigger',
                handler: 'onOpenWindow',
              },
            },
          },
          menuDisabled: 'false',
          sortable: false,
        },
        {
          xtype: 'gridcolumn',
          width: 100,
          dataIndex: 'INPUT_WAREHOUSE_NAME',
          text: '입고창고',
          enableKeyEvents: true,
          menuDisabled: 'false',
          sortable: true,
        },
        {
          align: 'center',
          dataIndex: 'IN_WL_CODE',
          text: 'IN_LOCATION_CODE',
          menuDisabled: 'false',
          sortable: false,
          hidden: true,
        },
        {
          align: 'left',
          dataIndex: 'IN_WL_NAME',
          width: 80,
          name: 'IN_LOCATION_NAME',

          text: 'LOCATION<br>(입고)',
          //                    cls: 'columnCls01',
          menuDisabled: 'false',
          sortable: false,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'OUTPUT_DEPTNM',
          width: gColdWidth_DeptNm,
          text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span> 출고부서',
          cls: 'columnCls01',
          editor: {
            xtype: 'textfield',
            itemId: 'col_OutputDept',
            editable: false,
            triggers: {
              search: {
                cls: 'x-form-search-trigger',
                handler: 'onOpenWindow',
              },
            },
          },
          menuDisabled: 'false',
          sortable: false,
          hidden: true,
        },
        {
          xtype: 'gridcolumn',
          width: 80,
          dataIndex: 'OUTPUT_EMPNM',
          text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span> 출고담당자',
          cls: 'columnCls01',
          hidden: true,
        },
        {
          xtype: 'gridcolumn',
          width: 80,
          dataIndex: 'ORDER_CHARGE_NAME',
          text: '요청자',
          //                    cls: 'columnCls01'
        },
        {
          xtype: 'gridcolumn',
          style: 'text-align:center;',
          text: '연관번호',
          columns: [
            {
              xtype: 'gridcolumn',
              dataIndex: 'T_ORDER_NO_01',
              text: 'C/S No',
              width: gColdWidth_MainKeyNo,
              align: 'left',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'T_ORDER_NO_02',
              width: gColdWidth_MainKeyNo,
              text: '생산의뢰번호',
              aalign: 'left',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'SERIAL_NO',
              width: gColdWidth_MainKeyNo * 2,
              text: 'S/NO',
              align: 'left',
            },
          ],
        },

        {
          xtype: 'gridcolumn',
          width: 150,
          dataIndex: 'REMARK',
          text: '비고',
          editor: {
            xtype: 'textfield',
            selectOnFocus: true,
          },
        },
      ],
    },
    {
      layout: 'center',
      style: 'border-bottom:1px solid #eee;',
      bodyPadding: '5 0',
      items: [
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'button',
              itemId: 'btn_MoveOutPlan',
              text: '<span style="font-size:14px;">자재출고처리대상 적용(Lot선택)</span>',
              ui: 'btnCls_other6',
              padding: 7,
              iconCls: 'x-fa fa-angle-double-down fa-2x',
            },
          ],
        },
      ],
    },
    {
      xtype: 'form',
      itemId: 'form_Main',
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      flex: 1,
      trackResetOnLoad: true, // form loadRecord시 초기값을 변경해줌
      items: [
        {
          xtype: 'grid',
          itemId: 'grid_OutExe2',
          title: '<span style="font-weight:bold;color:#3892D4;">|</span> 자재출고처리',
          ui: 'light',
          flex: 1,
          bind: {
            store: '{gridStore_OutExe2}',
          },
          viewConfig: {
            stripeRows: false,
            enableTextSelection: true,
            listeners: {
              refresh: function (dataview) {
                Ext.each(dataview.panel.columns, function (column) {
                  column.sortable = false;
                });
              },
            },
          },
          tbar: [
            {
              xtype: 'textfield',
              fieldLabel: '출고번호',
              name: 'OUTPUT_NO',
              itemId: 'tf_OutputNo',
              labelAlign: 'right',
              labelSeparator: ' ',
              labelWidth: 50,
              editable: false,
              triggers: {
                search: {
                  cls: 'x-form-search-trigger',
                  handler: 'onOpenWindow',
                },
              },
            },
            {
              xtype: 'datefield',
              itemId: 'dfOutputDate',
              name: 'OUTPUT_DATE',
              fieldLabel: '출고일',
              value: new Date(),
              beforeLabelTextTpl: ['<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'],
              labelAlign: 'right',
              labelSeparator: ' ',
              labelWidth: 90,
              altFormats: 'Ymd',
              format: 'Y-m-d',
              readOnly: false,
            },
            {
              xtype: 'textfield',
              labelAlign: 'right',
              name: 'OUTPUT_DATE_ORIGIN',
              itemId: 'tf_OutPutDate_Origin',
              maxWidth: 80,
              flex: 1,
              fieldLabel: '',
              labelSeparator: ' ',
              labelWidth: 90,
              hidden: true,
            },
            {
              xtype: 'textfield',
              labelAlign: 'right',
              itemId: 'tf_ClosingDate',
              maxWidth: 80,
              flex: 1,
              fieldLabel: '',
              labelSeparator: ' ',
              labelWidth: 90,
              hidden: true,
            },
            {
              xtype: 'displayfield',
              itemId: 'tf_Info',
              fieldStyle: 'font-weight:bold; font-size:14px; color:#FF696A',
            },
          ],
          plugins: [
            {
              ptype: 'cellediting',
              clicksToEdit: 1,
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
              width: gColdWidth_RowNumber3,
              text: 'No',
            },
            {
              xtype: 'datecolumn',
              align: 'center',
              format: 'Y-m-d',
              width: gColdWidth_Date,
              dataIndex: 'OUTPUT_DATE',
              text: '출고일',
              locked: true,
              hidden: true,
            },
            {
              xtype: 'datecolumn',
              align: 'center',
              format: 'Y-m-d',
              width: gColdWidth_Date,
              dataIndex: 'OUT_DATE',
              text: '출고요청일',
              locked: true,
              hidden: false,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'OUTPUT_SEQNO',
              text: 'OUTPUT_SEQNO',
              width: gColdWidth_MainKeyNo,
              align: 'center',
              locked: true,
              hidden: true,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'OUTPUT_REQ_NO',
              text: 'OUTPUT_REQ_NO',
              width: gColdWidth_MainKeyNo,
              align: 'center',
              locked: true,
              hidden: true,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'MAT_SEQ',
              text: 'MAT_SEQ',
              width: gColdWidth_MaterialCode,
              align: 'center',
              locked: true,
              hidden: true,
            },
            {
              xtype: 'gridcolumn',
              style: 'text-align:center;',
              text: '품목정보',
              locked: true,
              columns: [
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MATERIAL_CODE',
                  text: '품목코드',
                  width: gColdWidth_MaterialCode,
                  align: 'center',
                  locked: true,
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MATERIAL_NAME',
                  width: gColdWidth_MaterialName,
                  text: '품목명',
                  locked: true,
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MATERIAL_SPEC',
                  width: gColdWidth_MaterialSpec,
                  text: '규격',
                  locked: true,
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'PART_NO',
                  width: gColdWidth_PartNo,
                  text: 'Part No',
                  locked: true,
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'MANUFACTORY',
                  width: gColdWidth_Manufactory,
                  text: '제조사',
                  locked: true,
                },
                {
                  xtype: 'gridcolumn',
                  width: gColdWidth_Unit,
                  dataIndex: 'UNIT_NAME',
                  text: '단위',
                  align: 'center',
                  locked: true,
                },
              ],
            },
            {
              xtype: 'numbercolumn',
              width: gColdWidth_Qty1,
              align: 'end',
              format: '0,000.0',
              dataIndex: 'SAVE_TIME_STOCK_QTY',
              text: '재고량',
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'ORDER_QTY',
              align: 'end',
              format: '0,000.0',
              width: gColdWidth_Qty1,
              text: '요청량',
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'OUTPUT_QTY',
              align: 'end',
              format: '0,000.0',
              width: gColdWidth_Qty1,
              text: '출고량',
              cls: 'columnCls01',
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'USE_NAME',
              width: 70,
              align: 'left',
              text: '사용용도',
              cls: 'columnCls01',
              autoSizeColumn: true,
              menuDisabled: 'false',
              sortable: false,
            },
            {
              xtype: 'gridcolumn',
              width: 100,
              dataIndex: 'INPUT_WAREHOUSE_NAME',
              text: '입고창고',
              cls: 'columnCls01',
              enableKeyEvents: true,
              menuDisabled: 'false',
              sortable: false,
            },
            {
              align: 'center',
              dataIndex: 'IN_WL_CODE',
              text: 'IN_LOCATION_CODE',
              menuDisabled: 'false',
              sortable: false,
              hidden: true,
            },
            {
              align: 'left',
              dataIndex: 'IN_WL_NAME',
              width: 80,
              name: 'IN_LOCATION_NAME',
              text: '저장위치<br>(입고)',
              cls: 'columnCls01',
              menuDisabled: 'false',
              sortable: false,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'OUTPUT_WAREHOUSE_CODE',
              text: '출고창고',
              cls: 'columnCls01',
              menuDisabled: 'false',
              sortable: false,
              hidden: true,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'OUTPUT_WAREHOUSE_NAME',
              text: '출고창고',
              cls: 'columnCls01',
              menuDisabled: 'false',
              sortable: false,
            },
            {
              align: 'center',
              dataIndex: 'OUT_WL_CODE',
              text: 'OUT_LOCATION_CODE',
              menuDisabled: 'false',
              sortable: false,
              hidden: true,
            },
            {
              align: 'left',
              width: 80,
              dataIndex: 'OUT_WL_NAME',
              name: 'OUT_LOCATION_NAME',
              text: '저장위치<br>(출고)',
              cls: 'columnCls01',
              menuDisabled: 'false',
              sortable: false,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'LOT_INFO',
              width: 80,
              align: 'center',
              text: 'LOT No',
              cls: 'columnCls01',
              menuDisabled: 'false',
              sortable: false,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'OUTPUT_DEPTNM',
              width: gColdWidth_DeptNm,
              text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span> 출고부서',
              cls: 'columnCls01',
              editor: {
                xtype: 'textfield',
                itemId: 'col_OutputDept',
                editable: false,
                triggers: {
                  search: {
                    cls: 'x-form-search-trigger',
                    handler: 'onOpenWindow',
                  },
                },
              },
              menuDisabled: 'false',
              sortable: false,
              hidden: true,
            },
            {
              xtype: 'gridcolumn',
              width: 80,
              dataIndex: 'OUTPUT_EMPNM',
              text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span> 출고담당자',
              cls: 'columnCls01',
              hidden: true,
            },
            {
              align: 'left',
              dataIndex: 'DEFAULT_WL_CODE',
              width: 80,
              cls: 'columnCls01',
              menuDisabled: 'false',
              sortable: false,
              hidden: true,
            },
            {
              align: 'left',
              dataIndex: 'DEFAULT_WL_NAME',
              width: 80,
              text: '저장위치<br>(기본)',
              cls: 'columnCls01',
              menuDisabled: 'false',
              sortable: false,
            },
            {
              xtype: 'gridcolumn',
              width: 80,
              dataIndex: 'ORDER_CHARGE_NAME',
              text: '요청자',
              //cls: 'columnCls01'
            },
            {
              xtype: 'gridcolumn',
              style: 'text-align:center;',
              text: '연관번호',
              columns: [
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'T_ORDER_NO_01',
                  text: 'C/S No',
                  width: gColdWidth_MainKeyNo,
                  align: 'left',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'T_ORDER_NO_02',
                  width: gColdWidth_MainKeyNo,
                  text: '생산의뢰번호',
                  align: 'left',
                },
                {
                  xtype: 'gridcolumn',
                  dataIndex: 'SERIAL_NO',
                  width: gColdWidth_MainKeyNo,
                  text: 'S/NO',
                  align: 'left',
                },
              ],
            },

            {
              xtype: 'gridcolumn',
              width: 250,
              dataIndex: 'REMARK',
              text: '비고',
              editor: {
                xtype: 'textfield',
                selectOnFocus: true,
              },
            },
            {
              xtype: 'gridcolumn',
              align: 'center',
              width: 70,
              dataIndex: 'LAST_SAVE_CHARGE',
              text: '최종수정자',
            },
            {
              xtype: 'datecolumn',
              align: 'center',
              format: 'Y-m-d H:i:s',
              width: gColdWidth_Time,
              dataIndex: 'LAST_SAVE_TIME',
              text: '최종수정일',
            },
            {
              xtype: 'checkcolumn',
              style: 'text-align:center;',
              width: 40,
              dataIndex: 'DELETE_FLAG',
              align: 'center',
              headerCheckbox: false,
              text: '삭제',
              menuDisabled: 'false',
              sortable: false,
              renderer: function (value, meta, record, row, col) {
                if (record.get('OUT_FLAG') == '0') {
                  meta.tdCls = 'x-item-disabled';
                }
                return new Ext.ux.CheckColumn().renderer(value);
              },
            },
            {
              xtype: 'gridcolumn',
              text: '출고의뢰번호',
              width: gColdWidth_MainKeyNo,
              dataIndex: 'OUTPUT_REQ_NO',
              hidden: true,
            },
          ],
        },
      ],
    },
  ],
});
