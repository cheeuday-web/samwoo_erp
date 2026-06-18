Ext.define('iPlusERP.view.CO.WCO400.WCO403', {
  extend: 'Ext.panel.Panel',
  xtype: 'WCO403',
  title: '다국어관리',

  controller: 'WCO403',

  viewModel: {
    type: 'WCO403',
    data: {
      MODULE_ID: 'A0000',
      FORM_ID: 'WCO403',
    },
  },

  layout: 'fit',

  dockedItems: [
    {
      xtype: 'toolbar',
      docked: 'top',
      listeners: {
        boxready: 'onBoxReady_ToolBar',
      },
      items: [
        {
          xtype: 'depthComponent',
        },
        '->',
        {
          xtype: 'button',
          itemId: 'onNew',
          text: replaceLocale('신규'),
          iconCls: 'x-fas fa-plus',
          ui: 'default-small',
          margin: '0 5 0 0',
          hidden: true,
          listeners: {
            click: 'onNew',
          },
        },
        {
          xtype: 'button',
          itemId: 'onView',
          text: replaceLocale('조회'),
          iconCls: 'x-fas fa-search',
          ui: 'default-small',
          margin: '0 5 0 0',
          hidden: true,
          listeners: {
            click: 'onView',
          },
        },
        {
          xtype: 'button',
          itemId: 'onReg',
          text: replaceLocale('저장'),
          iconCls: 'x-fas fa-save',
          ui: 'default-small',
          margin: '0 5 0 0',
          hidden: true,
          listeners: {
            click: 'onReg',
          },
        },
        {
          xtype: 'button', //엑셀 넣기 버튼
          itemId: 'onExcel',
          text: replaceLocale('엑셀업로드'),
          iconCls: 'x-fas fa-file-excel',
          ui: 'default-small',
          margin: '0 5 0 0',
          hidden: true,
          listeners: {
            click: 'onExcel',
          },
        },
        {
          xtype: 'closeButton',
        },
      ],
    },
  ],
  items: [
    {
      xtype: 'grid',
      flex: 1,
      itemId: 'grid_Language',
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
              items: [
                {
                  xtype: 'textfield',
                  itemId: 'searchField',
                  fieldLabel: replaceLocale('통합검색'),
                  emptyText: replaceLocale('한국어, 영어 검색'),
                  inputType: 'search',
                  checkChangeBuffer: 300,
                  width: 500,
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
      bind: {
        store: '{gridStore_Language}',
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
        {
          xtype: 'checkcolumn',
          text: replaceLocale('삭제'),
          dataIndex: 'DELETE',
          ignoreExport: true,
          headerCheckbox: true,
          listeners: {
            checkchange: function (checkcolumn, rowIndex, checked, eOpts) {
              const grid = checkcolumn.up('grid');

              const store = grid.getStore();
              const record = store.getAt(rowIndex);

              if (record.crudState == 'C') {
                store.remove(record);
              }
            },
          },
        },
        {
          text: replaceLocale('관리번호'),
          align: 'center',
          dataIndex: 'SEQ',
        },
        {
          text: '<font color="#FF006C">*</font> ' + replaceLocale('한국어'),
          flex: 1,
          dataIndex: 'KO',
          cls: 'editColumnCls',
          editor: {
            xtype: 'textfield',
            selectOnFocus: true,
          },
        },
        {
          text: replaceLocale('영어'),
          flex: 1,
          dataIndex: 'EN',
          cls: 'editColumnCls',
          editor: {
            xtype: 'textfield',
            selectOnFocus: true,
          },
        },
        {
          text: replaceLocale('중국어'),
          flex: 1,
          dataIndex: 'CN',
          cls: 'editColumnCls',
          editor: {
            xtype: 'textfield',
            selectOnFocus: true,
          },
        },
        {
          text: replaceLocale('베트남어'),
          flex: 1,
          dataIndex: 'VN',
          cls: 'editColumnCls',
          editor: {
            xtype: 'textfield',
            selectOnFocus: true,
          },
        },
        {
          text: replaceLocale('태국어'),
          flex: 1,
          dataIndex: 'TH',
          cls: 'editColumnCls',
          editor: {
            xtype: 'textfield',
            selectOnFocus: true,
          },
        },
      ],
    },
  ],
});
