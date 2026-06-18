/***************************************************************************
 * 프로그램명 : 품질관리>출하검사>출하검사현황
 * 파  일  명 : WQC322_VW.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2024.12.18
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 출하검사현황
 ***************************************************************************/

Ext.define('iPlusERP.view.WQC320.WQC322_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WQC322_VW',

  controller: 'WQC322_CT',
  viewModel: {
    type: 'WQC322_ST',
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
              text: replaceLocale('패킹일'),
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
                    itemId: 'SearchItemName',
                    emptyText: '품목명',
                    autoEl: {
                      'data-qtip': '품목명',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchMaterialSpec',
                    emptyText: '규격',
                    autoEl: {
                      'data-qtip': '규격',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchShipOrderNo',
                    emptyText: '출고의뢰번호',
                    autoEl: {
                      'data-qtip': '출고의뢰번호',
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
                    itemId: 'searchPackingNo',
                    emptyText: 'Packing번호',
                    autoEl: {
                      'data-qtip': 'Packing번호',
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
                    itemId: 'cboError_Exe',
                    emptyText: '부적합처리',
                    autoEl: {
                      'data-qtip': '부적합처리',
                    },
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{storeCombo_ErrorExe}',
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
                    emptyText: '품목코드',
                    autoEl: {
                      'data-qtip': '품목코드',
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
        'WQC322_grid_01_V1' + window.sessionStorage.getItem('loginFlagUser'),
      features: [
        {
          ftype: 'summary',
          dock: 'top',
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
            return '합계';
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'INSPECT_NO',
          text: '출하검사No',
          align: 'center',
          width: 120,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'INSPECT_DATE',
          text: '검사일',
          align: 'center',
          width: 120,
          exportRenderer: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PACKING_NO',
          text: 'Packing번호',
          align: 'center',
          width: 120,
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'PACKING_DATE',
          text: 'Packing일',
          align: 'center',
          width: 100,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'SHIP_ORDER_NO',
          text: '출고의뢰번호',
          align: 'center',
          width: 100,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_NO',
          text: '수주번호',
          align: 'center',
          width: 100,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ORDER_GBN_NAME',
          text: '구분',
          align: 'center',
          width: 70,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'STATUS_GBN_NAME',
          text: '상태',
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
          text: '수주일',
          align: 'center',
          width: 120,
          exportRenderer: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CUST_ORDER_NO',
          text: '고객발주<br>번호',
          align: 'center',
          width: 100,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CUSTOMER_NAME',
          text: '거래처',
          width: gColdWidth_CustomerName,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CONSIGNEE_NAME',
          text: 'Consingee',
          width: gColdWidth_CustomerName,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ITEM_CODE',
          text: '품목코드',
          align: 'center',
          width: gColdWidth_MaterialCode,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_NAME',
          text: '품목명',
          width: gColdWidth_MaterialName,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_SPEC',
          text: '규격',
          width: gColdWidth_MaterialSpec,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_QTY',
          text: '수주량',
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
            view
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
          dataIndex: 'PACKING_QTY',
          text: 'Packing<br>수량',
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
            view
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
          dataIndex: 'BOX_QTY',
          text: 'BOX 수량',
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
            view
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
          dataIndex: 'INSPECT_METHOD',
          text: replaceLocale('검사방법'),
          align: 'center',
          width: 80,
          sortable: false,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'INSPECT_QTY',
          text: '검사량',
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
            view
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
          text: '합격량',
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
            view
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
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'NGD_QTY',
          text: '부적합량',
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
            view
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
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ERROR_EXE_NAME',
          text: replaceLocale('부적합처리'),
          width: 100,
          sortable: false,
        },
      ],
    },
    {
      xtype: 'gridpanel',
      itemId: 'grid_02',
      flex: 0.5,
      title: '검사항목별 검사상세내역',
      bind: {
        store: '{gridStore_02}',
      },
      viewConfig: {
        emptyText:
          '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
        enableTextSelection: true,
      },
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          text: replaceLocale('검사항목'),
          align: 'center',
          width: 250,
          dataIndex: 'INSPECT_NAME',
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('검사량'),
          dataIndex: 'INSPECT_VALUE',
          format: '0,000.0',
          sortable: false,
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view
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
          text: replaceLocale('합격여부'),
          align: 'center',
          dataIndex: 'GD_FLAG',
        },
        {
          xtype: 'numbercolumn',
          text: replaceLocale('부적합량'),
          dataIndex: 'FLAW_QTY',
          format: '0,000.0',
          sortable: false,
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view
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
        },
      ],
    },
  ],
});
