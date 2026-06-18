Ext.define('iPlusERP.view.common.window.AddLocation', {
  extend: 'Ext.window.Window',
  xtype: 'AddLocation',
  title: '저장위치',

  controller: 'AddLocation',
  viewModel: {
    type: 'AddLocation',
  },

  width: '60%',
  height: '60%',

  layout: {
    type: 'vbox',
    align: 'stretch',
  },
  bodyPadding: 5,

  items: [
    {
      xtype: 'grid',
      itemId: 'gridMain',
      flex: 1,
      bind: {
        store: '{gridStoreMain}',
      },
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
                  xtype: 'textfield',
                  itemId: 'tf_Search',
                  fieldLabel: replaceLocale('통합검색'),
                  emptyText: '저장위치코드, 저장위치명 검색',
                  inputType: 'search',
                  enableKeyEvents: true,
                  listeners: {
                    keyup: 'onKeyUp_Search',
                  },
                },
              ],
            },
          ],
        },
      ],
      //   features: [
      //     {
      //       ftype: 'grouping',
      //       collapsible: true,
      //       startCollapsed: false,
      //       showSummaryRow: false,
      //       groupHeaderTpl: '<font style="font-weight:bold;color:#000;">창고구분 - {name}</font> ({children.length})',
      //       expandTip: replaceLocale('열기. CTRL + 클릭시 다른 모든 항목 닫힘'),
      //       collapseTip: replaceLocale('닫기. CTRL + 클릭시 다른 모든 항목 닫힘'),
      //     },
      //   ],
      columns: [
        {
          xtype: 'rownumberer',
          text: 'No',
          align: 'center',
          width: 45,
        },
        {
          text: replaceLocale('저장위치코드'),
          align: 'center',
          dataIndex: 'WL_CODE',
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          text: replaceLocale('저장위치명'),
          width: 250,
          dataIndex: 'WL_NAME',
        },

        {
          text: replaceLocale('비고'),
          align: 'center',
          dataIndex: 'WL_DESC',
        },
      ],
    },
  ],
  bbar: {
    ui: 'footer',
    items: [
      '->',
      {
        xtype: 'button',
        text: replaceLocale('닫기'),
        ui: 'btnCls_other5',
        listeners: {
          click: function (btn) {
            btn.up('window').close();
          },
        },
      },
    ],
  },
});
