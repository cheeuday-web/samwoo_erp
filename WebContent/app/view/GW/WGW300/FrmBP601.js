Ext.define('iPlusERP.view.GW.WGW300.FrmBP601', {
  extend: 'Ext.Panel',
  xtype: 'FrmBP601',
  title: replaceLocale('게시판 생성'),

  controller: 'FrmBP601',

  viewModel: {
    type: 'FrmBP601',
    data: {
      MODULE_ID: 'W0000',
      FORM_ID: 'FrmBP601',
    },
  },

  layout: {
    type: 'hbox',
    align: 'stretch',
  },

  dockedItems: [
    {
      xtype: 'commonToolbar4',
      listeners: {
        boxready: 'onBoxReady_ToolBar',
      },
    },
  ],

  items: [
    {
      xtype: 'grid',
      itemId: 'grid_Issue',
      flex: 1.5,
      bind: {
        store: '{gridStore_Issue}',
      },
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
                  xtype: 'combo',
                  itemId: 'cbo_Gubun',
                  fieldLabel: replaceLocale('구분'),
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  bind: {
                    store: '{cboStore_Status}',
                  },
                  editable: false,
                  value: '00',
                  listeners: {
                    select: 'onView',
                  },
                },
                {
                  xtype: 'textfield',
                  itemId: 'searchField',
                  fieldLabel: replaceLocale('통합검색'),
                  emptyText: replaceLocale('게시판명, 등록자 검색'),
                  inputType: 'search',
                  checkChangeBuffer: 300,
                  width: 300,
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
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          text: replaceLocale('관리번호'),
          width: 120,
          align: 'center',
          dataIndex: 'ISSUE_NO',
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          text: replaceLocale('상태'),
          width: 50,
          align: 'center',
          dataIndex: 'STATUS_FLAG',
          renderer: function (value, meta, record) {
            if (value == '001') {
              meta.tdStyle = 'background-color:#00A0E9;color:#fff;';
              value = replaceLocale('진행');
            } else if (value == '002') {
              meta.tdStyle = 'background-color:#03CF5D;color:#fff;';
              value = replaceLocale('완료');
            } else if (value == '003') {
              meta.tdStyle = 'background-color:#c7c7c7;color:#fff;';
              value = replaceLocale('보류');
            }
            return value;
          },
        },
        {
          text: replaceLocale('게시판명'),
          flex: 1,
          dataIndex: 'ISSUE_TITLE',
        },
        {
          text: replaceLocale('관리자(정)'),
          align: 'center',
          dataIndex: 'MANAGER_NAME1',
        },
        {
          text: replaceLocale('관리자(부)1'),
          align: 'center',
          dataIndex: 'MANAGER_NAME2',
        },
        {
          text: replaceLocale('관리자(부)2'),
          align: 'center',
          dataIndex: 'MANAGER_NAME3',
        },
        {
          text: replaceLocale('참여그룹'),
          width: 150,
          dataIndex: 'AUTH_GROUP_NAME',
        },
      ],
    },
    {
      layout: { type: 'vbox', align: 'center', pack: 'center' },
      style: 'border-right:1px solid #eee;',
      bodyPadding: '200 5',
      items: [
        {
          xtype: 'component',
          html: '<i class="fa fa-angle-double-right fa-3x" aria-hidden="true"></i>',
          cls: 'cpArrowCls',
        },
      ],
    },
    {
      xtype: 'tabpanel',
      flex: 1,
      items: [
        {
          xtype: 'form',
          title: replaceLocale('게시판 정보'),
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          bodyPadding: 5,
          items: [
            {
              xtype: 'fieldset',
              title: replaceLocale('기본정보'),
              flex: 1,
              items: [
                {
                  xtype: 'fieldcontainer',
                  layout: 'hbox',
                  items: [
                    {
                      xtype: 'textfield',
                      name: 'ISSUE_NO',
                      fieldLabel: replaceLocale('관리번호'),
                      afterLabelTextTpl: [
                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                      ],
                      margin: '0 30 0 0',
                      flex: 1,
                      labelSeparator: '',
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                    },
                    {
                      xtype: 'combo',
                      name: 'STATUS_FLAG',
                      fieldLabel: replaceLocale('구분'),
                      labelSeparator: '',
                      queryMode: 'local',
                      displayField: 'CODE_NAME',
                      valueField: 'CODE_ID',
                      bind: {
                        store: '{cboStore_Status2}',
                      },
                      flex: 1,
                      value: '01',
                    },
                  ],
                },
                {
                  xtype: 'fieldcontainer',
                  layout: 'hbox',
                  items: [
                    {
                      xtype: 'textfield',
                      name: 'ISSUE_TITLE',
                      fieldLabel: replaceLocale('게시판명'),
                      labelSeparator: '',
                      flex: 1,
                      afterLabelTextTpl: [
                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                      ],
                      allowBlank: false,
                    },
                  ],
                },
                {
                  xtype: 'fieldcontainer',
                  layout: 'hbox',
                  items: [
                    {
                      xtype: 'textfield',
                      name: 'MANAGER_NAME1',
                      fieldLabel: replaceLocale('관리자(정)'),
                      labelSeparator: '',
                      flex: 1,
                      margin: '0 30 0 0',
                      afterLabelTextTpl: [
                        '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                      ],
                      fieldStyle: 'background-color:#eee;',
                      editable: false,
                      allowBlank: false,
                      enableKeyEvents: true,
                      triggers: {
                        search: {
                          cls: 'x-form-search-trigger',
                          handler: 'onSearch_User',
                        },
                        clear: {
                          cls: 'x-form-clear-trigger',
                          handler: 'onClear_User',
                        },
                      },
                      listeners: {
                        keyup: 'onKeyUp_User',
                        // change: function (field) {
                        // 	field.up('form').getForm().findField(field.name + '_CODE').setValue('');
                        // }
                      },
                    },
                    {
                      xtype: 'textfield',
                      name: 'MANAGER_NAME1_CODE',
                      hidden: true,
                    },
                    {
                      flex: 1,
                    },
                  ],
                },
                {
                  xtype: 'fieldcontainer',
                  layout: 'hbox',
                  items: [
                    {
                      xtype: 'textfield',
                      name: 'MANAGER_NAME2',
                      fieldLabel: replaceLocale('관리자(부)1'),
                      labelSeparator: '',
                      margin: '0 30 0 0',
                      flex: 1,
                      fieldStyle: 'background-color:#eee;',
                      editable: false,
                      enableKeyEvents: true,
                      triggers: {
                        search: {
                          cls: 'x-form-search-trigger',
                          handler: 'onSearch_User',
                        },
                        clear: {
                          cls: 'x-form-clear-trigger',
                          handler: 'onClear_User',
                        },
                      },
                      listeners: {
                        keyup: 'onKeyUp_User',
                        // change: function (field	) {
                        // 	field.up('form').getForm().findField(field.name + '_CODE').setValue('');
                        // }
                      },
                    },
                    {
                      xtype: 'textfield',
                      name: 'MANAGER_NAME2_CODE',
                      hidden: true,
                    },
                    {
                      xtype: 'textfield',
                      name: 'MANAGER_NAME3',
                      fieldLabel: replaceLocale('관리자(부)2'),
                      labelSeparator: '',
                      flex: 1,
                      fieldStyle: 'background-color:#eee;',
                      editable: false,
                      enableKeyEvents: true,
                      triggers: {
                        search: {
                          cls: 'x-form-search-trigger',
                          handler: 'onSearch_User',
                        },
                        clear: {
                          cls: 'x-form-clear-trigger',
                          handler: 'onClear_User',
                        },
                      },
                      listeners: {
                        keyup: 'onKeyUp_User',
                        // change: function (field) {
                        // 	field.up('form').getForm().findField(field.name + '_CODE').setValue('');
                        // }
                      },
                    },
                    {
                      xtype: 'textfield',
                      name: 'MANAGER_NAME3_CODE',
                      hidden: true,
                    },
                  ],
                },
                {
                  xtype: 'textareafield',
                  name: 'BIGO',
                  fieldLabel: replaceLocale('설명'),
                  width: '100%',
                  labelSeparator: '',
                },
                {
                  xtype: 'fieldcontainer',
                  layout: 'hbox',
                  items: [
                    {
                      xtype: 'textfield',
                      name: 'REG_MAN_NAME',
                      fieldLabel: replaceLocale('등록자'),
                      labelSeparator: '',
                      margin: '0 30 0 0',
                      flex: 1,
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                    },
                    {
                      xtype: 'datefield',
                      name: 'OPTIME',
                      fieldLabel: replaceLocale('등록일시'),
                      labelSeparator: '',
                      flex: 1,
                      format: 'Y/m/d H:i',
                      readOnly: true,
                      readOnlyCls: 'fieldReadOnlyCls',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          xtype: 'grid',
          itemId: 'grid_User',
          title: replaceLocale('참여인원'),
          bind: {
            store: '{gridStore_User}',
          },
          tbar: [
            {
              xtype: 'button',
              itemId: 'btn_AddUsers',
              text: replaceLocale('사용자 추가'),
              ui: 'default-small',
              iconCls: 'x-fas fa-plus',
              handler: 'onBtn_AddUser',
            },
          ],
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              text: replaceLocale('참여자'),
              flex: 1,
              dataIndex: 'USER_NAME',
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('삭제'),
              align: 'center',
              items: [
                {
                  iconCls: 'x-fas fa-minus-square',
                  handler: 'onUserRemove',
                },
              ],
            },
          ],
        },
        {
          xtype: 'grid',
          itemId: 'grid_Group',
          title: replaceLocale('참여그룹'),
          bind: {
            store: '{gridStore_Group}',
          },
          hidden: true,
          columns: [
            {
              xtype: 'checkcolumn',
              text: replaceLocale('선택'),
              dataIndex: 'APPLY_FLAG',
              listeners: {
                beforecheckchange: 'onBeforeCheckChange_ApplyFlag',
                checkchange: 'onCheckChange_ApplyFlag',
              },
            },
            {
              text: replaceLocale('그룹명'),
              flex: 1,
              dataIndex: 'GROUP_NAME',
            },
          ],
        },
        {
          xtype: 'grid',
          itemId: 'grid_Org',
          title: replaceLocale('구매운영조직'),
          bind: {
            store: '{gridStore_Org}',
          },
          hidden: true,
          columns: [
            {
              xtype: 'checkcolumn',
              text: replaceLocale('선택'),
              dataIndex: 'APPLY_FLAG',
              listeners: {
                beforecheckchange: 'onBeforeCheckChange_ApplyFlag',
                checkchange: 'onCheckChange_ApplyFlag2',
              },
            },
            {
              text: replaceLocale('구매운영조직'),
              flex: 1,
              dataIndex: 'ORG_NM',
            },
          ],
        },
      ],
    },
  ],
});
