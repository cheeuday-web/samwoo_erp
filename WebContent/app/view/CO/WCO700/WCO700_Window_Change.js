Ext.define('iPlusERP.view.CO.WCO700.WCO700_Window_Change', {
  extend: 'Ext.window.Window',
  xtype: 'WCO700_Window_Change',
  title: replaceLocale('파일버전갱신'),

  controller: 'WCO700_Window_Change',

  viewModel: {
    type: 'WCO700_Window_New_ST',
  },

  width: 630,
  height: 500,

  layout: {
    type: 'vbox',
    align: 'stretch',
  },

  dockedItems: [
    {
      xtype: 'commonToolbar3',
    },
  ],

  bodyPadding: 10,

  items: [
    {
      xtype: 'fieldset',
      title: replaceLocale('기본정보'),
      collapsible: true,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'fieldcontainer',
          fieldLabel: 'Label',
          hideLabel: true,
          layout: 'hbox',
          defaults: {
            margin: '0 10 0 0',
          },
          items: [
            {
              xtype: 'textfield',
              itemId: 'tfParentCode',
              fieldLabel: replaceLocale('품목코드'),
              readOnly: true,
              allowBlank: false,
              readOnlyCls: 'fieldReadOnlyCls',
            },
            {
              xtype: 'textfield',
              itemId: 'tfParentMaterialFlag',
              fieldLabel: replaceLocale('품목계정'),
              readOnly: true,
              allowBlank: false,
              readOnlyCls: 'fieldReadOnlyCls',
            },
          ],
        },
        {
          xtype: 'fieldcontainer',

          fieldLabel: 'Label',
          hideLabel: true,
          layout: 'hbox',
          defaults: {
            margin: '0 10 0 0',
          },
          items: [
            {
              xtype: 'textfield',
              itemId: 'tfParentName',
              fieldLabel: replaceLocale('품목명'),
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
            {
              xtype: 'textfield',
              itemId: 'tfParentSpec',
              fieldLabel: replaceLocale('규격'),
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
          ],
        },
      ],
    },
    {
      xtype: 'fieldset',
      title: replaceLocale('구성품정보'),
      collapsible: true,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'fieldcontainer',
          fieldLabel: 'Label',
          hideLabel: true,
          layout: 'hbox',
          defaults: {
            margin: '0 10 0 0',
          },
          items: [
            {
              xtype: 'textfield',
              name: 'CHILD_CODE',
              itemId: 'tfChildCode',
              fieldLabel: replaceLocale('품목코드'),
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
            {
              xtype: 'textfield',
              itemId: 'tfChildMaterialFlag',
              fieldLabel: replaceLocale('품목계정'),
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
          ],
        },
        {
          xtype: 'fieldcontainer',
          fieldLabel: 'Label',
          hideLabel: true,
          layout: 'hbox',
          defaults: {
            margin: '0 10 0 0',
          },
          items: [
            {
              xtype: 'textfield',
              itemId: 'tfChildName',
              fieldLabel: replaceLocale('품목명'),
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
            {
              xtype: 'textfield',
              itemId: 'tfChildSpec',
              fieldLabel: replaceLocale('규격'),
              readOnly: true,
              readOnlyCls: 'fieldReadOnlyCls',
            },
          ],
        },
      ],
    },
    {
      xtype: 'form',
      itemId: 'form_Main',
      title: replaceLocale('파일버전갱신'),
      items: [
        {
          xtype: 'fieldset',
          style: 'border:2px solid ' + gPointColor2,
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          collapsible: false,
          items: [
            {
              xtype: 'fieldcontainer',
              flex: 1,
              fieldLabel: 'Label',
              hideLabel: true,
              layout: 'hbox',
              defaults: {
                margin: '5 10 0 0',
              },
              items: [
                {
                  xtype: 'combobox',
                  fieldLabel: replaceLocale('파일구분'),
                  itemId: 'cbFileGbn',
                  bind: {
                    store: '{cboStore_03}',
                  },
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  value: '0',
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              layout: 'hbox',
              items: [
                {
                  xtype: 'textfield',
                  itemId: 'tfDocuCode',
                  fieldLabel: replaceLocale('문서번호'),
                  labelSeparator: '',
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  padding: '0 5 0 0',
                },
                {
                  xtype: 'textfield',
                  itemId: 'tfDocuVer',
                  fieldLabel: replaceLocale('Ver'),
                  fieldStyle: 'text-align:right;color:red;',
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
              flex: 1,
              fieldLabel: 'Label',
              hideLabel: true,
              layout: 'hbox',
              defaults: {
                margin: '0 10 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  itemId: 'tfDocuName',
                  flex: 1,
                  fieldLabel: replaceLocale('파일명'),
                  afterLabelTextTpl: [
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                  ],
                  labelSeparator: '',

                  allowBlank: false,
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              fieldLabel: 'Label',
              hideLabel: true,
              layout: 'hbox',
              defaults: {
                margin: '0 10 0 0',
              },
              items: [
                {
                  xtype: 'filefield',
                  id: 'tfUploadFile',
                  itemId: 'tfUploadFile',
                  name: 'uploadFile',
                  fieldLabel: replaceLocale('첨부파일'),
                  afterLabelTextTpl: [
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                  ],
                  labelSeparator: '',
                  flex: 1,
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
            {
              xtype: 'fieldcontainer',
              flex: 1,
              fieldLabel: 'Label',
              hideLabel: true,
              layout: 'hbox',
              defaults: {
                margin: '0 10 0 0',
              },
              items: [
                {
                  xtype: 'combobox',
                  itemId: 'cboCataGbn',
                  fieldLabel: replaceLocale('용도'),
                  afterLabelTextTpl: [
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                  ],
                  bind: {
                    store: '{cboStore_CataGbn}',
                  },
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  value: '0',
                  allowBlank: false,
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              fieldLabel: 'Label',
              hideLabel: true,
              layout: 'hbox',
              defaults: {
                margin: '0 10 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  itemId: 'tfBigo',
                  fieldLabel: replaceLocale('비고'),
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
          ],
        },

        //				{
        //					xtype: 'fieldcontainer',
        //					layout: 'hbox',
        //					items: [
        //						{
        //							xtype: 'textfield',
        //							id: 'fieldValueFrmBP107_01_Window_04',
        //							itemId: 'fieldValueFrmBP107_01_Window_04',
        //							fieldLabel: replaceLocale('등록부서'),
        //							labelSeparator: '',
        //							readOnly: true,
        //							readOnlyCls: 'fieldReadOnlyCls',
        //							listeners: {
        //								render: function () {
        //									this.setValue(gDeptName);
        //								}
        //							}
        //						}
        //					]
        //				},
        //				{
        //					xtype: 'fieldcontainer',
        //					layout: 'hbox',
        //					items: [
        //
        //						{
        //							xtype: 'textfield',
        //							id: 'fieldValueFrmBP107_01_Window_05',
        //							itemId: 'COL_NAME_CODE',
        //							hidden: true
        //						},
        //						{
        //							xtype: 'textfield',
        //							id: 'fieldValueFrmBP107_01_Window_08',
        //							itemId: 'COL_NAME',
        //							fieldLabel: replaceLocale('분류명'),
        //							afterLabelTextTpl: [
        //								'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
        //							],
        //							labelSeparator: '',
        //							fieldGubun: '118',
        //							editable: false,
        ////							triggers: {
        ////								search: {
        ////									cls: 'x-form-search-trigger',
        ////									handler: 'onOpenWindow'
        ////								},
        ////								clear: {
        ////									cls: 'x-form-clear-trigger',
        ////									hidden: true,
        ////									handler: 'onClearTriggerClick'
        ////								}
        ////							}
        //						},
        //					]
        //				},
        //				{
        //					xtype: 'fieldcontainer',
        //					layout: 'hbox',
        //					items: [
        //						{
        //							xtype: 'textfield',
        //							id: 'fieldValueFrmBP107_01_Window_06',
        //							itemId: 'fieldValueFrmBP107_01_Window_06',
        //							fieldLabel: replaceLocale('파일명'),
        //							afterLabelTextTpl: [
        //								'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
        //							],
        //							labelSeparator: '',
        //							width: '100%',
        //							allowBlank: false
        //						}
        //					]
        //				},
        //				{
        //					xtype: 'fieldcontainer',
        //					layout: 'hbox',
        //					items: [
        //						{
        //							xtype: 'filefield',
        //							id: 'filefieldFrmBP107_01_Window_01',
        //							name: 'uploadFile',
        //							fieldLabel: replaceLocale('첨부파일'),
        //							afterLabelTextTpl: [
        //								'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
        //							],
        //							labelSeparator: '',
        //							width: '100%',
        //							allowBlank: false,
        //							emptyText: replaceLocale('첨부파일을 선택해주세요.'),
        //							buttonText: replaceLocale('파일선택'),
        ////							listeners: {
        ////								afterrender: 'uploadAfterrender',
        ////								change: 'uploadChange'
        ////							}
        //						}
        //					]
        //				}
      ],
    },
  ],
});
