Ext.define('iPlusERP.view.GW.WGW200.FrmBP118_01_Window', {
  extend: 'Ext.window.Window',
  xtype: 'FrmBP118_01_Window',
  title: '업무절차서 신규 등록',
  width: 630,
  height: 520,
  layout: 'fit',
  modal: true,
  resizable: false,
  monitorResize: true,
  scrollable: true,
  controller: 'FrmBP118_01_Window_CT',
  dockedItems: [
    {
      xtype: 'commonToolbar3',
    },
  ],
  viewModel: {
    type: 'FrmBP118_01_Window_ST',
  },
  items: [
    {
      xtype: 'form',
      padding: 10,
      items: [
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'textfield',
              itemId: 'DOCU_CODE',
              fieldLabel: '문서번호',
              fieldCls: 'textfieldCls',
              labelSeparator: '',
              labelAlign: 'right',
              labelWidth: 60,
              width: 220,
              hidden: true,
              readOnly: true,
            },
            {
              padding: '0 5 0 0',
            },
            {
              xtype: 'textfield',
              itemId: 'VERSION',
              fieldLabel: 'Ver',
              labelAlign: 'right',
              labelSeparator: '',
              labelWidth: 55,
              width: 105,
              value: 0,
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'textfield',
              itemId: 'BASE_NAME',
              fieldLabel: '등록자',
              labelAlign: 'right',
              labelSeparator: '',
              labelWidth: 60,
              width: 220,
              margin: '0 25 0 0',
              readOnly: true,
              listeners: {
                afterrender: function () {
                  this.setValue(gBaseName);
                },
              },
            },
            {
              xtype: 'textfield',
              itemId: 'DEPARTMENT_NAME',
              fieldLabel: '등록부서',
              labelAlign: 'right',
              labelSeparator: '',
              labelWidth: 60,
              width: 220,
              readOnly: true,
              listeners: {
                afterrender: function () {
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
              itemId: 'CHARGE_CODE',
              hidden: true,
            },
            {
              xtype: 'textfield',
              itemId: 'CHARGE_NAME',
              fieldLabel: '담당자',
              beforeLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelAlign: 'right',
              labelSeparator: '',
              labelWidth: 60,
              width: 220,
              margin: '0 25 0 0',
              allowBlank: false,
              editable: false,
              triggers: {
                search: {
                  cls: 'x-form-search-trigger',
                  handler: 'onOpenWindow',
                },
              },
            },
            {
              xtype: 'textfield',
              itemId: 'CHARGE_DEPT_NAME',
              beforeLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              fieldLabel: '담당부문',
              labelAlign: 'right',
              labelSeparator: '',
              labelWidth: 60,
              width: 220,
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
              itemId: 'COL_SEQ',
              hidden: true,
            },
            {
              xtype: 'textfield',
              itemId: 'COL_NAME',
              fieldLabel: '분류명',
              labelAlign: 'right',
              labelSeparator: ' ',
              labelWidth: 60,
              width: 220,
              fieldGubun: '119',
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
            // 	itemId: 'COL_SEQ',
            // 	fieldLabel: '분류명',
            //     beforeLabelTextTpl: [
            //         '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
            //     ],
            // 	labelAlign: 'right',
            // 	labelSeparator: '',
            // 	labelWidth: 60,
            // 	width: 220,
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
              itemId: 'DOCU_NO',
              fieldLabel: '문서번호',
              beforeLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelAlign: 'right',
              labelSeparator: '',
              labelWidth: 60,
              width: 220,
              maxLength: 20,
              margin: '0 25 0 0',
              allowBlank: false,
            },
            {
              xtype: 'textfield',
              itemId: 'DOCU_NAME',
              fieldLabel: '문서명',
              beforeLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelAlign: 'right',
              labelSeparator: '',
              labelWidth: 60,
              flex: 1,
              allowBlank: false,
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'datefield',
              itemId: 'CREATE_DATE',
              fieldLabel: '제정일자',
              beforeLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelAlign: 'right',
              labelSeparator: '',
              format: 'Y-m-d',
              invalidText: '올바른 날짜 형식이 아닙니다.',
              labelWidth: 60,
              width: 220,
              margin: '0 25 0 0',
              editable: false,
              allowBlank: false,
            },
            {
              xtype: 'datefield',
              itemId: 'RE_CREATE_DATE',
              fieldLabel: '개정일자',
              beforeLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelAlign: 'right',
              labelSeparator: '',
              format: 'Y-m-d',
              invalidText: '올바른 날짜 형식이 아닙니다.',
              labelWidth: 60,
              width: 220,
              editable: false,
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
              itemId: 'DOCU_DESC',
              fieldLabel: '문서설명',
              labelAlign: 'right',
              labelSeparator: '',
              labelWidth: 60,
              flex: 1,
              height: 100,
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          layout: 'hbox',
          items: [
            {
              xtype: 'filefield',
              itemId: 'FILE_NAME',
              name: 'uploadFile',
              fieldLabel: '첨부파일',
              beforeLabelTextTpl: [
                '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
              ],
              labelAlign: 'right',
              labelSeparator: '',
              labelWidth: 60,
              flex: 1,
              allowBlank: false,
              emptyText: '첨부파일을 선택해주세요.',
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
