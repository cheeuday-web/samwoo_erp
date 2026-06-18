Ext.define('iPlusERP.view.common.window.ApproveSettingWindow', {
  extend: 'Ext.window.Window',
  xtype: 'ApproveSettingWindow',
  title: '결재선 설정',

  width: '55%',
  height: '65%',

  controller: 'ApproveSettingWindow',
  viewModel: {
    type: 'ApproveSettingWindow',
  },

  layout: {
    type: 'hbox',
    align: 'stretch',
  },

  bodyPadding: 5,

  items: [
    {
      xtype: 'grid',
      itemId: 'gridEmp',
      width: 300,
      bind: {
        store: '{gridStore_User}',
      },
      hideHeaders: true,
      // listeners: {
      // 	itemdblclick: 'onItemdblClick'
      // },
      columns: [
        {
          xtype: 'checkcolumn',
          width: 45,
          dataIndex: 'SELECT',
          headerCheckbox: true,
        },
        {
          text: '검색명칭',
          style: 'text-align:center;',
          align: 'left',
          flex: 1,
          dataIndex: 'BASE_NAME',
          renderer: 'onRenderer_BaseName',
        },
      ],
      tbar: [
        {
          xtype: 'fieldset',
          title: '상세검색',
          width: '100%',
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          items: [
            {
              xtype: 'textfield',
              itemId: 'tf_Search',
              inputType: 'search',
              emptyText: replaceLocale('부서, 직위, 이름으로 검색'),
              flex: 1,
              enableKeyEvents: true,
              listeners: {
                keyup: 'onKeyUp_Search',
                change: function (field) {
                  if (field.getValue().length == 0) {
                    // field.up('grid').getStore().reload();
                    field.up('grid').getStore().clearFilter();
                  }
                },
              },
            },
          ],
        },
      ],
      features: [
        {
          ftype: 'grouping',
          collapsible: false,
          startCollapsed: false,
          groupHeaderTpl: [
            '<input type="checkbox" class="group-checkbox" data-group="{groupValue}"/> ',
            '<font style="font-weight:bold;color:#000;">{name}</font> ({children.length})',
          ],
          expandTip: replaceLocale('열기. CTRL + 클릭시 다른 모든 항목 닫힘'),
          collapseTip: replaceLocale('닫기. CTRL + 클릭시 다른 모든 항목 닫힘'),
        },
      ],
    },
    {
      width: 100,
      layout: { type: 'vbox', align: 'center', pack: 'center' },
      style: 'border-right:1px solid #eee;',
      items: [
        {
          xtype: 'button',
          margin: '5 10',
          padding: '5 10',
          ui: 'btnCls_other2',
          text: '결재 >',
          listeners: {
            click: 'onSetApp',
          },
        },
        {
          xtype: 'button',
          itemId: 'btnDis',
          margin: '5 10',
          padding: '5 10',
          ui: 'btnCls_other2',
          text: '합의 >',
          listeners: {
            click: 'onSetDiscussion',
          },
        },
        {
          xtype: 'button',
          itemId: 'btnRef',
          margin: '5 10',
          padding: '5 10',
          ui: 'btnCls_other6',
          text: '참조 >',
          listeners: {
            click: 'onSetRef',
          },
        },
      ],
    },
    {
      flex: 1,
      minWidth: 400,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },

      scrollable: true,
      items: [
        {
          xtype: 'grid',
          itemId: 'empty_User',
          bind: {
            store: '{emptyStore_User}',
          },
          flex: 1,
          minHeight: 200,
          ui: 'light',
          hideHeaders: true,
          viewConfig: {
            enableTextSelection: false,
            emptyText:
              '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
            plugins: {
              ptype: 'gridviewdragdrop',
              appendOnly: true,
            },
          },
          tbar: [
            {
              xtype: 'combo',
              width: 200,
              emptyText: replaceLocale('자주 쓰는 결재선'),
              queryMode: 'local',
              displayField: 'CODE_NAME',
              valueField: 'CODE_ID',
              bind: {
                store: '{cboStore_Line}',
              },
              listeners: {
                select: 'onSelect_Line',
              },
            },
            '->',
            {
              xtype: 'button',
              ui: 'btnCls_other2',
              text: replaceLocale('자주 쓰는 결재선으로 등록'),
              listeners: {
                click: 'onOpenLine',
              },
            },
          ],
          listeners: {
            select: 'onSelect_User',
            drop: 'onSetAppNo',
          },
          columns: [
            {
              align: 'center',
              dataIndex: 'APP_NO',
              width: 80,
              renderer: function (value, meta) {
                // meta.tdStyle = 'background-color:#eee;border:1px solid #eee;color:#000;';
                meta.tdCls = 'backgroudChange-eee';
                return value + '번';
              },
            },
            {
              align: 'center',
              dataIndex: 'APP_GBN',
              width: 80,
              renderer: 'onRenderer_APP_GBN',
            },
            {
              text: replaceLocale('검색명칭'),
              flex: 1,
              dataIndex: 'BASE_NAME',
              renderer: function (value, meta, record) {
                return record.get('LEVEL_NAME') + ' ' + value;
              },
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('삭제'),
              items: [
                {
                  iconCls: 'x-fas fa-minus-square',
                  handler: 'onDeleteApp',
                  isActionDisabled: function (
                    view,
                    rowIndex,
                    colIndex,
                    item,
                    record
                  ) {
                    if (record.get('FIX_FLAG') == '1') {
                      return true;
                    }
                  },
                },
              ],
            },
          ],
        },
        {
          xtype: 'grid',
          itemId: 'empty_User2',
          title: replaceLocale('합의'),
          bind: {
            store: '{emptyStore_User2}',
          },
          flex: 1,
          minHeight: 200,
          hideHeaders: true,
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              text: replaceLocale('검색명칭'),
              flex: 1,
              dataIndex: 'BASE_NAME',
              renderer: function (value, meta, record) {
                return record.get('LEVEL_NAME') + ' ' + value;
              },
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('삭제'),
              items: [
                {
                  iconCls: 'x-fa fa-minus-square',
                  handler: 'onDelete_User2',
                  isActionDisabled: function (
                    view,
                    rowIndex,
                    colIndex,
                    item,
                    record
                  ) {
                    if (record.get('FIX_FLAG') == '1') {
                      return true;
                    }
                  },
                },
              ],
            },
          ],
        },
        {
          xtype: 'grid',
          itemId: 'empty_User3',
          title: replaceLocale('참조'),
          bind: {
            store: '{emptyStore_User3}',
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
              listeners: {
                beforeedit: function (editor, context) {
                  // 고정된 결재선은 수정 불가
                  if (context.record.get('DECIDE_FLAG') == '1') {
                    return false;
                  }
                },
              },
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
              text: replaceLocale('직위, 이름'),
              flex: 1,
              dataIndex: 'BASE_NAME',
              renderer: function (value, meta, record) {
                return record.get('LEVEL_NAME') + ' ' + value;
              },
            },
            {
              text:
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' +
                '수신설정',
              dataIndex: 'REFERENCER_VIEW_FLAG',
              align: 'center',
              cls: 'editColumnCls',
              editor: {
                xtype: 'combo',
                queryMode: 'local',
                displayField: 'CODE_NAME',
                valueField: 'CODE_ID',
                editable: false,
                allowBlank: false,
                bind: {
                  store: '{cboStore_AppGbn2}',
                },
              },
              renderer: 'onRender_REFERENCER_VIEW_FLAG',
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('삭제'),
              items: [
                {
                  iconCls: 'x-fa fa-minus-square',
                  handler: 'onDelete_User3',
                  isActionDisabled: function (
                    view,
                    rowIndex,
                    colIndex,
                    item,
                    record
                  ) {
                    if (record.get('FIX_FLAG') == '1') {
                      return true;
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
  buttons: [
    {
      text: replaceLocale('저장'),
      listeners: {
        click: 'onApply',
      },
    },
    {
      text: replaceLocale('닫기'),
      ui: 'btnCls_other5',
      listeners: {
        click: function (btn) {
          btn.up('window').close();
        },
      },
    },
  ],
});
