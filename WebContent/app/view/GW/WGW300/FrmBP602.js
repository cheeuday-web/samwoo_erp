Ext.define('iPlusERP.view.GW.WGW300.FrmBP602', {
	extend: 'Ext.Panel',
	xtype: 'FrmBP602',
	title: replaceLocale('게시판 목록'),
	controller: 'FrmBP602',
	viewModel: {
		type: 'FrmBP602',
		data: {
			MODULE_ID: 'W0000',
			FORM_ID: 'FrmBP602'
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
			items: [
				{
					xtype: 'component',
					itemId: 'cp_Depth'
				},
				'->',
				{
					xtype: 'button',
					text: replaceLocale('조회'),
					itemId: 'onView',
					iconCls: 'x-fas fa-search',
					margin: '0 5 0 0',
					ui: 'default-small',
					listeners: {
						click: 'onView'
					}
				},
				{
					xtype: 'button',
					itemId: 'onCmdWrite',
					text: replaceLocale('글쓰기'),
					iconCls: 'x-fas fa-save',
					margin: '0 5 0 0',
					ui: 'default-small',
					listeners: {
						click: 'onCmdWrite'
					}
				},
				{
					xtype: 'closeButton',
					itemId: 'btn_Close'
				}
			]
		}
	],

	items: [
		// {
		// 	xtype: 'container',
		// 	itemId: 'ctIssueList',
		// 	defaults: {
		//         iconAlign: 'top'
		//     },
		// 	layout: 'hbox',
		// 	margin: '0 5 5 5',
		// 	autoScroll:true	
		// },
		{
			xtype: 'grid',
			itemId: 'grid_IssueList',
			flex: 1,
			bind: {
				store: '{gridStore_IssueList}'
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
									fieldLabel: replaceLocale('작성일'),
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
											xtype: 'datefield',
											itemId: 'df_Start',
											fieldLabel: 'Start',
											value: Ext.Date.add(new Date(), Ext.Date.YEAR, -1),
											inputType: 'search',
											allowBlank: false
										},
										{
											xtype: 'datefield',
											itemId: 'df_End',
											fieldLabel: 'End',
											padding: '0 0 0 10',
											value: new Date(),
											inputType: 'search',
											allowBlank: false
										}
									]
								},
								{
									xtype: 'textfield',
									itemId: 'searchField',
									fieldLabel: replaceLocale('통합검색'),
									emptyText: replaceLocale('제목, 작성자 검색'),
									inputType: 'search',
									checkChangeBuffer: 300,
									width: 300,
									enableKeyEvents: true,
									listeners: {
										keyup: 'onKeyUp_Search'
									}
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
					text: replaceLocale('관리번호'),
					width: 120,
					dataIndex: 'COMMENT_NO',
					align: 'center',
					renderer: function (value, meta, record) {
						meta.tdCls = 'fontImpotantCls';
						return value;
					}
				},
				{
					width: 35,
					align: 'center',
					dataIndex: 'FILE_CNT',
					filter: null,
					renderer: function (value) {
						if (value > 0) {
							value = '<i class="fa fa-paperclip" aria-hidden="true" style="font-size:14px;"></i>';
							return value;
						}
					}
				},
				{
					text: replaceLocale('제목'),
					flex: 1,
					align: 'left',
					dataIndex: 'COMMENT_TITLE',
					renderer: function (value, meta, record, rowIndex) {
						var COMMENT_TITLE = record.get('COMMENT_TITLE');
						if (checkingExists(COMMENT_TITLE)) {
							value = '<i class="fa fa-file-image-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
						} else {
							value = '<i class="fa fa-file-text-o" aria-hidden="true" style="font-size:14px;"></i> ' + value;
						}

						if (record.get('REPLY_CNT') > 0) {
							value = value + ' <span style="color:#35BAF6">(' + record.get('REPLY_CNT') + ')</span>';
						}

						if (record.get('ME_VIEW_FLAG') == 0) {
							value = value + ' <img src=resources/images/new2.png>';
						}

						return value;
					}
				},
				{
					text: replaceLocale('작성자'),
					align: 'center',
					dataIndex: 'USR_NM'
				},
				{
					text: replaceLocale('작성일시'),
					width: 120,
					align: 'center',
					dataIndex: 'OPTIME',
					renderer: function (value) {
						if (value.replace(/\s/g, "") != "") {
							value = value.substring(0, 4) + '-' + value.substring(4, 6) + '-' + value.substring(6, 8) + ' ' + value.substring(8, 10) + ':' + value.substring(10, 12);
						}
						return value;
					}
				},
				{
					text: replaceLocale('조회'),
					width: 50,
					align: 'center',
					dataIndex: 'VIEW_CNT'
				}
			]
		}
	]
});