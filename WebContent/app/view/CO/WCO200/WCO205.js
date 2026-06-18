Ext.define('iPlusERP.view.CO.WCO200.WCO205', {
    extend: 'Ext.Panel',
    xtype: 'WCO205',
	title: '표준공임단가관리',
	
	controller: 'WCO205',
	
    viewModel: {
		type: 'WCO205',        
        data: {
            MODULE_ID: 'B0000',
            FORM_ID: 'WCO205'
        }
	},
	
	layout: {
		type: 'vbox',
		align: 'stretch'
	},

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
					itemId: 'onView',
					text: replaceLocale('조회'),
					iconCls: 'x-fas fa-search',
					ui: 'default-small',
					hidden: true,
					listeners: {
						click: 'onView'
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
			itemId: 'grid_PartnerList',
			flex: 1,
			bind: {
				store: '{gridStore_PartnerList}'
			},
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
									fieldLabel: replaceLocale('파트너'),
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
											itemId: 'tf_VdCd',
											fieldLabel: replaceLocale('파트너'),
											inputType: 'search',
											checkChangeBuffer: 300,
											enableKeyEvents: true,
											triggers: {
												search: {
													cls: 'x-form-search-trigger',
													handler: 'onSearch_Partner'
												}
											},
											listeners: {
												keyup: 'onKeyUp_VD_CD',
												change: function (field) {
													field.up('fieldcontainer').down('#df_VdNmCustom').setValue('');
												}
											}
										},
										{
											xtype: 'displayfield',
											itemId: 'df_VdNmCustom',
											name: 'VD_NM_LOC_CUSTOM',
											fieldStyle: 'font-weight:bold;'
										},
										{
											xtype: 'checkboxfield',
											itemId: 'cbf_MyPartner',
											boxLabel: 'My Partner',	
											inputValue: '1',
											checked: true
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
					text: replaceLocale('파트너코드'),
					dataIndex: 'VD_CD'
				},
				{
					text: replaceLocale('파트너명'),
					width: 200,
					dataIndex: 'VD_NM'
				},
				{
					text: replaceLocale('분류'),
					width: 300,
					dataIndex: 'CATE_NM'
				},
				{
					text: replaceLocale('통화'),
					align: 'center',
					dataIndex: 'CUR'
				},
				{
					text: replaceLocale('지역담당자'),
					dataIndex: 'AREA_USR_NM'
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('블랙리스트여부'),
					align: 'center',
					width: 120,
					dataIndex: 'BLAK_LIST_YN'
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('센터여부'),
					align: 'center',
					width: 75,
					dataIndex: 'CENTER_YN'
				}
			]
		},
		{
			xtype: 'grid',
			title: replaceLocale('표준공임 단가관리'),
			ui: 'light',
			iconCls: 'x-fas fa-grip-lines-vertical',
			flex: 1,
			bind: {
				store: '{gridStore_PriceManager}'
			},			
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1,
					listeners: {
						beforeedit: function (editor, context, eOpts) {
							if (context.field == 'VD_NM') {
								const record = context.record;
								if (record.data.STS == 'C') {
									return false;
								}
							}
						},
						edit: function (editor, context, eOpts) {
							if (context.field == 'PRICE' || context.field == 'CTP') {
								const record = context.record;
								context.record.set('LVL_AMT', record.data.PRICE + record.data.CTP);
							}
						}
					}
				},
				{
					ptype: 'gridexporter'
				}
			],
			tools: [
				{
					xtype: 'button',
					itemId: 'onAdd',
					margin: '0 5 0 0',
					text: replaceLocale('추가'),
					hidden: true
				},
				{
					xtype: 'button',
					itemId: 'onReg',
					margin: '0 5 0 0',
					text: replaceLocale('저장'),
					hidden: true
				},
				{
					xtype: 'button',
					itemId: 'onDelete',
					margin: '0 5 0 0',
					text: replaceLocale('삭제'),
					hidden: true
				}
			],
			columns: [
				{
					xtype: 'checkcolumn',
					text: replaceLocale('삭제'),
					dataIndex: 'DELETE'
				},
				{
					text: replaceLocale('파트너명'),
					width: 200,
					dataIndex: 'VD_NM',
					editor: null
				},
				{
					xtype: 'checkcolumn',
					text: replaceLocale('사용'),
					dataIndex: 'USE_YN'
				},
				{
					text: replaceLocale('레벨'),
					dataIndex: 'VALID_LVL_CD',
					align: 'center',
					editor: null
				},
				{
					xtype: 'numbercolumn',
					text: replaceLocale('공임'),
					dataIndex: 'PRICE'
				},
				{
					xtype: 'numbercolumn',
					text: 'CTP',
					dataIndex: 'CTP'
				},
				{
					xtype: 'numbercolumn',
					text: replaceLocale('공임총액'),
					dataIndex: 'LVL_AMT',
					editor: null
				},
				{
					text: replaceLocale('비고'),
					width: 300,
					dataIndex: 'REM'
				}
			]
		}
	]
});
