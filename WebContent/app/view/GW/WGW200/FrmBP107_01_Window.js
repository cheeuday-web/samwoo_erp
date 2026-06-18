Ext.define('iPlusERP.view.GW.WGW200.FrmBP107_01_Window', {
  extend: 'Ext.window.Window',
  xtype: 'FrmBP107_01_Window',
  id: 'FrmBP107_01_Window',
  title: replaceLocale('파일등록'),
  width: 630,
  height: 500,
  layout: 'fit',
  controller: 'FrmBP107_01_Window_CT',
  dockedItems: [
    {
      xtype: 'commonToolbar3',
    },
  ],
  viewModel: {
    type: 'FrmBP107_01_Window',
  },

  bodyPadding: 10,

  items: [
    {
      xtype: 'form',
      id: 'formFrmBP107_01_Window',
      items: [
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'textfield',
              id: 'fieldValueFrmBP107_01_Window_01',
              itemId: 'fieldValueFrmBP107_01_Window_01',
              fieldLabel: replaceLocale('파일번호'),
              labelSeparator: '',
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
            {
              padding: '0 5 0 0',
            },
            {
              xtype: 'textfield',
              id: 'fieldValueFrmBP107_01_Window_02',
              itemId: 'fieldValueFrmBP107_01_Window_02',
              fieldLabel: 'Ver',
              fieldStyle: 'text-align:right',
              labelSeparator: '',
              labelWidth: 20,
              width: 60,
              value: 1,
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'textfield',
              id: 'fieldValueFrmBP107_01_Window_03',
              itemId: 'fieldValueFrmBP107_01_Window_03',
              fieldLabel: replaceLocale('등록자'),
              labelSeparator: '',
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
              listeners: {
                render: function () {
                  this.setValue(gBaseName);
                },
              },
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'textfield',
              id: 'fieldValueFrmBP107_01_Window_04',
              itemId: 'fieldValueFrmBP107_01_Window_04',
              fieldLabel: replaceLocale('등록부서'),
              labelSeparator: '',
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
              listeners: {
                render: function () {
                  this.setValue(gDeptName);
                },
              },
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'textfield',
              id: 'fieldValueFrmBP107_01_Window_05',
              itemId: 'COL_NAME_CODE',
              hidden: true,
            },
            {
              xtype: 'textfield',
              id: 'fieldValueFrmBP107_01_Window_08',
              itemId: 'COL_NAME',
              fieldLabel: replaceLocale('분류명'),
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelSeparator: '',
              fieldGubun: '118',
              allowBlank: false,
              editable: false,
              triggers: {
                search: {
                  cls: 'x-form-search-trigger',
                  handler: 'onOpenWindow',
                },
                clear: {
                  cls: 'x-form-clear-trigger',
                  hidden: true,
                  handler: 'onClearTriggerClick',
                },
              },
            },
            // {
            // 	xtype: 'combo',
            // 	id: 'fieldValueFrmBP107_01_Window_05',
            // 	fieldLabel: '분류명',
            // 	labelAlign: 'right',
            // 	labelSeparator: '',
            // 	labelWidth: 60,
            // 	width: 280,
            // 	bind: {
            // 		store: '{GetDocuStdCboSet}'
            // 	},
            // 	queryMode: 'local',
            // 	displayField: 'COL_NAME',
            // 	valueField: 'COL_SEQ',
            // 	allowBlank: false,
            // 	forceSelection: true,
            // 	enableKeyEvents: true,
            // 	editable: false
            // }
          ],
        },
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'textfield',
              id: 'fieldValueFrmBP107_01_Window_06',
              itemId: 'fieldValueFrmBP107_01_Window_06',
              fieldLabel: replaceLocale('파일명'),
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelSeparator: '',
              width: '100%',
              allowBlank: false,
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'textareafield',
              id: 'fieldValueFrmBP107_01_Window_07',
              itemId: 'fieldValueFrmBP107_01_Window_07',
              fieldLabel: replaceLocale('파일설명'),
              labelSeparator: '',
              width: '100%',
              height: 100,
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'datefield',
              id: 'fieldValueFrmBP107_01_Window_10',
              fieldLabel: '유효기간',
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelSeparator: '',
              minValue: new Date(),
              value: Ext.Date.getLastDateOfMonth(new Date()),
              allowBlank: false,
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          hidden: true,
          items: [
            {
              xtype: 'textfield',
              id: 'fieldValueFrmBP107_01_Window_09',
              fieldLabel: '권한설정',
              fieldStyle: 'background-color:#eee;',
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelSeparator: '',
              editable: false,
              // allowBlank: false,
              width: '100%',
              triggers: {
                search: {
                  cls: 'x-form-search-trigger',
                  handler: 'onSearch_Vd',
                },
              },
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'filefield',
              id: 'filefieldFrmBP107_01_Window_01',
              name: 'uploadFile',
              fieldLabel: replaceLocale('첨부파일'),
              afterLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelSeparator: '',
              width: '100%',
              allowBlank: false,
              emptyText: replaceLocale('첨부파일을 선택해주세요.'),
              buttonText: replaceLocale('파일선택'),
              listeners: {
                afterrender: 'uploadAfterrender',
                change: 'uploadChange',
              },
            },
          ],
        },
      ],
    },
  ],
});
