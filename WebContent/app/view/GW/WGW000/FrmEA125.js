Ext.define('iPlusERP.view.WGW001.FrmEA125', {
  extend: 'Ext.panel.Panel',
  xtype: 'FrmEA125',

  controller: 'FrmEA125',
  viewModel: {
    type: 'FrmEA125',
  },

  dockedItems: [
    {
      xtype: 'commonToolbar2',
    },
  ],
  layout: {
    type: 'hbox',
    align: 'stretch',
  },
  items: [
    {
      xtype: 'grid',
      itemId: 'gridFrmEA125_01',
      stateId: 'FrmEA125_gridFrmEA125_01',
      flex: 2,
      bind: {
        store: '{storeFrmEA125_01}',
      },
      // features: [{
      // 	ftype: 'grouping',
      // 	collapsible: true,
      // 	startCollapsed: false,
      // 	// showSummaryRow: true,
      // 	groupHeaderTpl: '<font style="font-weight:bold;color:#000;">{name}</font> ({children.length})',
      // 	expandTip: replaceLocale('열기. CTRL + 클릭시 다른 모든 항목 닫힘'),
      // 	collapseTip: replaceLocale('닫기. CTRL + 클릭시 다른 모든 항목 닫힘')
      // }],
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
                  xtype: 'fieldcontainer',
                  layout: 'hbox',
                  defaults: {
                    flex: 1,
                    margin: '0 5 0 0',
                  },
                  items: [
                    {
                      xtype: 'button',
                      itemId: 'btn_SearchDate01',
                      dfLink: 'df_Search01',
                      text: replaceLocale('설정일'),
                      iconAlign: 'right',
                      // iconCls: 'x-fa fa-caret-down',
                      ui: 'btnCls_other3',
                      ytype: true,
                      menu: {
                        plain: true,
                        items: [
                          {
                            text: replaceLocale('기본'),
                            gubun: '00',
                            handler: 'onBtn_Menu_Click',
                          },
                          {
                            text: replaceLocale('1일'),
                            gubun: '01',
                            handler: 'onBtn_Menu_Click',
                          },
                          {
                            text: replaceLocale('1주'),
                            gubun: '02',
                            handler: 'onBtn_Menu_Click',
                          },
                          {
                            text: replaceLocale('1개월'),
                            gubun: '03',
                            handler: 'onBtn_Menu_Click',
                          },
                          {
                            text: replaceLocale('1년'),
                            gubun: '04',
                            handler: 'onBtn_Menu_Click',
                          },
                          { xtype: 'menuseparator' },
                          { text: replaceLocale('직접입력') },
                          {
                            xtype: 'datefield',
                            itemId: 'df_Search01_FromDate',
                            emptyText: 'From',
                            value: Ext.Date.add(new Date(), Ext.Date.MONTH, -1),
                            width: 130,
                            padding: '5 0',
                            allowBlank: false,
                          },
                          {
                            xtype: 'datefield',
                            itemId: 'df_Search01_ToDate',
                            emptyText: 'To',
                            value: new Date(),
                            width: 130,
                            allowBlank: false,
                          },
                          {
                            xtype: 'button',
                            itemId: 'btn_Apply',
                            margin: 5,
                            gubun: '05',
                            ui: 'btnCls_other2',
                            text: replaceLocale('적용하기'),
                          },
                        ],
                      },
                    },
                    {
                      xtype: 'button',
                      text: replaceLocale('검색어'),
                      iconAlign: 'right',
                      // iconCls: 'x-fa fa-caret-down',
                      ui: 'btnCls_other3',
                      ytype: true,
                      menu: {
                        plain: true,
                        defaults: {
                          padding: '5 0 0 0',
                        },
                        items: [
                          {
                            xtype: 'textfield',
                            itemId: 'tf_EA_EXE_ID',
                            emptyText: replaceLocale('관리번호'),
                            inputAttrTpl: "data-qtip='관리번호'",
                            inputType: 'search',
                            enableKeyEvents: true,
                          },
                          {
                            xtype: 'textfield',
                            itemId: 'tf_REG_MAN_NAME',
                            emptyText: replaceLocale('기안자'),
                            inputAttrTpl: "data-qtip='기안자'",
                            inputType: 'search',
                            enableKeyEvents: true,
                            readOnlyCls: 'fieldReadOnlyCls',
                          },
                          {
                            xtype: 'textfield',
                            itemId: 'tf_REG_MAN_NAME2',
                            emptyText: replaceLocale('결재자'),
                            inputAttrTpl: "data-qtip='결재자'",
                            inputType: 'search',
                            enableKeyEvents: true,
                            //	readOnly: true,
                            readOnlyCls: 'fieldReadOnlyCls',
                            listeners: {
                              render: function (field) {
                                field.setValue(gBaseName);
                                field.originalValue = gBaseName;
                              },
                            },
                          },
                          {
                            xtype: 'textfield',
                            itemId: 'tf_TITLE_NAME',
                            emptyText: replaceLocale('제목'),
                            inputAttrTpl: "data-qtip='제목'",
                            inputType: 'search',
                            enableKeyEvents: true,
                          },
                          {
                            xtype: 'textfield',
                            itemId: 'tf_CUSTOMER_NAME',
                            emptyText: '거래처',
                            inputAttrTpl: "data-qtip='거래처'",
                            enableKeyEvents: true,
                            hidden: true,
                          },
                          {
                            xtype: 'textfield',
                            itemId: 'tf_MATERIAL_CODE',
                            emptyText: '품목코드',
                            inputAttrTpl: "data-qtip='품목코드'",
                            enableKeyEvents: true,
                            hidden: true,
                          },
                          {
                            xtype: 'textfield',
                            itemId: 'tf_MATERIAL_NAME',
                            emptyText: '품목명',
                            inputAttrTpl: "data-qtip='품목명'",
                            enableKeyEvents: true,
                            hidden: true,
                          },
                          {
                            xtype: 'toolbar',
                            padding: '5 0',
                            items: [
                              {
                                xtype: 'button',
                                itemId: 'btn_Search',
                                ui: 'btnCls_other2',
                                text: replaceLocale('검색'),
                              },
                              '->',
                              {
                                xtype: 'button',
                                itemId: 'btn_SearchReset',
                                ui: 'btnCls_other3',
                                text: replaceLocale('초기화'),
                              },
                            ],
                          },
                        ],
                      },
                    },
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
                            itemId: 'cbo_OWNER_FLAG',
                            emptyText: replaceLocale('소유자'),
                            inputAttrTpl: "data-qtip='소유자'",
                            queryMode: 'local',
                            displayField: 'CODE_NAME',
                            valueField: 'CODE_ID',
                            bind: {
                              store: '{cboStore_OWNER_FLAG}',
                            },
                            publishes: 'value',
                            editable: true,
                            forceSelection: true,
                            filterPickList: true,
                            value: '2',
                          },
                          {
                            xtype: 'tagfield',
                            itemId: 'tf_EABUS_NO',
                            emptyText: replaceLocale('결재서식'),
                            autoEl: {
                              'data-qtip': '결재서식',
                            },
                            queryMode: 'local',
                            displayField: 'CODE_NAME',
                            valueField: 'CODE_ID',
                            bind: {
                              store: '{cboStore_EABUS_NO}',
                            },
                            publishes: 'value',
                            editable: true,
                            forceSelection: true,
                            filterPickList: true,
                          },
                          {
                            xtype: 'checkboxfield',
                            itemId: 'cb_IncludeNotYet',
                            boxLabel: replaceLocale('결재문서포함'),
                            checked: true,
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
          text: replaceLocale('분류'),
          width: 70,
          align: 'center',
          dataIndex: 'EABUS_ABBR_NAME',
          filter: 'list',
        },
        {
          text: replaceLocale('결재상태'),
          align: 'center',
          dataIndex: 'STATUS_GBN_NAME',
          renderer: function (value, meta, rec) {
            if (rec.get('STATUS_GBN') == '0') {
              meta.tdStyle = 'background-color:#C0C0C0;color:#fff;';
            } else if (rec.get('STATUS_GBN') == '1') {
              meta.tdStyle = 'background-color:#196EDF;color:#fff;';
            } else if (rec.get('STATUS_GBN') == '2') {
              meta.tdStyle = 'background-color:blue;color:#fff;';
            } else if (rec.get('STATUS_GBN') == '3') {
              meta.tdStyle = 'background-color:red;color:#fff;';
            }
            return value;
          },
          filter: 'list',
        },
        {
          text: replaceLocale('관리번호'),
          align: 'center',
          width: 110,
          dataIndex: 'EA_EXE_ID',
          renderer: function (value, meta, record) {
            meta.tdCls = 'fontImpotantCls';
            return value;
          },
        },
        {
          text: replaceLocale('종결상태'),
          align: 'center',
          width: 70,
          dataIndex: 'END_FLAG_NAME',
          filter: 'list',
        },
        {
          text: '<i class="fas fa-paperclip"></i>',
          dataIndex: 'DOCU_CNT',
          width: 35,
          align: 'center',
          renderer: function (value) {
            if (Number(value) > 0) {
              value = '<i class="fas fa-paperclip"></i>';
              return value;
            }
          },
        },
        {
          text: replaceLocale('제목'),
          flex: 1,
          minWidth: 300,
          dataIndex: 'EA_TITLE',
          renderer: 'onRenderer_EA_TITLE',
        },
        {
          xtype: 'actioncolumn',
          text: replaceLocale('보기'),
          items: [
            {
              iconCls: 'x-fas fa-search',
              handler: 'onViewApp',
            },
          ],
        },
        {
          text: replaceLocale('기안자'),
          align: 'center',
          dataIndex: 'REG_MAN_NAME',
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('기안일'),
          dataIndex: 'TWF_DATE',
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
      xtype: 'grid',
      itemId: 'gridFrmEA125_02',
      stateId: 'FrmEA125_gridFrmEA125_02',
      title: '결재이력',
      ui: 'light',
      flex: 1,
      bind: {
        store: '{storeFrmEA125_02}',
      },
      columns: [
        {
          text: replaceLocale('역할'),
          width: 120,
          align: 'center',
          dataIndex: 'ROLE_NAME',
        },
        {
          text: replaceLocale('결재자'),
          width: 120,
          align: 'center',
          dataIndex: 'BASE_NAME',
          renderer: function (value, meta, record) {
            if (
              record.get('LEVEL_NAME').trim() == '회장' ||
              record.get('LEVEL_NAME').trim() == '대표이사'
            ) {
              meta.tdCls = 'fontImpotantCls';
            }
            return value;
          },
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('최초열람일시'),
          width: 150,
          format: 'Y/m/d H:i',
          dataIndex: 'OPEN_TIME',
        },
        {
          xtype: 'datecolumn',
          text: replaceLocale('결재일시'),
          width: 150,
          format: 'Y/m/d H:i',
          dataIndex: 'EXE_TIME',
        },
      ],
    },
  ],
});
