Ext.define('iPlusERP.view.CO.WCO200.WCO107', {
	extend: 'Ext.Panel',
	xtype: 'WCO107',
	title: '거래처분류등록',

	controller: 'WCO107',
	viewModel: {
		type: 'WCO107'
	},

	layout: {
		type: 'hbox',
		align: 'stretch'
	},

	dockedItems: [
		{
			xtype: 'commonToolbar2',
		},
	],

	items: [
		{
			xtype: 'gridpanel',
			itemId: 'grid_01',
			flex: 1,
			bind: {
				store: '{store_01}'
			},
			viewConfig: {
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
				overItemCls: 'row-over-color-none',
				plugins: {
					gridviewdragdrop: {
						containerScroll: true
					}
				},
			},
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1
				},
				{
					ptype: 'gridexporter'
				}
			],
			dockedItems: [
				{
					xtype: 'toolbar',
					dock: 'top',
					items: [
						{
							xtype: 'addButton',
							text: replaceLocale('행추가'),
							ui: 'btnCls_other2'
						},
						// {
						// 	xtype: 'deleteButton',
						// 	text: replaceLocale('행삭제'),
						// 	ui: 'btnCls_other2'
						// }
					]
				}
			],
			columns: [
				{
					xtype: 'rownumberer'
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('삭제'),
					dataIndex: 'DELETE',
					listeners: {
						beforecheckchange: function (column, rowIndex, checked, record) {
							var grid = column.up('grid');
							var store = grid.getStore();
						}
					}
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MNG_NAME',
					text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' + replaceLocale('조회업무'),
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'SEARCH_TABLE_NAME',
					text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' + replaceLocale('조회테이블'),
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					xtype: 'actioncolumn',
					text: '상세',
					width: 50,
					items: [
						{
							iconCls: 'x-fas fa-search',
							handler: 'onSelectCode'
						}
					]
				},
			]
		},
		{
			xtype: 'splitter',
			style: 'background-color:#B9B9B9;',
			margin: '0 5',
			width: 5,
			collapseOnDblClick: false
		},

		{
			xtype: 'grid',
			itemId: 'grid_02',
			flex: 1.8,
			bind: {
				store: '{store_02}'
			},
			selModel: 'cellmodel',
			columnLines: true,
			viewConfig: {
				//				enableTextSelection: true,
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
				overItemCls: 'row-over-color-none',
				plugins: {
					gridviewdragdrop: {
						containerScroll: true
					}
				},
			},
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1
				}, {
					ptype: 'gridexporter'
				}
			],
			dockedItems: [
				{
					xtype: 'toolbar',
					dock: 'top',
					items: [
						{
							xtype: 'addButton',
							text: replaceLocale('행추가'),
							ui: 'btnCls_other2'
						},
						// {
						// 	xtype: 'deleteButton',
						// 	text: replaceLocale('행삭제'),
						// 	ui: 'btnCls_other2'
						// },
						{
							xtype: 'button',
							itemId: 'onBtnApply',
							text: replaceLocale('조회항목반영'),
							ui: 'btnCls_other2'
						}
					]
				}
			],
			columns: [
				{
					xtype: 'rownumberer'
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('삭제'),
					dataIndex: 'DELETE',
					listeners: {
						beforecheckchange: function (column, rowIndex, checked, record) {
							var grid = column.up('grid');
							var store = grid.getStore();
						}
					}
				},
				{
					xtype: 'checkcolumn',
					dataIndex: 'USE_FLAG',
					text: replaceLocale('사용')
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MNG_COLUMN_NM',
					text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' + replaceLocale('조회항목명'),
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					xtype: 'checkcolumn',
					dataIndex: 'SEARCH_COLUMN_VIEW_FLAG',
					text: replaceLocale('조회항목명') + '<br>' + replaceLocale('출력')
				},
				{
					xtype: 'gridcolumn',
					text: '인식문자',
					columns: [
						{
							xtype: 'gridcolumn',
							dataIndex: 'IDEN_CHAR_BEGIN',
							text: replaceLocale('시작'),
							editor: {
								xtype: 'textfield',
								selectOnFocus: true
							}
						},
						{

							xtype: 'gridcolumn',
							dataIndex: 'IDEN_CHAR_END',
							text: replaceLocale('종료'),
							editor: {
								xtype: 'textfield',
								selectOnFocus: true
							}

						}
					]
				},
				{

					xtype: 'gridcolumn',
					dataIndex: 'SEARCH_COLUMN_NM',
					text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>' + replaceLocale('조회필드명'),
					width: 200,
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}

				}
			]
		}
	]
});
