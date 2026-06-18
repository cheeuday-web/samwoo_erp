/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > invoice 등록
 * 파  일  명 : WSA421_VW
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.06
 * 테  이  블 :
 * 참조 테이블:
 *
 * 설      명 :invoiceOrder 등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA420.WSA421_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA421_VW',

  controller: 'WSA421',
  viewModel: {
    type: 'WSA421',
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
                  text: replaceLocale('수주일'),
                  iconAlign: 'right',
                  iconCls: 'x-fa fa-caret-down',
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
                  iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  ytype: true,
                  hidden: true,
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
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                        padding: '5 0',
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search02_FromDate',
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
                  itemId: 'btn_SearchMain',
                  ytype: true,
                  text: '검색어',
                  iconAlign: 'right',
                  iconCls: 'x-fa fa-caret-down',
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
                        autoEl: {
                          'data-qtip': '품목통합검색',
                        },
                        hidden: true,
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'serchShipOrderNo',
                        emptyText: '출고의뢰번호',
                        inputAttrTpl: "data-qtip='출고의뢰번호'",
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
                  iconCls: 'x-fa fa-caret-down',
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
                        xtype: 'combobox',
                        itemId: 'cboOrderGbn2',
                        emptyText: '회계구분',
                        autoEl: {
                          'data-qtip': '회계구분',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{storeCombo_OrderGbn}',
                        },
                        forceSelection: true,
                        hidden: true,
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
                        hidden: true,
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
          itemId: 'gridInvoiceInfor',
          stateId: 'WSA421_gridCustInfor',
          width: 360,
          region: 'west',
          split: true,
          bind: {
            store: '{storeInvoiceInfor}',
          },
          selModel: 'cellmodel',
          columnLines: true,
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
            // 멀티출력물 인쇄 주석 배포전까지 처리
            {
              xtype: 'checkcolumn',
              text: replaceLocale('인쇄'),
              dataIndex: 'SELECT',
              align: 'center',
            },
            {
              xtype: 'gridcolumn',
              text: replaceLocale('출고의뢰번호'),
              dataIndex: 'SHIPPLAN_SEQ',
              align: 'center',
              width: 120,
              renderer: function (value, meta, record) {
                meta.tdCls = 'fontImpotantCls';
                return value;
              },
            },
            {
              text: replaceLocale('수주처'),
              dataIndex: 'CUSTOMER_NAME',
              width: 150,
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('출고의뢰일'),
              dataIndex: 'SHIP_ORDER_DATE',
              align: 'center',
              width: 90,
              editor: null,
            },
            {
              text: replaceLocale('고객발주번호'),
              dataIndex: 'CUST_ORDER_NO',
              width: 120,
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
                              name: 'SHIPPLAN_SEQ',
                              itemId: 'SHIPPLAN_SEQ',
                              fieldLabel: replaceLocale('출고의뢰번호'),
                              readOnlyCls: 'fieldReadOnlyCls',
                              readOnly: true,
                            },
                            {
                              xtype: 'textfield',
                              name: 'SHIP_ORDER_NO',
                              itemId: 'SHIP_ORDER_NO',
                              fieldLabel: replaceLocale('출고의뢰번호'),
                              readOnlyCls: 'fieldReadOnlyCls',
                              readOnly: true,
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
                              xtype: 'button',
                              text: replaceLocale('Order내역 불러오기'),
                              handler: 'onOpenOrderList',
                              ui: 'btnCls_other2',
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
                              itemId: 'cf_PiPrint',
                              boxLabel: replaceLocale(
                                'PI(Proforma Invoice) 출력',
                              ),
                            },
                            {
                              xtype: 'checkboxfield',
                              itemId: 'cf_palletPrint',
                              boxLabel: replaceLocale(
                                  'pallet 표기 출력',
                              ),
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
                              name: 'OPMAN_NAME',
                              fieldLabel: replaceLocale('의뢰자'),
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
                              name: 'CI_NO',
                              itemId: 'CI_NO',
                              fieldLabel: replaceLocale('C/I No'),
                              readOnlyCls: 'fieldReadOnlyCls',
                              readOnly: true,
                            },
                            {
                              xtype: 'button',
                              text: replaceLocale('생성'),
                              itemId: 'btn_CiNo',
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
                        // align: 'stretch'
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
                              name: 'SHIP_ORDER_DATE',
                              fieldLabel: replaceLocale('의뢰일'),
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
                              name: 'PI_NO',
                              itemId: 'PI_NO',
                              fieldLabel: replaceLocale('P/I No'),
                              readOnlyCls: 'fieldReadOnlyCls',
                              readOnly: true,
                            },
                            {
                              xtype: 'button',
                              text: replaceLocale('생성'),
                              itemId: 'btn_PiNo',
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
                              editable: true,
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
                              fieldLabel: replaceLocale('선적방법'),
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
                              xtype: 'checkboxfield',
                              name: 'TRANSHIP',
                              boxLabel: replaceLocale('환적허용'),
                            },
                            {
                              xtype: 'checkboxfield',
                              name: 'PATIALSHIP',
                              boxLabel: replaceLocale('분할선적'),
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
                              xtype: 'numberfield',
                              fieldLabel: replaceLocale('선적비용(KRW)'),
                              name: 'CARRIAGE_CHARGE',
                              itemId: 'CARRIAGE_CHARGE',
                              decimalPrecision: 0,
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
                              itemId: 'BANK',
                              name: 'BANK',
                              fieldLabel: replaceLocale('은행정보'),
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              bind: {
                                store: '{cboStoreBank}',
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
                            margin: '0 5 0 0',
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
                            margin: '0 5 0 0',
                          },
                          items: [
                            {
                              xtype: 'textfield',
                              name: 'CONSIGNEE_ORDER_NO',
                              labelStyle: 'font-size: 11px;',
                              fieldLabel: replaceLocale('Consignee P/O No'),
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
                              flex: 2,
                              fieldLabel: replaceLocale(
                                '주문개요 /' + '<br>Shipping Marks',
                              ),
                            },
                            {
                              xtype: 'textareafield',
                              name: 'SHIPPING_MARK',
                              flex: 1,
                            },
                            {
                              xtype: 'button',
                              itemId: 'btn_Open_WMA622',
                              text: replaceLocale('재고조회'),
                              margin: '0 5 0 0',
                              ui: 'btnCls_other2',
                              handler: function () {
                                var Open_WMA622 = Ext.create(
                                  'iPlusERP.view.MA.WMA600.WMA622_VW',
                                  {},
                                );
                                Open_WMA622.showWindowFlag = true;

                                var Window = Ext.create('Ext.window.Window', {
                                  title: '재고현황',
                                  width: '80%',
                                  height: '80%',
                                  layout: 'fit',
                                  items: [Open_WMA622],
                                });

                                Window.show();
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
                  ],
                },
                {
                  xtype: 'fieldset',
                  title: replaceLocale('Invoice Amount'),
                  layout: {
                    type: 'hbox',
                    align: 'stretch',
                  },
                  bodyPadding: 5,
                  flex: 1,
                  hidden: true,
                  items: [
                    {
                      xtype: 'fieldcontainer',
                      layout: 'hbox',
                      defaults: {
                        margin: '0 20 0 0',
                      },
                      items: [
                        {
                          xtype: 'numberfield',
                          name: 'F_AMOUNT',
                          itemId: 'F_AMOUNT',
                          // fieldLabel: replaceLocale('외화금액') + replaceLocale('<br>(Buyer)'),
                          fieldLabel: replaceLocale('외화금액(Buyer)'),
                          decimalPrecision: 0,
                          flex: 1.5,
                        },
                        {
                          xtype: 'numberfield',
                          name: 'F_AMOUNT2',
                          itemId: 'F_AMOUNT2',
                          // fieldLabel: replaceLocale('외화금액') + replaceLocale('<br>(Consignee)'),
                          fieldLabel: replaceLocale('외화금액(Consignee)'),
                          decimalPrecision: 0,
                          flex: 1.5,
                          // labelStyle: 'font-size: 10.5px;', // Adjust the font size here
                        },
                        {
                          xtype: 'numberfield',
                          name: 'ORDER_AMOUNT',
                          itemId: 'ORDER_AMOUNT',
                          fieldLabel: replaceLocale('원화 금액'),
                          decimalPrecision: 0,
                          flex: 1.5,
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
                                      beforeLabelTextTpl: [
                                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                      ],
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
                                      allowBlank: false,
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
                                      name: 'CUSTOMER_CHARGE',
                                      itemId: 'CUSTOMER_CHARGE',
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
                                      itemId: 'CURRENCY_CODE',
                                      name: 'CURRENCY_CODE',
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
                                      name: 'CUSTOMER_TEL',
                                      itemId: 'CUSTOMER_TEL',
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
                                      triggers: {
                                        search: {
                                          cls: 'x-form-search-trigger',
                                          hideOnReadOnly: false,
                                          handler: 'onSearchTrigger',
                                        },
                                      },
                                      listeners: {
                                        change: 'onCurrencyRateChange',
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
                                          beforeLabelTextTpl: [
                                            '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                                          ],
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
                                          flex: 1,
                                          allowBlank: false,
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
                                          itemId: 'CURRENCY_CODE2',
                                          name: 'CURRENCY_CODE2',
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
                                          triggers: {
                                            search: {
                                              cls: 'x-form-search-trigger',
                                              hideOnReadOnly: false,
                                              handler: 'onSearchTrigger',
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
                  title: replaceLocale('Invoice'),
                  itemId: 'gridInvoiceItem',
                  stateId: 'WSA421_gridInvoiceItem',
                  flex: 1,
                  bind: {
                    store: '{storeInvoiceItem}',
                  },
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
                    },
                    {
                      ptype: 'gridexporter',
                    },
                  ],
                  tbar: [
                    {
                      xtype: 'datefield',
                      itemId: 'dfShipReqDate',
                      name: 'ShipReqDate',
                      fieldLabel: '출고요청일',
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
                      itemId: 'btn_ShipReqDate',
                      ui: 'btnCls_other2',
                    },
                    {
                      xtype: 'button',
                      text: replaceLocale('일괄 Holding'),
                      itemId: 'btn_ShipReqDateNull',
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
                      dataIndex: 'SELECT_CHECK',
                      headerCheckbox: true,
                      lockable: true,
                      locked: true,
                    },
                    {
                      xtype: 'checkcolumn',
                      dataIndex: 'CLOSING_FLAG',
                      width: 40,
                      text: '마<br>감',
                      cls: 'editColumnCls',
                    },
                    {
                      xtype: 'actioncolumn',
                      text: '분할',
                      style: 'text-align:center;',
                      align: 'center',
                      width: 50,
                      menuDisabled: true,
                      sortable: false,
                      hidden: false,
                      items: [
                        {
                          iconCls: 'x-far fa-plus-square',
                          handler: 'onCopyRow01',
                        },
                      ],
                    },
                    {
                      dataIndex: 'ORDER_NO',
                      text: replaceLocale('수주번호'),
                      width: 120,
                      align: 'center',
                      renderer: function (value, meta, record) {
                        meta.tdCls = 'fontImpotantCls';
                        return value;
                      },
                      sortable: false,
                    },
                    {
                      dataIndex: 'ORDER_HISTNO',
                      hidden: true,
                    },
                    {
                      dataIndex: 'ORDER_SEQNO',
                      hidden: true,
                    },
                    {
                      dataIndex: 'CUSTOMER_CODE',
                      hidden: true,
                    },
                    {
                      dataIndex: 'SHIP_ORDER_NO',
                      hidden: true,
                    },
                    {
                      xtype: 'datecolumn',
                      dataIndex: 'SHIP_REQ_DATE',
                      hidden: true,
                    },
                    {
                      text: replaceLocale('품목코드'),
                      dataIndex: 'ITEM_CODE',
                      width: 80,
                      align: 'center',
                      sortable: false,
                    },
                    {
                      text: replaceLocale('품목명'),
                      dataIndex: 'MATERIAL_NAME',
                      width: 200,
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
                      dataIndex: 'UNIT_NAME',
                      align: 'center',
                      sortable: false,
                    },
                    {
                      xtype: 'checkcolumn',
                      text: replaceLocale('K/D'),
                      dataIndex: 'DIVIDED',
                    },
                    {
                      text: replaceLocale('K/D정보'),
                      dataIndex: 'CNT',
                      align: 'center',
                      width: 70,
                      sortable: false,
                      renderer: function (value, meta, record) {
                        if (value === '미설정') {
                          // meta.tdStyle = 'border:1px solid red;color:red;';
                          value = '';
                        } else if (value === '설정됨') {
                          meta.tdStyle =
                            'background-color:#d9d9d9;color:#000;font-weight:bold;';
                        }
                        return value;
                      },
                    },

                    {
                      xtype: 'checkcolumn',
                      text: replaceLocale('출하검사' + '<br>요청'),
                      width: 80,
                      dataIndex: 'INSPECT_REQ_FLAG',
                      //hidden: true,
                      sortable: false,
                      cls: 'editColumnCls',
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('수주량'),
                      dataIndex: 'ORDER_QTY',
                      readOnlyCls: 'fieldReadOnlyCls',
                      sortable: false,
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('현재고량' + '<br>(의뢰시점)'),
                      dataIndex: 'SAVE_TIME_STOCK_QTY',
                      sortable: false,
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('출고량'),
                      dataIndex: 'SHIPPING_QTY',
                      sortable: false,
                      editor: null,
                    },
                    {
                      xtype: 'numbercolumn',
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('출고의뢰량'),
                      dataIndex: 'SHIP_ORDER_QTY',
                      sortable: false,
                      cls: 'editColumnCls',
                    },
                    {
                      xtype: 'datecolumn',
                      text:
                        '<font color="#FF006C">*</font>' +
                        replaceLocale('출고요청일'),
                      dataIndex: 'SHIP_REQ_DATE',
                      sortable: false,
                      cls: 'editColumnCls',
                      format: 'Y/m/d',
                      renderer: function (value) {
                        if (Ext.isDate(value) && value.getFullYear() === 9999) {
                          return '<span>미정</span>';
                        }
                        if (!value) {
                          return '<span>미정</span>';
                        }

                        if (Ext.isDate(value)) {
                          return Ext.Date.format(value, 'Y/m/d');
                        }

                        // 문자열/숫자 들어오는 경우
                        return Ext.Date.format(new Date(value), 'Y/m/d');
                      },
                    },
                    {
                      text: replaceLocale('참조사항'),
                      dataIndex: 'REMARK2',
                      cls: 'editColumnCls',
                      width: 150,
                      editor: {
                        xtype: 'textfield',
                      },
                      sortable: false,
                    },
                    {
                      text: replaceLocale('창고'),
                      dataIndex: 'WAREHOUSE_NAME',
                      align: 'center',
                      editable: false,
                      sortable: false,
                      // editor: {
                      //     xtype: 'textfield',
                      //     itemId: 'WAREHOUSE_NAME',
                      //     editable: false,
                      //     triggers: {
                      //         search: {
                      //             cls: 'x-form-search-trigger',
                      //             handler: 'onOpenWindow',
                      //         },
                      //     },
                      // },
                    },
                    {
                      dataIndex: 'WAREHOUSE_CODE',
                      hidden: true,
                    },
                    {
                      xtype: 'datecolumn',
                      text: replaceLocale('납기일'),
                      dataIndex: 'DELIVERY_DATE',
                      editor: null,
                      sortable: false,
                    },
                    {
                      text: replaceLocale('사업장'),
                      dataIndex: 'PLANT_CODE',
                      align: 'center',
                      renderer: 'onRenderer_PLANT_CODE',
                      sortable: false,
                    },
                    {
                      text: replaceLocale('주문개요'),
                      dataIndex: 'BIGO',
                      editor: null,
                      sortable: false,
                    },
                    {
                      text: replaceLocale('포장방법'),
                      dataIndex: 'BOX_METHOD',
                      sortable: false,
                    },
                    {
                      text: replaceLocale('비고'),
                      dataIndex: 'REMARK',
                      readOnlyCls: 'fieldReadOnlyCls',
                      editor: null,
                      sortable: false,
                    },
                    {
                      text: replaceLocale('원화'),
                      columns: [
                        {
                          xtype: 'numbercolumn',
                          text: replaceLocale('단가'),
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
                          text: replaceLocale('외화단가'),
                          dataIndex: 'F_UPRICE',
                          format: '#,000.000',
                          editor: null,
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
                          text: replaceLocale('외화단가'),
                          dataIndex: 'F_UPRICE2',
                          format: '#,000.000',
                          editor: null,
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
                      text: replaceLocale('고객발주번호') + '<br>(Buyer)',
                      dataIndex: 'CUST_ORDER_NO',
                      align: 'center',
                      editor: null,
                      sortable: false,
                    },
                    {
                      text: replaceLocale('고객발주번호') + '<br>(Consignee)',
                      dataIndex: 'CONSIGNEE_ORDER_NO',
                      align: 'center',
                      editor: null,
                      sortable: false,
                    },
                    {
                      text: replaceLocale('고객발주번호'),
                      dataIndex: 'CUST_ORDER_NOB',
                      hidden: true,
                    },
                    {
                      xtype: 'checkcolumn',
                      text: replaceLocale('삭제'),
                      dataIndex: 'SELECT',
                      renderer: function (value, meta, record) {
                        if (record.get('TSA403_SHIP_ORDER_NO') != '') {
                          meta.tdCls = 'x-item-disabled';
                        }
                        return new Ext.grid.column.Check().renderer(value);
                      },
                      sortable: false,
                    },
                    {
                      text: replaceLocale('출하여부'),
                      dataIndex: 'TSA403_SHIP_ORDER_NO',
                      hidden: true,
                    },
                    {
                      xtype: 'numbercolumn',
                      text: replaceLocale('기Packing량'),
                      dataIndex: 'PRE_PACKING_QTY',
                      editor: null,
                      sortable: false,
                    },
                  ],
                },
                {
                  xtype: 'gridpanel',
                  itemId: 'gridPacking',
                  title: replaceLocale('Packing'),
                  flex: 1,
                  bind: {
                    store: '{gridStorePacking}',
                  },
                  selModel: 'cellmodel',
                  columnLines: true,
                  hidden: true,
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
                    // {
                    //     xtype: 'displayfield',
                    //     value: replaceLocale(
                    //         '※ Invoice 내역과 비교하여 품목을 추가/삭제합니다. ※ 마우스 오른쪽 버튼을 이용하여 행복사가 가능합니다.'
                    //     ),
                    // },
                    '->',
                    {
                      xtype: 'button',
                      text: replaceLocale('Packing 동기화'), // Invoice 동기화
                      itemId: 'btn_SyncPacking',
                      ui: 'btnCls_other2',
                    },
                    // {
                    //     xtype: 'button',
                    //     text: replaceLocale('Packing 삭제'),
                    //     itemId: 'btn_DeletePacking',
                    // },
                  ],
                  columns: [
                    {
                      xtype: 'rownumberer',
                    },
                    {
                      text: 'SHIP_PACKING_SEQNO',
                      dataIndex: 'SHIP_PACKING_SEQNO',
                      hidden: true,
                    },
                    {
                      xtype: 'actioncolumn',
                      text: replaceLocale('추가'),
                      width: 50,
                      align: 'center',
                      items: [
                        {
                          handler: function (
                            grid,
                            rowIndex,
                            colIndex,
                            item,
                            e,
                            plusRecord,
                            row,
                          ) {
                            var store = this.up('grid').getStore();
                            var cRecord = false;

                            cRecord = plusRecord.copy(null);
                            cRecord.set('SHIP_PACKING_SEQNO', '');
                            store.add(cRecord);
                          },
                          getClass: function (value, meta, record) {
                            return 'far fa-plus-square';
                          },
                        },
                      ],
                    },
                    {
                      text: replaceLocale('품목코드'),
                      dataIndex: 'ITEM_CODE',
                      align: 'center',
                      width: 80,
                      sortable: false,
                    },
                    {
                      text: replaceLocale('품목명'),
                      dataIndex: 'MATERIAL_NAME',
                      width: 200,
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
                          text: replaceLocale('C/T No.'),
                          dataIndex: 'CT_NO',
                          cls: 'editColumnCls',
                          editor: {
                            xtype: 'textfield',
                          },
                          sortable: false,
                        },
                        {
                          text: replaceLocale('패킹수량'),
                          dataIndex: 'PACKING_QTY',
                          cls: 'editColumnCls',
                          editor: {
                            xtype: 'textfield',
                          },
                          sortable: false,
                        },
                        {
                          text: replaceLocale('Box Qty'),
                          dataIndex: 'BOX_QTY',
                          cls: 'editColumnCls',
                          editor: {
                            xtype: 'textfield',
                          },
                          sortable: false,
                        },
                        {
                          text: replaceLocale('Net Weight<br>(Kg/Box)'),
                          dataIndex: 'NET_WEIGHT',
                          cls: 'editColumnCls',
                          editor: {
                            xtype: 'textfield',
                          },
                          sortable: false,
                        },
                        {
                          xtype: 'numbercolumn',
                          text: replaceLocale('Gross weight<br>(Kg/Box)'),
                          dataIndex: 'GROSS_WEIGHT',
                          format: '0,000.00',
                          cls: 'editColumnCls',
                          sortable: false,
                        },
                        {
                          // xtype: 'numbercolumn',
                          text: replaceLocale('Measurement<br>(cm²/Box)'),
                          dataIndex: 'MEASUREMENT',
                          // format: '0,000',
                          width: 100,
                          cls: 'editColumnCls',
                          editor: {
                            xtype: 'textfield',
                          },
                          sortable: false,
                        },
                        {
                          text: replaceLocale('Customer<br>P/N'),
                          dataIndex: 'DESC1',
                          width: 100,
                          cls: 'editColumnCls',
                          editor: {
                            xtype: 'textfield',
                          },
                          sortable: false,
                        },
                        {
                          text: replaceLocale('Deascription'),
                          dataIndex: 'DESC2',
                          width: 100,
                          cls: 'editColumnCls',
                          editor: {
                            xtype: 'textfield',
                          },
                          sortable: false,
                        },
                        {
                          // xtype: 'numbercolumn',
                          text: replaceLocale('Box Size<br>(C. B. M/Box)'),
                          dataIndex: 'BOX_SIZE',
                          // format: '0,000',
                          editor: {
                            xtype: 'textfield',
                          },
                          sortable: false,
                          cls: 'editColumnCls',
                        },
                        //                        {
                        //                          // xtype: 'numbercolumn',
                        //                          text: replaceLocale("Box Size"),
                        //                          dataIndex: "BOX_SIZE",
                        //                          // format: '0,000',
                        //                          editor: {
                        //                            xtype: "textfield",
                        //                          },
                        //                          hidden: true,
                        //                          cls: "editColumnCls",
                        //                        },
                      ],
                    },
                    {
                      xtype: 'checkcolumn',
                      text: replaceLocale('삭제'),
                      dataIndex: 'DELETE',
                    },
                    // {
                    //     DELETE: 'checkcolumn',
                    //     text: replaceLocale('삭제'),
                    //     dataIndex: 'DELETE',
                    //     listeners: {
                    //         beforecheckchange: function (column, rowIndex, checked, record) {
                    //             var grid = column.up('grid');
                    //             var store = grid.getStore();

                    //             if (record.crudState == 'C') {
                    //                 store.remove(record);
                    //             }
                    //         },
                    //     },
                    // },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      xtype: 'fieldcontainer',
      layout: 'hbox',
      hidden: true,
      items: [
        {
          xtype: 'component',
          html:
            '<form id="viewerForm_WSA421">' +
            '<input name="SHIP_ORDER_NO">' +
            '<input name="FACTORY_CODE">' +
            '</form>', //TO_DO 생각하기
        },
      ],
    },
  ],
});
