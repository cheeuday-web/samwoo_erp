/***************************************************************************
 * 프로그램명 : 영업관리 > 매출관리 > 세금계산서발행
 * 파  일  명 : WSA501_VW
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.02.25
 * 수정이력 
 *    1. 2019.02.25
 *       - 수정자   : 박선희
 *       - 수정내역 : 
 *    2. 2023.06.23
 *       - 수정자   : 김기형
 *       - 수정내역 : 레이아웃 변경


 * 설      명 : 세금계산서발행 view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA500.WSA501_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA501_VW',

  controller: 'WSA501_CT',
  viewModel: 'WSA501_ST',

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
                  text: replaceLocale('발행일'),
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
                        itemId: 'tf_Customer',
                        emptyText: '거래처통합검색',
                        autoEl: {
                          'data-qtip': '거래처통합검색',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_itemCode',
                        emptyText: '품목코드',
                        autoEl: {
                          'data-qtip': '품목코드',
                        },
                        enableKeyEvents: true,
                        hidden: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_itemMame',
                        emptyText: '품목명',
                        autoEl: {
                          'data-qtip': '품목명',
                        },
                        enableKeyEvents: true,
                        hidden: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_itemSpec',
                        emptyText: '규격',
                        autoEl: {
                          'data-qtip': '규격',
                        },
                        enableKeyEvents: true,
                        hidden: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_deptName',
                        emptyText: '실적부서',
                        autoEl: {
                          'data-qtip': '실적부서',
                        },
                        enableKeyEvents: true,
                        hidden: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_orderNo',
                        emptyText: '수주번호',
                        autoEl: {
                          'data-qtip': '수주번호',
                        },
                        enableKeyEvents: true,
                        hidden: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_taxbillNo',
                        emptyText: '계산서발행번호',
                        autoEl: {
                          'data-qtip': '계산서발행번호',
                        },
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tf_businessNo',
                        emptyText: '사업자번호',
                        autoEl: {
                          'data-qtip': '사업자번호',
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
                          store: '{storeCombo_Plant}',
                        },
                        publishes: 'value',
                        forceSelection: true,
                        editable: true,
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tfSaleManName',
                        name: 'SALE_MAN_NAME',
                        emptyText: '영업담당자',
                        autoEl: {
                          'data-qtip': '영업담당자',
                        },
                        hidden: true,
                        editable: false,
                        triggers: {
                          search: {
                            cls: 'x-form-search-trigger',
                            handler: 'onOpenWindow',
                          },
                        },
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'tfSaleManCode',
                        name: 'SALE_MAN_CODE',
                        emptyText: '영업담당자',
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
      layout: 'border',
      items: [
        {
          xtype: 'gridpanel',
          itemId: 'gridTranscList',
          excelTitle: '거래명세서 발행내역',
          region: 'west',
          width: 360,
          split: true,
          bind: {
            store: '{storeTranscList}',
          },
          columns: [
            {
              xtype: 'rownumberer',
              text: replaceLocale('No'),
              width: 40,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex, meta) {
                return '합계';
              },
            },
            {
              align: 'center',
              dataIndex: 'TAXBILL_NO',
              text: replaceLocale('계산서발행번호'),
              width: 110,
              renderer: function (value, meta, record) {
                meta.tdCls = 'fontImpotantCls';
                return value;
              },
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'ISSUE_DATE',
              text: replaceLocale('발행일'),
            },
            {
              dataIndex: 'CUSTOMER_NAME',
              width: 120,
              text: replaceLocale('거래처'),
            },
            {
              dataIndex: 'BUSINESS_NO',
              text: replaceLocale('사업자번호'),
              width: 100,
              align: 'center',
              renderer: function (value) {
                if (value.trim() != '') {
                  return (
                    value.substring(0, 3) +
                    '-' +
                    value.substring(3, 5) +
                    '-' +
                    value.substring(5)
                  );
                }
              },
            },
            {
              dataIndex: 'ITEM_CODE',
              width: 80,
              align: 'center',
              text: replaceLocale('품목코드'),
              hidden: true,
            },
            {
              dataIndex: 'ITEM_NAME',
              width: 90,
              text: replaceLocale('품목명'),
              hidden: true,
            },
            {
              dataIndex: 'ITEM_SPEC',
              width: 90,
              text: replaceLocale('규격'),
              hidden: true,
            },
            {
              xtype: 'numbercolumn',
              width: 100,
              dataIndex: 'ORDER_QTY',
              text: replaceLocale('수량'),
              hidden: true,
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              width: 100,
              dataIndex: 'ORDER_UPRICE',
              text: replaceLocale('단가'),
              hidden: true,
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              width: 100,
              dataIndex: 'ORDER_AMOUNT',
              text: replaceLocale('공급가액'),
              hidden: true,
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'ORDER_TAX',
              width: 100,
              text: replaceLocale('부가세'),
              hidden: true,
              editor: null,
            },
            {
              xtype: 'numbercolumn',
              dataIndex: 'TOTAL_ORDER_AMOUNT',
              width: 100,
              text: replaceLocale('합계금액'),
              hidden: true,
              editor: null,
            },
            {
              width: 110,
              align: 'center',
              dataIndex: 'ORDER_NO',
              text: replaceLocale('수주번호'),
              hidden: true,
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'SHIPPING_DATE',
              text: replaceLocale('출고일'),
              hidden: true,
              editor: null,
            },
            {
              width: 70,
              align: 'center',
              dataIndex: 'PLANT_NAME',
              text: replaceLocale('사업장'),
            },
            {
              width: 90,
              dataIndex: 'SALE_DEPT_NAME',
              text: replaceLocale('영업실적<br>부서'),
              hidden: true,
            },
            {
              width: 70,
              align: 'center',
              dataIndex: 'CHARGE_MAN_NAME',
              text: replaceLocale('영업담당'),
              hidden: true,
            },
            {
              width: 90,
              align: 'center',
              dataIndex: 'CREDIT_NAME',
              text: replaceLocale('매출<br>구분'),
              hidden: true,
            },
            {
              xtype: 'datecolumn',
              dataIndex: 'ACC_FORE_DATE',
              text: replaceLocale('수금예정일'),
              editor: null,
            },
          ],
        },
        {
          flex: 1,
          region: 'center',
          scrollable: true,
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'form',
              itemId: 'form_Main',
              dock: 'top',
              minWidth: 1200,
              bodyPadding: 5,
              trackResetOnLoad: true, // form loadRecord시 초기값을 변경해줌
              items: [
                {
                  xtype: 'fieldset',
                  //title: '<span style="color:' + gPointColor2 + ';font-weight:bold;">세금계산서 정보 등록 및 변경</span>',
                  title: replaceLocale('세금계산서 정보 등록및 변경'),
                  // style: 'border:2px solid ' + gPointColor2,
                  layout: {
                    type: 'vbox',
                    align: 'stretch',
                  },
                  flex: 1,
                  items: [
                    {
                      xtype: 'fieldcontainer',
                      layout: 'hbox',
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
                              name: 'TAXBILL_NO',
                              itemId: 'TAXBILL_NO',
                              fieldLabel: replaceLocale('계산서발행번호'),
                              readOnlyCls: 'fieldReadOnlyCls',
                              readOnly: true,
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
                              name: 'ISSUE_DATE',
                              itemId: 'df_IssueDate',
                              fieldLabel: replaceLocale('발행일'),
                              value: new Date(),
                              editable: false,
                              allowBlank: false,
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
                              xtype: 'textfield',
                              name: 'ISSUE_CHARGE_NAME',
                              itemId: 'ISSUE_CHARGE_NAME',
                              fieldLabel: replaceLocale('작성자'),
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              editable: false,
                              allowBlank: false,
                              selectOnFocus: true,
                              enableKeyEvents: true,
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
                              itemId: 'ISSUE_CHARGE',
                              name: 'ISSUE_CHARGE',
                              hidden: true,
                            },
                            {
                              xtype: 'textfield',
                              itemId: 'ISSUE_DEPT_CODE',
                              name: 'ISSUE_DEPT_CODE',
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
                              text: replaceLocale('매출전표처리'),
                              itemId: 'maechul',
                              hidden: true,
                            },
                          ],
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      layout: 'hbox',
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
                              name: 'CUSTOMER_NAME',
                              itemId: 'CUSTOMER_NAME',
                              fieldLabel: replaceLocale('거래처'),
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              inputType: 'search',
                              selectOnFocus: true,
                              allowBlank: false,
                              enableKeyEvents: true,
                              triggers: {
                                search: {
                                  cls: 'x-form-search-trigger',
                                  hideOnReadOnly: false,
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
                            {
                              xtype: 'textfield',
                              itemId: 'CUSTOMER_CODE',
                              name: 'CUSTOMER_CODE',
                              hidden: true,
                            },
                            {
                              xtype: 'textfield',
                              itemId: 'SERIAL_NO',
                              name: 'SERIAL_NO',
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
                              name: 'OPTIME2',
                              itemId: 'OPTIME2',
                              fieldLabel: replaceLocale('변경일시'),
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              editable: false,
                              fomat: 'Y/m/d H:i',
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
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
                              name: 'OPMAN_CODE2',
                              itemId: 'OPMAN_CODE2',
                              fieldLabel: replaceLocale('변경자'),
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              editable: false,
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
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
                      layout: 'hbox',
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
                              xtype: 'combobox',
                              fieldLabel: replaceLocale('부가세포함여부'),
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
                              itemId: 'VAT_FLAG',
                              name: 'VAT_FLAG',
                              editable: false,
                              allowBlank: false,
                              queryMode: 'local',
                              displayField: 'CODE_NAME',
                              valueField: 'CODE_ID',
                              //value: '1',
                              bind: {
                                store: '{storeCombo_VatInFlag}',
                              },
                              // readOnly: true,
                              // readOnlyCls: 'fieldReadOnlyCls',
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
                              name: 'ACC_FORE_DATE',
                              itemId: 'ACC_FORE_DATE',
                              fieldLabel: replaceLocale('수금예정일'),
                              value: new Date(),
                              editable: false,
                              allowBlank: false,
                              beforeLabelTextTpl: [
                                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                              ],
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
                      layout: 'hbox',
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
                              fieldLabel: replaceLocale('공급가액'),
                              itemId: 'ISSUE_AMOUNT',
                              name: 'ISSUE_AMOUNT',
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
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
                              xtype: 'numberfield',
                              fieldLabel: replaceLocale('부가세액'),
                              itemId: 'ADD_AMOUNT',
                              name: 'ADD_AMOUNT',
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              decimalPrecision: 0,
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
                              xtype: 'numberfield',
                              fieldLabel: replaceLocale('합계액'),
                              itemId: 'TOTAL_AMOUNT',
                              name: 'TOTAL_AMOUNT',
                              readOnly: true,
                              decimalPrecision: 0,
                              readOnlyCls: 'fieldReadOnlyCls',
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
                              fieldLabel: replaceLocale('환차손익'),
                              itemId: 'LOSSGAIN_AMOUNT',
                              name: 'LOSSGAIN_AMOUNT',
                              readOnly: true,
                              readOnlyCls: 'fieldReadOnlyCls',
                              hidden: true,
                            },
                          ],
                        },
                        {
                          xtype: 'fieldcontainer',
                          flex: 1,
                          hidden: true,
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
                              itemId: 'CONFIRM',
                              hidden: true,
                              text: '발행&nbsp;&nbsp; 확인',
                              btnkind: '1', //1:발행확인 2:취소확인
                            },
                          ],
                        },
                      ],
                    },
                    {
                      xtype: 'fieldcontainer',
                      layout: 'hbox',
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
                              xtype: 'textfield',
                              itemId: 'BIGO',
                              name: 'BIGO',
                              fieldLabel: replaceLocale('비고'),
                              flex: 3,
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
              xtype: 'gridpanel',
              itemId: 'gridShippingDetail',
              flex: 1,
              height: 500,
              minWidth: 1250,
              bind: {
                store: '{storeShippingDetail}',
              },
              // selModel: 'cellmodel',
              columnLines: true,
              plugins: [
                {
                  ptype: 'cellediting',
                  clicksToEdit: 1,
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
                  xtype: 'datefield',
                  itemId: 'SalesDate_From_',
                  margin: '0 2 0 0',
                  fieldLabel: replaceLocale('출고일'),
                  value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                  editable: false,
                },
                {
                  xtype: 'datefield',
                  itemId: 'SalesDate_To_',
                  margin: '0 25 0 0',
                  editable: false,
                  value: new Date(),
                },
                {
                  xtype: 'textfield',
                  itemId: 'tf_Search',
                  fieldLabel: replaceLocale('통합검색'),
                  emptyText:
                    '수주번호, 고객발주번호, 영업담당자, 품목명, 규격, 출고번호',
                  inputType: 'search',
                  flex: 2,
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
                },
                {
                  xtype: 'button',
                  itemId: 'ShippingList',
                  margin: '0 5 0 0',
                  text: replaceLocale('매출마감대상 조회'),
                  ui: 'btnCls_other2',
                },
              ],
              columns: [
                {
                  xtype: 'rownumberer',
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex, meta) {
                    return '합계';
                  },
                },
                {
                  xtype: 'checkcolumn',
                  width: 40,
                  dataIndex: 'SELECT_CHECK',
                  text: replaceLocale('선택'),
                  headerCheckbox: true,
                },
                {
                  dataIndex: 'SHIPPING_NO',
                  text: replaceLocale('출고번호'),
                  width: 110,
                },
                {
                  xtype: 'datecolumn',
                  dataIndex: 'SHIPPING_DATE',
                  text: replaceLocale('출고일'),
                  editor: null,
                },
                {
                  xtype: 'datecolumn',
                  dataIndex: 'LEAVE_DATE',
                  text: replaceLocale('송장일'),
                  editor: null,
                },
                {
                  dataIndex: 'ORDER_GBN',
                  text: replaceLocale('구분'),
                  align: 'center',
                  width: 70,
                  renderer: 'onRenderer_OrderGbn',
                  exportRenderer: true,
                },
                {
                  xtype: 'datecolumn',
                  dataIndex: 'ORDER_DATE',
                  text: replaceLocale('수주일'),
                  editor: null,
                },
                {
                  dataIndex: 'CUST_ORDER_NO',
                  text: replaceLocale('고객발주번호'),
                  width: 100,
                },
                {
                  dataIndex: 'ITEM_CODE',
                  text: replaceLocale('품목코드'),
                  width: 90,
                  align: 'center',
                  renderer: function (value, meta, record) {
                    meta.tdCls = 'fontImpotantCls';
                    return value;
                  },
                },
                {
                  dataIndex: 'ITEM_NAME',
                  text: replaceLocale('품목명'),
                  width: 130,
                },
                {
                  dataIndex: 'ITEM_SPEC',
                  text: replaceLocale('규격'),
                  width: 100,
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'ORDER_QTY',
                  width: 80,
                  text: replaceLocale('수량'),
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                    metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
                    return Ext.util.Format.number(value, '#,###.0');
                  },
                  // editor: null,
                  // cls: 'editColumnCls',
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'ORDER_UPRICE',
                  width: 80,
                  text: replaceLocale('단가'),
                  // editor: null,
                  cls: 'editColumnCls',
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'ORDER_AMOUNT',
                  width: 80,
                  text: replaceLocale('공급가액'),
                  format: '#,000.0',
                  summaryType: 'sum',
                  editor: null,
                  summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                    metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
                    return Ext.util.Format.number(value, '#,###.0');
                  },
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'ORDER_TAX',
                  width: 80,
                  text: replaceLocale('부가세액'),
                  format: '#,000.0',
                  summaryType: 'sum',
                  editor: null,
                  summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                    metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
                    return Ext.util.Format.number(value, '#,###.0');
                  },
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'TOTAL_ORDER_AMOUNT',
                  width: 80,
                  text: replaceLocale('합계액'),
                  format: '#,000.0',
                  summaryType: 'sum',
                  editor: null,
                  summaryRenderer: function (value, summaryData, dataIndex, metaData) {
                    metaData.style = 'border-bottom:2px solid #3867E8;color:#3867E8';
                    return Ext.util.Format.number(value, '#,###.0');
                  },
                },
                {
                  align: 'center',
                  dataIndex: 'CREDIT_CODE',
                  text:
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                    replaceLocale('매출구분'),
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'combo',
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    editable: false,
                    bind: {
                      store: '{cboStore_CreditCode}',
                    },
                  },
                  renderer: 'onRenderer_CreditCode',
                },
                {
                  width: 250,
                  dataIndex: 'BIGO',
                  text: replaceLocale('비고'),
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'textfield',
                  },
                },
                {
                  align: 'center',
                  width: 110,
                  dataIndex: 'ORDER_NO',
                  text: replaceLocale('수주번호'),
                },
                {
                  align: 'center',
                  width: 100,
                  dataIndex: 'SALE_DEPT_NAME',
                  text: replaceLocale('영업<br>실적부서'),
                },
                {
                  align: 'center',
                  width: 100,
                  dataIndex: 'CHARGE_MAN_NAME',
                  text: replaceLocale('영업<br>담당'),
                },
                // {
                //   xtype: 'numbercolumn',
                //   width: 100,
                //   dataIndex: 'LOSSGAIN_AMOUNT',
                //   text: replaceLocale('환차손익<br>배분액'),
                // },
                {
                  xtype: 'checkcolumn',
                  width: 40,
                  dataIndex: 'DELETE',
                  text: replaceLocale('삭제'),
                  headerCheckbox: true,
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
            '<form id="viewerForm_WSA501">' +
            '<input name="TAXBILL_NO">' +
            '<input name="FACTORY_CODE">' +
            '</form>',
        },
      ],
    },
  ],
});
