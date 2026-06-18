Ext.define('iPlusERP.view.CO.WCO300.FrmST104', {
	extend: 'Ext.panel.Panel',
	xtype: 'FrmST104',
	title: '시스템 환경설정',

	controller: 'FrmST104_CT',

	viewModel: {
		type: 'FrmST104_VM'
	},

	layout: {
		type: 'hbox',
		align: 'stretch'
	},

	dockedItems: [
		{
			xtype: 'commonToolbar'
		}
	],

	items: [
		{
			xtype: 'treepanel',
			// region: 'west',
			width: 500,
			// cls: 'collapsedCls2',
			expandToolText: replaceLocale('열기'),
			collapseTooltext: replaceLocale('닫기'),
			cls: 'treeClsDept',
			checkPropagation: 'both',
			// collapsible: true,
			// collapsed: false,
			rootVisible: true,
			rowLines: true,
			useArrows: true,
			viewConfig: {
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
				stripeRows: false,
				enableTextSelection: true,
				toggleOnDblClick: false,
				loadMask: false,
				plugins: {
					treeviewdragdrop: {
						containerScroll: true
					}
				}
			},
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 2,
					listeners: {
						beforeedit: 'onbeforeedit',
						edit: 'onedit'
					}
				}
			],
			listeners: [
				{
					load: 'onLoad',
					itemclick: 'onitemclick',
					//					select: 'onitemclick',
					beforedrop: 'onbeforedrop',
					drop: 'ondrop'
				}
			],
			tbar: [
				{
					xtype: 'container',
					flex: 1,
					layout: {
						type: 'vbox',
						align: 'stretch'
					},
					items: [
						{
							xtype: 'combo',
							itemId: 'combo_01',
							fieldLabel: replaceLocale('회 사'),
							labelAlign: 'right',
							labelSeparator: '',
							labelWidth: 90,
							editable: false,
							hidden: true,
							queryMode: 'local',
							displayField: 'CODE_NAME_FULL',
							valueField: 'CODE_ID2',
							bind: {
								store: '{storeCombo_01}'
							}
						},
						{
							xtype: 'combo',
							itemId: 'combo_02',
							fieldLabel: replaceLocale('사 업 장'),
							labelSeparator: '',
							labelAlign: 'right',
							editable: false,
							hidden: true,
							queryMode: 'local',
							displayField: 'CODE_NAME_FULL',
							valueField: 'CODE_ID2',
							bind: {
								store: '{storeCombo_02}'
							}
						},
						{
							xtype: 'displayfield',
							margin: '0 0 -8 0',
							value: '<span style="color:#919191;">※' + replaceLocale('아래 설정항목의 경우 시스템 관리자만 수정할 수 있습니다.') + '</span>'
						}
					]
				}
			],
			columns: [
				{
					xtype: 'treecolumn',
					text: replaceLocale('설정항목'),
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'NAME',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: replaceLocale('시스템코드'),
					width: 90,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'SYSTEM_CODE',
					editor: {
						xtype: 'textfield',
						minLength: 6,
						maxLength: 6,
						selectOnFocus: true
					}
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('확장'),
					width: 50,
					style: 'text-align:center;',
					sortable: false,
					stopSelection: true,
					menuDisabled: true,
					dataIndex: 'EXT_FLAG',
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
						checkchange: 'oncheckchange'
					}
				},
				{
					xtype: 'actioncolumn',
					text: replaceLocale('설정'),
					width: 50,
					align: 'center',
					menuDisabled: true,
					sortable: false,
					items: [
						{
							getClass: function (v, meta, rec) {
								if (rec.get('depth') == 2) {
									return 'x-fa fa-cog';
								}
							},
							handler: 'onSetConfigView'
						}
					]
				},
				{
					xtype: 'actioncolumn',
					text: replaceLocale('보기'),
					width: 50,
					align: 'center',
					menuDisabled: true,
					sortable: false,
					items: [
						{
							getClass: function (v, meta, rec) {
								if (rec.get('depth') == 2) {
									return 'x-fa fa-arrow-circle-right';
								}
							},
							handler: 'onConfigView'
						}
					]
				}
			]
		},
		{
			xtype: 'splitter'
		},
		{
			xtype: 'tabpanel',
			// region: 'center',
			flex: 1,
			layout: 'fit'
		}
	]
});