/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 월/분기별 출고집계
 * 파  일  명 : WSA520_VW
 * 작  성  자 : 최소연
 * 작  성  일 : 2025.06.03
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   : 최소연
 *       - 수정내역 : 사업장, 수주구분 없으면 전체조회되도록 수정
 *
 * 설      명 : 월/분기별 출고 집계 ViEW
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.SA520.WSA520_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'WSA520_VW',

  controller: 'WSA520_CT',
  viewModel: {
    type: 'WSA520_ST',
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
      scrollable: true,
      layout: {
        type: 'hbox',
        align: 'stretch',
      },
      defaults: {
        anchor: '100%',
        flex: 1,
        margin: '0 5 0 0',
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
              items: [
                {
                  xtype: 'tagfield',
                  itemId: 'cboPlant',
                  fieldLabel: '사업장',
                  emptyText: replaceLocale('사업장'),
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
              ],
            },
            {
              xtype: 'fieldcontainer',
              fieldLabel: replaceLocale('조회년도'),
              layout: 'hbox',
              defaults: {
                flex: 1,
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'button',
                  itemId: 'btn_ArrowLeft',
                  iconCls: 'x-fa fa-angle-left fa-2x',
                },
                {
                  xtype: 'datefield',
                  itemId: 'df_year',
                  fieldStyle: 'text-align:center;',
                  format: 'Y',
                  width: 113,
                  value: new Date(),
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'button',
                  itemId: 'btn_ArrowRight',
                  iconCls: 'x-fa fa-angle-right fa-2x',
                },
              ],
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          items: [
            {
              xtype: 'tagfield',
              itemId: 'cboOrderGbn',
              emptyText: '수주구분',
              fieldLabel: replaceLocale('수주구분'),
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
          ],
        },
      ],
    },
  ],

  items: [
    {
      xtype: 'tabpanel',
      itemId: 'tabpanel_Main',
      flex: 1,
      scrollable: true,
      deferredRender: false,
      activeTab: 0,
      items: [
        {
          title: '사업장별',
          itemId: 'tabpanel_01',
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
         
          items: [
            {
              xtype: 'gridpanel',
              itemId: 'grid_01',
              flex: 1,
              bind: {
                store: '{gridStore_01}',
              },
              features: [
                {
                  ftype: 'summary',
                  dock: 'top',
                },
              ],
              stateful: true,
              stateId:
                'WSA520_grid_01_V1' +
                window.sessionStorage.getItem('loginFlagUser'),
              columns: [
                {
                  xtype: 'rownumberer',
                  text: 'No',
                  width: 50,
                  menuDisabled: true,
                  sortable: false,
                  locked: true,
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return '합계';
                  },
                },
                {
                  dataIndex: 'PLANT_NAME',
                  text: '사업장',
                  width: 110,
                  locked: true,
                  exportStyle: {
                    width: 400,
                  },
                  // renderer: 'onRenderer_Search1',
                },
                {
                  text: '합계',
                  locked: true,
                  align: 'center',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'TOTAL_UPRICE',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'TOTAL_AMT',
                      text: '금액',
                      align: 'end',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '1월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_QTY',
                      text: '수량',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_UPRICE',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_AMT',
                      text: '금액',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '2월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_QTY',
                      text: '수량',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_UPRICE',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_AMT',
                      text: '금액',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '3월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH3_QTY',
                      text: '수량',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH3_UPRICE',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      dataIndex: 'MONTH3_AMT',
                      text: '금액',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '4월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_QTY',
                      text: '수량',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_UPRICE',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_AMT',
                      text: '금액',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '5월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_QTY',
                      text: '수량',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_UPRICE',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_AMT',
                      text: '금액',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '6월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH6_QTY',
                      text: '수량',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH6_QTY',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH6_AMT',
                      text: '금액',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '7월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_QTY',
                      text: '수량',
                      align: 'end',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_UPRICE',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_AMT',
                      text: '금액',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '8월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_QTY',
                      text: '수량',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_UPRICE',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_AMT',
                      text: '금액',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '9월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_QTY',
                      text: '수량',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_UPRICE',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_AMT',
                      text: '금액',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '10월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_QTY',
                      text: '수량',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_UPRICE',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_AMT',
                      text: '금액',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '11월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_QTY',
                      text: '수량',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_UPRICE',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_AMT',
                      text: '금액',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '12월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_QTY',
                      text: '수량',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_UPRICE',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_AMT',
                      text: '금액',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '1Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_QTY',
                      text: '수량',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_UPRICE',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_AMT',
                      text: '금액',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '2Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_QTY',
                      text: '수량',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_UPRICE',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_AMT',
                      text: '금액',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '3Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_QTY',
                      text: '수량',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_UPRICE',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_AMT',
                      text: '금액',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '4Q',
                  columns: [
                    {
                      dataIndex: 'Q4_QTY',
                      text: '수량',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      dataIndex: 'Q4_UPRICE',
                      text: '단가',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q4_AMT',
                      text: '금액',
                      width: 110,
                      summaryType: 'sum',
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: '사업장/거래처별',
          itemId: 'tabpanel_02',
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'gridpanel',
              itemId: 'grid_02',
              flex: 1,
              bind: {
                store: '{gridStore_02}',
              },
              features: [
                {
                  ftype: 'summary',
                  dock: 'top',
                },
              ],
              stateful: true,
              stateId:
                'WSA520_grid_02_V1' +
                window.sessionStorage.getItem('loginFlagUser'),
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
                  // defaults: {
                  //     anchor: '100%',
                  //     flex: 1,
                  //     fieldDefaults: {
                  //         labelSeparator: '',
                  //     },
                  // },
                  items: [
                    {
                      xtype: 'fieldcontainer',
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          itemId: 'tf_Search2',
                          fieldLabel: '통합검색',
                          emptyText: '거래처',
                          inputType: 'search',
                          checkChangeBuffer: 300,
                          enableKeyEvents: true,
                        },
                      ],
                    },
                  ],
                },
              ],
              columns: [
                {
                  xtype: 'rownumberer',
                  text: 'No',
                  width: 50,
                  menuDisabled: true,
                  sortable: false,
                  locked: true,
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return '합계';
                  },
                },
                {
                  dataIndex: 'PLANT_NAME',
                  text: '사업장',
                  width: 110,
                  locked: true,
                  exportStyle: {
                    width: 400,
                  },
                  renderer: 'onRenderer_Search2',
                },
                {
                  dataIndex: 'CUSTOMER_CODE',
                  text: '거래처코드',
                  align: 'center',
                  locked: true,
                  width: gColdWidth_CustomerCode,
                  exportStyle: {
                    alignment: { horizontal: 'center' },
                    width: 140,
                  },
                  renderer: 'onRenderer_Search2',
                },
                {
                  dataIndex: 'CUSTOMER_NAME',
                  text: '거래처',
                  width: 150,
                  locked: true,
                  // width: gColdWidth_CustomerName,
                  exportStyle: {
                    width: 400,
                  },
                  renderer: 'onRenderer_Search2',
                },
                {
                  text: '합계',
                  locked: true,
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'TOTAL_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('TOTAL_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'TOTAL_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('TOTAL_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '1월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH1_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH1_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH1_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '2월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH2_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH2_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH2_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '3월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH3_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH3_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH3_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH3_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      dataIndex: 'MONTH3_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH3_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '4월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH4_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH4_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH4_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '5월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH5_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH5_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH5_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '6월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH6_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH6_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH6_QTY',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH6_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH6_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH6_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '7월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_QTY',
                      text: '수량',
                      align: 'end',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH7_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH7_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH7_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '8월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH8_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH8_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH8_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '9월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH9_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH9_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH9_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '10월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH10_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH10_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH10_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '11월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH11_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH11_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH11_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '12월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH12_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH12_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('MONTH12_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '1Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('Q1_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('Q1_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('Q1_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '2Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('Q2_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('Q2_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('Q2_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '3Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('Q3_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('Q3_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('Q3_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '4Q',
                  columns: [
                    {
                      dataIndex: 'Q4_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('Q4_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      dataIndex: 'Q4_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('Q4_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q4_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('CUSTOMER_CODE') === '') {
                            sum += record.get('Q4_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          title: '사업장/품목별',
          itemId: 'tabpanel_03',
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'gridpanel',
              itemId: 'grid_03',
              flex: 1,
              bind: {
                store: '{gridStore_03}',
              },
              features: [
                {
                  ftype: 'summary',
                  dock: 'top',
                },
              ],
              stateful: true,
              stateId:
                'WSA520_grid_03_V1' +
                window.sessionStorage.getItem('loginFlagUser'),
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
                  // defaults: {
                  //     anchor: '100%',
                  //     flex: 1,
                  //     fieldDefaults: {
                  //         labelSeparator: '',
                  //     },
                  // },
                  items: [
                    {
                      xtype: 'fieldcontainer',
                      layout: {
                        type: 'hbox',
                        align: 'stretch',
                      },
                      items: [
                        {
                          xtype: 'textfield',
                          itemId: 'tf_Search3',
                          fieldLabel: '통합검색',
                          emptyText: '품목명, 규격',
                          inputType: 'search',
                          checkChangeBuffer: 300,
                          enableKeyEvents: true,
                        },
                      ],
                    },
                  ],
                },
              ],
              columns: [
                {
                  xtype: 'rownumberer',
                  text: 'No',
                  width: 50,
                  menuDisabled: true,
                  sortable: false,
                  locked: true,
                  summaryType: 'sum',
                  summaryRenderer: function (value, summaryData, dataIndex) {
                    return '합계';
                  },
                },
                {
                  dataIndex: 'PLANT_NAME',
                  text: '사업장',
                  locked: true,
                  exportStyle: {
                    width: 400,
                  },
                  renderer: 'onRenderer_Search3',
                },
                {
                  dataIndex: 'ITEM_CODE',
                  text: '품목코드',
                  align: 'center',
                  locked: true,
                  // width: gColdWidth_MaterialCode,
                  exportStyle: {
                    alignment: { horizontal: 'center' },
                    width: 140,
                  },
                  renderer: 'onRenderer_Search3',
                },
                {
                  dataIndex: 'MATERIAL_NAME',
                  text: '품목명',
                  width: 150,
                  locked: true,
                  // width: gColdWidth_MaterialName,
                  exportStyle: {
                    width: 400,
                  },
                  renderer: 'onRenderer_Search3',
                },
                {
                  style: 'text-align:center;',
                  dataIndex: 'MATERIAL_SPEC',
                  text: '규격',
                  width: 150,
                  locked: true,
                  // width: gColdWidth_MaterialSpec,
                  exportStyle: {
                    width: 400,
                  },
                  renderer: 'onRenderer_Search3',
                },
                {
                  text: '합계',
                  locked: true,
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'TOTAL_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('TOTAL_UPRICE'); // ← 여기에 해당 컬럼의 dataIndex
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'TOTAL_AMT',
                      text: '금액',
                      width: 125,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('TOTAL_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '1월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH1_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH1_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH1_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH1_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '2월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH2_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH2_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH2_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH2_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '3월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH3_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH3_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH3_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH3_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      dataIndex: 'MONTH3_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH3_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '4월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH4_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH4_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH4_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH4_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '5월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH5_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH5_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH5_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '6월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH6_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH6_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH5_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH5_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH6_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH6_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '7월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_QTY',
                      text: '수량',
                      align: 'end',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH7_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH7_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH7_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH7_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '8월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH8_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH8_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH8_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH8_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '9월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH9_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH9_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH9_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH9_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '10월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH10_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH10_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH10_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH10_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '11월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH11_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH11_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH11_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH11_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '12월',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH12_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH12_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'MONTH12_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('MONTH12_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '1Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('Q1_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('Q1_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q1_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('Q1_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '2Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('Q2_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('Q2_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q2_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('Q2_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '3Q',
                  columns: [
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('Q3_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('Q3_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q3_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('Q3_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                  ],
                },
                {
                  text: '4Q',
                  columns: [
                    {
                      dataIndex: 'Q4_QTY',
                      text: '수량',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('Q4_QTY');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      dataIndex: 'Q4_UPRICE',
                      text: '단가',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('Q4_UPRICE');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
                      },
                    },
                    {
                      xtype: 'numbercolumn',
                      dataIndex: 'Q4_AMT',
                      text: '금액',
                      width: 110,
                      // summaryType: 'sum',
                      summaryType: function (records) {
                        let sum = 0;
                        records.forEach(function (record) {
                          // 특정 조건에 따라 제외
                          if (record.get('ITEM_CODE') === '') {
                            sum += record.get('Q4_AMT');
                          }
                        });
                        return sum;
                      },
                      summaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex
                      ) {
                        return value > 0
                          ? Ext.util.Format.number(value, '0,000.0')
                          : '';
                      },
                      exportStyle: {
                        alignment: { horizontal: 'right' },
                        width: 110,
                      },
                      exportRenderer: function (
                        value,
                        meta,
                        record,
                        rowIndex,
                        colIndex,
                        store
                      ) {
                        if (parseFloat(value) > 0) {
                          value = Ext.util.Format.number(value, '0,000.0');
                        } else {
                          value = '';
                        }
                        return value;
                      },
                      exportSummaryRenderer: function (
                        value,
                        summaryData,
                        dataIndex,
                        metaData
                      ) {
                        if (value > 0) {
                          return value > 0
                            ? Ext.util.Format.number(value, '0,000.0')
                            : '';
                        }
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
