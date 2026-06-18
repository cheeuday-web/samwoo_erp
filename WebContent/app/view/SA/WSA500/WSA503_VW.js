/***************************************************************************
 * 프로그램명 : 영업관리 > 매출관리 > 매출마감처리
 * 파  일  명 : WSA503_VW
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.02.21
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1. 2020.08.06
 *       - 수정자   : 김남기
 *       - 수정내역 : 출하건 대신 수주건으로 저장하도록 전반적인 수정
 * 	  2. 2024.01.22
 * 		- 수정자    : 김유진
 * 		- 수정내역 :  거래처별로 매출마감 건을 보여주도록 수정
 * 설      명 : 매출마감처리 view
 ***************************************************************************/

Ext.define('iPlusERP.view.SA.SA500.WSA503_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA503_VW',

  controller: 'WSA503', //WSA503Controller
  viewModel: {
    type: 'WSA503',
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
                  text: '출하일',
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
                        //editable: false
                      },
                      {
                        xtype: 'datefield',
                        itemId: 'df_Search01_FromDate',
                        emptyText: 'To',
                        width: 130,
                        value: new Date(),
                        //editable: false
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
                  text: replaceLocale('매출일'),
                  iconAlign: 'right',
                  // iconCls: 'x-fa fa-caret-down',
                  ui: 'btnCls_other3',
                  ytype: true,
                  menu: {
                    plain: true,
                    items: [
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
                        editable: false,
                        hidden: true,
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
                        itemId: 'searchOrderCustomer', //serchCustName
                        emptyText: '수주처통합검색',
                        autoEl: {
                          'data-qtip': '수주처통합검색',
                        },
                        enableKeyEvents: true,
                        triggers: {
                          clear: {
                            cls: 'x-form-clear-trigger',
                            hideOnReadOnly: false,
                            handler: 'onClearTrigger',
                            hidden: true,
                          },
                        },
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'searchSalesCustomer',
                        emptyText: '매출처통합검색',
                        autoEl: {
                          'data-qtip': '매출처통합검색',
                        },
                        enableKeyEvents: true,
                        triggers: {
                          clear: {
                            cls: 'x-form-clear-trigger',
                            hideOnReadOnly: false,
                            handler: 'onClearTrigger',
                            hidden: true,
                          },
                        },
                      },
                      {
                        xtype: 'textfield',
                        itemId: 'searchDeliveryCustomer',
                        emptyText: '납품처',
                        autoEl: {
                          'data-qtip': '납품처',
                        },
                        enableKeyEvents: true,
                        triggers: {
                          clear: {
                            cls: 'x-form-clear-trigger',
                            hideOnReadOnly: false,
                            handler: 'onClearTrigger',
                            hidden: true,
                          },
                        },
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
                        xtype: 'combobox',
                        itemId: 'searchFactory',
                        emptyText: '회사',
                        autoEl: {
                          'data-qtip': '회사',
                        },
                        queryMode: 'local',
                        displayField: 'FACTORY_NAME',
                        valueField: 'FACTORY_CODE',
                        bind: {
                          store: '{cboStoreFactory}',
                        },
                        editable: false,
                        enableKeyEvents: true,
                      },
                      {
                        xtype: 'combobox',
                        itemId: 'cboSearchRegFlag_D',
                        emptyText: '조회구분',
                        autoEl: {
                          'data-qtip': '조회구분',
                        },
                        queryMode: 'local',
                        displayField: 'CODE_NAME',
                        valueField: 'CODE_ID',
                        bind: {
                          store: '{cboStoreRegFlag}',
                        },
                        value: '0',
                        editable: false,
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
                {
                  xtype: 'tbspacer',
                  flex: 1,
                },
                {
                  xtype: 'textfield',
                  itemId: 'tf_Search',
                  fieldLabel: '통합검색',
                  emptyText: '수주처',
                  flex: 2,
                  inputType: 'search',
                  checkChangeBuffer: 300,
                  enableKeyEvents: true,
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
          itemId: 'gridSalesList',
          region: 'west',
          split: true,
          width: 355, //440
          bind: {
            store: '{storeSalesList}',
          },
          selModel: 'cellmodel',
          //columnLines: true,
          viewConfig: {
            enableTextSelection: true,
            emptyText:
              '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
            overItemCls: 'row-over-color-none',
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
              text: replaceLocale('No'),
              width: 40,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return '합계';
              },
            },
            {
              text: replaceLocale('수주처'),
              dataIndex: 'ORDER_CUSTOMER_NAME',
              width: 200,
              renderer: function (value, meta, record) {
                meta.tdCls = 'fontImpotantCls';
                return value;
              },
            },
            {
              text: replaceLocale('수주처코드'),
              dataIndex: 'ORDER_CUSTOMER_CODE',
              hidden: true,
            },
            {
              xtype: 'numbercolumn',
              text: replaceLocale('매출마감건'),
              dataIndex: 'CNT',
              width: 100,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return Ext.util.Format.number(value, '0,000');
              },
            },
            {
              text: replaceLocale('미마감건'),
              hidden: true,
            },
            /*{
							xtype: 'rownumberer',
							text: 'No',
							width: 40,
							summaryType: 'sum',
							summaryRenderer: function (value, summaryData, dataIndex) {
								return '합계';
							}
						},
						{
							xtype: 'gridcolumn',
							align: 'center',
							dataIndex: 'SHIPPING_NO',
							text: '출하번호',
							width: 110,
							renderer: function (value, meta, record) {
								meta.tdCls = 'fontImpotantCls';
								return value;
							},
						},
						{
							xtype: 'gridcolumn',
							align: 'center',
							dataIndex: 'ORDER_NO',
							text: '수주번호',
							width: 100,
							exportRenderer: function (value, meta, record, rowIndex, colIndex, store) {
								var first = !rowIndex || store.getAt(rowIndex).get('MERGE_KEY') !== store.getAt(rowIndex - 1).get('MERGE_KEY'),
									last = rowIndex >= store.getCount() - 1 || store.getAt(rowIndex).get('MERGE_KEY') !== store.getAt(rowIndex + 1).get('MERGE_KEY');

								return first;
							}
						},
						{
							xtype: 'gridcolumn',
							align: 'left',
							dataIndex: 'CUSTOMER_NAME',
							width: 150,
							text: '수주처'
						},
						{
							dataIndex: 'CUSTOMER_CODE',
							hidden: true
						},
						{
							xtype: 'numbercolumn',
							width: 50,
							dataIndex: 'SUM_SALES_QTY',
							format: '0,000',
							text: '마감<br>수량',
							summaryType: 'sum',
							summaryRenderer: function (value, summaryData, dataIndex) {
								return Ext.util.Format.number(value, '0,000');
							},
							renderer: function (value, meta, record) {
								if (value) {
									return Ext.util.Format.number(value, '0,000');
								} else {
									return '';
								}
							}
						},
						{
							xtype: 'numbercolumn',
							width: 60,
							dataIndex: 'REST_QTY',
							format: '0,000',
							text: '잔여<br>수량',
							summaryType: 'sum',
							summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								//                		metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
								return Ext.util.Format.number(value, '0,000');
							},
							renderer: function (value, meta, record) {
								if (value) {
									meta.tdStyle = 'color: red;';
									return Ext.util.Format.number(value, '0,000');
								} else {
									return '';
								}
							}
						},
						{
							xtype: 'numbercolumn',
							width: 110,
							dataIndex: 'REST_AMOUNT',
							format: '0,000.00',
							text: '잔여금액',
							summaryType: 'sum',
							summaryRenderer: function (value, summaryData, dataIndex, metaData) {
								//                        metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
								return value > 0 ? Ext.util.Format.number(value, '0,000.00') : '';
							},
							renderer: function (value, meta, record) {
								if (value) {

									if (value > 0) {
										meta.tdStyle = 'color: red;';
									}
									return Ext.util.Format.number(value, '0,000.00');
								} else {
									return '';
								}
							}
						},
						{
							xtype: 'gridcolumn',
							align: 'left',
							dataIndex: 'DELIVERY_CUST_NAME',
							width: 150,
							text: '납품처'
						},
						{
							xtype: 'gridcolumn',
							align: 'center',
							width: 90,
							dataIndex: 'ITEM_CODE',
							text: '품목코드',
						},
						{
							xtype: 'gridcolumn',
							width: 150,
							dataIndex: 'MATERIAL_NAME',
							text: '품목명',
						},
						{
							xtype: 'gridcolumn',
							width: 120,
							dataIndex: 'MATERIAL_SPEC',
							text: '규격',
						},
						{
							xtype: 'gridcolumn',
							width: 200,
							dataIndex: 'PART_NO',
							text: 'Part No',
						},
						{
							xtype: 'gridcolumn',
							width: 90,
							dataIndex: 'SERIAL_NO',
							text: 'S/No',
						},
						{
							xtype: 'gridcolumn',
							align: 'center',
							text: '수주정보',
							columns: [
								{
									xtype: 'gridcolumn',
									align: 'center',
									width: 50,
									dataIndex: 'ORDER_UNIT_NAME',
									text: '수주</br>단위'
								},
								{
									xtype: 'numbercolumn',
									dataIndex: 'ORDER_UNIT_QTY',
									format: '0,000.00',
									width: 80,
									text: '수주단위</br>수량',
									renderer: 'onRenderer_Amount',
									summaryType: 'sum',
									summaryRenderer: function (value, summaryData, dataIndex) {
										return Ext.util.Format.number(value, '0,000');
									},
								},
								{
									xtype: 'numbercolumn',
									dataIndex: 'ORDER_PRICE',
									width: 100,
									format: '0,000.00',
									text: '수주단위</br>단가',
									renderer: 'onRenderer_Amount',
								},
								{
									xtype: 'numbercolumn',
									dataIndex: 'ORDER_AMOUNT',
									format: '0,000.00',
									width: 110,
									text: '수주금액',
									renderer: 'onRenderer_Amount',
									summaryType: 'sum',
									summaryRenderer: function (value, summaryData, dataIndex) {
										return Ext.util.Format.number(value, '0,000.00');
									},
								},
								{
									xtype: 'numbercolumn',
									width: 100,
									dataIndex: 'VAT_AMOUNT',
									format: '0,000.00',
									text: '부가세</br>금액',
									renderer: 'onRenderer_Amount',
									summaryType: 'sum',
									summaryRenderer: function (value, summaryData, dataIndex) {
										return Ext.util.Format.number(value, '0,000.00');
									},
								},
								{
									xtype: 'numbercolumn',
									width: 100,
									dataIndex: 'TOTAL_AMOUNT',
									format: '0,000.00',
									text: '합계금액',
									renderer: 'onRenderer_Amount',
									summaryType: 'sum',
									summaryRenderer: function (value, summaryData, dataIndex) {
										return Ext.util.Format.number(value, '0,000.00');
									},
								},
								{
									xtype: 'datecolumn',
									format: 'Y-m-d',
									align: 'center',
									dataIndex: 'SHIPMENT_DATE',
									width: 90,
									text: '선적일',
									exportRenderer: true
								},
								{
									align: 'center',
									width: 50,
									dataIndex: 'CURRENCY_CODE',
									text: '외화<br>통화',
									exportRenderer: true,
									renderer: 'onRenderer_cboStore_Currency'
								},
								{
									xtype: 'numbercolumn',
									dataIndex: 'CURRENCY_RATE',
									width: 100,
									format: '0,000.00',
									text: '환율',
									renderer: 'onRenderer_Amount',
								},
								{
									xtype: 'numbercolumn',
									dataIndex: 'ORDER_FOR_PRICE',
									width: 100,
									format: '0,000.00',
									text: '외화단가',
									renderer: 'onRenderer_Amount',
								},
								{
									xtype: 'numbercolumn',
									dataIndex: 'ORDER_FOR_AMOUNT',
									width: 100,
									format: '0,000.00',
									text: '외화금액',
									renderer: 'onRenderer_Amount',
									summaryType: 'sum',
									summaryRenderer: function (value, summaryData, dataIndex) {
										return Ext.util.Format.number(value, '0,000.00');
									},
								},
								//                        {
								//                            xtype: 'gridcolumn',
								//                            align:'center',
								//                            dataIndex: 'BIGO',
								//                            width: 120,
								//                            menuDisabled: true,
								//                    		sortable: false,
								//                            text: '비고'
								//                        }
							]
						}*/
          ],
        },
        {
          flex: 1,
          xtype: 'gridpanel',
          itemId: 'gridSalesInfo',
          region: 'center',
          bind: {
            store: '{storeSalesInfo}',
          },
          selModel: 'cellmodel',
          //columnLines: true,
          viewConfig: {
            enableTextSelection: true,
            emptyText:
              '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
            overItemCls: 'row-over-color-none',
          },
          features: [
            {
              ftype: 'summary',
              dock: 'bottom',
            },
          ],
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
              itemId: 'dfSalesDate',
              name: 'SALES_DATE',
              fieldLabel: '매출일',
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
              itemId: 'btn_SalesDate',
              ui: 'btnCls_other2',
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
              text: 'No',
              width: 40,
              summaryType: 'sum',
              summaryRenderer: function (value, summaryData, dataIndex) {
                return '합계';
              },
            },
            {
              xtype: 'actioncolumn',
              text: '추가',
              width: 50,
              align: 'center',
              items: [
                {
                  handler: 'onRowCopy',
                  iconCls: 'far fa-plus-square',
                },
              ],
              locked: true,
            },
            {
              xtype: 'checkcolumn',
              align: 'center',
              width: 40,
              dataIndex: 'SELECT_CHECK',
              text: '선택',
              locked: true,
              headerCheckbox: true,
              renderer: function (value, meta, record) {
                if (!record.get('TAX_FLAG')) {
                  var cssPrefix = Ext.baseCSSPrefix,
                    cls = cssPrefix + 'grid-checkcolumn';
                  if (value) {
                    cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
                  }
                  return '<div class="' + cls + '"></div>';
                }
              },
            },
            {
              xtype: 'checkcolumn',
              width: 50,
              dataIndex: 'END_CHECK',
              text: '마감',
              disabled: true,
              locked: true,
            },
            {
              xtype: 'checkcolumn',
              width: 60,
              dataIndex: 'TAX_FLAG',
              text: '계산서</br>발행<br>여부',
              disabled: true,
              locked: true,
            },
            {
              dataIndex: 'SHIPPING_NO',
              text: replaceLocale('출하번호'),
              width: 120,
              locked: true,
            },
            {
              dataIndex: 'ORDER_NO',
              text: replaceLocale('수주번호'),
              width: 120,
              locked: true,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'SALES_CUSTOMER_NAME',
              width: 130,
              align: 'center',
              // cls: 'editColumnCls',
              text: '매출처',
              editor: null,
              // editor: {
              //     xtype: 'textfield',
              //     enableKeyEvents: true,
              //     selectOnFocus: true,
              //     editable: false,
              //     triggers: {
              //         search: {
              //             cls: 'x-form-search-trigger',
              //             hideOnReadOnly: false,
              //             handler: 'onSearchCustomer',
              //         },
              //         clear: {
              //             cls: 'x-form-clear-trigger',
              //             hidden: true,
              //             hideOnReadOnly: false,
              //             handler: 'onClearTrigger',
              //         },
              //     },
              //     listeners: {
              //         keyup: 'onKeyUpCustomer',
              //         change: function (field, value) {
              //             if (field.getValue().length == 0) {
              //                 field.setCodeValue('');
              //             }
              //         },
              //     },
              // },
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'SALES_CUSTOMER_CODE',
              hidden: true,
            },
            {
              text: replaceLocale('품목코드'),
              dataIndex: 'ITEM_CODE',
              width: 100,
              align: 'center',
            },
            {
              text: replaceLocale('품목명'),
              dataIndex: 'MATERIAL_NAME',
              width: 150,
            },
            {
              text: replaceLocale('규격'),
              dataIndex: 'MATERIAL_SPEC',
              width: 150,
            },
            {
              text: replaceLocale('Part No'),
              dataIndex: 'PART_NO',
              width: 150,
              hidden: true,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'SHIPPING_NO',
              hidden: true,
            },
            {
              xtype: 'gridcolumn',
              dataIndex: 'SHIPPING_SEQNO',
              hidden: true,
            },
            {
              text: '매출정보',
              columns: [
                {
                  xtype: 'datecolumn',
                  dataIndex: 'SALES_DATE',
                  width: 100,
                  text: '<font color="#FF006C">*</font>' + '매출일',
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'datefield',
                    format: 'Ymd',
                    selectOnFocus: true,
                  },
                  exportRenderer: true,
                },
                {
                  align: 'center',
                  width: 80,
                  dataIndex: 'SALES_UNIT',
                  text: '<font color="#FF006C">*</font>' + '매출</br>단위',
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'combo',
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    editable: false,
                    bind: {
                      store: '{cboStoreSalesUnit}',
                    },
                  },
                  exportRenderer: true,
                  renderer: 'onRenderer_cboStoreSalesUnit',
                },
                {
                  xtype: 'numbercolumn',
                  width: 80,
                  dataIndex: 'SALES_QTY',
                  format: '0,000.00',
                  text: '<font color="#FF006C">*</font>' + '매출단위</br>수량',
                  cls: 'editColumnCls',
                  renderer: 'onRenderer_Amount',
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return Ext.util.Format.number(value, '0,000.00');
                  },
                  editor: {
                    xtype: 'numberfield',
                  },
                  // decimalPrecision: 2,
                },
                {
                  xtype: 'numbercolumn',
                  width: 100,
                  dataIndex: 'SALES_UNIT_UPRICE',
                  format: '0,000.00',
                  text: '<font color="#FF006C">*</font>' + '매출단위 단가',
                  cls: 'editColumnCls',
                  renderer: 'onRenderer_Amount',
                  // decimalPrecision: 2,
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'SALES_SUP_AMOUNT',
                  width: 100,
                  format: '0,000.00',
                  text: '<font color="#FF006C">*</font>' + '매출금액',
                  cls: 'editColumnCls',
                  renderer: 'onRenderer_Amount',
                  exportRenderer: true,
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return Ext.util.Format.number(value, '0,000.00');
                  },
                },
                {
                  width: 80,
                  dataIndex: 'VAT_FLAG',
                  align: 'center',
                  text: '<font color="#FF006C">*</font>' + '부가세<br>포함여부',
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'combo',
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    editable: false,
                    //allowBlank: false,
                    bind: {
                      store: '{cboStoreVatInFlag}',
                    },
                  },
                  renderer: 'onRenderer_cboStore_VAT_FLAG',
                },
                {
                  align: 'center',
                  width: 80,
                  dataIndex: 'VAT_GBN',
                  text: '<font color="#FF006C">*</font>' + '부가세<br>구분',
                  cls: 'editColumnCls',
                  editor: {
                    xtype: 'combo',
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    editable: false,
                    //allowBlank: false,
                    bind: {
                      store: '{cboStoreVatFlag}',
                    },
                  },
                  exportRenderer: true,
                  renderer: 'onRenderer_cboStore_VAT_GBN',
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'SALES_VAT_AMOUNT',
                  format: '0,000.00',
                  width: 100,
                  exportRenderer: true,
                  text: '<font color="#FF006C">*</font>' + '부가세</br>금액',
                  cls: 'editColumnCls',
                  renderer: 'onRenderer_Amount',
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return Ext.util.Format.number(value, '0,000.00');
                  },
                  editor: {
                    // 에디터됫을때
                    xtype: 'numberfield',
                    fieldStyle: 'text-align:right;',
                    decimalPrecision: 2, // 소수점 1자리
                    selectOnFocus: true,
                    hideTrigger: true,
                    keyNavEnabled: false,
                    mouseWheelEnabled: false,
                  },
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'SALES_TOTAL_AMOUNT',
                  width: 100,
                  format: '0,000.00',
                  exportRenderer: true,
                  text: '<font color="#FF006C">*</font>' + '합계금액',
                  cls: 'editColumnCls',
                  renderer: 'onRenderer_Amount',
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return Ext.util.Format.number(value, '0,000.00');
                  },
                  editor: {
                    // 에디터됫을때
                    xtype: 'numberfield',
                    fieldStyle: 'text-align:right;',
                    decimalPrecision: 2, // 소수점 1자리
                    selectOnFocus: true,
                    hideTrigger: true,
                    keyNavEnabled: false,
                    mouseWheelEnabled: false,
                  },
                },
                {
                  xtype: 'datecolumn',
                  format: 'Y-m-d',
                  dataIndex: 'CURRENCY_APPLY_DATE',
                  width: 90,
                  text: '환율적용일',
                  editor: {
                    xtype: 'datefield',
                    format: 'Ymd',
                    selectOnFocus: true,
                    allowBlank: false,
                  },
                  exportRenderer: true,
                },
                {
                  width: 55,
                  dataIndex: 'SALES_CURRENCY_CODE',
                  text: '외화<br>통화',
                  //	                            editor: {
                  //	                            	xtype: 'combo',
                  //            						queryMode: 'local',
                  //            						displayField: 'CURRENCY_NAME',
                  //									valueField: 'CURRENCY_CODE',
                  //            						editable: false,
                  //            						allowBlank: false,
                  //	           						bind: {
                  //	           							store: '{cboStoreCurrency}'
                  //	           						}
                  //	           					},
                  exportRenderer: true,
                  renderer: 'onRenderer_cboStore_Currency',
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'SALES_CURRENCY_RATE',
                  width: 100,
                  format: '0,000.00',
                  exportRenderer: true,
                  text: '환율',
                  renderer: 'onRenderer_Amount',
                  editor: {
                    xtype: 'numberfield',
                    decimalPrecision: 2,
                    renderer: function (
                      value,
                      meta,
                      record,
                      rowIndex,
                      colIndex,
                      store
                    ) {
                      return parseFloat(value).toFixed(2);
                    },
                  },
                  decimalPrecision: 2,
                  renderer: function (
                    value,
                    meta,
                    record,
                    rowIndex,
                    colIndex,
                    store
                  ) {
                    return parseFloat(value).toFixed(2);
                  },
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'SALES_FOR_PRICE',
                  width: 100,
                  format: '0,000.00',
                  exportRenderer: true,
                  text: '외화단가',
                  renderer: 'onRenderer_Amount',
                  editor: {
                    xtype: 'numberfield',
                    decimalPrecision: 2,
                    renderer: function (
                      value,
                      meta,
                      record,
                      rowIndex,
                      colIndex,
                      store
                    ) {
                      return parseFloat(value).toFixed(2);
                    },
                  },
                  decimalPrecision: 2,
                  renderer: function (
                    value,
                    meta,
                    record,
                    rowIndex,
                    colIndex,
                    store
                  ) {
                    return parseFloat(value).toFixed(2);
                  },
                },
                {
                  xtype: 'numbercolumn',
                  dataIndex: 'SALES_FOR_AMOUNT',
                  width: 100,
                  format: '0,000.00',
                  exportRenderer: true,
                  text: '외화금액',
                  renderer: 'onRenderer_Amount',
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return Ext.util.Format.number(value, '0,000.00');
                  },
                  editor: {
                    xtype: 'numberfield',
                    decimalPrecision: 2,
                    renderer: function (
                      value,
                      meta,
                      record,
                      rowIndex,
                      colIndex,
                      store
                    ) {
                      return parseFloat(value).toFixed(2);
                    },
                  },
                  decimalPrecision: 2,
                  renderer: function (
                    value,
                    meta,
                    record,
                    rowIndex,
                    colIndex,
                    store
                  ) {
                    return parseFloat(value).toFixed(2);
                  },
                },
                {
                  xtype: 'gridcolumn',
                  align: 'center',
                  dataIndex: 'SALES_MEMO',
                  width: 120,
                  text: '비고',
                  cls: 'editColumnCls',
                  menuDisabled: true,
                  sortable: false,
                  editor: {
                    xtype: 'textfield',
                    selectOnFocus: true,
                  },
                },
              ],
            },
            {
              xtype: 'actioncolumn',
              text: '삭제',
              width: 40,
              align: 'center',
              menuDisabled: true,
              sortable: false,
              items: [
                {
                  iconCls: 'x-fas fa-minus-square',
                  handler: 'onRowRemove',
                },
              ],
              hidden: true,
            },
          ],
        },
      ],
    },
  ],
});
