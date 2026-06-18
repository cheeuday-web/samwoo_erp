Ext.define('iPlusERP.view.CO.WCO200.WCO209', {
    extend: 'Ext.Panel',
    xtype: 'WCO209',
	title: '파트너지역분류정보',
	
	controller: 'WCO209',
	
    viewModel: {
		type: 'WCO209',        
        data: {
            MODULE_ID: 'B0000',
            FORM_ID: 'WCO209'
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
					xtype: 'closeButton'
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
							// if (context.field == 'CATE_CD') {
							// 	if (context.record.data.STS) {
							// 		return false;
							// 	}
							// }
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
					text: replaceLocale('분류명'),
					width: 300,
					dataIndex: 'text',
					renderer: 'onRenderer_Search',
				},
				{
					xtype: 'checkcolumn',
					dataIndex: 'DELETE_CHECK',
					text: replaceLocale('삭제'),
					renderer: function (value, meta, record) {
						if (record.get('STS')) {
							if (record.data.CATE_LVL <= 4) {
								meta.tdCls = 'x-item-disabled';
							}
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
					cls: 'editColumnCls',
					dataIndex: 'CATE_CD',
				},
				{
					xtype: 'actioncolumn',
					width: 35,
                    items: [
                    	{
	                        iconCls: 'x-fas fa-search',
                            handler: 'onSearch_Partner',
							isActionDisabled: function(view, rowIndex, colIndex, item, record) {
								if (record.get('STS')) {
									return true;
									if (record.data.CATE_LVL <= 4) {
										return true;
									}
								}
								return false;
							}
                    	}
                    ]
				},
				{
					text: replaceLocale('지역담당자'),
					width: 100,
					cls: 'editColumnCls',
					dataIndex: 'AREA_USR_ID',
					editor: {
						xtype: 'combo',
						queryMode: 'local',
						displayField: 'CODE_NAME',
						valueField: 'CODE_ID',
						editable: true,
						bind: {
							store: '{cboStore_V001}'
						}
					},
					renderer: 'onRenderer_AREA_USR_ID'
				},
			]
		}
	]
});
