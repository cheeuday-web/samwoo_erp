/***************************************************************************
 * 프로그램명 : 품질관리>제품검사>제품검사현황
 * 파  일  명 : WQC201_VW.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2024.12.17
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 제품검사현황황
 ***************************************************************************/

Ext.define('iPlusERP.view.WQC200.WQC201_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WQC201_VW',

  controller: 'WQC201_CT',
  viewModel: {
    type: 'WQC201_ST',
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
      title: replaceLocale('상세검색'),
      flex: 1,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      defaults: {
        anchor: '100%',
        flex: 1,
        fieldDefaults: {
          labelSeparator: '',
        },
      },
      collapsible: true,
      items: [
        {
          xtype: 'fieldcontainer',
          items: [
            {
              xtype: 'button',
              itemId: 'btn_SearchDate01',
              dfLink: 'df_Search01',
              text: replaceLocale('검사일'),
              iconAlign: 'right',
              // iconCls: 'x-fa fa-caret-down',
              ui: 'btnCls_other3',
              ytype: true,
              menu: {
                plain: true,
                items: [
                  {
                    text: replaceLocale('기본'),
                    gubun: '00',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1일'),
                    gubun: '01',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1주'),
                    gubun: '02',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1개월'),
                    gubun: '03',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1년'),
                    gubun: '04',
                    handler: 'onBtn_Menu_Click',
                  },
                  { xtype: 'menuseparator' },
                  { text: replaceLocale('직접입력') },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search01_FromDate',
                    emptyText: replaceLocale('From'),
                    padding: '5 0',
                    value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                    width: 130,
                  },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search01_ToDate',
                    emptyText: replaceLocale('To'),
                    width: 130,
                    value: new Date(),
                  },
                  {
                    xtype: 'button',
                    itemId: 'btn_Apply',
                    margin: 5,
                    gubun: '05',
                    ui: 'btnCls_other2',
                    text: replaceLocale('적용하기'),
                  },
                ],
              },
            },
            {
              xtype: 'button',
              itemId: 'btn_SearchDate02',
              dfLink: 'df_Search02',
              text: replaceLocale('납기일'),
              iconAlign: 'right',
              // iconCls: 'x-fa fa-caret-down',
              ui: 'btnCls_other3',
              ytype: true,
              menu: {
                plain: true,
                items: [
                  {
                    text: replaceLocale('기본'),
                    gubun: '00',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1일'),
                    gubun: '01',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1주'),
                    gubun: '02',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1개월'),
                    gubun: '03',
                    handler: 'onBtn_Menu_Click',
                  },
                  {
                    text: replaceLocale('1년'),
                    gubun: '04',
                    handler: 'onBtn_Menu_Click',
                  },
                  { xtype: 'menuseparator' },
                  { text: replaceLocale('직접입력') },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search02_FromDate',
                    emptyText: replaceLocale('From'),
                    padding: '5 0',
                    width: 130,
                  },
                  {
                    xtype: 'datefield',
                    itemId: 'df_Search02_ToDate',
                    emptyText: replaceLocale('To'),
                    width: 130,
                  },
                  {
                    xtype: 'button',
                    itemId: 'btn_Apply2',
                    margin: 5,
                    gubun: '05',
                    ui: 'btnCls_other2',
                    text: replaceLocale('적용하기'),
                  },
                ],
              },
            },
            {
              xtype: 'button',
              ytype: true,
              text: replaceLocale('검색어'),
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
                    itemId: 'SearchItemCode',
                    emptyText: '공정품목명',
                    autoEl: {
                      'data-qtip': '공정품목명',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'SearchItemSpec',
                    emptyText: '공정품규격',
                    autoEl: {
                      'data-qtip': '공정품규격',
                    },
                    enableKeyEvents: true,
                  },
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
                    padding: '5 0',
                    items: [
                      {
                        xtype: 'button',
                        itemId: 'btn_Search',
                        ui: 'btnCls_other2',
                        text: replaceLocale('검색'),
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
                    xtype: 'combobox',
                    itemId: 'cboProdGbn',
                    emptyText: '자사/외주구분',
                    autoEl: {
                      'data-qtip': '자사/외주구분',
                    },
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{cboStore_ProdGbn}',
                    },
                    forceSelection: true,
                  },
                  {
                    xtype: 'combobox',
                    itemId: 'cboState',
                    emptyText: '진행상태',
                    autoEl: {
                      'data-qtip': '진행상태',
                    },
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{storeCombo_StateGbn}',
                    },
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchCustomer',
                    name: 'CUSTOMER_NAME',
                    emptyText: '거래처',
                    autoEl: {
                      'data-qtip': '거래처',
                    },
                    enableKeyEvents: true,
                    editable: false,
                    triggers: {
                      search: {
                        cls: 'x-form-search-trigger',
                        handler: 'onSearchCustomer',
                      },
                    },
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchCustomerCode',
                    name: 'CUSTOMER_CODE',
                    emptyText: '거래처코드',
                    hidden: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'SearchMaterialCode',
                    emptyText: '공정품코드',
                    autoEl: {
                      'data-qtip': '공정품코드',
                    },
                    enableKeyEvents: true,
                    editable: false,
                    triggers: {
                      search: {
                        cls: 'x-form-search-trigger',
                        handler: 'onSearchMaterial',
                      },
                    },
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
          ],
        },
      ],
    },
  ],
  items: [
    {
      xtype: 'gridpanel',
      itemId: 'grid_01',
      flex: 1,
      bind: {
        store: '{gridStore_01}',
      },
      stateful: true,
      stateId:
        'WQC201_grid_01_V1' + window.sessionStorage.getItem('loginFlagUser'),
      features: [
        {
          ftype: 'summary',
          dock: 'top',
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
          width: 50,
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            return '합계';
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_NO',
          text: replaceLocale('수주번호'),
          align: 'center',
          width: 120,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PROD_END_FLAG_NAME',
          text: replaceLocale('생산<br>상태'),
          width: 60,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_GEN_GBN',
          text: replaceLocale('구분1'),
          align: 'center',
          width: 70,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_GBN_NAME',
          text: replaceLocale('구분2'),
          align: 'center',
          width: 70,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'STATUS_GBN_NAME',
          text: replaceLocale('상태'),
          align: 'center',
          width: 60,
          menuDisabled: true,
          draggable: false,
          exportRenderer: function (value, metaData) {
            if (value == '0') {
              return '미완료';
            } else if (value == '1') {
              return '완료';
            } else {
              return '';
            }
          },
          renderer: function (value, meta, record) {
            if (value == '0') {
              meta.tdStyle = 'border:1px solid red;color:red;';
              value = '미완료';
            } else if (value == '1') {
              meta.tdStyle =
                'background-color:#03CF5D;border:1px solid #03CF5D;color:#fff;';
              value = '완료';
            }
            return value;
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'ORDER_DATE',
          text: replaceLocale('수주일'),
          align: 'center',
          width: 120,
          exportRenderer: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'SALE_OVERSEA_NAME',
          text: replaceLocale('국내<br>수출'),
          align: 'center',
          width: 50,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CUSTOMER_NAME',
          text: replaceLocale('구매처'),
          width: gColdWidth_CustomerName,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_CODE',
          text: replaceLocale('품목코드'),
          align: 'center',
          width: gColdWidth_MaterialCode,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_NAME',
          text: replaceLocale('품목명'),
          width: gColdWidth_MaterialName,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_SPEC',
          text: replaceLocale('규격'),
          width: gColdWidth_MaterialSpec,
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'DIVIDED',
          text: replaceLocale('K/D'),
          width: 50,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_QTY',
          text: replaceLocale('수주량'),
          width: 80,
          format: '0,000.0',
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view,
          ) {
            metaData.style = 'font-weight:bold;';

            if (!value || parseInt(value) == 0) {
              return '';
            }

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'DELIVERY_DATE',
          text: replaceLocale('납기일'),
          align: 'center',
          width: gColdWidth_Date,
          exportRenderer: true,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'PROD_PLAN_QTY',
          text: replaceLocale('생산계획량'),
          width: 100,
          format: '0,000.0',
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view,
          ) {
            metaData.style = 'font-weight:bold;';

            if (!value || parseInt(value) == 0) {
              return '';
            }

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_CODE',
          text: replaceLocale('품목코드'),
          align: 'center',
          width: 80,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_NAME',
          text: replaceLocale('공정<br>생산품명'),
          align: 'center',
          width: 120,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_SPEC',
          text: replaceLocale('규격'),
          width: 80,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'TOTAL_PROD_QTY',
          text: replaceLocale('작업지시량'),
          width: 100,
          format: '0,000.0',
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view,
          ) {
            metaData.style = 'font-weight:bold;';

            if (!value || parseInt(value) == 0) {
              return '';
            }

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'PROD_QTY',
          text: replaceLocale('생산량<br>(검사의뢰량)'),
          width: 100,
          format: '0,000.0',
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view,
          ) {
            metaData.style = 'font-weight:bold;';

            if (!value || parseInt(value) == 0) {
              return '';
            }

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'INSPECT_REQ_DATE',
          text: replaceLocale('검사<br>의뢰일'),
          align: 'center',
          width: 120,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'INSPECT_DATE',
          text: replaceLocale('검사일'),
          align: 'center',
          width: 120,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'INSPECT_METHOD',
          text: replaceLocale('검사방법'),
          width: 80,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'INSPECT_QTY',
          text: replaceLocale('검사량'),
          width: 100,
          format: '0,000.0',
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view,
          ) {
            metaData.style = 'font-weight:bold;';

            if (!value || parseInt(value) == 0) {
              return '';
            }

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'GD_QTY',
          text: replaceLocale('합격량'),
          width: 100,
          format: '0,000.0',
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view,
          ) {
            metaData.style = 'font-weight:bold; color:blue;';

            if (!value || parseInt(value) == 0) {
              return '';
            }

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style =
                'border-bottom:2px solid #32404E;color:#32404E; color:blue;';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'NGD_QTY',
          text: replaceLocale('부적합량'),
          width: 100,
          format: '0,000.0',
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view,
          ) {
            metaData.style = 'font-weight:bold; color:red;';

            if (!value || parseInt(value) == 0) {
              return '';
            }

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style =
                'border-bottom:2px solid #32404E;color:#32404E; color:red;';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ERROR_EXE_NAME',
          text: replaceLocale('부적합처리'),
          width: 100,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'REUSE_SPECIAL_CONDITION_FLAG',
          text: replaceLocale('특채조건여부'),
          width: 100,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'REUSE_SPECIAL_CONDITION_CONTENT',
          text: replaceLocale('특채조건내용'),
          width: 100,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_PRICE',
          text: replaceLocale('수주단가'),
          width: 100,
          format: '0,000.0',
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view,
          ) {
            metaData.style = 'font-weight:bold;';

            if (!value || parseInt(value) == 0) {
              return '';
            }

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_AMOUNT',
          text: replaceLocale('금액'),
          width: 100,
          format: '0,000.0',
          exportRenderer: function (value) {
            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view,
          ) {
            metaData.style = 'font-weight:bold;';

            if (!value || parseInt(value) == 0) {
              return '';
            }

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'INPUT_DATE',
          text: replaceLocale('입고일'),
          align: 'center',
          width: 120,
          exportRenderer: true,
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'OUT_SOURCING_FLAG',
          text: '외주<br>공정',
          width: 50,
          sortable: false,
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'LAST_WORK_FLAG',
          text: replaceLocale('최종<br>공정'),
          width: 50,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'REMARK',
          text: replaceLocale('참조사항'),
          align: 'center',
          width: 150,
          sortable: false,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PLANT_NAME',
          text: replaceLocale('사업장'),
          align: 'center',
        },
      ],
    },
  ],
});
