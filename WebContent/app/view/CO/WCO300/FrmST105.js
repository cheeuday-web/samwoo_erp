Ext.define('iPlusERP.view.CO.WCO300.FrmST105', {
  extend: 'Ext.panel.Panel',
  xtype: 'FrmST105',
  title: '화면별 기능 정의',
  controller: 'FrmST105_CT',
  viewModel: {
    type: 'FrmST105_VM',
  },
  dockedItems: [
    {
      xtype: 'commonToolbar',
    },
  ],
  layout: 'fit',
  items: [
    {
      xtype: 'treepanel',
      flex: 1,
      cls: 'treeClsDept',
      rootVisible: true,
      rowLines: true,
      useArrows: true,
      tbar: [
        {
          xtype: 'combo',
          itemId: 'combo_01',
          fieldLabel: replaceLocale('프로그램 모듈'),
          labelSeparator: '',
          margin: '0 0 1 0',
          editable: false,
          queryMode: 'local',
          displayField: 'CODE_NAME',
          valueField: 'CODE_SEQ',
          bind: {
            store: '{storeCombo_01}',
          },
        },
      ],
      columns: [
        {
          xtype: 'treecolumn',
          text: replaceLocale('화면명'),
          width: 400,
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
        // {
        // 	text: '항목기능',
        // 	style: 'text-align:center;',
        // 	menuDisabled: true,
        // 	columns: [
        // 		{
        // 			xtype: 'checkcolumn',
        // 			text: '거래처',
        // 			width: 60,
        // 			style: 'text-align:center;',
        // 			sortable: false,
        // 			stopSelection: true,
        // 			menuDisabled: true,
        // 			dataIndex: 'OPTION_CHECK01',
        // 			renderer: function(value, meta, record) {
        // 				if (record.get('depth') == 2) {
        // 					var cssPrefix = Ext.baseCSSPrefix,
        // 					cls = cssPrefix + 'grid-checkcolumn';
        // 					if (value) {
        // 						cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
        // 					}
        // 					return '<div class="' + cls + '"></div>';
        // 				}
        // 			},
        // 			listeners: {
        // 				beforecheckchange: 'onbeforecheckchange'
        // 			}
        // 		},
        // 		{
        // 			xtype: 'checkcolumn',
        // 			text: replaceLocale('단가'),
        // 			width: 50,
        // 			style: 'text-align:center;',
        // 			sortable: false,
        // 			stopSelection: true,
        // 			menuDisabled: true,
        // 			dataIndex: 'OPTION_CHECK02',
        // 			renderer: function(value, meta, record) {
        // 				if (record.get('depth') == 2) {
        // 					var cssPrefix = Ext.baseCSSPrefix,
        // 					cls = cssPrefix + 'grid-checkcolumn';
        // 					if (value) {
        // 						cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
        // 					}
        // 					return '<div class="' + cls + '"></div>';
        // 				}
        // 			},
        // 			listeners: {
        // 				beforecheckchange: 'onbeforecheckchange'
        // 			}
        // 		},
        // 		{
        // 			xtype: 'checkcolumn',
        // 			text: 'BOM조회',
        // 			width: 80,
        // 			style: 'text-align:center;',
        // 			sortable: false,
        // 			stopSelection: true,
        // 			menuDisabled: true,
        // 			dataIndex: 'OPTION_CHECK03',
        // 			renderer: function(value, meta, record) {
        // 				if (record.get('depth') == 2) {
        // 					var cssPrefix = Ext.baseCSSPrefix,
        // 					cls = cssPrefix + 'grid-checkcolumn';
        // 					if (value) {
        // 						cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
        // 					}
        // 					return '<div class="' + cls + '"></div>';
        // 				}
        // 			},
        // 			listeners: {
        // 				beforecheckchange: 'onbeforecheckchange'
        // 			}
        // 		},
        // 		{
        // 			xtype: 'checkcolumn',
        // 			text: 'BOM편집',
        // 			width: 80,
        // 			style: 'text-align:center;',
        // 			sortable: false,
        // 			stopSelection: true,
        // 			menuDisabled: true,
        // 			dataIndex: 'OPTION_CHECK04',
        // 			renderer: function(value, meta, record) {
        // 				if (record.get('depth') == 2) {
        // 					var cssPrefix = Ext.baseCSSPrefix,
        // 					cls = cssPrefix + 'grid-checkcolumn';
        // 					if (value) {
        // 						cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
        // 					}
        // 					return '<div class="' + cls + '"></div>';
        // 				}
        // 			},
        // 			listeners: {
        // 				beforecheckchange: 'onbeforecheckchange'
        // 			}
        // 		},
        // 		{
        // 			xtype: 'checkcolumn',
        // 			text: '창고재고',
        // 			width: 70,
        // 			style: 'text-align:center;',
        // 			sortable: false,
        // 			stopSelection: true,
        // 			menuDisabled: true,
        // 			dataIndex: 'OPTION_CHECK05',
        // 			renderer: function(value, meta, record) {
        // 				if (record.get('depth') == 2) {
        // 					var cssPrefix = Ext.baseCSSPrefix,
        // 					cls = cssPrefix + 'grid-checkcolumn';
        // 					if (value) {
        // 						cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
        // 					}
        // 					return '<div class="' + cls + '"></div>';
        // 				}
        // 			},
        // 			listeners: {
        // 				beforecheckchange: 'onbeforecheckchange'
        // 			}
        // 		}
        // 	]
        // }
      ],
    },
  ],
});
