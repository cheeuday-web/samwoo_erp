/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 외주가입고등록
 * 파  일  명 : WPR206
 * 작  성  자 : 김기형
 * 작  성  일 : 2023.10.19
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 외주가입고등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR200.WPR206', {
  extend: 'Ext.panel.Panel',
  xtype: 'WPR206',

  controller: 'WPR206',
  viewModel: {
    type: 'WPR206',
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
                  text: '가입고일',
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  ytype: true,
                  menu: {
                    plain: true,
                    items: [
                      {
                        text: '기본',
                        gubun: '00',
                        handler: 'onBtn_Menu_Click',
                      },
                      { text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
                      { text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
                      {
                        text: '1개월',
                        gubun: '03',
                        handler: 'onBtn_Menu_Click',
                      },
                      { text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
                      { xtype: 'menuseparator' },
                      { text: '직접입력' },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_FromDate',
                        emptyText: 'From',
                        padding: '5 0',
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        width: 130,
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
                        itemId: 'txtSearch1',
                        emptyText: '외주처 통합검색',
                        autoEl: {
                          'data-qtip': '외주처통합검색',
                        },
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'txtSearch2',
                        emptyText: '발주번호',
                        autoEl: {
                          'data-qtip': '발주번호검색',
                        },
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'txtSearch3',
                        emptyText: '가입고번호',
                        autoEl: {
                          'data-qtip': '가입고번호검색',
                        },
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'txtSearch4',
                        emptyText: '수주번호',
                        autoEl: {
                          'data-qtip': '수주번호검색',
                        },
                        inputType: 'search',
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
                  ytype: true,
                  menu: {
                    plain: true,
                    defaults: {
                      padding: '5 0 0 0',
                    },
                    items: [
                      {
                        xtype: 'combobox',
                        itemId: 'cboPlant',
                        emptyText: replaceLocale('사업장'),
                        inputAttrTpl: '사업장',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_Plant}',
                        },
                        editable: true,
                        forceSelection: true,
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'cbo_MaterialFlag',
                        emptyText: replaceLocale('품목계정'),
                        inputAttrTpl: '품목계정',
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_OrderGbn}',
                        },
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
                  itemId: 'btn_OptionAllReset',
                  text: replaceLocale('옵션 초기화'),
                  iconCls: 'fas fa-sync',
                  ui: 'btnCls_other3',
                  hidden: true,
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
      flex: 1,
      layout: {
        type: 'border',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'gridpanel',
          itemId: 'gridFakeIn',
          width: 360,
          region: 'west',
          split: true,
          bind: {
            store: '{gridStoreFakeIn}',
          },
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              xtype: 'checkcolumn',
              text: replaceLocale('마감'),
              dataIndex: 'CLOSING_FLAG',
              disabled: true,
            },
            {
              dataIndex: 'INPUT_NO',
              text: replaceLocale('가입고번호'),
              width: 110,
              renderer: function (value, meta, record) {
                meta.tdCls = 'fontImpotantCls';
                return value;
              },
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'INPUT_DATE',
              text: replaceLocale('가입고일'),
            },
            {
              dataIndex: 'CUSTOMER_NAME',
              text: replaceLocale('외주처'),
              width: 200,
            },
            {
              dataIndex: 'INPUT_EMP_NAME',
              text: replaceLocale('작성자'),
              align: 'center',
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'OPTIME',
              text: replaceLocale('작성일'),
            },
          ],
        },
        {
          flex: 1,
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          region: 'center',
          scrollable: true,
          items: [
            {
              xtype: 'form',
              itemId: 'formMain',
              title: replaceLocale('기본정보'),
              minWidth: 1200,
              bodyPadding: 5,
              items: [
                {
                  xtype: 'fieldcontainer',
                  flex: 1,
                  layout: {
                    type: 'vbox',
                    align: 'stretch',
                  },
                  items: [
                    {
                      xtype: 'fieldcontainer',
                      flex: 1,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      items: [
                        {
                          xtype: 'fieldcontainer',
                          flex: 1,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          defaults: {
                            margin: '0 10 0 0',
                          },
                          items: [
                            {
                              xtype: 'textfield',
                              name: 'INPUT_NO',
                              fieldLabel: replaceLocale('가입고번호'),
                              defaultReadOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              readOnly: true,
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          flex: 1,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          defaults: {
                            margin: '0 10 0 0',
                          },
                          items: [
                            {
                              xtype: 'textfield',
                              name: 'INPUT_EMP_NAME',
                              fieldLabel: replaceLocale('작성자'),
                              afterLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              defaultReadOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              readOnly: true,
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          flex: 1,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          defaults: {
                            margin: '0 10 0 0',
                          },
                          items: [
                            {
                              xtype: 'datefield',
                              name: 'OPTIME',
                              fieldLabel: replaceLocale('작성일'),
                              value: new Date(),
                              afterLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              defaultReadOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              readOnly: true,
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          flex: 1,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          defaults: {
                            margin: '0 10 0 0',
                          },
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      flex: 1,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      items: [
                        {
                          xtype: 'fieldcontainer',
                          flex: 1,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          defaults: {
                            margin: '0 10 0 0',
                          },
                          items: [
                            {
                              xtype: 'datefield',
                              name: 'INPUT_DATE',
                              itemId: 'tf_INPUT_DATE',
                              fieldLabel: replaceLocale('가입고일'),
                              value: new Date(),
                              afterLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          flex: 1,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          defaults: {
                            margin: '0 10 0 0',
                          },
                          items: [
                            {
                              xtype: 'textfield',
                              name: 'CHANGE_MAN_NAME',
                              fieldLabel: replaceLocale('변경자'),
                              defaultReadOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              readOnly: true,
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          flex: 1,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          defaults: {
                            margin: '0 10 0 0',
                          },
                          items: [
                            {
                              xtype: 'datefield',
                              name: 'OPTIME2',
                              fieldLabel: replaceLocale('변경일시'),
                              format: 'Y/m/d H:i',
                              defaultReadOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              readOnly: true,
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          flex: 1,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          defaults: {
                            margin: '0 10 0 0',
                          },
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      flex: 1,
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      items: [
                        {
                          xtype: 'fieldcontainer',
                          flex: 1,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          defaults: {
                            margin: '0 10 0 0',
                          },
                          items: [
                            {
                              xtype: 'textfield',
                              name: 'CUSTOMER_CODE',
                              fieldLabel: replaceLocale('외주처코드'),
                              defaultReadOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              readOnly: true,
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          flex: 2,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          defaults: {
                            margin: '0 10 0 0',
                          },
                          items: [
                            {
                              xtype: 'textfield',
                              fieldLabel: replaceLocale('외주처명'),
                              name: 'CUSTOMER_NAME',
                              flex: 1,
                              defaultReadOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              readOnly: true,
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          flex: 1,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          defaults: {
                            margin: '0 10 0 0',
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              xtype: 'tabpanel',
              itemId: 'tabpanelMain',
              flex: 1,
              minWidth: 1200,
              minHeight: 400,
              items: [
                {
                  xtype: 'gridpanel',
                  title: replaceLocale('외주가입고 품목'),
                  itemId: 'gridFakeInItem',
                  flex: 1,
                  bind: {
                    store: '{gridStoreFakeInItem}',
                  },
                  plugins: [
                    {
                      ptype: 'cellediting',
                      clicksToEdit: 1,
                      listeners: {
                        beforeedit: 'onBeforeEditInputItem',
                        edit: 'onEditInputItem',
                      },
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
                  tbar: [
                    {
                      xtype: 'displayfield',
                      value:
                        '<i class="fas fa-info-circle"></i> ' +
                        replaceLocale(
                          '품목코드를 클릭하여 소모처리를 등록할 수 있습니다.'
                        ),
                      fieldStyle: 'color:red',
                      margin: '0 0 -4 0'
                    },
                    '->',
                    {
                      xtype: 'button',
                      itemId: 'btn_MoveOutItem',
                      text: replaceLocale('외주가입고 소모처리로 이동'),
                      margin: '0 5 0 0',
                      ui: 'btnCls_other2',
                      // disabled: true,
                      hidden: true,
                      listeners: {
                        click: 'onBtnMoveOutItem',
                      },
                    },
                    {
                      xtype: 'button',
                      itemId: 'btn_OutOrderList',
                      text: replaceLocale('외주가입고대상 불러오기'),
                      margin: '0 5 0 0',
                      ui: 'btnCls_other2',
                      listeners: {
                        click: 'onBtnFakeInputList',
                      },
                    },
                    // {
                    //     xtype: 'deleteButton',
                    //     text: replaceLocale('삭제')
                    // }
                  ],
                  columns: [
                    {
                      xtype: 'rownumberer',
                    },
                    // {
                    //     xtype: 'checkcolumn',
                    //     text: replaceLocale('선택'),
                    //     dataIndex: 'SELECT',
                    //     // renderer: function (value, meta, record) {
                    //     //     if (record.get('OUT_SOURCING_ORDER_CLOSING_FLAG')) {
                    //     //         meta.tdCls = 'x-item-disabled';
                    //     //     }
                    //     //     return new Ext.grid.column.Check().renderer(value);
                    //     // },
                    //     listeners: {
                    //         checkchange: function (column, rowIndex, checked, record) {
                    //             var grid = column.up('grid');
                    //             var store = grid.getStore();

                    //             if (checked) {
                    //                 store.each(function (record, idx) {
                    //                     if (rowIndex != idx) {
                    //                         record.set('SELECT', !checked, { dirty: false });
                    //                     }
                    //                 })
                    //             }
                    //         }
                    //     }
                    // },
                    {
                      xtype: 'checkcolumn',
                      text: replaceLocale('삭제'),
                      dataIndex: 'DELETE',
                      headerCheckbox: true,
                      locked: true,
                      renderer: function (value, meta, record) {
                        if (record.get('CNT') > 0) {
                          meta.tdCls = 'x-item-disabled';
                        }
                        return new Ext.grid.column.Check().renderer(value);
                      },
                      listeners: {
                        beforecheckchange: function (
                          column,
                          rowIndex,
                          checked,
                          record
                        ) {
                          var grid = column.up('grid');
                          var store = grid.getStore();

                          if (!record.get('REG_FLAG')) {
                            store.remove(record);
                          }
                        },
                      },
                    },
                    {
                      text: replaceLocale('품목코드'),
                      dataIndex: 'MATERIAL_CODE',
                      width: 80,
                      align: 'center',
                      locked: true,
                      renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        return value;
                      },
                    },
                    {
                      text: replaceLocale('외주품목명'),
                      dataIndex: 'MATERIAL_NAME',
                      width: 200,
                    },
                    {
                      text: replaceLocale('외주품규격'),
                      dataIndex: 'MATERIAL_SPEC',
                    },
                    {
                      text: replaceLocale('제조사'),
                      dataIndex: 'MANUFACTORY',
                    },
                    {
                      text: replaceLocale('Part No'),
                      dataIndex: 'PART_NO',
                    },
                    {
                      text: replaceLocale('단위'),
                      dataIndex: 'UNIT_NAME',
                      width: 60,
                      align: 'center',
                    },
                    {
                      xtype: 'datecolumn',
                      text: replaceLocale('납기일'),
                      dataIndex: 'DELIVERY_DATE',
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('발주량'),
                      dataIndex: 'ORDER_QTY',
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('기가입고량'),
                      dataIndex: 'INPUT_QTY',
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('가입고량'),
                      cls: 'editColumnCls',
                      dataIndex: 'INPUTING_QTY',
                    },
                    {
                      xtype: 'numbercolumn',
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('단가'),
                      cls: 'editColumnCls',
                      dataIndex: 'ORDER_UPRICE',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('금액'),
                      dataIndex: 'ORDER_AMOUNT',
                      editor: null,
                      summaryType: 'sum',
                    },
                    {
                      text: replaceLocale('비고'),
                      dataIndex: 'BIGO',
                      cls: 'editColumnCls',
                      width: 200,
                      editor: {
                        xtype: 'textfield',
                      },
                    },
                    {
                      xtype: 'checkcolumn',
                      text: replaceLocale('마감'),
                      dataIndex: 'CLOSING_FLAG',
                      disabled: true,
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('합격량'),
                      dataIndex: 'GD_QTY',
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('부적합량'),
                      dataIndex: 'NGD_QTY',
                      editor: null,
                    },
                  ],
                },
                {
                  xtype: 'gridpanel',
                  title: replaceLocale('외주가입고 소모처리'),
                  itemId: 'gridFakeInItemBom',
                  flex: 1,
                  bind: {
                    store: '{gridStoreFakeInItemBom}',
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
                  tbar: [
                    '->',
                    {
                      xtype: 'button',
                      text: replaceLocale('선택건 소모처리'),
                      ui: 'btnCls_other2',
                      listeners: {
                        click: 'onBomProcess',
                      },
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
                      locked: true,
                      // renderer: function (value, meta, record) {
                      //   if (record.get('SELECT_DISABLE_FLAG') == '1') {
                      //     meta.tdCls = 'x-item-disabled';
                      //   }
                      //   return new Ext.grid.column.Check().renderer(value);
                      // },
                      // listeners: {
                      //   checkchange: 'onCheckChange_SELECT',
                      // },
                    },
                    {
                      text: replaceLocale('상태'),
                      dataIndex: 'SELECT_DISABLE_FLAG',
                      align: 'center',
                      width: 60,
                      locked: true,
                      renderer: function (value, meta, record) {
                        if (record.get('SELECT_DISABLE_FLAG') == '1') {
                          meta.tdStyle = 'background-color:blue;color:#fff;';
                          return '처리됨';
                        } else {
                          meta.tdStyle = 'background-color:#C0C0C0;color:#fff;';
                          return '미처리';
                        }
                      },
                      // listeners: {
                      //   checkchange: 'onCheckChange_SELECT',
                      // },
                    },
                    {
                      text: replaceLocale('품목계정'),
                      dataIndex: 'MATERIAL_FLAG_NAME',
                      width: 80,
                      align: 'center',
                      locked: true,
                    },
                    {
                      text: replaceLocale('품목코드'),
                      dataIndex: 'CHILD_CODE',
                      width: 80,
                      align: 'center',
                      locked: true,
                    },
                    {
                      text: replaceLocale('품목명'),
                      dataIndex: 'MATERIAL_NAME',
                      width: 200,
                    },
                    {
                      text: replaceLocale('규격'),
                      dataIndex: 'MATERIAL_SPEC',
                    },
                    {
                      text: replaceLocale('제조사'),
                      dataIndex: 'MANUFACTORY',
                    },
                    {
                      text: replaceLocale('Part No'),
                      dataIndex: 'PART_NO',
                    },
                    {
                      text: replaceLocale('단위'),
                      dataIndex: 'UNIT_NAME',
                      width: 60,
                      align: 'center',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('소요예상수량'),
                      dataIndex: 'SUM_QTY',
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('소요수량'),
                      dataIndex: 'USE_QTY',
                      cls: 'editColumnCls',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('재고수량'),
                      dataIndex: 'NOW_QTY',
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('입고수량'),
                      dataIndex: 'INPUT_QTY',
                      editor: null,
                    },
                    {
                      text: replaceLocale('LOT정보'),
                      dataIndex: 'SYSTEM_LOT_NO',
                      width: 120,
                      editor: null,
                    },
                    {
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('창고'),
                      dataIndex: 'WAREHOUSE_NAME',
                      cls: 'editColumnCls',
                      width: 120,
                      editor: {
                        xtype: 'textfield',
                        selectOnFocus: true,
                        editable: false,
                        triggers: {
                          search: {
                            cls: 'x-form-search-trigger',
                            handler: 'onSearch_WAREHOUSE_NAME',
                          },
                          clear: {
                            cls: 'x-form-clear-trigger',
                            handler: 'onClear_WAREHOUSE_NAME',
                          },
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
    },
  ],
});
