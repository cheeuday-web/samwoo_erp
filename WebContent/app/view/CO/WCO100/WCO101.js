Ext.define('iPlusERP.view.CO.WCO100.WCO101', {
	extend: 'Ext.panel.Panel',
	xtype: 'WCO101',
	title: '코드 관리',
	controller: 'WCO101',
	viewModel: {
		type: 'WCO101',
		data: {
			MODULE_ID: 'A0000', // 프로그램 모듈 최상부모코드
			FORM_ID: 'WCO101' // 프로그램 화면명
		}
	},
	dockedItems: [
		{
			xtype: 'commonToolbar2',
		}
	],
	layout: {
		type: 'hbox',
		align: 'stretch'
	},
	items: [
		{
			xtype: 'grid',
			itemId: 'grid_Group',
			reference: 'grid_01',
			flex: 1.8,
			bind: {
				store: '{store_01}'
			},
			selModel: 'cellmodel',
			columnLines: true,
			viewConfig: {
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.')
					+ '</center>',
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
							margin: '0 5 0 0',
							items: [
								{
									xtype: 'combo',
									reference: 'combo',
									fieldLabel: replaceLocale('코드유형'),
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{storeCOMBO_01}'
									},
									value: '0',
									listeners: {
										select: 'onSelect_Combo'
									}
								},
								{
									xtype: 'combo',
									itemId: 'cbo_Lang',
									fieldLabel: replaceLocale('언어'),
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{cboStore_Lang}'
									},
									value: window.localStorage.getItem('lang'),
									listeners: {
										select: 'onView'
									}
								},
								{
									xtype: 'textfield',
									reference: 'tf_01',
									fieldLabel: replaceLocale('통합검색'),
									width: '100%',
									inputType: 'search',
									emptyText: replaceLocale('그룹코드, 그룹코드명 검색'),
									enableKeyEvents: true,
									listeners: {
										keyup: 'onKeyUp'
									}
								},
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
					xtype: 'checkcolumn',
					text: replaceLocale('자동<br>코드'),
					align: 'center',
					disabled: true,
					dataIndex: 'AUTOSEQ_FLAG'
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('코드<br>고정'),
					align: 'center',
					disabled: true,
					dataIndex: 'CODE_FIX_FLAG'
				},
				{
					text: replaceLocale('코드유형'),
					align: 'center',
					dataIndex: 'CODE_ID1_NAME'
				},
				{
					text: replaceLocale('그룹코드'),
					align: 'center',
					dataIndex: 'CODE_ID2'
				},
				{
					text: replaceLocale('그룹코드명'),
					width: 200,
					dataIndex: 'CODE_NAME_FULL',
				},
				{
					text: replaceLocale('상위코드명'),
					width: 150,
					dataIndex: 'UP_LEVEL_NAME1',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						triggers: {
							search: {
								cls: 'x-form-search-trigger',
								handler: 'onOpenWindow'
							}
						}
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
		},
		{
			xtype: 'grid',
			itemId: 'grid_02',
			reference: 'grid_02',
			title: replaceLocale('상세코드 목록'),
			flex: 2,
			bind: {
				store: '{store_02}'
			},
			selModel: 'cellmodel',
			columnLines: true,
			viewConfig: {
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.')
					+ '</center>',
				overItemCls: 'row-over-color-none',
				plugins: {
					gridviewdragdrop: {
						containerScroll: true
					}
				},
				getRowClass: function (record) {
					return (record.get('USE_YN') == '0') ? ''
						: 'textChangeColor_red';
				}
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
			tools: [
				{
					xtype: 'button',
					itemId: 'onBtnNew',
					margin: '0 1 0 0',
					ui: 'btnCls_other2',
					text: replaceLocale('행추가'),
					handler: 'onBtnNew',
					hidden: false
				},

				{
					xtype: 'deleteButton',
					text: replaceLocale('행삭제'),
					ui: 'btnCls_other2'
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
						beforecheckchange: function (column, rowIndex,
							checked, record) {
							var grid = column.up('grid');
							var store = grid.getStore();
						}
					}
				},
				{
					text: replaceLocale('그룹코드'),
					align: 'center',
					dataIndex: 'CODE_ID1',
					editor: null
				},
				{
					text: '<font color="#FF006C">*</font> '
						+ replaceLocale('상세코드'),
					align: 'center',
					dataIndex: 'CODE_ID2',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: '<font color="#FF006C">*</font> '
						+ replaceLocale('상세코드명'),
					width: 300,
					dataIndex: 'CODE_NAME_FULL',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				},
				{
					text: replaceLocale('상위코드명'),
					width: 150,
					dataIndex: 'UP_LEVEL_NAME2',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						triggers: {
							search: {
								cls: 'x-form-search-trigger',
								handler: 'onOpenWindow'
							}
						}
					}
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('미사용'),
					dataIndex: 'USE_YN',
					disabled: true,
					width: 60
				},
				{
					text: 'Flag',
					dataIndex: 'FLAG',
					align: 'center',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					},
					hidden: true
				},
				{
					xtype: 'numbercolumn',
					text: 'TAT',
					width: 70,
					dataIndex: 'TAT',
					format: '0,000',
					cls: 'editColumnCls',
					editor: {
						xtype: 'numberfield',
						decimalPrecision: 0
					},
					hidden: true
				},
				{
					text: replaceLocale('비고'),
					flex: 1,
					dataIndex: 'ETC',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
				}
			]
		}
	]
});