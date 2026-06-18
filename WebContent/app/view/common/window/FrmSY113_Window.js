Ext.define('iPlusERP.view.common.window.FrmSY113_Window', {
  extend: 'Ext.window.Window',
  xtype: 'FrmSY113_Window',

  title: replaceLocale('공통코드 선택'),
  width: 500,
  height: 600,

  layout: 'fit',

  controller: 'FrmSY113_Window_CT',
  viewModel: 'FrmSY113_Window_ST',

  dockedItems: [
    {
      xtype: 'commonToolbar3',
    },
  ],

  bodyPadding: 5,

  items: [
    {
      xtype: 'grid',
      itemId: 'grid_01',
      flex: 1,
      bind: {
        store: '{store_01}',
      },
      selModel: 'cellmodel',
      columnLines: true,
      stateful: true,
      stateId:
        'FrmSY113_Window_grid_01_V1' +
        window.sessionStorage.getItem('loginFlagUser'),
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
          xtype: 'textfield',
          itemId: 'tf_Search',
          emptyText: replaceLocale('코드명 검색'),
          flex: 1,
          inputType: 'search',
          enableKeyEvents: true,
        },
        {
          xtype: 'button',
          itemId: 'btn_Add',
          text: replaceLocale('코드 추가'),
          ui: 'btnCls_other2',
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
          text: 'No',
        },
        {
          text: replaceLocale('코드'),
          align: 'center',
          dataIndex: 'CODE_ID2',
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          text: '<font color="#FF006C">*</font>' + replaceLocale('코드명'),
          flex: 1,
          cls: 'editColumnCls',
          dataIndex: 'CODE_NAME',
          renderer: 'onRenderer_GubunText',
          editor: {
            xtype: 'textfield',
            maxLength: 50,
            selectOnFocus: true,
          },
        },
        {
          xtype: 'actioncolumn',
          text: replaceLocale('삭제'),
          items: [
            {
              handler: 'onCodeRemove',
              getClass: function (v, meta, rec) {
                return 'x-fas fa-minus-square';
              },
            },
          ],
        },
      ],
    },
  ],
});
