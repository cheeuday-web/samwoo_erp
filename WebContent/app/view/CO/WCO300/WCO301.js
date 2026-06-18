Ext.define('iPlusERP.view.CO.WCO300.WCO301', {
  extend: 'Ext.panel.Panel',
  xtype: 'WCO301',
  title: replaceLocale('사용자 관리'),

  controller: 'WCO301',
  viewModel: {
    type: 'WCO301',
  },

  layout: {
    type: 'hbox',
    align: 'stretch',
  },

  dockedItems: [
    {
      xtype: 'commonToolbar2',
    },
  ],

  items: [
    {
      xtype: 'grid',
      itemId: 'grid_User',
      stateId: 'WCO301_grid_User',
      flex: 2,
      bind: {
        store: '{gridStore_User}',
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
                  xtype: 'fieldcontainer',
                  layout: 'hbox',
                  defaults: {
                    margin: '0 5 0 0',
                  },
                  items: [
                    {
                      xtype: 'button',
                      text: replaceLocale('선택사항'),
                      iconAlign: 'right',
                      // iconCls: 'x-fa fa-caret-down',
                      ui: 'btnCls_other3',
                      menu: {
                        plain: true,
                        defaults: {
                          padding: '5 0 0 0',
                        },
                        items: [
                          {
                            xtype: 'combo',
                            itemId: 'cboPlant',
                            emptyText: replaceLocale('사업장'),
                            autoEl: {
                              'data-qtip': '사업장',
                            },
                            queryMode: 'local',
                            displayField: 'CODE_NAME',
                            valueField: 'CODE_ID',
                            bind: {
                              store: '{cboStore_Plant}',
                            },
                            editable: true,
                            // listeners: {
                            //   render: function (cbo) {
                            //     cbo.setValue(gPlantCode);
                            //   },
                            // },
                          },
                          {
                            xtype: 'toolbar',
                            padding: '5 0',
                            items: [
                              {
                                xtype: 'button',
                                itemId: 'btn_OptionApply',
                                ui: 'btnCls_other2',
                                text: replaceLocale('적용하기'),
                              },
                              '->',
                              {
                                xtype: 'button',
                                itemId: 'btn_OptionReset',
                                ui: 'btnCls_other3',
                                text: replaceLocale('초기화'),
                              },
                            ],
                          },
                        ],
                      },
                    },
                    {
                      xtype: 'tbspacer',
                      flex: 1,
                    },
                    {
                      xtype: 'textfield',
                      itemId: 'tf_Search',
                      fieldLabel: replaceLocale('통합검색'),
                      emptyText: '사용자ID, 사용자명으로 검색',
                      enableKeyEvents: true,
                      inputType: 'search',
                      flex: 2,
                      listeners: {
                        keyup: 'onKeyUp_Search',
                      },
                    },
                  ],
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
          text: replaceLocale('사진'),
          width: 80,
          align: 'center',
          dataIndex: 'BASE_NAME',
          renderer: function (value, meta, record) {
            var empNo = record.get('EMPLOYEE_NO').trim();

            if (record.get('IMAGE_FLAG') == '1') {
              value =
                '<img class="setUserImage" src="' +
                Ext.manifest.imageUrl +
                'userImage/' +
                empNo +
                '.jpg" width="60" height="60" onerror="this.src=\'resources/images/user.png\'" />';
            } else {
              value =
                '<img class="setUserImage" src="resources/images/user.png" width="60" height="60" />';
            }
            return value;
          },
        },
        {
          text: replaceLocale('부서'),
          flex: 1,
          align: 'center',
          dataIndex: 'DEPARTMENT_NAME',
          renderer: function (value, meta, record) {
            meta.tdStyle = 'vertical-align:middle;';
            return value;
          },
        },
        {
          text: replaceLocale('이름'),
          flex: 1,
          align: 'center',
          dataIndex: 'BASE_NAME',
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            meta.tdStyle = 'vertical-align:middle;';
            return value;
          },
        },
        {
          text: replaceLocale('직위'),
          flex: 1,
          align: 'center',
          dataIndex: 'LEVEL_NAME',
          renderer: function (value, meta, record) {
            meta.tdStyle = 'vertical-align:middle;';
            return value;
          },
        },
        {
          text: replaceLocale('권한그룹'),
          dataIndex: 'AUTH_GROUP_NAME',
          flex: 1,
          renderer: function (value, meta, record) {
            meta.tdStyle = 'vertical-align:middle;';
            return value;
          },
        },
        {
          text: replaceLocale('사용여부'),
          align: 'center',
          dataIndex: 'USE_YN_NAME',
          width: 80,
          renderer: function (value, meta, record) {
            if (record.get('USE_YN') == 'Y') {
              meta.tdStyle =
                'background-color:#03CF5D;border:1px solid #03CF5D;color:#fff;vertical-align:middle;';
            } else {
              if (value == '잠금') {
                meta.tdAttr =
                  'data-qtip="잠금이란?<br>사용자가 로그인 시도 5회 실패로 인해 잠금처리 됬을 경우<br>비밀번호 초기화를 통해 로그인 가능"';
                meta.tdStyle =
                  'background-color:red;color:#fff;vertical-align:middle;';
              } else {
                meta.tdStyle =
                  'background-color:grey;color:#fff;vertical-align:middle;';
              }
            }
            return value;
          },
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('마지막로그인 일시'),
          dataIndex: 'LAST_LOGIN_TIME',
          width: 125,
          format: 'Y/m/d H:i',
          renderer: function (value, meta, record) {
            meta.tdStyle = 'vertical-align:middle;';
            return Ext.Date.format(value, 'Y/m/d H:i');
          },
        },
      ],
    },
    {
      xtype: 'tabpanel',
      flex: 1,
      items: [
        {
          xtype: 'form',
          title: replaceLocale('사용자 정보'),
          layout: {
            type: 'vbox',
            align: 'stretch',
          },
          bodyPadding: 5,
          items: [
            {
              xtype: 'fieldset',
              title: replaceLocale('기본정보'),
              items: [
                {
                  xtype: 'combo',
                  name: 'MOL_CLS',
                  fieldLabel: replaceLocale('구분'),
                  afterLabelTextTpl: [
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                  ],
                  labelSeparator: '',
                  queryMode: 'local',
                  displayField: 'CODE_NAME',
                  valueField: 'CODE_ID',
                  bind: {
                    store: '{cboStore_MolCls2}',
                  },
                  hidden: true,
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                  allowBlank: false,
                  editable: false,
                  value: 'PU',
                },
                {
                  xtype: 'textfield',
                  name: 'USR_ID',
                  fieldLabel: replaceLocale('사용자아이디'),
                  afterLabelTextTpl: [
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                  ],
                  labelSeparator: '',
                  allowBlank: false,
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'textfield',
                  name: 'USR_NM',
                  fieldLabel: replaceLocale('사용자명'),
                  labelSeparator: '',
                  afterLabelTextTpl: [
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                  ],
                  allowBlank: false,
                },
                {
                  xtype: 'textfield',
                  name: 'USR_EN_NM',
                  fieldLabel: replaceLocale('사용자영문명'),
                  labelSeparator: '',
                },
                {
                  xtype: 'textfield',
                  name: 'USR_PW',
                  fieldLabel: replaceLocale('비밀번호'),
                  labelSeparator: '',
                  inputType: 'password',
                  afterLabelTextTpl: [
                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
                  ],
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'checkboxfield',
                  name: 'USE_FLAG',
                  fieldLabel: replaceLocale('사용여부'),
                  labelSeparator: '',
                },
                {
                  xtype: 'checkboxfield',
                  name: 'INIT_LINK_CODE',
                  fieldLabel: replaceLocale('비밀번호초기화'),
                  labelSeparator: '',
                },
              ],
            },
            {
              xtype: 'fieldset',
              title: replaceLocale('부가정보'),
              flex: 1,
              items: [
                {
                  xtype: 'textfield',
                  name: 'COST_NM',
                  fieldLabel: replaceLocale('코스트센터'),
                  labelSeparator: '',
                  hidden: true,
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'textfield',
                  name: 'DEPARTMENT_NAME',
                  fieldLabel: replaceLocale('부서'),
                  labelSeparator: '',
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'textfield',
                  name: 'LEVEL_NAME',
                  fieldLabel: replaceLocale('직위'),
                  labelSeparator: '',
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                },
                {
                  xtype: 'fieldcontainer',
                  layout: 'hbox',
                  items: [
                    {
                      xtype: 'textfield',
                      name: 'EMAIL',
                      fieldLabel: replaceLocale('이메일'),
                      labelSeparator: '',
                      margin: '0 5 0 0',
                      vtype: 'email',
                    },
                    {
                      xtype: 'checkboxfield',
                      name: 'DELIVERY_MAIL_FLAG',
                      hidden: true,
                      boxLabel: replaceLocale('수신여부(납품)'),
                      labelSeparator: '',
                    },
                  ],
                },
                {
                  xtype: 'textfield',
                  name: 'PHONE_NO',
                  fieldLabel: replaceLocale('전화번호'),
                  labelSeparator: '',
                },
                {
                  xtype: 'textfield',
                  name: 'MOBILE_NO',
                  fieldLabel: replaceLocale('휴대폰번호'),
                  labelSeparator: '',
                },
                {
                  xtype: 'textfield',
                  name: 'FAX_NO',
                  fieldLabel: replaceLocale('팩스번호'),
                  labelSeparator: '',
                },
              ],
            },
          ],
        },
        {
          xtype: 'grid',
          itemId: 'grid_Group',
          title: replaceLocale('사용자 그룹'),
          bind: {
            store: '{gridStore_Group}',
          },
          columns: [
            {
              xtype: 'checkcolumn',
              text: replaceLocale('선택'),
              dataIndex: 'APPLY_FLAG',
              listeners: {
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
                checkchange: 'onCheckChange_ApplyFlag2',
              },
            },
            {
              text: replaceLocale('구매운영조직'),
              flex: 1,
              dataIndex: 'EKORG_NM',
            },
          ],
        },
      ],
    },
  ],
});
