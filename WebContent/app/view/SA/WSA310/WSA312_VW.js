/***************************************************************************
 * 프로그램명 : 영업관리 > 수주 관리 > Order 등록
 * 파  일  명 : WSA312_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.29
 * 테  이  블 : TSA307, TSA308, TCO403, TCO101, TCO106
 * 참조 테이블: TIN114, TIN122, TCO601, TCO102, TSA112, TSA308D, TSA308A, TSA406, TZPR112, TZPR113
 *
 * 설      명 : Order 등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA310.WSA312_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA312_VW',

  controller: 'WSA312',
  viewModel: {
    type: 'WSA312',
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
                  text: '수주일',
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
                        itemId: 'df_Search01_ToDate',
                        emptyText: 'From',
                        width: 130,
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_FromDate',
                        emptyText: 'To',
                        width: 130,
                        value: new Date(),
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
                  itemId: 'btn_SearchDate02',
                  dfLink: 'df_Search02',
                  text: '등록일',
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
                        itemId: 'df_Search02_ToDate',
                        emptyText: 'From',
                        width: 130,
                        //value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search02_FromDate',
                        emptyText: 'To',
                        width: 130,
                        //value: new Date()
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
                  itemId: "btn_SearchMain",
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
                        itemId: 'serchCustName',
                        emptyText: '거래처통합검색',
                        inputAttrTpl: "data-qtip='거래처통합검색'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchSaleCustName',
                        emptyText: '품목통합검색',
                        inputAttrTpl: "data-qtip='품목통합검색'",
                        inputType: 'search',
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchOrderNo',
                        emptyText: '수주번호',
                        inputAttrTpl: "data-qtip='수주번호'",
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
                        xtype: 'tagfield',
                        itemId: 'cboPlantCode',
                        emptyText: replaceLocale('사업장'),
                        autoEl: {
                          'data-qtip': '사업장',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStorePlantCode}',
                        },
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'cbo_OrderGubun1',
                        emptyText: '수주구분(대)',
                        autoEl: {
                          'data-qtip': '수주구분(대)',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStore_GBN4}',
                        },
                        publishes: 'value',
                        forceSelection: true,
                        filterPickList: true,
                        editable: true,
                        hidden: true,
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'cbo_OrderGubun2',
                        emptyText: '수주구분(중)',
                        autoEl: {
                          'data-qtip': '수주구분(중)',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStore_GBN5}',
                        },
                        publishes: 'value',
                        forceSelection: true,
                        filterPickList: true,
                        editable: true,
                        hidden: true,
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'cbo_OrderGubun3',
                        emptyText: '수주구분(소)',
                        autoEl: {
                          'data-qtip': '수주구분(소)',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStore_GBN6}',
                        },
                        publishes: 'value',
                        forceSelection: true,
                        filterPickList: true,
                        editable: true,
                        hidden: true,
                      },
                      {
                        xtype: 'tagfield',
                        itemId: 'cboOrderGbn2',
                        emptyText: '수주구분',
                        autoEl: {
                          'data-qtip': replaceLocale('수주구분'),
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStoreOrderGbn}',
                        },
                        // value: '3',
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'cf_Expansion',
                        emptyText: '확장여부',
                        autoEl: {
                          'data-qtip': '확장여부',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStore_Expansion}',
                        },
                        value: false,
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
                  xtype: 'button',
                  itemId: 'btn_OptionAllReset',
                  text: replaceLocale('옵션 초기화'),
                  iconCls: 'fas fa-sync',
                  // hidden: true,
                  ui: 'btnCls_other3',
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
          itemId: 'gridCustInfor',
          stateId: 'WCO202_gridCustInfor',
          width: 360,
          region: 'west',
          split: true,
          bind: {
            store: '{storeCustInfor}',
          },
          selModel: 'cellmodel',
          //columnLines: true,
          viewConfig: {
            enableTextSelection: true,
            emptyText:
              '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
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
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              align: 'center',
              dataIndex: 'ORDER_NO',
              width: 115,
              text: replaceLocale('수주번호'),
              renderer: function (value, meta, record) {
                meta.tdCls = 'fontImpotantCls';
                return value;
              },
            },
            {
              align: 'left',
              dataIndex: 'CUSTOMER_NAME',
              width: 150,
              text: replaceLocale('수주처'),
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'ORDER_DATE',
              width: 90,
              text: replaceLocale('수주일자'),
              editor: null,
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
              title: replaceLocale('세부정보'),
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
                              name: 'ORDER_NO',
                              itemId: 'ORDER_NO',
                              fieldLabel: replaceLocale('수주번호'),
                              readOnlyCls: 'fieldReadOnlyCls',
                              readOnly: true,
                            },
                            {
                              xtype: 'textfield',
                              name: 'ORDER_HISTNO',
                              itemId: 'ORDER_HISTNO',
                              fieldLabel: replaceLocale('수주이력번호'),
                              hidden: true,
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
                              name: 'OPMAN_NAME',
                              fieldLabel: replaceLocale('작성자'),
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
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
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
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
                              xtype: 'button',
                              text: replaceLocale('생산 CAPA'),
                              handler: 'onOpenWindowCAPA',
                              ui: 'btnCls_other2',
                            },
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
                              name: 'PI_NO',
                              fieldLabel: replaceLocale('P/I NO'),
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
                              xtype: 'combo',
                              name: 'STATUS_GBN',
                              itemId: 'cboStatusGbn',
                              fieldLabel: replaceLocale('수주상태'),
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{cboStoreOrderStatus}',
                              },
                              allowBlank: false,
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
                              fieldLabel: replaceLocale('수주일'),
                              value: new Date(),
                              beforeLabelTextTpl: [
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
                              xtype: 'datefield',
                              name: 'OPTIME2',
                              fieldLabel: replaceLocale('변경일시'),
                              format: 'Y/m/d H:i',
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
                              xtype: 'combo',
                              name: 'ORDER_GBN',
                              itemId: 'cboOrderGbn',
                              fieldLabel: replaceLocale('수주구분'),
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{cboStoreOrderGbn}',
                              },
                              allowBlank: false,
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
                          flex: 2,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          items: [
                            {
                              xtype: 'combo',
                              name: 'INCOTERMS',
                              itemId: 'INCOTERMS',
                              fieldLabel: replaceLocale('Incoterms'),
                              flex: 2,
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{cboStoreIncoterms}',
                              },
                            },
                            {
                              xtype: 'textfield',
                              name: 'DELIVERY_LOCATION',
                              itemId: 'DELIVERY_LOCATION',
                              flex: 3,
                              margin: '0 10 0 0',
                              editable: false,
                              triggers: {
                                search: {
                                  cls: 'x-form-search-trigger',
                                  hideOnReadOnly: false,
                                  handler: 'onOpenWindow',
                                },
                                clear: {
                                  cls: 'x-form-clear-trigger',
                                  hidden: true,
                                  hideOnReadOnly: false,
                                  handler: 'onClearTrigger',
                                },
                              },
                            },
                            {
                              xtype: 'textfield',
                              name: 'DELIVERY_CONDITION',
                              itemId: 'DELIVERY_CONDITION',
                              hidden: true,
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
                          flex: 2,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          items: [
                            {
                              xtype: 'combo',
                              name: 'PAYMENT1',
                              itemId: 'PAYMENT1',
                              fieldLabel: replaceLocale('결제조건'),
                              flex: 2,
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{cboStorePAYMENT_CODTN}',
                              },
                            },
                            {
                              xtype: 'combo',
                              name: 'PAYMENT2',
                              itemId: 'PAYMENT2',
                              flex: 1,
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{cboStorePAYMENT_CODTN2}',
                              },
                            },
                            {
                              xtype: 'textfield',
                              name: 'PAYMENT_MEMO',
                              itemId: 'PAYMENT_MEMO',
                              flex: 2,
                              margin: '0 10 0 0',
                              // editable: false,
                              // triggers: {
                              //     search: {
                              //         cls: 'x-form-search-trigger',
                              //         hideOnReadOnly: false,
                              //         handler: 'onOpenWindow',
                              //     },
                              //     clear: {
                              //         cls: 'x-form-clear-trigger',
                              //         hidden: true,
                              //         hideOnReadOnly: false,
                              //         handler: 'onClearTrigger',
                              //     },
                              // },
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
                          defaults: {
                            margin: '0 10 0 0',
                          },
                          items: [
                            {
                              xtype: 'textfield',
                              name: 'CARRIAGE_ITEM',
                              itemId: 'CARRIAGE_ITEM',
                              editable: false,
                              fieldLabel: replaceLocale('선적방법'),
                              triggers: {
                                search: {
                                  cls: 'x-form-search-trigger',
                                  hideOnReadOnly: false,
                                  handler: 'onOpenWindow',
                                },
                                clear: {
                                  cls: 'x-form-clear-trigger',
                                  hidden: true,
                                  hideOnReadOnly: false,
                                  handler: 'onClearTrigger',
                                },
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
                          defaults: {
                            margin: '0 10 0 0',
                          },
                          items: [
                            {
                              xtype: 'checkboxfield',
                              name: 'TRANSHIP',
                              itemId: 'TRANSHIP',
                              boxLabel: replaceLocale('환적허용'),
                            },
                            {
                              xtype: 'checkboxfield',
                              name: 'PATIALSHIP',
                              itemId: 'PATIALSHIP',
                              boxLabel: replaceLocale('분할선적'),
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
                          defaults: {
                            margin: '0 10 0 0',
                          },
                          items: [
                            {
                              xtype: 'textfield',
                              name: 'CUST_ORDER_NO',
                              fieldLabel: replaceLocale('Buyer P/O No'),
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
                              name: 'LOADING',
                              itemId: 'LOADING',
                              fieldLabel: replaceLocale('Loading'),
                              editable: false,
                              triggers: {
                                search: {
                                  cls: 'x-form-search-trigger',
                                  hideOnReadOnly: false,
                                  handler: 'onOpenWindow',
                                },
                                clear: {
                                  cls: 'x-form-clear-trigger',
                                  hidden: true,
                                  hideOnReadOnly: false,
                                  handler: 'onClearTrigger',
                                },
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
                          defaults: {
                            margin: '0 10 0 0',
                          },
                          items: [
                            {
                              xtype: 'textfield',
                              name: 'DESTINATION',
                              itemId: 'DESTINATION',
                              fieldLabel: replaceLocale('Destination'),
                              editable: false,
                              triggers: {
                                search: {
                                  cls: 'x-form-search-trigger',
                                  hideOnReadOnly: false,
                                  handler: 'onOpenWindow',
                                },
                                clear: {
                                  cls: 'x-form-clear-trigger',
                                  hidden: true,
                                  hideOnReadOnly: false,
                                  handler: 'onClearTrigger',
                                },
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
                              name: 'PRESIDENT_ITEM',
                              fieldLabel: replaceLocale('대표품명'),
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
                              xtype: 'radiogroup',
                              name: 'TRAN_METHOD',
                              itemId: 'TRAN_METHOD',
                              fieldLabel: '운송방법',
                              columns: [80, 80, 80],
                              items: [
                                {
                                  boxLabel: 'Air',
                                  name: 'TRAN_METHOD',
                                  inputValue: '0',
                                  checked: true,
                                },
                                {
                                  boxLabel: 'Ocean',
                                  name: 'TRAN_METHOD',
                                  inputValue: '1',
                                },
                              ],
                              allowBlank: false,
                              simpleValue: true,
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
                          flex: 3,
                          layout: {
                            type: 'hbox',
                            align: 'stretch',
                          },
                          defaults: {
                            margin: '0 10 0 0',
                          },
                          items: [
                            {
                              xtype: 'textareafield',
                              name: 'BIGO',
                              flex: 1,
                              fieldLabel: replaceLocale('주문개요'),
                            },
                            {
                              xtype: 'button',
                              itemId: 'btn_Open_WMA622',
                              text: '재고조회',
                              margin: '0 5 0 0',
                              ui: 'btnCls_other2',
                              handler: function () {
                                var Open_WMA622 = Ext.create(
                                  'iPlusERP.view.MA.WMA600.WMA622_VW',
                                  {}
                                );
                                Open_WMA622.showWindowFlag = true;

                                var Window = Ext.create('Ext.window.Window', {
                                  title: '재고현황',
                                  width: '80%',
                                  height: '80%',
                                  layout: 'fit',
                                  maximizable: true,
                                  items: [Open_WMA622],
                                });

                                Window.show();
                              },
                            },
                            {
                              xtype: 'button',
                              itemId: 'btn_Move_WSA423',
                              ui: 'btnCls_other2',
                              text: replaceLocale('제조원가내역서'),
                              handler: 'onBtn_Move_WSA423',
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
                      title: '담당자 정보',
                      flex: 1,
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
                                      xtype: 'combo',
                                      name: 'PLANT_CODE',
                                      itemId: 'PLANT_CODE',
                                      fieldLabel: replaceLocale('사업장'),
                                      flex: 1,
                                      beforeLabelTextTpl: [
                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                      ],
                                      queryMode: 'local',
                                      displayField: 'CODE_NAME',
                                      valueField: 'CODE_ID',
                                      bind: {
                                        store: '{cboStorePlantCode}',
                                      },
                                      allowBlank: false,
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
                                      name: 'SALE_MAN_NAME',
                                      itemId: 'SALE_MAN_NAME',
                                      fieldLabel: replaceLocale('영업담당'),
                                      flex: 1,
                                      beforeLabelTextTpl: [
                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                      ],
                                      triggers: {
                                        search: {
                                          cls: 'x-form-search-trigger',
                                          hideOnReadOnly: false,
                                          handler: 'onOpenWindow',
                                        },
                                        clear: {
                                          cls: 'x-form-clear-trigger',
                                          hidden: true,
                                          hideOnReadOnly: false,
                                          handler: 'onClearTrigger',
                                        },
                                      },
                                      allowBlank: false,
                                    },
                                    {
                                      xtype: 'textfield',
                                      fieldLabel: '영업담당코드',
                                      name: 'SALE_MAN_CODE',
                                      itemId: 'SALE_MAN_CODE',
                                      hidden: true,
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
                                      name: 'SALE_DEPT_NAME',
                                      itemId: 'SALE_DEPT_NAME',
                                      fieldLabel: replaceLocale('실적부서'),
                                      flex: 1,
                                    },
                                    {
                                      xtype: 'textfield',
                                      name: 'SALE_DEPT_CODE',
                                      itemId: 'SALE_DEPT_CODE',
                                      fieldLabel: replaceLocale('실적부서'),
                                      hidden: true,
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
                      ],
                    },
                    {
                      xtype: 'fieldset',
                      title: 'Order Amount',
                      layout: {
                        type: 'vbox',
                        align: 'stretch',
                      },
                      flex: 1,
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
                                      xtype: 'numberfield',
                                      name: 'F_AMOUNT',
                                      itemId: 'F_AMOUNT',
                                      fieldLabel: replaceLocale('외화금액(Buyer)'),
                                      decimalPrecision: 0,
                                      flex: 1,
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
                                      xtype: 'numberfield',
                                      name: 'F_AMOUNT2',
                                      itemId: 'F_AMOUNT2',
                                      fieldLabel:
                                        replaceLocale('외화금액(Consignee)'),
                                      decimalPrecision: 0,
                                      flex: 1,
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
                                      xtype: 'numberfield',
                                      name: 'ORDER_AMOUNT',
                                      itemId: 'ORDER_AMOUNT',
                                      fieldLabel: replaceLocale('원화금액'),
                                      decimalPrecision: 0,
                                      flex: 1,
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
                      ],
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
                      title: replaceLocale('buyer'),
                      flex: 1,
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
                                    //buyer
                                    {
                                      xtype: 'textfield',
                                      name: 'CUSTOMER_ENG_NAME',
                                      itemId: 'CUSTOMER_ENG_NAME',
                                      fieldLabel: replaceLocale('거래처'),
                                      editable: false,   // ← 타이핑만 차단 (트리거 정상 동작)
                                      allowBlank: false,
                                      beforeLabelTextTpl: [
                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                      ],
                                      triggers: {
                                        search: {
                                          cls: 'x-form-search-trigger',
                                          hideOnReadOnly: false,
                                          handler: 'onOpenWindow',
                                        },
                                        clear: {
                                          cls: 'x-form-clear-trigger',
                                          hidden: true,
                                          hideOnReadOnly: false,
                                          handler: 'onClearTrigger',
                                        },
                                      },
                                      flex: 1,
                                    },
                                    {
                                      xtype: 'textfield',
                                      name: 'CUSTOMER_CODE',
                                      itemId: 'CUSTOMER_CODE',
                                      hidden: true,
                                    },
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
                                      name: 'CUSTOMER_ENG_ADDRESS',
                                      itemId: 'CUSTOMER_ENG_ADDRESS',
                                      fieldLabel: replaceLocale('주소'),
                                      flex: 1,
                                    },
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
                                  xtype: 'fieldcontainer',
                                  flex: 1,
                                  layout: {
                                    type: 'hbox',
                                    align: 'stretch',
                                  },
                                  items: [
                                    {
                                      xtype: 'textfield',
                                      name: 'CUST_CHARGE',
                                      itemId: 'CUST_CHARGE',
                                      fieldLabel: replaceLocale('거래처담당자'),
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
                                      xtype: 'combo',
                                      name: 'CURRENCY_CODE',
                                      itemId: 'CURRENCY_CODE',
                                      fieldLabel: replaceLocale('통화'),
                                      queryMode: 'local',
                                      displayField: 'CODE_NAME',
                                      valueField: 'CODE_ID',
                                      bind: {
                                        store: '{cboStoreCurrencyCode}',
                                      },
                                    },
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
                                      name: 'CUST_TEL',
                                      itemId: 'CUST_TEL',
                                      fieldLabel: replaceLocale('담당자연락처'),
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
                                      name: 'CURRENCY_RATE',
                                      itemId: 'CURRENCY_RATE',
                                      fieldLabel: replaceLocale('환율'),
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
                      xtype: 'fieldset',
                      title: replaceLocale('Consignee'),
                      layout: {
                        type: 'vbox',
                        align: 'stretch',
                      },
                      flex: 1,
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
                                        //Consignee
                                        {
                                          xtype: 'textfield',
                                          name: 'CONSIGNEE_ENG_NAME',
                                          itemId: 'CONSIGNEE_ENG_NAME',
                                          fieldLabel: replaceLocale('거래처'),
                                          editable: false,   // ← 타이핑만 차단 (트리거 정상 동작)
                                          allowBlank: false,
                                          beforeLabelTextTpl: [
                                            '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                          ],
                                          triggers: {
                                            search: {
                                              cls: 'x-form-search-trigger',
                                              hideOnReadOnly: false,
                                              handler: 'onOpenWindow',
                                            },
                                            clear: {
                                              cls: 'x-form-clear-trigger',
                                              hidden: true,
                                              hideOnReadOnly: false,
                                              handler: 'onClearTrigger',
                                            },
                                          },
                                          flex: 1,
                                        },
                                        {
                                          xtype: 'textfield',
                                          name: 'CONSIGNEE_CODE',
                                          itemId: 'CONSIGNEE_CODE',
                                          hidden: true,
                                        },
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
                                          name: 'CONSIGNEE_ENG_ADDRESS',
                                          itemId: 'CONSIGNEE_ENG_ADDRESS',
                                          fieldLabel: replaceLocale('주소'),
                                          flex: 1,
                                        },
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
                                      xtype: 'fieldcontainer',
                                      flex: 1,
                                      layout: {
                                        type: 'hbox',
                                        align: 'stretch',
                                      },
                                      items: [
                                        {
                                          xtype: 'textfield',
                                          name: 'CONSIGNEE_CHARGE',
                                          itemId: 'CONSIGNEE_CHARGE',
                                          fieldLabel:
                                            replaceLocale('거래처담당자'),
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
                                          xtype: 'combo',
                                          name: 'CURRENCY_CODE2',
                                          itemId: 'CURRENCY_CODE2',
                                          fieldLabel: replaceLocale('통화'),
                                          queryMode: 'local',
                                          displayField: 'CODE_NAME',
                                          valueField: 'CODE_ID',
                                          bind: {
                                            store: '{cboStoreCurrencyCode}',
                                          },
                                        },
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
                                          name: 'CONSIGNEE_TEL',
                                          itemId: 'CONSIGNEE_TEL',
                                          fieldLabel:
                                            replaceLocale('담당자연락처'),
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
                                          name: 'CURRENCY_RATE2',
                                          itemId: 'CURRENCY_RATE2',
                                          fieldLabel: replaceLocale('환율'),
                                        },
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
                                      xtype: 'fieldcontainer',
                                      flex: 1,
                                      layout: {
                                        type: 'hbox',
                                        align: 'stretch',
                                      },
                                      items: [
                                        {
                                          xtype: 'combo',
                                          name: 'CUST_ITEM_CODE',
                                          itemId: 'cboCustItemCode',
                                          fieldLabel:
                                            replaceLocale('영업정보-업종'),
                                          queryMode: 'local',
                                          displayField: 'CODE_NAME',
                                          valueField: 'CODE_ID',
                                          bind: {
                                            store: '{cboStoreCustItemcode}',
                                          },
                                          listeners: {
                                            focus:
                                              'onBeforeQuery_CUST_ITEM_CODE',
                                          },
                                        },
                                        {
                                          xtype: 'button',
                                          text: replaceLocale('설정'),
                                          margin: '0 0 0 5',
                                          ui: 'btnCls_other2',
                                          handler: 'onSettingCustItem',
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
                  title: replaceLocale('수주품목'),
                  itemId: 'gridOrderItem',
                  flex: 1,
                  bind: {
                    store: '{storeOrderItem}',
                  },
                  selModel: 'cellmodel',
                  columnLines: true,
                  enableLocking: true,
                  viewConfig: {
                    enableTextSelection: true,
                    emptyText:
                      '<center>' +
                      replaceLocale('데이터가 없습니다.') +
                      '</center>',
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
                  tbar: [
                    {
                      xtype: 'displayfield',
                      //margin: '0 0 -4 5',
                      value:
                        '<span style="color:green;font-weight:bold"><i class="fas fa-info-circle"></i> W/F통보후 수주량, 납기일, 비고 항목의 내용이 변경되면 자동으로 변경차수로 이력관리합니다.</span>',
                    },
                    {
                      xtype: 'checkboxfield',
                      boxLabel: replaceLocale(
                        '<span style ="color:red;">자동 생성된 Sub Ass y 품목 안보이기</span>'
                      ),
                      name: 'SUB_ASSY_FLAG',
                      itemId: 'SUB_ASSY_FLAG',
                      listeners: {
                        render: function (cf) {
                          cf.setValue('1'); // 기본상태: 체크된 상태
                        },
                      },
                    },
                    {
                      xtype: 'datefield',
                      itemId: 'dfDeliveryDate',
                      name: 'DELIVERY_DATE',
                      fieldLabel: '납기일',
                      listeners: {
                        afterrender: function (value) {
                          var now = new Date();
                          this.setValue(now);
                        },
                      },
                      margin: '0 5 0 0',
                    },
                    {
                      xtype: 'button',
                      text: replaceLocale('일괄적용'),
                      itemId: 'btn_DeliveryDate',
                      ui: 'btnCls_other2',
                    },
                    '->',
                    {
                      xtype: 'button',
                      itemId: 'btn_AddMaterial',
                      text: replaceLocale('품목추가'),
                      ui: 'btnCls_other2',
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
                      headerCheckbox: true,
                      lockable: true,
                      locked: true,
                    },
                    {
                      text: replaceLocale('대분류'),
                      dataIndex: 'ITEM_KIND_NAME1',
                      align: 'center',
                      sortable: false,
                    },
                    {
                      dataIndex: 'ORDER_NO',
                      hidden: true,
                    },
                    {
                      dataIndex: 'ORDER_HISTNO',
                      hidden: true,
                    },
                    {
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('품목코드'),
                      dataIndex: 'MATERIAL_CODE',
                      width: 80,
                      align: 'center',
                      cls: 'editColumnCls',
                      renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        return value;
                      },
                      sortable: false,
                    },
                    {
                      text: replaceLocale('품목코드'),
                      dataIndex: 'ITEM_CODE',
                      hidden: true,
                    },
                    {
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('품목명'),
                      dataIndex: 'MATERIAL_NAME',
                      width: 200,
                      editor: {
                        xtype: 'textfield',
                        itemId: 'MATERIAL_NAME',
                        editable: true,
                        triggers: {
                          search: {
                            cls: 'x-form-search-trigger',
                            handler: 'onOpenWindow',
                          },
                        },
                        listeners: {
                          keyup: 'onKeyUpCustomer',
                          change: function (field, value) {
                            if (field.getValue().length == 0) {
                              field.setCodeValue('');
                            }
                          },
                        },
                      },
                      triggers: {
                        search: {
                          cls: 'x-form-search-trigger',
                          handler: 'onBtn_AddMaterial',
                        },
                      },
                      cls: 'editColumnCls',
                      sortable: false,
                    },
                    {
                      text: replaceLocale('규격'),
                      dataIndex: 'MATERIAL_SPEC',
                      width: 200,
                      sortable: false,
                    },
                    {
                      text: replaceLocale('출력용'),
                      columns: [
                        {
                          text: replaceLocale('Part No'),
                          dataIndex: 'DESC1',
                          cls: 'editColumnCls',
                          editor: {
                            xtype: 'textfield',
                          },
                          sortable: false,
                        },
                        {
                          text: replaceLocale('Description'),
                          dataIndex: 'DESC2',
                          cls: 'editColumnCls',
                          editor: {
                            xtype: 'textfield',
                          },
                          sortable: false,
                        },
                      ],
                    },
                    {
                      text: replaceLocale('단위'),
                      dataIndex: 'UNIT_NAME', //UNIT
                      align: 'center',
                      sortable: false,
                    },
                    {
                      xtype: 'checkcolumn',
                      text: replaceLocale('K/D'),
                      dataIndex: 'DIVIDED',
                      sortable: false,
                    },
                    {
                      text: replaceLocale('K/D정보'),
                      dataIndex: 'CNT',
                      align: 'center',
                      width: 70,
                      renderer: function (value, meta, record) {
                        if (value == '미설정') {
                          // meta.tdStyle = 'border:1px solid red;color:red;';
                          value = '';
                        } else if (value == '설정됨') {
                          meta.tdStyle =
                            'background-color:#d9d9d9;color:#000;font-weight:bold;';
                        }
                        return value;
                      },
                      sortable: false,
                    },
                    {
                      text: replaceLocale('현재고량 (의뢰시점)'),
                      columns: [
                        {
                          xtype: 'numbercolumn',
                          text: replaceLocale('CNT'),
                          dataIndex: 'SAVE_TIME_STOCK_QTY',
                          editor: null,
                          sortable: false,
                        },
                        {
                          xtype: 'numbercolumn',
                          text: replaceLocale('CAB'),
                          dataIndex: 'SAVE_TIME_STOCK_QTY2',
                          editor: null,
                          sortable: false,
                        },
                      ],
                    },
                    {
                      xtype: 'numbercolumn',
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('수주량'),
                      dataIndex: 'ORDER_QTY',
                      cls: 'editColumnCls',
                      format: '#,000',
                      sortable: false,
                    },
                    {
                      text: replaceLocale('원화'),
                      columns: [
                        {
                          xtype: 'numbercolumn',
                          text: replaceLocale('출고환율'),
                          dataIndex: 'F_CURRENCY_RATE',
                          format: '#,000.000',
                          editor: null,
                          sortable: false,
                        },
                        {
                          xtype: 'numbercolumn',
                          text: replaceLocale('표준단가'),
                          dataIndex: 'STD_UPRICE',
                          format: '#,000.000',
                          editor: null,
                          sortable: false,
                        },
                        {
                          xtype: 'numbercolumn',
                          text: replaceLocale('수주단가'),
                          dataIndex: 'ORDER_PRICE',
                          format: '#,000.000',
                          editor: null,
                          sortable: false,
                        },
                        {
                          xtype: 'numbercolumn',
                          text: replaceLocale('공급가액'),
                          dataIndex: 'ORDER_AMOUNT',
                          format: '#,000.000',
                          editor: null,
                          sortable: false,
                        },
                      ],
                    },
                    {
                      text: replaceLocale('Buyer'),
                      columns: [
                        {
                          xtype: 'numbercolumn',
                          text:
                            '<font color="#FF006C">*</font>' +
                            replaceLocale('외화단가'),
                          dataIndex: 'F_UPRICE',
                          format: '#,000.000',
                          cls: 'editColumnCls',
                          sortable: false,
                        },
                        {
                          xtype: 'numbercolumn',
                          text: replaceLocale('외화금액'),
                          dataIndex: 'F_AMOUNT',
                          format: '#,000.000',
                          editor: null,
                          sortable: false,
                        },
                      ],
                    },
                    {
                      text: replaceLocale('Consignee'),
                      columns: [
                        {
                          xtype: 'numbercolumn',
                          text:
                            '<font color="#FF006C">*</font>' +
                            replaceLocale('외화단가'),
                          dataIndex: 'F_UPRICE2',
                          format: '#,000.000',
                          cls: 'editColumnCls',
                          sortable: false,
                        },
                        {
                          xtype: 'numbercolumn',
                          text: replaceLocale('외화금액'),
                          dataIndex: 'F_AMOUNT2',
                          format: '#,000.000',
                          editor: null,
                          sortable: false,
                        },
                      ],
                    },
                    {
                      xtype: 'datecolumn',
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('납기일'),
                      dataIndex: 'DELIVERY_DATE',
                      editor: {
                        xtype: 'datefield',
                      },
                      sortable: false,
                      cls: 'editColumnCls',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('변경' + '<br>차수'),
                      dataIndex: 'CHANGE_CNT',
                      editor: null,
                      sortable: false,
                    },
                    {
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('생산/개발부서'),
                      dataIndex: 'PROD_DEPT_NAME', //PROD_DEPT
                      align: 'center',
                      editor: {
                        xtype: 'textfield',
                        itemId: 'PROD_DEPT_NAME',
                        triggers: {
                          search: {
                            cls: 'x-form-search-trigger',
                            hideOnReadOnly: false,
                            handler: 'onOpenWindow',
                          },
                          clear: {
                            cls: 'x-form-clear-trigger',
                            hidden: true,
                            hideOnReadOnly: false,
                            handler: 'onClearTrigger',
                          },
                        },
                      },
                      width: 120,
                      cls: 'editColumnCls',
                      sortable: false,
                    },
                    {
                      dataIndex: 'PROD_DEPT',
                      text: replaceLocale('생산/개발부서'),
                      hidden: true,
                    },
                    {
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('창고'),
                      dataIndex: 'WAREHOUSE_NAME',
                      editor: {
                        xtype: 'textfield',
                        itemId: 'WAREHOUSE_NAME',
                        triggers: {
                          search: {
                            cls: 'x-form-search-trigger',
                            hideOnReadOnly: false,
                            handler: 'onOpenWindow',
                          },
                          clear: {
                            cls: 'x-form-clear-trigger',
                            hidden: true,
                            hideOnReadOnly: false,
                            handler: 'onClearTrigger',
                          },
                        },
                      },
                      align: 'center',
                      cls: 'editColumnCls',
                      sortable: false,
                    },
                    {
                      dataIndex: 'WAREHOUSE_CODE',
                      text: replaceLocale('창고'),
                      hidden: true,
                    },
                    {
                      text: replaceLocale('고객발주번호') + '<br>(Buyer)',
                      dataIndex: 'CUST_ORDER_NO',
                      align: 'center',
                      cls: 'editColumnCls',
                      editor: {
                        xtype: 'textfield',
                      },
                      sortable: false,
                    },
                    {
                      text: replaceLocale('고객발주번호') + '<br>(Consignee)',
                      dataIndex: 'CONSIGNEE_ORDER_NO',
                      align: 'center',

                      cls: 'editColumnCls',
                      editor: {
                        xtype: 'textfield',
                      },
                      sortable: false,
                    },
                    {
                      text: replaceLocale('포장방법'),
                      dataIndex: 'BOX_METHOD',
                      cls: 'editColumnCls',
                      editor: {
                        xtype: 'textfield',
                      },
                      sortable: false,
                    },
                    {
                      text: replaceLocale('비고'),
                      dataIndex: 'REMARK',
                      cls: 'editColumnCls',
                      width: 150,
                      editor: {
                        xtype: 'textfield',
                      },
                      sortable: false,
                    },
                    {
                      text: replaceLocale('직접제조원가'),
                      columns: [
                        {
                          xtype: 'numbercolumn',
                          text: replaceLocale('합계'),
                          dataIndex: 'SUM_COST',
                          format: '#,000.000',
                          editor: null,
                          sortable: false,
                        },
                        {
                          xtype: 'numbercolumn',
                          text: replaceLocale('%'),
                          dataIndex: 'COST_RATE',
                          editor: null,
                          sortable: false,
                        },
                        {
                          xtype: 'numbercolumn',
                          text: replaceLocale('재료비'),
                          dataIndex: 'LABOR_COST',
                          format: '#,000.000',
                          editor: null,
                          sortable: false,
                        },
                        {
                          xtype: 'numbercolumn',
                          text: replaceLocale('조립비'),
                          dataIndex: 'LABOR_COST1',
                          format: '#,000.000',
                          editor: null,
                          sortable: false,
                        },
                        {
                          xtype: 'numbercolumn',
                          text: replaceLocale('기타노무비'),
                          dataIndex: 'LABOR_COST2',
                          format: '#,000.000',
                          editor: null,
                          sortable: false,
                        },
                      ],
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('출고의뢰수량'),
                      dataIndex: 'SHIP_ORDER_QTY',
                      editor: null,
                      sortable: false,
                    },
                    {
                      xtype: 'checkcolumn',
                      text: replaceLocale('삭제'),
                      dataIndex: 'DELETE',
                      listeners: {
                        beforecheckchange: function (
                          column,
                          rowIndex,
                          checked,
                          record
                        ) {
                          var grid = column.up('grid');
                          var store = grid.getStore();

                          if (!record.get('ORDER_NO')) {
                            store.remove(record);
                          }
                        },
                      },
                      renderer: function (value, meta, record) {
                        if (record.get('SHIP_ORDER_QTY') > 0) {
                          meta.tdCls = 'x-item-disabled';
                        }
                        return new Ext.grid.column.Check().renderer(value);
                      },
                    },
                  ],
                },
                {
                  xtype: 'form',
                  title: replaceLocale('첨부문서'),
                  itemId: 'formFile',
                  hidden: true,
                  items: [
                    {
                      xtype: 'gridpanel',
                      itemId: 'gridDocu',
                      flex: 1,
                      // bind: {
                      // 	store: '{gridStoreDocu}'
                      // },
                      selModel: 'cellmodel',
                      columnLines: true,
                      viewConfig: {
                        enableTextSelection: true,
                        emptyText:
                          '<center>' +
                          replaceLocale('데이터가 없습니다.') +
                          '</center>',
                        overItemCls: 'row-over-color-none',
                      },
                      plugins: [
                        {
                          ptype: 'cellediting',
                          clicksToEdit: 1,
                          listeners: {
                            // beforeedit: 'onBeforeEdit_File'
                          },
                        },
                        {
                          ptype: 'gridexporter',
                        },
                      ],
                      tbar: [
                        '->',
                        {
                          xtype: 'button', // xtype: 'addButton
                          text: replaceLocale(
                            '<span style="font-weight:bold">첨부문서 등록</span>'
                          ),
                        },
                      ],
                      columns: [
                        {
                          xtype: 'rownumberer',
                        },
                        {
                          text: replaceLocale('문서명'),
                          width: 300,
                        },
                        {
                          text: replaceLocale('크기'),
                          align: 'center',
                        },
                        {
                          text: replaceLocale('등록자'),
                          align: 'center',
                        },
                        {
                          xtype: 'datecolumn',
                          text: replaceLocale('등록/삭제일'),
                        },
                        {
                          text: replaceLocale('상태'),
                        },
                        {
                          text: replaceLocale('열람'),
                        },
                        {
                          xtype: 'checkcolumn',
                          text: replaceLocale('보안'),
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: 'form',
                  itemId: 'formOrderNoti',
                  hidden: true,
                  title: replaceLocale('수주통보'),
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
                          defaults: {
                            margin: '0 10 0 0',
                          },
                          items: [
                            {
                              xtype: 'fieldcontainer',
                              layout: {
                                type: 'hbox',
                                align: 'stretch',
                              },
                              flex: 1,
                              items: [
                                {
                                  xtype: 'displayfield',
                                  margin: '10 0 0 5',
                                  value:
                                    '<span style="color:green;font-weight:bold"><i class="fas fa-info-circle"></i> CFT담당자에게 수주통보시 전달할 간단한 내역을 입력하십시오.</span>',
                                },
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
                            margin: '0 10 10 0',
                          },
                          items: [
                            {
                              xtype: 'fieldcontainer',
                              layout: {
                                type: 'hbox',
                                align: 'stretch',
                              },
                              defaults: {
                                margin: '0 10 0 0',
                              },
                              flex: 1,
                              items: [
                                {
                                  xtype: 'textareafield',
                                  margin: '0 0 0 5',
                                  //name: 'FACSIMILE_NO',
                                  fieldLabel: replaceLocale('내용'),
                                  flex: 2,
                                },
                              ],
                            },
                            {
                              xtype: 'fieldcontainer',
                              layout: {
                                type: 'hbox',
                                align: 'stretch',
                              },
                              defaults: {
                                margin: '0 10 0 0',
                              },
                              flex: 1,
                              items: [
                                {
                                  xtype: 'button',
                                  text: replaceLocale('WF 통보'),
                                },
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
                              xtype: 'fieldcontainer',
                              layout: {
                                type: 'hbox',
                                align: 'stretch',
                              },
                              flex: 1,
                              items: [
                                {
                                  xtype: 'displayfield',
                                  margin: '0 0 0 5',
                                  value:
                                    '<span style="font-weight:bold"><i>*</i> CFT(Cross Functional Team)</span>',
                                },
                              ],
                            },
                          ],
                        },
                        {
                          xtype: 'gridpanel',
                          //itemId: 'gridDocu',
                          //title: replaceLocale('CFT(Cross Functional Team)'),
                          flex: 1,
                          // bind: {
                          // 	store: '{gridStoreDocu}'
                          // },
                          selModel: 'cellmodel',
                          columnLines: true,
                          viewConfig: {
                            enableTextSelection: true,
                            emptyText:
                              '<center>' +
                              replaceLocale('데이터가 없습니다.') +
                              '</center>',
                            overItemCls: 'row-over-color-none',
                          },
                          plugins: [
                            {
                              ptype: 'cellediting',
                              clicksToEdit: 1,
                              listeners: {
                                // beforeedit: 'onBeforeEdit_File'
                              },
                            },
                            {
                              ptype: 'gridexporter',
                            },
                          ],
                          columns: [
                            {
                              xtype: 'checkcolumn',
                              text: replaceLocale('선택'),
                            },
                            {
                              text: replaceLocale('구분'),
                            },
                            {
                              text: replaceLocale('부서명'),
                            },
                            {
                              text: replaceLocale('사원번호'),
                            },
                            {
                              text: replaceLocale('직위'),
                            },
                            {
                              text: replaceLocale('성명'),
                            },
                            {
                              text: replaceLocale('담당업무내역'),
                            },
                            {
                              text: replaceLocale('상태'),
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: 'form',
                  itemId: 'formOrderNotiHis',
                  hidden: true,
                  title: replaceLocale('수주통보접수내역'),
                  items: [
                    {
                      xtype: 'gridpanel',
                      itemId: 'gridrderNotiHis',
                      flex: 1,
                      // bind: {
                      // 	store: '{gridStoreDocu}'
                      // },
                      selModel: 'cellmodel',
                      columnLines: true,
                      viewConfig: {
                        enableTextSelection: true,
                        emptyText:
                          '<center>' +
                          replaceLocale('데이터가 없습니다.') +
                          '</center>',
                        overItemCls: 'row-over-color-none',
                      },
                      plugins: [
                        {
                          ptype: 'cellediting',
                          clicksToEdit: 1,
                          listeners: {
                            // beforeedit: 'onBeforeEdit_File'
                          },
                        },
                        {
                          ptype: 'gridexporter',
                        },
                      ],
                      columns: [
                        {
                          text: replaceLocale('구분'),
                        },
                        {
                          text: replaceLocale('확인자'),
                          width: 100,
                        },
                        {
                          xtype: 'datecolumn',
                          text: replaceLocale('확인일시'),
                        },
                        {
                          text: replaceLocale('검토답변'),
                          width: 300,
                        },
                      ],
                    },
                  ],
                },
                {
                  xtype: 'form',
                  //itemId: 'formFile',
                  title: replaceLocale('수주통보미확인목록'),
                  hidden: true,
                  items: [
                    {
                      xtype: 'gridpanel',
                      itemId: 'gridOrderUnidiList',
                      flex: 1,
                      // bind: {
                      // 	store: '{gridStoreDocu}'
                      // },
                      selModel: 'cellmodel',
                      columnLines: true,
                      viewConfig: {
                        enableTextSelection: true,
                        emptyText:
                          '<center>' +
                          replaceLocale('데이터가 없습니다.') +
                          '</center>',
                        overItemCls: 'row-over-color-none',
                      },
                      plugins: [
                        {
                          ptype: 'cellediting',
                          clicksToEdit: 1,
                          listeners: {
                            // beforeedit: 'onBeforeEdit_File'
                          },
                        },
                        {
                          ptype: 'gridexporter',
                        },
                      ],
                      tbar: [
                        {
                          xtype: 'displayfield',
                          margin: '0 20 0 0',
                          value: '<b>[전체수신]</b>',
                        },
                        {
                          xtype: 'displayfield',
                          margin: '0 30 0 0',
                          value: '<b>명</b>',
                        },
                        {
                          xtype: 'displayfield',
                          margin: '0 20 0 0',
                          value:
                            '<span style="color:blue;font-weight:bold" >[확인완료]</span>',
                        },
                        {
                          xtype: 'displayfield',
                          margin: '0 30 0 0',
                          value: '<b>명</b>',
                        },
                        {
                          xtype: 'displayfield',
                          margin: '0 20 0 0',
                          value:
                            '<span style="color:red;font-weight:bold" >[미확인]</span>',
                        },
                        {
                          xtype: 'displayfield',
                          margin: '0 20 0 0',
                          value: '<b>명</b>',
                        },
                      ],
                      columns: [
                        {
                          text: replaceLocale('통보차수'),
                        },
                        {
                          text: replaceLocale('구분'),
                        },
                        {
                          text: replaceLocale('사원번호'),
                        },
                        {
                          text: replaceLocale('확인자'),
                        },
                        {
                          text: replaceLocale('부서코드'),
                        },
                        {
                          text: replaceLocale('부서명'),
                        },

                        {
                          xtype: 'datecolumn',
                          text: replaceLocale('확인일'),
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
  ],
});
