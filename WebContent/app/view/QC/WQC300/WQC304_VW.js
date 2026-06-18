/***************************************************************************
 * 프로그램명 : 품질관리>자재검사>부적합 품목 추적관리
 * 파  일  명 : WQC304_VW.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2024.12.17
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 부적합 품목 추적관리
 ***************************************************************************/

Ext.define('iPlusERP.view.WQC300.WQC304_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WQC304',

  controller: 'WQC304_CT',
  viewModel: {
    type: 'WQC304_ST',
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
                    itemId: 'SearchItem',
                    emptyText: replaceLocale('품목통합검색'),
                    autoEl: {
                      'data-qtip': '품목통합검색',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchManufactory',
                    emptyText: replaceLocale('제조사검색'),
                    autoEl: {
                      'data-qtip': '제조사',
                    },
                    enableKeyEvents: true,
                  },
                  {
                    xtype: 'textfield',
                    itemId: 'searchPartNo',
                    emptyText: replaceLocale('Part No'),
                    autoEl: {
                      'data-qtip': 'Part No',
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
                    emptyText: replaceLocale('입고사업장'),
                    autoEl: {
                      'data-qtip': '입고사업장',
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
                    itemId: 'combo_01',
                    emptyText: replaceLocale('검사결과'),
                    autoEl: {
                      'data-qtip': '검사결과',
                    },
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{storeCombo_01}',
                    },
                    value: '1',
                  },
                  {
                    xtype: 'combobox',
                    itemId: 'combo_02',
                    emptyText: replaceLocale('중요품목'),
                    autoEl: {
                      'data-qtip': '중요품목',
                    },
                    queryMode: 'local',
                    displayField: 'CODE_NAME',
                    valueField: 'CODE_ID',
                    bind: {
                      store: '{storeCombo_02}',
                    },
                    value: '0',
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
      viewConfig: {
        emptyText: '<center>데이터가 없습니다.</center>',
        stripeRows: true,
        enableTextSelection: true,
      },
      selModel: 'cellmodel',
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
          dataIndex: 'ACDFNM',
          text: replaceLocale('품목<br>계정'),
          width: 70,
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
          summaryType: 'count',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style =
                'border-bottom:2px solid #32404E;color:#32404E; color: blue;';
              return Ext.util.Format.number(value, '0,000') + ' 품목';
            }
            return '';
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_SPEC',
          text: replaceLocale('규격'),
          width: gColdWidth_MaterialSpec,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MANUFACTORY',
          text: replaceLocale('제조사'),
          width: gColdWidth_Manufactory,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'PART_NO',
          text: replaceLocale('Part No'),
          width: 100,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'MATERIAL_UNIT',
          text: replaceLocale('단위'),
          align: 'center',
          width: gColdWidth_Unit,
        },
        {
          xtype: 'checkcolumn',
          dataIndex: 'TRACE_MNG_FLAG',
          text: replaceLocale('중요<br>품목'),
          width: 50,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'INSPECT_CNT',
          text: replaceLocale('검사<br>횟수'),
          width: 80,
          format: '0,000',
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
            return Math.round(value)
              .toFixed(0)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
          summaryType: 'sum',
          summaryRenderer: function (value, summaryData, dataIndex, metaData) {
            if (value > 0) {
              metaData.style = 'border-bottom:2px solid #32404E;color:#32404E;';
              return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
            }
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'OK_CNT',
          text: replaceLocale('합격<br>횟수'),
          width: 100,
          format: '0,000',
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view
          ) {
            metaData.style = 'color:blue;';
            return Math.round(value)
              .toFixed(0)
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
          xtype: 'numbercolumn',
          dataIndex: 'NG_CNT',
          text: replaceLocale('부적합<br>횟수'),
          width: 80,
          format: '0,000',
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
            metaData.style = 'color:red;';

            return Math.round(value)
              .toFixed(0)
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
          dataIndex: 'INSPECT_DATE',
          text: replaceLocale('이력일자'),
          width: 120,
          format: 'Y-m-d',
          exportRenderer: true,
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view
          ) {
            if (record.get('NG_FLAG') == 1) {
              metaData.style = 'color:red;';
            }
            return Ext.util.Format.date(value, 'Y-m-d');
          },
        },
      ],
    },
    {
      xtype: 'grid',
      itemId: 'grid_02',
      title: '수입검사 상세내역',
      ui: 'light',
      flex: 1,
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
          xtype: 'datecolumn',
          dataIndex: 'INSPECT_DATE',
          text: replaceLocale('검사일'),
          width: 120,
          format: 'Y-m-d',
          exportRenderer: true,
        },
        {
          text: replaceLocale('수입검사No'),
          align: 'center',
          width: 100,
          dataIndex: 'T_ORDER_NO',
        },
        {
          xtype: 'datecolumn',
          dataIndex: 'FAKE_INPUT_DATE',
          text: replaceLocale('가입고일'),
          align: 'center',
          width: 120,
          format: 'Y-m-d',
          exportRenderer: true,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'CUSTOMER_NAME',
          text: replaceLocale('구매처'),
          width: 150,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'ORDER_QTY',
          text: replaceLocale('발주수량'),
          width: 80,
          format: '0,000.0',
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

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'FAKE_INPUT_QTY',
          text: replaceLocale('가입고수량'),
          width: 80,
          format: '0,000.0',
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

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'INSPECT_QTY',
          text: replaceLocale('검사량'),
          width: 80,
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

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'GD_QTY',
          text: replaceLocale('합격량'),
          width: 80,
          format: '0,000.0',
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

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'NGD_QTY',
          text: replaceLocale('부적합량'),
          width: 80,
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
            metaData.style = 'font-weight:bold;color:red;';

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'ERROR_EXE_NAME',
          text: replaceLocale('부적합처리'),
          width: 80,
          align: 'center',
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
            if (value) {
              metaData.style = 'color:red;';
            }
            return value;
          },
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'WAREHOUSE_NAME',
          text: replaceLocale('창고명'),
          width: 100,
          sortable: false,
        },
        {
          text: replaceLocale('생산의뢰No'),
          align: 'center',
          width: 100,
          dataIndex: 'ORDER_NO',
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'T_ITEM_CODE',
          text: replaceLocale('제품코드'),
          align: 'center',
          width: 80,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'T_ITEM_NAME',
          text: replaceLocale('제품명'),
          width: 80,
        },
        {
          xtype: 'gridcolumn',
          dataIndex: 'INSPECT_NAME',
          text: replaceLocale('검사항목'),
          width: 80,
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'INSPECT_VALUE',
          text: replaceLocale('검사치'),
          width: 80,
          format: '0,000',
        },
        {
          text: replaceLocale('합격<br>여부'),
          align: 'center',
          dataIndex: 'GD_FLAG',
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view
          ) {
            if (value == '1') {
              value = '합격';
            } else {
              value = '불합격';
            }
            return value;
          },
        },
        {
          xtype: 'numbercolumn',
          dataIndex: 'FLAW_QTY',
          text: replaceLocale('부적합량'),
          width: 80,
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
            metaData.style = 'color:red;';

            return Math.round(value)
              .toFixed(1)
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          },
        },
        {
          xtype: 'gridcolumn',
          text: replaceLocale('부적합 상세내역'),
          width: 250,
          dataIndex: 'BIGO2',
          renderer: function (
            value,
            metaData,
            record,
            rowIdx,
            colIdx,
            store,
            view
          ) {
            metaData.style = 'color:red;';
            return value;
          },
        },
        {
          xtype: 'actioncolumn',
          text: replaceLocale('부적합사진'),
          width: 100,
          dataIndex: 'ERROR_IMAGE',
        },
      ],
    },
  ],
});
