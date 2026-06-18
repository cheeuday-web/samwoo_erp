Ext.define('iPlusERP.view.common.window.AddKeep', {
  extend: 'Ext.window.Window',
  xtype: 'AddKeep',
  title: replaceLocale('보관함'),

  controller: 'AddKeep',
  viewModel: {
    type: 'AddKeep',
  },

  width: '30%',
  height: '40%',

  layout: {
    type: 'vbox',
    align: 'stretch',
  },
  bodyPadding: 5,

  items: [
    {
      xtype: 'grid',
      itemId: 'gridKeep',
      flex: 1,
      bind: {
        store: '{gridStore_KEEP}',
      },
      plugins: {
        ptype: 'cellediting',
        clicksToEdit: 1
      },
      tbar: [
        {
          xtype: 'addButton',
          ui: 'btnCls_other2',
          text: replaceLocale('보관함 추가')
        }
      ],
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          text: '<font color="#FF006C">*</font>' + replaceLocale('보관함명'),
          flex: 1,
          dataIndex: 'KEEP_NAME',
          cls: 'editColumnCls',
          editor: {
            xtype: 'textfield',
            selectOnFocus: true
          }
        },
        {
          text: replaceLocale('사용자매핑'),
          align: 'center',
          dataIndex: 'LINK_USER_NAME',
          cls: 'editColumnCls',
          editor: {
            xtype: 'textfield',
            editable: false,
            listeners: {
              focus: function (field) {
                if (field.getValue()) {
                  field.getTrigger('search').hide();
                  field.getTrigger('clear').show();
                } else {
                  field.getTrigger('search').show();
                  field.getTrigger('clear').hide();
                }
              }
            },
            triggers: {
              search: {
                cls: 'x-form-search-trigger',
                handler: 'onAddUsers'
              },
              clear: {
                cls: 'x-form-clear-trigger',
                hidden: true,
                handler: 'onCleanUsers'
              }
            }
          }
        },
        {
          xtype: 'actioncolumn',
          text: replaceLocale('삭제'),
          items: [
            {
              handler: 'onDelKeep',
              getClass: function (v, meta, rec) {
                return 'x-fas fa-minus-square';
              }
            }
          ]
        }
      ]
    }
  ],
  bbar: {
    ui: 'footer',
    items: [
      '->',
      {
        xtype: 'button',
        itemId: 'onReg',
        text: replaceLocale('저장'),
        ui: 'default-small',
        listeners: {
          click: 'onReg'
        }
      },
      {
        xtype: 'button',
        text: replaceLocale('닫기'),
        ui: 'btnCls_other5',
        listeners: {
          click: function (btn) {
            btn.up('window').close();
          }
        }
      }
    ]
  },
});
