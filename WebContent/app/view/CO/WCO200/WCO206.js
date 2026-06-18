Ext.define('iPlusERP.view.CO.WCO100.WCO206', {
    extend: 'Ext.Panel',
	xtype: 'WCO206',
	title: '성남공임단가관리',
	
	controller: 'WCO206',
	
    viewModel: {
		type: 'WCO206',        
        data: {
            MODULE_ID: 'B0000',
            FORM_ID: 'WCO206'
        }
	},
	
	layout: 'fit',

	dockedItems: [
		{
			xtype: 'toolbar',
			docked: 'top',
            listeners: {
                boxready: 'onBoxReady_ToolBar'
            },
			items: [
				{
					xtype: 'depthComponent'
				},
				'->',
				{
					xtype: 'button',
					itemId: 'onAdd',
					text: replaceLocale('추가'),
					iconCls: 'x-fas fa-plus',
					ui: 'default-small',
					margin: '0 5 0 0',
					hidden: true,
					listeners: {
						click: 'onAdd'
					}
				},
				{
					xtype: 'button',
					itemId: 'onView',
					text: replaceLocale('조회'),
					iconCls: 'x-fas fa-search',
					ui: 'default-small',
					margin: '0 5 0 0',
					hidden: true,
					listeners: {
						click: 'onView'
					}
				},
				{
					xtype: 'button',
					itemId: 'onReg',
					text: replaceLocale('저장'),
					iconCls: 'x-fas fa-save',
					ui: 'default-small',
					margin: '0 5 0 0',
					hidden: true,
					listeners: {
						click: 'onReg'
					}
				},
				{
					xtype: 'closeButton'
				}
			]
		}
	],

	items: [
		{
			xtype: 'grid',
			itemId: 'grid_PriceList',
			flex: 1,
			bind: {
				store: '{gridStore_PriceList}'
			},
			columnLines: true,
			viewConfig: {
				enableTextSelection: true,
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
				columnLines: true,
				trackOver: false
			},
			selModel: 'cellmodel',
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1,
					listeners: {
						beforeedit: function (editor, context, eOpts) {
							if (context.field == 'CODE') {
								if (context.record.data.STS) {
									return false;
								}
							}
						}
					}
				},
				{
					ptype: 'gridexporter'
				}
			],
			tbar: [
				{
					xtype: 'fieldset',
					width: '100%',
					title: replaceLocale('상세검색'),
					collapsible: true,
					layout: {
						type: 'hbox',
						align: 'stretch'
					},
					defaults: {
						anchor: '100%',
						flex: 1,
						fieldDefaults: {
							labelSeparator: ''
						},
					},
					items: [
						{
							xtype: 'fieldcontainer',
							items: [
								{
									xtype: 'fieldcontainer',
									fieldLabel: replaceLocale('통합검색'),
									combineErrors: true,
									msgTarget: 'side',
									layout: 'hbox',
									defaults: {
										flex: 1,
										hideLabel: true,
										margin: '0 5 0 0'
									},
									items: [
										{
											xtype: 'textfield',
											itemId: 'tf_Search',
											inputType: 'search',
											emptyText: '레벨코드, 레벨명 검색',
											width: 300,
											checkChangeBuffer: 300,
											enableKeyEvents: true,
											listeners: {
												keyup: 'onKeyUp_Search'
											}
										}
									]
								}
							]
						}
					]
				}
			],
			columns: [
				{
					xtype: 'rownumberer'
				},
				{
					text: replaceLocale('<font color="#FF006C">*</font>레벨코드'),
					dataIndex: 'CODE',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: replaceLocale('<font color="#FF006C">*</font> 레벨명'),
					width: 200,
					dataIndex: 'LABEL',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('사용'),
					dataIndex: 'USE_YN'
				},
				{
					xtype: 'numbercolumn',
					text: '<font color="#FF006C">*</font> KRW',
					cls: 'editColumnCls',
					width: 110,
					dataIndex: 'PRICE_KRW'
				},
				{
					xtype: 'numbercolumn',
					text: '<font color="#FF006C">*</font> USD',
					cls: 'editColumnCls',
					width: 110,
					dataIndex: 'PRICE_USD'
				},
				{
					xtype: 'numbercolumn',
					text: '<font color="#FF006C">*</font> EUR',
					cls: 'editColumnCls',
					width: 110,
					dataIndex: 'PRICE_EUR'
				},
				{
					text: replaceLocale('비고'),
					width: 300,
					cls: 'editColumnCls',
					dataIndex: 'REM',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				}
			]
		}
	]
});

