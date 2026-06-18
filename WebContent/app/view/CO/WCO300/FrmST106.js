Ext.define('iPlusERP.view.CO.WCO300.FrmST106', {
  extend: 'Ext.panel.Panel',
  xtype: 'FrmST106',
  title: '개인별 기능 설정',
  controller: 'FrmST106_CT',
  viewModel: {
    type: 'FrmST106_ST',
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
      itemId: 'grid_User',
      flex: 1,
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
          xtype: 'checkcolumn',
          text: replaceLocale('권한복사'),
          align: 'center',
          width: 75,
          dataIndex: 'SELECT',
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
      ],
    },
    {
      xtype: 'splitter',
    },
    {
      xtype: 'treepanel',
      flex: 1.5,
      checkPropagation: 'both',
      rootVisible: true,
      rowLines: true,
      useArrows: true,
      viewConfig: {
        emptyText:
          '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
        stripeRows: false,
        enableTextSelection: true,
        toggleOnDblClick: false,
        loadMask: false,
      },
      tbar: [
        {
          xtype: 'combo',
          itemId: 'combo_01',
          fieldLabel: replaceLocale('프로그램 모듈'),
          labelSeparator: '',
          editable: false,
          queryMode: 'local',
          displayField: 'CODE_NAME',
          valueField: 'CODE_SEQ',
          bind: {
            store: '{storeCombo_01}',
          },
        },
        '->',
        {
          xtype: 'button',
          text: replaceLocale('일괄적용'),
          iconCls: 'x-fas fa-check-square',
          margin: '0 0 0 5',
          ui: 'default-small',
          handler: 'onAllCheck',
        },
        {
          xtype: 'button',
          text: replaceLocale('해제'),
          iconCls: 'x-fas fa-square',
          margin: '0 0 0 5',
          ui: 'default-small',
          handler: 'onAllNoCheck',
        },
        {
          xtype: 'button',
          text: replaceLocale('사용자 권한 복사'),
          iconCls: 'x-fas fa-file-import',
          margin: '0 0 0 5',
          ui: 'default-small',
          handler: 'onBtn_CopyAuth',
        },
      ],
      columns: [
        {
          xtype: 'treecolumn',
          text: replaceLocale('화면명'),
          width: 300,
          style: 'text-align:center;',
          align: 'left',
          menuDisabled: true,
          sortable: false,
          dataIndex: 'text',
        },
        {
          text: replaceLocale('기본기능'),
          style: 'text-align:center;',
          menuDisabled: true,
          columns: [
            {
              xtype: 'checkcolumn',
              text: replaceLocale('신규'),
              width: 50,
              style: 'text-align:center;',
              sortable: false,
              stopSelection: true,
              menuDisabled: true,
              dataIndex: 'DEFAULT_CHECK01',
              renderer: function (value, meta, record) {
                //								if (Number(record.get('AUTH_CNT')) == 0) {
                //									return '';
                //								}

                if (record.get('DEFAULT_CHECK01_FLAG') == '0') {
                  return '';
                }

                if (record.get('depth') == 2) {
                  var cssPrefix = Ext.baseCSSPrefix,
                    cls = cssPrefix + 'grid-checkcolumn';
                  if (value) {
                    cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
                  }
                  return '<div class="' + cls + '"></div>';
                }
              },
              listeners: {
                beforecheckchange: 'onbeforecheckchange',
              },
            },
            {
              xtype: 'checkcolumn',
              text: replaceLocale('조회'),
              width: 50,
              style: 'text-align:center;',
              sortable: false,
              stopSelection: true,
              menuDisabled: true,
              dataIndex: 'DEFAULT_CHECK02',
              renderer: function (value, meta, record) {
                //								if (Number(record.get('AUTH_CNT')) == 0) {
                //									return '';
                //								}

                if (record.get('DEFAULT_CHECK02_FLAG') == '0') {
                  return '';
                }

                if (record.get('depth') == 2) {
                  var cssPrefix = Ext.baseCSSPrefix,
                    cls = cssPrefix + 'grid-checkcolumn';
                  if (value) {
                    cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
                  }
                  return '<div class="' + cls + '"></div>';
                }
              },
              listeners: {
                beforecheckchange: 'onbeforecheckchange',
              },
            },
            {
              xtype: 'checkcolumn',
              text: replaceLocale('저장'),
              width: 50,
              style: 'text-align:center;',
              sortable: false,
              stopSelection: true,
              menuDisabled: true,
              dataIndex: 'DEFAULT_CHECK03',
              renderer: function (value, meta, record) {
                //								if (Number(record.get('AUTH_CNT')) == 0) {
                //									return '';
                //								}

                if (record.get('DEFAULT_CHECK03_FLAG') == '0') {
                  return '';
                }

                if (record.get('depth') == 2) {
                  var cssPrefix = Ext.baseCSSPrefix,
                    cls = cssPrefix + 'grid-checkcolumn';
                  if (value) {
                    cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
                  }
                  return '<div class="' + cls + '"></div>';
                }
              },
              listeners: {
                beforecheckchange: 'onbeforecheckchange',
              },
            },
            {
              xtype: 'checkcolumn',
              text: replaceLocale('삭제'),
              width: 50,
              style: 'text-align:center;',
              sortable: false,
              stopSelection: true,
              menuDisabled: true,
              dataIndex: 'DEFAULT_CHECK04',
              renderer: function (value, meta, record) {
                //								if (Number(record.get('AUTH_CNT')) == 0) {
                //									return '';
                //								}

                if (record.get('DEFAULT_CHECK04_FLAG') == '0') {
                  return '';
                }

                if (record.get('depth') == 2) {
                  var cssPrefix = Ext.baseCSSPrefix,
                    cls = cssPrefix + 'grid-checkcolumn';
                  if (value) {
                    cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
                  }
                  return '<div class="' + cls + '"></div>';
                }
              },
              listeners: {
                beforecheckchange: 'onbeforecheckchange',
              },
            },
            {
              xtype: 'checkcolumn',
              text: replaceLocale('인쇄'),
              width: 50,
              style: 'text-align:center;',
              sortable: false,
              stopSelection: true,
              menuDisabled: true,
              dataIndex: 'DEFAULT_CHECK05',
              renderer: function (value, meta, record) {
                //								if (Number(record.get('AUTH_CNT')) == 0) {
                //									return '';
                //								}

                if (record.get('DEFAULT_CHECK05_FLAG') == '0') {
                  return '';
                }

                if (record.get('depth') == 2) {
                  var cssPrefix = Ext.baseCSSPrefix,
                    cls = cssPrefix + 'grid-checkcolumn';
                  if (value) {
                    cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
                  }
                  return '<div class="' + cls + '"></div>';
                }
              },
              listeners: {
                beforecheckchange: 'onbeforecheckchange',
              },
            },
            {
              xtype: 'checkcolumn',
              text: replaceLocale('액셀'),
              width: 50,
              style: 'text-align:center;',
              sortable: false,
              stopSelection: true,
              menuDisabled: true,
              dataIndex: 'DEFAULT_CHECK06',
              renderer: function (value, meta, record) {
                //								if (Number(record.get('AUTH_CNT')) == 0) {
                //									return '';
                //								}

                if (record.get('DEFAULT_CHECK06_FLAG') == '0') {
                  return '';
                }

                if (record.get('depth') == 2) {
                  var cssPrefix = Ext.baseCSSPrefix,
                    cls = cssPrefix + 'grid-checkcolumn';
                  if (value) {
                    cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
                  }
                  return '<div class="' + cls + '"></div>';
                }
              },
              listeners: {
                beforecheckchange: 'onbeforecheckchange',
              },
            },
          ],
        },
        // 				{
        // 					text: '항목기능',
        // 					style: 'text-align:center;',
        // 					menuDisabled: true,
        // 					columns: [
        // 						{
        // 							xtype: 'checkcolumn',
        // 							text: '거래처',
        // 							width: 60,
        // 							style: 'text-align:center;',
        // 							sortable: false,
        // 							stopSelection: true,
        // 							menuDisabled: true,
        // 							dataIndex: 'OPTION_CHECK01',
        // 							renderer: function(value, meta, record) {
        // //								if (Number(record.get('AUTH_CNT')) == 0) {
        // //									return '';
        // //								}

        // 								if (record.get('OPTION_CHECK01_FLAG') == '0') {
        // 									return '';
        // 								}

        // 								if (record.get('depth') == 2) {
        // 									var cssPrefix = Ext.baseCSSPrefix,
        // 									cls = cssPrefix + 'grid-checkcolumn';
        // 									if (value) {
        // 										cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
        // 									}
        // 									return '<div class="' + cls + '"></div>';
        // 								}
        // 							},
        // 							listeners: {
        // 								beforecheckchange: 'onbeforecheckchange'
        // 							}
        // 						},
        // 						{
        // 							xtype: 'checkcolumn',
        // 							text: replaceLocale('단가'),
        // 							width: 50,
        // 							style: 'text-align:center;',
        // 							sortable: false,
        // 							stopSelection: true,
        // 							menuDisabled: true,
        // 							dataIndex: 'OPTION_CHECK02',
        // 							renderer: function(value, meta, record) {
        // //								if (Number(record.get('AUTH_CNT')) == 0) {
        // //									return '';
        // //								}

        // 								if (record.get('OPTION_CHECK02_FLAG') == '0') {
        // 									return '';
        // 								}

        // 								if (record.get('depth') == 2) {
        // 									var cssPrefix = Ext.baseCSSPrefix,
        // 									cls = cssPrefix + 'grid-checkcolumn';
        // 									if (value) {
        // 										cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
        // 									}
        // 									return '<div class="' + cls + '"></div>';
        // 								}
        // 							},
        // 							listeners: {
        // 								beforecheckchange: 'onbeforecheckchange'
        // 							}
        // 						},
        // 						{
        // 							xtype: 'checkcolumn',
        // 							text: 'BOM조회',
        // 							width: 80,
        // 							style: 'text-align:center;',
        // 							sortable: false,
        // 							stopSelection: true,
        // 							menuDisabled: true,
        // 							dataIndex: 'OPTION_CHECK03',
        // 							renderer: function(value, meta, record) {
        // //								if (Number(record.get('AUTH_CNT')) == 0) {
        // //									return '';
        // //								}

        // 								if (record.get('OPTION_CHECK03_FLAG') == '0') {
        // 									return '';
        // 								}

        // 								if (record.get('depth') == 2) {
        // 									var cssPrefix = Ext.baseCSSPrefix,
        // 									cls = cssPrefix + 'grid-checkcolumn';
        // 									if (value) {
        // 										cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
        // 									}
        // 									return '<div class="' + cls + '"></div>';
        // 								}
        // 							},
        // 							listeners: {
        // 								beforecheckchange: 'onbeforecheckchange'
        // 							}
        // 						},
        // 						{
        // 							xtype: 'checkcolumn',
        // 							text: 'BOM편집',
        // 							width: 80,
        // 							style: 'text-align:center;',
        // 							sortable: false,
        // 							stopSelection: true,
        // 							menuDisabled: true,
        // 							dataIndex: 'OPTION_CHECK04',
        // 							renderer: function(value, meta, record) {
        // //								if (Number(record.get('AUTH_CNT')) == 0) {
        // //									return '';
        // //								}

        // 								if (record.get('OPTION_CHECK04_FLAG') == '0') {
        // 									return '';
        // 								}

        // 								if (record.get('depth') == 2) {
        // 									var cssPrefix = Ext.baseCSSPrefix,
        // 									cls = cssPrefix + 'grid-checkcolumn';
        // 									if (value) {
        // 										cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
        // 									}
        // 									return '<div class="' + cls + '"></div>';
        // 								}
        // 							},
        // 							listeners: {
        // 								beforecheckchange: 'onbeforecheckchange'
        // 							}
        // 						},
        // 						{
        // 							xtype: 'checkcolumn',
        // 							text: '창고재고',
        // 							width: 70,
        // 							style: 'text-align:center;',
        // 							sortable: false,
        // 							stopSelection: true,
        // 							menuDisabled: true,
        // 							dataIndex: 'OPTION_CHECK05',
        // 							renderer: function(value, meta, record) {
        // //								if (Number(record.get('AUTH_CNT')) == 0) {
        // //									return '';
        // //								}

        // 								if (record.get('OPTION_CHECK05_FLAG') == '0') {
        // 									return '';
        // 								}

        // 								if (record.get('depth') == 2) {
        // 									var cssPrefix = Ext.baseCSSPrefix,
        // 									cls = cssPrefix + 'grid-checkcolumn';
        // 									if (value) {
        // 										cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
        // 									}
        // 									return '<div class="' + cls + '"></div>';
        // 								}
        // 							},
        // 							listeners: {
        // 								beforecheckchange: 'onbeforecheckchange'
        // 							}
        // 						}
        // 					]
        // 				}
      ],
    },
  ],
});
