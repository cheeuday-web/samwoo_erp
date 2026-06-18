Ext.define('iPlusERP.view.WEIS510.WEIS511', {
  extend: 'Ext.panel.Panel',
  xtype: 'WEIS511',

  requires: [
    'iPlusERP.view.WEIS510.WEIS511Controller',
    'iPlusERP.view.WEIS510.WEIS511Model',
    'iPlusERP.model.WEIS510.LotTraceModel',
    'iPlusERP.store.WEIS510.LotTraceStore',
    'Ext.tree.Panel',
    'Ext.d3.hierarchy.tree.HorizontalTree',
    'Ext.d3.interaction.PanZoom',
    'Ext.tab.Panel',
  ],

  controller: 'WEIS511',
  viewModel: {
    type: 'WEIS511',
  },

  title: replaceLocale('LOT 추적관리'),

  sCls: 'WEIS511',

  layout: {
    type: 'hbox',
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
                  text: '투입일',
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
                        width: 130,
                        value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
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
                  xtype: 'textfield',
                  itemId: 'tf_Search',
                  fieldLabel: '통합검색',
                  emptyText: '품목코드, 품목명, LOT번호 검색 가능',
                  flex: 1,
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
      xtype: 'treepanel',
      reference: 'lotTree',
      title: 'LOT 데이터 트리',
      flex: 1,
      rootVisible: false,
      rowLines: true,
      useArrows: true,
      split: true,
      cls: 'treeClsDept',
      bind: {
        store: '{lotTraceStore}',
      },
      viewConfig: {
        getRowClass: function (record, rowIndex, rowParams, store) {
          var flagName = record.get('MATERIAL_FLAG_NAME');
          if (flagName === '원재료') return 'row-material-raw';
          else if (flagName === '부재료') return 'row-material-sub';
          else if (flagName === '사급자재') return 'row-material-consigned';
          else if (flagName === '제품') return 'row-material-product';
          else if (flagName === '조립품') return 'row-material-assembly';
          return '';
        },
      },
      columns: [
        {
          xtype: 'treecolumn',
          text: '품목명',
          dataIndex: 'MATERIAL_NAME',
          width: 200,
          renderer: function (value, meta, record) {
            var flagName = record.get('MATERIAL_FLAG_NAME');
            var iconCls = '';
            var style = '';

            // FLAG_NAME에 따라 아이콘과 색상 설정
            if (flagName === '원재료') {
              style = 'color: #3498db; font-weight: bold;';
            } else if (flagName === '부재료') {
              style = 'color: #9b59b6; font-weight: bold;';
            } else if (flagName === '사급자재') {
              style = 'color: #e67e22; font-weight: bold;';
            } else if (flagName === '제품') {
              style = 'color: #27ae60; font-weight: bold;';
            } else if (flagName === '조립품') {
              style = 'color: #e74c3c; font-weight: bold;';
            }

            if (iconCls) {
              return (
                '<i class="' +
                iconCls +
                '" style="margin-right: 5px;"></i>' +
                '<span style="' +
                style +
                '">' +
                (value || '') +
                '</span>'
              );
            }
            return value || '';
          },
        },
        {
          text: '품목구분',
          dataIndex: 'MATERIAL_FLAG_NAME',
          width: 100,
          align: 'center',
          renderer: function (value, meta, record) {
            if (!value) return '-';

            var color = '';
            if (value === '원재료') color = '#3498db';
            else if (value === '부재료') color = '#9b59b6';
            else if (value === '사급자재') color = '#e67e22';
            else if (value === '제품') color = '#27ae60';
            else if (value === '조립품') color = '#e74c3c';

            return (
              '<span style="background-color: ' +
              color +
              '; color: white; padding: 3px 8px; border-radius: 3px; font-weight: bold;">' +
              value +
              '</span>'
            );
          },
        },
        {
          text: 'LOT번호',
          dataIndex: 'LOT_INFO',
          width: 110,
          align: 'center',
        },
        {
          text: '수량',
          dataIndex: 'OUTPUT_QTY',
          align: 'right',
          renderer: function (value, meta, record) {
            var qty = Ext.isEmpty(value) ? record.get('PROD_QTY') : value;
            return Ext.isEmpty(qty) ? '' : Ext.util.Format.number(qty, '0,000');
          },
        },
        {
          text: '입고일',
          dataIndex: 'INPUT_DATE',
          width: 100,
          align: 'center',
        },
        {
          text: '매입처',
          dataIndex: 'CUSTOMER_NAME',
          width: 150,
        },
        {
          text: '추적구분',
          dataIndex: 'LEVEL_NO',
          width: 80,
          align: 'center',
          renderer: function (value) {
            if (value === '1') return '투입';
            if (value > 1) return '생산';
            return '-';
          },
        },
        // {
        //   text: '레벨',
        //   dataIndex: 'LEVLE_SEQ',
        //   width: 60,
        //   align: 'center',
        //   renderer: function (value) {
        //     if (!value) return '-';
        //     var levelClass = 'level-badge level-' + value;
        //     return '<span class="' + levelClass + '">L' + value + '</span>';
        //   },
        // },
      ],
      listeners: {
        selectionchange: 'onTreeSelectionChange',
      },
    },
    {
      xtype: 'splitter',
      style: 'background-color: #ddd;',
      width: 5,
    },
    {
      xtype: 'panel',
      reference: 'orgChartPanel',
      title: 'LOT 추적 시각화 (OrgChart)',
      flex: 2,
      bodyPadding: 10,
      bodyStyle: 'background-color: #f9f9f9;',
      layout: 'center',
      html: '<div id="orgchart" style="width: 100%; height: 100%;"></div>',
      scrollable: true,
    },
  ],
});
