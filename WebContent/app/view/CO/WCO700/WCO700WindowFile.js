Ext.define('iPlusERP.view.CO.WCO700.WCO700WindowFile', {
  extend: 'Ext.window.Window',
  xtype: 'WCO700WindowFile',
  title: replaceLocale('신규 등록'),
  width: 630,
  layout: {
    type: 'vbox',
    align: 'stretch',
  },
  controller: 'WCO700WindowFile',
  viewModel: {
    type: 'WCO700WindowFile',
  },

  dockedItems: [
    {
      xtype: 'commonToolbar3',
    },
  ],

  bodyPadding: 5,

  items: [
    {
      xtype: 'form',
      itemId: 'formMain',
      flex: 1,
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      items: [
        {
          xtype: 'fieldset',
          title: replaceLocale('제품정보'),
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
                  name: 'MATERIAL_CODE',
                  fieldLabel: replaceLocale('품목코드'),
                  readOnly: true,
                  allowBlank: false,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'textfield',
                  name: 'MATERIAL_FLAG',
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
                  name: 'MATERIAL_NAME',
                  fieldLabel: replaceLocale('품목명'),
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'textfield',
                  name: 'MATERIAL_SPEC',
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
                  fieldLabel: replaceLocale('품목코드'),
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'textfield',
                  name: 'CHILD_MATERIAL_FLAG_NAME',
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
                  name: 'CHILD_NAME',
                  fieldLabel: replaceLocale('품목명'),
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'textfield',
                  name: 'CHILD_SPEC',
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
          itemId: 'fieldsetDocu',
          title: replaceLocale('신규등록'),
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
              layout: 'hbox',
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'combobox',
                  fieldLabel: '파일구분',
                  name: 'FILE_GBN_CODE',
                  bind: {
                    store: '{cboStore_03}',
                  },
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  value: '0',
                  readOnlyCls: 'fieldReadOnlyCls',
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: 'hbox',
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  name: 'FILE_CODE',
                  fieldLabel: replaceLocale('파일번호'),
                  labelSeparator: '',
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'textfield',
                  name: 'DOCU_VERSION',
                  fieldLabel: replaceLocale('Ver'),
                  fieldStyle: 'text-align:right',
                  labelSeparator: '',
                  labelWidth: 20,
                  width: 60,
                  value: 0,
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                // {
                //   xtype: 'checkbox',
                //   name: 'NO_FILE_FLAG',
                //   boxLabel: replaceLocale('파일없이 등록'),
                //   listeners: {
                //     change: 'onNoFileFlagChange',
                //   },
                // },
                {
                  xtype: 'textfield',
                  name: 'DOCU_CODE',
                  hidden: true,
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: 'hbox',
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  name: 'DOCU_NAME',
                  flex: 1,
                  fieldLabel: replaceLocale('파일명'),
                  afterLabelTextTpl: [
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                  ],
                  allowBlank: false,
                  readOnlyCls: 'fieldReadOnlyCls',
                  validator: function (value) {
                    // Regular expression to check for special characters
                    var regex = /[!@$%^&*/,?":{}|<>]/g;
                    if (regex.test(value)) {
                      return replaceLocale(
                        '허용되지 않는 특수문자가 포함되어 있습니다.'
                      );
                    }
                    return true;
                  },
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: 'hbox',
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  name: 'DOCU_FILE',
                  fieldLabel: replaceLocale('첨부파일'),
                  flex: 1,
                  editable: false,
                  allowBlank: false,
                  fieldStyle: 'background-color:#eee;',
                  triggers: {
                    search: {
                      cls: 'x-form-search-trigger',
                      handler: 'onUpload_File',
                    },
                  },
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: 'hbox',
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'combobox',
                  name: 'CATA_GBN_CODE',
                  fieldLabel: '용도',
                  bind: {
                    store: '{cboStore_CataGbn}',
                  },
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  allowBlank: false,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: 'hbox',
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  name: 'BIGO',
                  fieldLabel: replaceLocale('비고'),
                  flex: 1,
                },
              ],
            },
            {
              xtype: 'fieldcontainer',
              flex: 1,
              layout: 'hbox',
              defaults: {
                margin: '0 5 0 0',
              },
              items: [
                {
                  xtype: 'textfield',
                  name: 'BASE_NAME',
                  fieldLabel: replaceLocale('등록자'),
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
      ],
    },
    {
      xtype: 'form',
      itemId: 'formFile',
      hidden: true,
      items: [
        {
          xtype: 'filefield',
          name: 'uploadFile',
          buttonText: replaceLocale('파일선택'),
          width: 70,
          buttonOnly: true,
          hideLabel: true,
          hidden: true,
          listeners: {
            change: 'uploadChange',
          },
        },
      ],
    },
  ],
});
