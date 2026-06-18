/***************************************************************************
 * 프로그램명 : 생산관리 > 외주관리 > 외주발주등록
 * 파  일  명 : WPR204
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.14
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 : 외주발주등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR200.WPR204', {
  extend: 'Ext.panel.Panel',
  xtype: 'WPR204',

  controller: 'WPR204',
  viewModel: {
    type: 'WPR204',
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
                  text: '발주일',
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
                        emptyText: '품목통합검색',
                        autoEl: {
                          'data-qtip': '품목통합검색',
                        },
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'txtSearch2',
                        emptyText: '외주처검색',
                        autoEl: {
                          'data-qtip': '외주처검색',
                        },
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'txtSearch3',
                        emptyText: '발주번호',
                        autoEl: {
                          'data-qtip': '발주번호검색',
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
          itemId: 'gridOutOrder',
          width: 360,
          region: 'west',
          split: true,
          bind: {
            store: '{gridStoreOutOrder}',
          },
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              dataIndex: 'OUTORDER_NO',
              text: replaceLocale('발주번호'),
              width: 110,
              renderer: function (value, meta, record) {
                meta.tdCls = 'fontImpotantCls';
                return value;
              },
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'ORDER_DATE',
              text: replaceLocale('발주일'),
            },
            {
              dataIndex: 'CUSTOMER_NAME',
              text: replaceLocale('외주처'),
              width: 200,
            },
            {
              dataIndex: 'ORDER_EMP_NAME',
              text: replaceLocale('발주작성자'),
              align: 'center',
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
                              name: 'OUTORDER_NO',
                              fieldLabel: replaceLocale('발주번호'),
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
                              name: 'ORDER_EMP_NAME',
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
                              name: 'ORDER_DATE',
                              fieldLabel: replaceLocale('발주일'),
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
                              itemId: 'tf_CUSTOMER_CODE',
                              fieldLabel: replaceLocale('외주처'),
                              afterLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              allowBlank: false,
                              editable: false,
                              fieldStyle: 'background-color:#eee;',
                              triggers: {
                                search: {
                                  cls: 'x-form-search-trigger',
                                  handler: 'onSearch_CUSTOMER_CODE',
                                },
                              },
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
                          items: [
                            {
                              xtype: 'textfield',
                              name: 'CUST_TEL',
                              fieldLabel: replaceLocale('외주처전화번호'),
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
                              xtype: 'combo',
                              name: 'SETTLE_COND_CODE',
                              fieldLabel: replaceLocale('결제조건'),
                              afterLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{storeCombo_SettleConn}',
                              },
                              allowBlank: false,
                              value: '002',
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
                          items: [
                            {
                              xtype: 'textfield',
                              name: 'GETSPOT',
                              fieldLabel: replaceLocale('납품처'),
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
                              name: 'GETADD',
                              fieldLabel: replaceLocale('납품처주소'),
                              flex: 1,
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
                          flex: 3,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          items: [
                            {
                              xtype: 'textareafield',
                              name: 'REFERENCE',
                              fieldLabel: replaceLocale('참고사항'),
                              flex: 1,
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
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      defaults: {
                        margin: '0 10 0 0',
                      },
                      items: [
                        {
                          xtype: 'fieldset',
                          title: '거래처 담당자',
                          flex: 1,
                          items: [
                            {
                              xtype: 'fieldcontainer',
                              flex: 1,
                              items: [
                                // {
                                //     xtype: 'textfield',
                                //     name: 'CUST_CHARGE_NAME',
                                //     fieldLabel: replaceLocale('담당자'),
                                //     editable: false,
                                //     fieldStyle: 'background-color:#eee;',
                                //     triggers: {
                                //         search: {
                                //             cls: 'x-form-search-trigger',
                                //             handler: 'onSearch_CUSTOMER_CODE'
                                //         }
                                //     }
                                // },
                                {
                                  xtype: 'textfield',
                                  name: 'CUST_CHARGE_NAME',
                                  fieldLabel: replaceLocale('담당자'),
                                },
                                {
                                  xtype: 'textfield',
                                  name: 'CUST_FAX',
                                  fieldLabel: replaceLocale('팩스번호'),
                                },
                                {
                                  xtype: 'textfield',
                                  name: 'CUST_CHARGE_HP',
                                  fieldLabel: replaceLocale('핸드폰번호'),
                                },
                              ],
                            },
                          ],
                        },
                        {
                          xtype: 'fieldset',
                          title: '금액 정보',
                          flex: 1,
                          items: [
                            {
                              xtype: 'fieldcontainer',
                              flex: 1,
                              items: [
                                {
                                  xtype: 'numberfield',
                                  name: 'ORDER_AMOUNT',
                                  itemId: 'nf_ORDER_AMOUNT',
                                  fieldLabel: replaceLocale('공급가액'),
                                  defaultReadOnly: true,
                                  readOnlyCls: 'fieldReadOnlyCls',
                                  readOnly: true,
                                },
                                {
                                  xtype: 'numberfield',
                                  name: 'ORDER_VAT',
                                  itemId: 'nf_ORDER_VAT',
                                  fieldLabel: replaceLocale('세액'),
                                  defaultReadOnly: true,
                                  readOnlyCls: 'fieldReadOnlyCls',
                                  readOnly: true,
                                },
                                {
                                  xtype: 'numberfield',
                                  name: 'TOTAL_ORDER_AMOUNT',
                                  itemId: 'nf_TOTAL_ORDER_AMOUNT',
                                  fieldLabel: replaceLocale('총발주금액'),
                                  defaultReadOnly: true,
                                  readOnlyCls: 'fieldReadOnlyCls',
                                  readOnly: true,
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
                  title: replaceLocale('외주발주 품목'),
                  itemId: 'gridOrderItem',
                  flex: 1,
                  bind: {
                    store: '{gridStoreOrderItem}',
                  },
                  plugins: [
                    {
                      ptype: 'cellediting',
                      clicksToEdit: 1,
                      listeners: {
                        beforeedit: 'onBeforeEditOrderItem',
                        edit: 'onEditOrderItem',
                      },
                    },
                    {
                      ptype: 'gridexporter',
                    },
                  ],
                  tbar: [
                    {
                      xtype: 'displayfield',
                      value:
                        '<i class="fas fa-info-circle"></i> ' +
                        replaceLocale(
                          '품목코드를 클릭하여 사급자재 출고의뢰를 등록할 수 있습니다.'
                        ),
                      fieldStyle: 'color:red',
                      margin: '0 0 -4 0',
                    },
                    '->',
                    {
                      xtype: 'button',
                      itemId: 'btn_MoveOutItem',
                      text: replaceLocale('사급자재 출고의뢰 등록으로 이동'),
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
                      text: replaceLocale('외주발주대상 불러오기'),
                      margin: '0 5 0 0',
                      ui: 'btnCls_other2',
                      listeners: {
                        click: 'onBtnOutOrderList'
                      },
                    },
                    // {
                    //     xtype: 'deleteButton',
                    //     text: replaceLocale('삭제')
                    // }
                  ],
                  columns: [
                    {
                      xtype: 'rownumberer'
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
                      locked: true,
                      renderer: function (value, meta, record) {
                        if (record.get('INPUT_QTY') > 0) {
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
                      width: 70,
                      align: 'center',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('작업지시량'),
                      dataIndex: 'DIRECT_ORDER_QTY',
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('기발주량'),
                      dataIndex: 'KI_ORDER_QTY',
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('발주량'),
                      cls: 'editColumnCls',
                      dataIndex: 'ORDER_QTY',
                    },
                    {
                      xtype: 'numbercolumn',
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('발주단가'),
                      cls: 'editColumnCls',
                      dataIndex: 'ORDER_UPRICE',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('발주금액'),
                      dataIndex: 'ORDER_AMOUNT',
                      editor: null,
                    },
                    {
                      xtype: 'datecolumn',
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('납기일'),
                      dataIndex: 'DELIVERY_DATE',
                      cls: 'editColumnCls',
                    },
                    {
                      text: replaceLocale('비고'),
                      dataIndex: 'REMARK',
                      cls: 'editColumnCls',
                      width: 200,
                      editor: {
                        xtype: 'textfield',
                      },
                    },
                    {
                      xtype: 'checkcolumn',
                      text: replaceLocale('마감'),
                      dataIndex: 'OUT_SOURCING_ORDER_CLOSING_FLAG',
                      disabled: true,
                    },
                    {
                      text: replaceLocale('수주번호'),
                      align: 'center',
                      dataIndex: 'ORDER_NO',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('가입고량'),
                      dataIndex: 'INPUT_QTY',
                      editor: null,
                    },
                  ],
                },
                {
                  xtype: 'gridpanel',
                  title: replaceLocale('사급자재 출고의뢰 등록'),
                  itemId: 'gridOutSourcingOutItem',
                  flex: 1,
                  bind: {
                    store: '{gridStoreOutSourcingOutItem}',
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
                    {
                      xtype: 'datefield',
                      itemId: 'df_OUT_DATE',
                      fieldLabel: replaceLocale('출고의뢰일'),
                      value: new Date(),
                    },
                    {
                      xtype: 'datefield',
                      itemId: 'df_OUTPUT_REQ_DATE',
                      fieldLabel: replaceLocale('불출요청일'),
                      value: new Date(),
                    },
                    {
                      xtype: 'button',
                      text: replaceLocale('불출요청일 일괄등록'),
                      ui: 'btnCls_other2',
                      listeners: {
                        click: 'onAllCheckOutputReqDate',
                      },
                    },
                    '->',
                    {
                      xtype: 'button',
                      text: replaceLocale('사급자재 출고의뢰'),
                      ui: 'btnCls_other2',
                      listeners: {
                        click: 'onOutPutCreate',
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
                      listeners: {
                        checkchange: function (
                          column,
                          rowIndex,
                          checked,
                          record
                        ) {
                          record.set(
                            'OUTPUT_REQ_QTY',
                            checked ? record.get('MAT_REQ_QTY') : 0
                          );
                          record.set(
                            'OUTPUT_REQ_DATE',
                            checked
                              ? Ext.util.Format.date(new Date(), 'Ymd')
                              : null
                          );
                        },
                      },
                    },
                    {
                      text: replaceLocale('품목계정'),
                      dataIndex: 'MATERIAL_FLAG_NAME',
                      width: 80,
                      locked: true,
                      align: 'center'
                    },
                    {
                      text: replaceLocale('품목코드'),
                      dataIndex: 'MAT_CODE',
                      width: 80,
                      locked: true,
                      align: 'center'
                    },
                    {
                      text: replaceLocale('품목명'),
                      dataIndex: 'MATERIAL_NAME',
                      width: 200
                    },
                    {
                      text: replaceLocale('규격'),
                      dataIndex: 'MATERIAL_SPEC'
                    },
                    {
                      text: replaceLocale('제조사'),
                      dataIndex: 'MANUFACTORY'
                    },
                    {
                      text: replaceLocale('Part No'),
                      dataIndex: 'PART_NO'
                    },
                    {
                      text: replaceLocale('단위'),
                      dataIndex: 'UNIT_NAME',
                      width: 60,
                      align: 'center',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('구매소요일'),
                      dataIndex: 'LEAD_TIME',
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('단위소요량'),
                      dataIndex: 'BOM_QTY',
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('총소요량'),
                      dataIndex: 'MAT_REQ_QTY',
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('출고의뢰량'),
                      dataIndex: 'OUTPUT_REQ_QTY',
                      cls: 'editColumnCls',
                      allowBulkInput: true,
                      // items: [
                      //   {
                      //     xtype: 'numberfield',
                      //     emptyText: '일괄 입력...',
                      //     listeners: {
                      //       change: function (field, newValue) {
                      //         var grid = field.up('grid');
                      //         var store = grid.getStore();

                      //         // 모든 레코드의 name 필드를 일괄 업데이트
                      //         store.each(function (record) {
                      //           record.set('OUTPUT_REQ_QTY', newValue);
                      //         });
                      //       },
                      //     },
                      //   },
                      // ],
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('기출고의뢰량'),
                      dataIndex: 'ORDER_QTY',
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('현재고량(CNT)'),
                      width: 110,
                      dataIndex: 'NOW_QTY1',
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('현재고량(CA)'),
                      dataIndex: 'NOW_QTY2',
                      editor: null,
                    },
                    {
                      xtype: 'datecolumn',
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('불출요청일'),
                      dataIndex: 'OUTPUT_REQ_DATE',
                      cls: 'editColumnCls',
                      allowBulkInput: true,
                    },
                    {
                      text: replaceLocale('입고창고'),
                      dataIndex: 'WAREHOUSE_NAME',
                    },
                    {
                      text: replaceLocale('비고'),
                      dataIndex: 'REMARK',
                      width: 150,
                      cls: 'editColumnCls',
                      allowBulkInput: true,
                      editor: {
                        xtype: 'textfield',
                      },
                    },
                  ],
                },
                {
                  xtype: 'grid',
                  title: replaceLocale('사급자재 출고의뢰 처리내역'),
                  itemId: 'gridOutSourcingOutItemList',
                  flex: 1,
                  bind: {
                    store: '{gridStoreOutSourcingOutItemList}',
                  },
                  features: [
                    {
                      ftype: 'grouping',
                      collapsible: true,
                      startCollapsed: false,
                      showSummaryRow: true,
                      groupHeaderTpl:
                        '<font style="font-weight:bold;color:#000;">출고의뢰번호 - {name}</font> ({children.length})',
                      expandTip: replaceLocale(
                        '열기. CTRL + 클릭시 다른 모든 항목 닫힘'
                      ),
                      collapseTip: replaceLocale(
                        '닫기. CTRL + 클릭시 다른 모든 항목 닫힘'
                      ),
                    },
                  ],
                  tbar: [
                    '->',
                    {
                      xtype: 'button',
                      text: replaceLocale('사급자재 출고의뢰 삭제'),
                      ui: 'btnCls_other2',
                      listeners: {
                        click: 'onOutPutDelete'
                      },
                    },
                  ],
                  columns: [
                    {
                      text: 'No',
                      align: 'center',
                      width: 45,
                      locked: true,
                      renderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        var num = 0;
                        store.each(function (r) {
                          if (
                            r.get('CUSTOMER_NAME') ==
                            record.get('CUSTOMER_NAME')
                          ) {
                            num++;
                          }
                          return record != r;
                        });
                        return num;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        return '합계';
                      },
                    },
                    {
                      xtype: 'checkcolumn',
                      text: replaceLocale('삭제'),
                      dataIndex: 'DELETE',
                      locked: true,
                    },
                    // {
                    //     text: replaceLocale('출고의뢰번호'),
                    //     dataIndex: 'OUTPUT_REQ_NO',
                    //     width: 120,
                    //     align: 'center'
                    // },
                    {
                      xtype: 'datecolumn',
                      text: replaceLocale('출고의뢰일'),
                      dataIndex: 'REG_DATE',
                    },
                    {
                      xtype: 'datecolumn',
                      text: replaceLocale('불출요청일'),
                      dataIndex: 'OUT_DATE',
                    },
                    {
                      text: replaceLocale('요청부서'),
                      dataIndex: 'ORDER_DEPT_NAME',
                    },
                    {
                      text: replaceLocale('요청자'),
                      dataIndex: 'ORDER_EMP_NAME',
                    },
                    {
                      text: replaceLocale('품목코드'),
                      dataIndex: 'MAT_CODE',
                      width: 80,
                      align: 'center',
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
                      xtype: 'numbercolumn',
                      text: replaceLocale('요청수량'),
                      dataIndex: 'ORDER_QTY',
                      summaryType: 'sum',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('출고수량'),
                      dataIndex: 'OUTPUT_QTY',
                      summaryType: 'sum',
                    },
                    {
                      text: replaceLocale('의뢰창고'),
                      dataIndex: 'WAREHOUSE_NAME',
                    },
                    {
                      text: replaceLocale('비고'),
                      dataIndex: 'REFE',
                      width: 150,
                    },
                    {
                      text: replaceLocale('출고번호'),
                      align: 'center',
                      width: 120,
                      dataIndex: 'OUTPUT_NO',
                    },
                    {
                      text: replaceLocale('참고사항'),
                      dataIndex: 'REMARK',
                      width: 150,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      xtype: 'component',
      hidden: true,
      html:
        '<form id="printForm_WPR204">' +
        '<input name="FACTORY_CODE">' +
        '<input name="ORDER_NO">' +
        '<input name="EMPLOYEE_NO">' +
        '<input name="TITLE">' +
        '</form>',
    },
  ],
});
