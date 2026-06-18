Ext.define('iPlusERP.view.CO.WCO300.FrmST110_VW', {
  extend: 'Ext.panel.Panel',
  xtype: 'FrmST110_VW',
  title: '그룹별 기능 설정',

  controller: 'FrmST110_CT',
  viewModel: {
    type: 'FrmST110_ST',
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
      region: 'west',
      width: 300,
      bind: {
        store: '{store_01}',
      },
      tbar: [
        {
          xtype: 'textfield',
          itemId: 'searchField',
          emptyText: replaceLocale('그룹명 검색'),
          inputType: 'search',
          checkChangeBuffer: 300,
          listeners: {
            change: 'onChange',
          },
        },
      ],
      columns: [
        {
          xtype: 'rownumberer',
        },
        {
          text: replaceLocale('그룹명'),
          width: 250,
          dataIndex: 'GROUP_NAME',
          renderer: 'onRenderer',
        },
        {
          text: replaceLocale('설명'),
          width: 500,
          dataIndex: 'GROUP_ETC',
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
      xtype: 'treepanel',
      region: 'center',
      flex: 1,
      // margin: '0 1 0 0',
      cls: 'treeClsDept',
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
          ui: 'btnCls_other2',
          handler: 'onAllCheck',
        },
        {
          xtype: 'button',
          text: replaceLocale('해제'),
          iconCls: 'x-fas fa-square',
          margin: '0 0 0 5',
          ui: 'btnCls_other2',
          handler: 'onAllNoCheck',
        },
        {
          xtype: 'button',
          text: replaceLocale('사용자권한복사'),
          iconCls: 'x-fas fa-clone',
          margin: '0 0 0 5',
          ui: 'btnCls_other2',
          hidden: true,
          handler: 'onBtn_CopyAuth',
        },
      ],
      columns: [
        {
          xtype: 'treecolumn',
          text: replaceLocale('화면명'),
          width: 400,
          dataIndex: 'text',
        },
        {
          text: replaceLocale('기본기능'),
          columns: [
            {
              xtype: 'checkcolumn',
              text: replaceLocale('신규'),
              width: 50,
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
