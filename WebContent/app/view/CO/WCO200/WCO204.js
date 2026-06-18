Ext.define('iPlusERP.view.CO.WCO200.WCO204', {
    extend: 'Ext.Panel',
    xtype: 'WCO204',
	title: '단말기 고장분류',
	
	controller: 'WCO204',
	
    viewModel: {
		// type: 'WCO204',        
        data: {
            MODULE_ID: 'B0000',
            FORM_ID: 'WCO204'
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
					xtype: 'segmentedbutton',
					margin: '0 5 0 0',
					items: [
						{
							text: replaceLocale('분류펼치기'),
							ui: 'default-small',
							listeners: {
								click: 'onExpandAll'
							}
						},
						{
							text: replaceLocale('분류접기'),
							ui: 'default-small',
							pressed: true,
							listeners: {
								click: 'onCollapseAll'
							}
						}
					]
				},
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
					hidden: true,
					margin: '0 5 0 0',
					ui: 'default-small',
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
					xtype: 'closeButton',
				}
			]
		}
	],

	items: [
		{
			xtype: 'treepanel',
			rootVisible: false,
			useArrows: true,
			rowLines: true,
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
							if (context.field == 'CATE_CD') {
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
											itemId: 'searchField',
											fieldLabel: replaceLocale('통합검색'),
											emptyText: replaceLocale('분류명 검색'),
											inputType: 'search',
											checkChangeBuffer: 300,
											width: 300,
											enableKeyEvents: true,
											listeners: {
												keyup: 'onKeyUp_Search'
											}
										}
									]
								},
							]
						},
					]
				}
			],
			columns: [
				{
					xtype: 'treecolumn',
					text: replaceLocale('고장분류'),
					width: 300,
					dataIndex: 'text',
					renderer: 'onRenderer_Search'
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('삭제'),
					dataIndex: 'DELETE',
					renderer: function (value, meta, record) {
						if (record.get('STS')) {
							meta.tdCls = 'x-item-disabled';
						}
						return new Ext.grid.column.Check().renderer(value);
					},
					listeners: {
						checkchange: function (checkcolumn, rowIndex, checked, eOpts) {
							var grid = checkcolumn.up('treepanel');
							var store = grid.getStore();
							var record = store.getAt(rowIndex);
					
							if (!record.data.STS) {
								record.set('SYS_ID', gSysId);
								record.set('OPMAN_CODE', gUserId);
								record.set('IUD', 'D');
								record.parentNode.removeChild(record);
								// store.remove(record);
							}
						},
					}
				},
				{
					text: '<font color="#FF006C">*</font> ' + replaceLocale('분류코드'),
					align: 'center',
					dataIndex: 'CATE_CD',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					},
					renderer: 'onRenderer_Search'
				},
				{
					text: replaceLocale('분류레벨'),
					align: 'center',
					width: 75,
					dataIndex: 'CATE_LVL'
				},
				{
					text: replaceLocale('<font color="#FF006C">*</font> 한글명'),
					width: 200,
					dataIndex: 'CATE_NM',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					},
				},
				{
					text: replaceLocale('<font color="#FF006C">*</font> 영문명'),
					width: 200,
					dataIndex: 'CATE_EN_NM',
					cls: 'editColumnCls',
					editor: {
						xtype: 'textfield',
						selectOnFocus: true
					},
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('사용'),
					dataIndex: 'USE_YN'
				}
			]
		}
	]
});
