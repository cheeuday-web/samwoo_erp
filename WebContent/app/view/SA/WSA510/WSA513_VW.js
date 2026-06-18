/***************************************************************************
 * 프로그램명 : 영업관리 > 매출관리 > 세금계산서 발행 현황
 * 파  일  명 : WSA513_VW
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.25
 * 수정이력 
 *    1. 2019.04.25
 *       - 수정자   : 박선희
 *       - 수정내역 : 
 *    2. 2023.06.23
 *       - 수정자   : 김기형
 *       - 수정내역 : 레이아웃 변경
 *    3. 2025.02.10
 *       - 수정자   : 김유진
 *       - 수정내역 : 레이아웃 변경

 * 설      명 : 세금계산서 발행 현황  view
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA510.WSA513_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA513_VW',

  controller: 'WSA513_CT',
  viewModel: 'WSA513_ST',

  layout: {
    type: 'vbox',
    align: 'stretch',
  },

  dockedItems: [
    {
      xtype: 'commonToolbar2',
    },
  ],

  items: [
    {
      xtype: 'tabpanel',
      flex: 1,
      activeTab: 0,

      items: [
        {
          xtype: 'gridpanel',
          title: '세금계산서현황(계산서별)',
          itemId: 'grid_Customer',
          flex: 1,
          ui: 'light',
          bind: {
            store: '{store_01}',
          },
          // selModel: 'cellmodel',
          // columnLines: true,
          stateful: true,
          stateId:
            'WSA513_grid_Customer_V1' +
            window.sessionStorage.getItem('loginFlagUser'),
          features: [
            {
              ftype: 'summary',
              dock: 'top',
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
                          itemId: 'btn_SearchDate01',
                          dfLink: 'df_Search01',
                          text: '발행일',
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
                              {
                                text: '1일',
                                gubun: '01',
                                handler: 'onBtn_Menu_Click',
                              },
                              {
                                text: '1주',
                                gubun: '02',
                                handler: 'onBtn_Menu_Click',
                              },
                              {
                                text: '1개월',
                                gubun: '03',
                                handler: 'onBtn_Menu_Click',
                              },
                              {
                                text: '1년',
                                gubun: '04',
                                handler: 'onBtn_Menu_Click',
                              },
                              { xtype: 'menuseparator' },
                              { text: '직접입력' },
                              {
                                xtype: 'datefield',
                                itemId: 'df_Search01_FromDate',
                                emptyText: 'From',
                                width: 130,
                                value: Ext.Date.add(
                                  new Date(),
                                  Ext.Date.MONTH,
                                  -1
                                ),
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
                                emptyText: '거래처',
                                autoEl: {
                                  'data-qtip': '거래처',
                                },
                                enableKeyEvents: true,
                              },
                              {
                                xtype: 'textfield',
                                itemId: 'searchTaxbillNo',
                                emptyText: '계산서발행번호',
                                autoEl: {
                                  'data-qtip': '계산서발행번호',
                                },
                                enableKeyEvents: true,
                              },
                              {
                                xtype: 'textfield',
                                itemId: 'searchBusinessNo',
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
                          xtype: 'tbspacer',
                          flex: 1,
                        },
                        {
                          xtype: 'button',
                          itemId: 'btn_Move_WSA501',
                          text: '세금계산서 발행으로등록으로 이동',
                          margin: '0 5 0 0',
                          ui: 'btnCls_other2',
                          // hidden: true,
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
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return '합계';
              },
            },
            {
              text: replaceLocale('계산서발행번호'),
              dataIndex: 'TAXBILL_NO',
              align: 'center',
              width: 110,
              renderer: function (value, meta, record) {
                meta.tdCls = 'fontImpotantCls';
                return value;
              },
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('발행일'),
              dataIndex: 'ISSUE_DATE',
              edtior: null,
            },
            {
              text: replaceLocale('거래처명'),
              dataIndex: 'CUSTOMER_NAME',
              width: 200,
            },
            {
              text: replaceLocale('사업자번호'),
              dataIndex: 'BUSINESS_NO',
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
              xtype: 'numbercolumn',
              text: replaceLocale('공급가액'),
              dataIndex: 'ISSUE_AMOUNT',
              width: 150,
              edtior: null,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return Ext.util.Format.number(value, '0,000');
              },
              exportStyle: {
                format: '#,##0;-#,##0',
                autoFitWidth: true,
                alignment: {
                  horizontal: 'Right',
                },
              },
            },
            {
              xtype: 'numbercolumn',

              text: replaceLocale('세액'),
              dataIndex: 'ADD_AMOUNT',
              edtior: null,
              width: 150,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return Ext.util.Format.number(value, '0,000');
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('합계금액'),
              dataIndex: 'TOTAL_AMOUNT',
              edtior: null,
              width: 150,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return Ext.util.Format.number(value, '0,000');
              },
              exportStyle: {
                format: '#,##0;-#,##0',
                autoFitWidth: true,
                alignment: {
                  horizontal: 'Right',
                },
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('환차손익액'),
              dataIndex: 'LOSSGAIN_AMOUNT',
              width: 150,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return Ext.util.Format.number(value, '0,000');
              },
              exportStyle: {
                format: '#,##0;-#,##0',
                autoFitWidth: true,
                alignment: {
                  horizontal: 'Right',
                },
              },
            },
          ],
        },
        {
          xtype: 'gridpanel',
          title: '세금계산서현황(품목별)',
          itemId: 'grid_Material',
          flex: 1,
          ui: 'light',
          bind: {
            store: '{store_02}',
          },
          // selModel: 'cellmodel',
          // columnLines: true,
          stateful: true,
          stateId:
            'WSA513_grid_Material_V1' +
            window.sessionStorage.getItem('loginFlagUser'),
          features: [
            {
              ftype: 'summary',
              dock: 'top',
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
                          itemId: 'btn_SearchDate02',
                          dfLink: 'df_Search02',
                          text: '발행일',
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
                              {
                                text: '1일',
                                gubun: '01',
                                handler: 'onBtn_Menu_Click',
                              },
                              {
                                text: '1주',
                                gubun: '02',
                                handler: 'onBtn_Menu_Click',
                              },
                              {
                                text: '1개월',
                                gubun: '03',
                                handler: 'onBtn_Menu_Click',
                              },
                              {
                                text: '1년',
                                gubun: '04',
                                handler: 'onBtn_Menu_Click',
                              },
                              { xtype: 'menuseparator' },
                              { text: '직접입력' },
                              {
                                xtype: 'datefield',
                                itemId: 'df_Search02_FromDate',
                                emptyText: 'From',
                                width: 130,
                                value: Ext.Date.add(
                                  new Date(),
                                  Ext.Date.MONTH,
                                  -1
                                ),
                                padding: '5 0',
                              },
                              {
                                xtype: 'datefield',
                                itemId: 'df_Search02_ToDate',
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
                          itemId: 'btn_SearchDate03',
                          dfLink: 'df_Search03',
                          text: '출고일',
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
                              {
                                text: '1일',
                                gubun: '01',
                                handler: 'onBtn_Menu_Click',
                              },
                              {
                                text: '1주',
                                gubun: '02',
                                handler: 'onBtn_Menu_Click',
                              },
                              {
                                text: '1개월',
                                gubun: '03',
                                handler: 'onBtn_Menu_Click',
                              },
                              {
                                text: '1년',
                                gubun: '04',
                                handler: 'onBtn_Menu_Click',
                              },
                              { xtype: 'menuseparator' },
                              { text: '직접입력' },
                              {
                                xtype: 'datefield',
                                itemId: 'df_Search03_FromDate',
                                emptyText: 'From',
                                width: 130,
                                padding: '5 0',
                              },
                              {
                                xtype: 'datefield',
                                itemId: 'df_Search03_ToDate',
                                emptyText: 'To',
                                width: 130,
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
                                itemId: 'serchCust',
                                emptyText: '거래처',
                                autoEl: {
                                  'data-qtip': '거래처',
                                },
                                enableKeyEvents: true,
                              },
                              {
                                xtype: 'textfield',
                                itemId: 'searchMaterialCode',
                                emptyText: '품목코드',
                                autoEl: {
                                  'data-qtip': '품목코드',
                                },
                                enableKeyEvents: true,
                              },
                              {
                                xtype: 'textfield',
                                itemId: 'searchMaterialName',
                                emptyText: '품목명',
                                autoEl: {
                                  'data-qtip': '품목명',
                                },

                                enableKeyEvents: true,
                              },
                              {
                                xtype: 'textfield',
                                itemId: 'searchMateriaSpec',
                                emptyText: '규격',
                                autoEl: {
                                  'data-qtip': '규격',
                                },

                                enableKeyEvents: true,
                              },
                              {
                                xtype: 'textfield',
                                itemId: 'searchDeptName',
                                emptyText: '실적부서',
                                autoEl: {
                                  'data-qtip': '실적부서',
                                },

                                enableKeyEvents: true,
                              },
                              {
                                xtype: 'textfield',
                                itemId: 'searchSalesName',
                                emptyText: '영업담당자',
                                autoEl: {
                                  'data-qtip': '영업담당자',
                                },

                                enableKeyEvents: true,
                              },
                              {
                                xtype: 'textfield',
                                itemId: 'searchTaxbillNo2',
                                emptyText: '계산서발행번호',
                                autoEl: {
                                  'data-qtip': '계산서발행번호',
                                },
                                enableKeyEvents: true,
                              },
                              {
                                xtype: 'textfield',
                                itemId: 'searchOrderNo',
                                emptyText: '수주번호',
                                autoEl: {
                                  'data-qtip': '수주번호',
                                },

                                enableKeyEvents: true,
                              },
                              {
                                xtype: 'textfield',
                                itemId: 'searchShippingNo',
                                emptyText: '출고번호',
                                autoEl: {
                                  'data-qtip': '출고번호',
                                },

                                enableKeyEvents: true,
                              },
                              {
                                xtype: 'textfield',
                                itemId: 'searchBusinessNo2',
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
                              // {
                              //     xtype: 'textfield',
                              //     itemId: 'serchCustName',
                              //     emptyText: '거래처',
                              //     autoEl: {
                              //         'data-qtip': '거래처',
                              //     },
                              //     valueTag: '',
                              //     inputType: 'search',
                              //     selectOnFocus: true,
                              //     enableKeyEvents: true,
                              //     // readOnly: true,
                              //     editable: false,
                              //     // readOnlyCls: 'fieldReadOnlyCls',
                              //     triggers: {
                              //         search: {
                              //             cls: 'x-form-search-trigger',
                              //             hideOnReadOnly: false,
                              //             handler: 'onOpenWindow',
                              //         },
                              //         clear: {
                              //             cls: 'x-form-clear-trigger',
                              //             hidden: true,
                              //             hideOnReadOnly: false,
                              //             handler: 'onClearTrigger',
                              //         },
                              //     },
                              // },
                              // {
                              //     xtype: 'textfield',
                              //     itemId: 'serchCustCode',
                              //     valueTag: '',
                              //     inputType: 'search',
                              //     selectOnFocus: true,
                              //     // allowBlank: false,
                              //     enableKeyEvents: true,
                              //     hidden: true,
                              // },

                              {
                                xtype: 'tagfield',
                                itemId: 'cboPlant',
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
                                xtype: 'tagfield',
                                itemId: 'cboCreditCode',
                                emptyText: '매출구분',
                                autoEl: {
                                  'data-qtip': replaceLocale('매출구분'),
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
                              // {
                              //     xtype: 'textfield',
                              //     itemId: 'tfSaleManName',
                              //     name: 'SALE_MAN_NAME',
                              //     emptyText: '영업담당자',
                              //     autoEl: {
                              //         'data-qtip': '영업담당자',
                              //     },
                              //     editable: false,
                              //     triggers: {
                              //         search: {
                              //             cls: 'x-form-search-trigger',
                              //             handler: 'onOpenWindow',
                              //         },
                              //     },
                              // },
                              // {
                              //     xtype: 'textfield',
                              //     itemId: 'tfSaleManCode',
                              //     name: 'SALE_MAN_CODE',
                              //     emptyText: '영업담당자',
                              //     hidden: true,
                              // },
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
                          xtype: 'button',
                          itemId: 'btn_Move_WSA501',
                          text: '세금계산서 발행으로등록으로 이동',
                          margin: '0 5 0 0',
                          ui: 'btnCls_other2',
                          // hidden: true,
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
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return '합계';
              },
            },
            {
              text: replaceLocale('계산서발행번호'),
              dataIndex: 'TAXBILL_NO',
              align: 'center',
              width: 110,
              renderer: function (value, meta, record) {
                meta.tdCls = 'fontImpotantCls';
                return value;
              },
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('발행일'),
              dataIndex: 'ISSUE_DATE',
              edtior: null,
            },
            {
              text: replaceLocale('거래처'),
              dataIndex: 'CUSTOMER_NAME',
              width: 100,
            },
            {
              text: replaceLocale('사업자번호'),
              dataIndex: 'BUSINESS_NO',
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
              text: replaceLocale('품목코드'),
              dataIndex: 'ITEM_CODE',
              width: 80,
              align: 'center',
            },
            {
              text: replaceLocale('품목명'),
              dataIndex: 'ITEM_NAME',
              width: 150,
            },
            {
              text: replaceLocale('규격'),
              dataIndex: 'ITEM_SPEC',
              width: 150,
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('수량'),
              dataIndex: 'ORDER_QTY',
              width: 100,
              edtior: null,
              exportStyle: {
                format: '#,##0;-#,##0',
                autoFitWidth: true,
                alignment: {
                  horizontal: 'Right',
                },
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('단가'),
              dataIndex: 'ORDER_UPRICE',
              width: 100,
              edtior: null,
              exportStyle: {
                format: '#,##0;-#,##0',
                autoFitWidth: true,
                alignment: {
                  horizontal: 'Right',
                },
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('공급가액'),
              dataIndex: 'ORDER_AMOUNT',
              width: 110,
              edtior: null,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return Ext.util.Format.number(value, '0,000.00');
              },
              exportStyle: {
                format: '#,##0;-#,##0',
                autoFitWidth: true,
                alignment: {
                  horizontal: 'Right',
                },
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('세액'),
              dataIndex: 'ORDER_TAX',
              edtior: null,
              width: 110,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return Ext.util.Format.number(value, '0,000');
              },
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('합계금액'),
              dataIndex: 'TOTAL_AMOUNT',
              edtior: null,
              width: 110,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return Ext.util.Format.number(value, '0,000');
              },
            },
            {
              text: replaceLocale('수주번호'),
              dataIndex: 'ORDER_NO',
              width: 110,
              align: 'center',
            },
            {
              text: replaceLocale('구분'),
              dataIndex: 'ORDER_GBN_NAME',
              width: 70,
              align: 'center',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('수주일'),
              dataIndex: 'ORDER_DATE',
            },
            {
              text: replaceLocale('출고번호'),
              dataIndex: 'SHIPPING_NO',
              width: 110,
              align: 'center',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('출고일'),
              dataIndex: 'SHIPPING_DATE',
            },
            {
              text: replaceLocale('사업장'),
              dataIndex: 'PLANT_NAME',
              width: 70,
              align: 'center',
            },
            {
              text: replaceLocale('영업<br>실적부서'),
              dataIndex: 'SALE_DEPT_NAME',
              width: 90,
              align: 'center',
            },
            {
              text: replaceLocale('영업<br>담당'),
              dataIndex: 'CHARGE_MAN_NAME',
              width: 70,
              align: 'center',
            },
            {
              text: replaceLocale('매출<br>구분'),
              dataIndex: 'CREDIT_NAME',
              width: 80,
              align: 'center',
            },
            {
              xtype: 'datecolumn',
              text: replaceLocale('수금예정일'),
              dataIndex: 'ACC_FORE_DATE',
              editor: null,
            },
          ],
        },
      ],
    },
  ],
});
