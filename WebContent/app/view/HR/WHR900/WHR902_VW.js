/***************************************************************************
 * 프로그램명 : 인사급여>인사정보>인사명령처리
 * 파  일  명 : WHR902_VW.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.07.04
 * 수정이력 
 *    1. 2019.07.04
 *       - 수정자   : 손다연
 *       - 수정내역 : 
   *    2. 2024.04.16
 *       - 수정자   : 김유진
 *       - 수정내역 : 

 * 설      명 : 인사명령처리 view
 ***************************************************************************/

Ext.define('iPlusERP.view.HR.WHR900.WHR902_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WHR902_VW',

	controller: 'WHR902',
	viewModel: 'WHR902',

	layout: {
		type: 'vbox',
		align: 'stretch'
	},

	dockedItems: [
		{
			xtype: 'commonToolbar2'
		}
	],

	tbar: [
		{
			xtype: 'fieldset',
			width: '100%',
			flex: 1,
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
				}
			},
			items: [
				{
					xtype: 'fieldcontainer',
					layout: {
						type: 'vbox',
						align: 'stretch'
					},
					items: [
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							defaults: {
								margin: '0 5 0 0'
							},
							items: [
								{
									xtype: 'combobox',
									itemId: 'cboPlant',
									beforeLabelTextTpl: [
										'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
									],
									fieldLabel: '회사명',
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{storeCombo_Plant}'
									},
									editable: false,
									enableKeyEvents: true,
								}
							]
						}
					]
				}
			],
		}
	],

	items: [
		{
			flex: 2,
			layout: {
				type: 'hbox',
				align: 'stretch'
			},
			padding: '0 0 10 0',
			items: [
				{
					xtype: 'treepanel',
					reference: 'treepanel',
					itemId: 'treepanel',
					padding: '0 0 0 10',
					width: 350,
					rootVisible: true,
					rowLines: true,
					useArrows: true,
					cls: 'treeClsDept',
					viewConfig: {
						stripeRows: true,
						enableTextSelection: false,
						toggleOnDblClick: false,
						loadMask: false,
						plugins: {
							treeviewdragdrop: {
								containerScroll: true
							}
						},
					},
					columns: [
						{
							xtype: 'treecolumn',
							text: replaceLocale('부서명'),
							flex: 1,
							dataIndex: 'text'
						},
						{
							text: replaceLocale('부서코드'),
							dataIndex: 'id',
							align: 'center',
							renderer: function (value, meta, record) {
								if (record.get('depth') >= 0) {
									meta.tdCls = 'fontImpotantCls';
									return value;
								}
							}
						}
					]
				},

				{
					xtype: 'gridpanel',
					itemId: 'grid_01',
					flex: 1,
					margin: '0 10 0 10',
					bind: {
						store: '{gridStore_01}'
					},
					viewConfig: {
						enableTextSelection: true,
						emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
						overItemCls: 'row-over-color-none'
					},
					tbar: [
						'->',
						{
							xtype: 'textfield',
							itemId: 'tf_EmpSearch01',
							fieldLabel: '사원명',
							margin: '0 10 0 0',
							enableKeyEvents: true,
							triggers: {
								clear: {
									cls: 'x-form-clear-trigger',
									hidden: true,
									hideOnReadOnly: false,
									handler: 'onClearTrigger2'
								}
							}
						},
						{
							xtype: 'button',
							itemId: 'btn_grid02_search',
							text: '조회',
							ui: 'btnCls_other2',
						}
					],
					columns: [
						{
							xtype: 'rownumberer',
						},
						{
							xtype: 'checkcolumn',
							dataIndex: 'SELECT',
							text: '선택',
							width: 50,
						},
						{
							dataIndex: 'DEPT_NAME',
							text: '부서명',
							width: 120,
						},
						{
							dataIndex: 'LEVEL_NAME',
							text: '직위',
							width: 80,
						},
						{
							dataIndex: 'EM_NO',
							text: '사원번호',
							width: 80,
							align: 'center',
							renderer: function (value, meta, record) {
								meta.tdCls = 'fontImpotantCls';
								return value;
							}
						},
						{
							dataIndex: 'EM_NAME',
							text: '이름',
							width: 80,
							align: 'center'
						},
						{
							text: "영문이름",
							width: 120,
							dataIndex: 'ENGLISH_NAME',
							hidden: true
						},
						{
							text: "닉네임",
							width: 120,
							dataIndex: 'NICK_NAME',
							hidden: true
						},
						{
							dataIndex: 'FACTORY_NAME',
							text: '사업장',
							width: 120,
							align: 'center'
						}
					],
				},
				{
					itemId: 'panel_Btn',
					width: 50,
					layout: {
						type: 'vbox',
						align: 'center',
						pack: 'center'
					},
					style: 'border-left:1px solid #eee;border-right:1px solid #eee;',
					items: [
						{
							xtype: 'button',
							itemId: 'btn_Right',
							iconCls: 'x-fa fa-angle-right',
						},
						{
							xtype: 'button',
							itemId: 'btn_DoubleRight',
							margin: '5 0 20 0',
							iconCls: 'x-fa fa-angle-double-right',
						},
						{
							xtype: 'button',
							itemId: 'btn_Left',
							iconCls: 'x-fa fa-angle-left',
						},
						{
							xtype: 'button',
							itemId: 'btn_DoubleLeft',
							margin: '5 0 0 0',
							iconCls: 'x-fa fa-angle-double-left',
						}
					]
				},
				{
					xtype: 'gridpanel',
					itemId: 'grid_02',
					flex: 1.5,
					margin: '65 10 0 10',
					bind: {
						store: '{gridStore_02}'
					},
					viewConfig: {
						emptyText: '<center>데이터가 없습니다.</center>',
						stripeRows: true,
						enableTextSelection: false
					},
					plugins: [
						{
							ptype: 'cellediting',
							clicksToEdit: 1
						}
					],
					columns: [
						{
							xtype: 'rownumberer',
						},
						{
							xtype: 'checkcolumn',
							dataIndex: 'DELETE',
							text: '삭제'
						},
						{
							dataIndex: 'DEPT_NAME',
							text: '부서명',
							width: 100,
						},
						{
							dataIndex: 'LEVEL_NAME',
							text: '직위',
							width: 60,
						},
						{
							dataIndex: 'EM_NAME',
							text: '이름',
							width: 120,
						},
						{
							text: "영문이름",
							width: 120,
							dataIndex: 'ENGLISH_NAME'
						},
						{
							text: "닉네임",
							width: 120,
							dataIndex: 'NICK_NAME'
						},
						{
							xtype: 'datecolumn',
							dataIndex: 'RCD_DATE',
							text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>명령일',
							width: 100,
							editor: {
								xtype: 'datefield',
								editable: false,
								allowBlank: false
							},
							cls: 'editColumnCls',
						},
						{
							dataIndex: 'RCD_NAME',
							text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>명령항목',
							width: 100,
							cls: 'editColumnCls',
							editor: {
								xtype: 'textfield',
								editable: false,
								triggers: {
									search: {
										cls: 'x-form-search-trigger',
										handler: 'onOpenWindow',
									}
								}
							},
						},
						{
							dataIndex: 'CH_ITEM_NAME',
							text: '변경항목',
							width: 100
						},
						{
							dataIndex: 'PRE_ITEM_NAME',
							text: '명령前',
							width: 100
						},
						{
							dataIndex: 'POS_ITEM_NAME',
							text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>명령後',
							width: 100,
							cls: 'editColumnCls',
							editor: {
								xtype: 'textfield',
								editable: false,
								triggers: {
									search: {
										cls: 'x-form-search-trigger',
										handler: 'onOpenWindow',
									}
								}
							}
						}
					]
				},

			]
		},
		{
			xtype: 'gridpanel',
			itemId: 'grid_03',
			flex: 1,
			title: '최근 인사명령 처리 내역',
			bind: {
				store: '{gridStore_03}'
			},
			tools: [
				{
					xtype: 'datefield',
					itemId: 'df_FROM',
					fieldLabel: '처리일',
					value: new Date(),
				},
				{
					xtype: 'datefield',
					itemId: 'df_TO',
					value: new Date(),
					padding: '0 5 0 0'
				},
				{
					xtype: 'textfield',
					itemId: 'tf_EmpSearch02',
					fieldLabel: '사원명',
					labelWidth: 90,
					inputType: 'search',
					enableKeyEvents: true,
				},
				{
					xtype: 'button',
					itemId: 'btn_Search02',
					ui: 'btnCls_other2',
					text: '조회'
				},
			],
			viewConfig: {
				enableTextSelection: true,
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
				overItemCls: 'row-over-color-none',
				plugins: {
					gridviewdragdrop: {
						containerScroll: true
					}
				}
			},
			columns: [
				{
					xtype: 'rownumberer',
					minWidth: 50,
				},
				{
					xtype: 'datecolumn',
					dataIndex: 'FINAL_OPTIME',
					text: '처리일',
					align: 'center',
					minWidth: 100,
				},
				{
					dataIndex: 'EM_NAME',
					text: '사원명',
					minWidth: 100,
				},
				{
					dataIndex: 'RCD_DATE',
					text: '명령일',
					minWidth: 100,
				},
				{
					dataIndex: 'RCD_NAME',
					text: '명령항목',
					minWidth: 100,
				},
				{
					dataIndex: 'CH_ITEM',
					text: '변경항목',
					minWidth: 100,
				},
				{
					dataIndex: 'PRE_ITEM_NAME',
					text: '명령前',
					minWidth: 100,
				},
				{
					dataIndex: 'POS_ITEM_NAME',
					text: '명령後',
					minWidth: 100
				},
				{
					dataIndex: 'FINAL_OPMAN_NAME',
					text: '등록자',
					minWidth: 100
				},
				//				{
				//					xtype: 'checkcolumn',
				//					dataIndex: 'DELETE_FLAG',
				//					text: '삭제',
				//					style: 'text-align:center;',
				//					align: 'center',
				//					width: 50,
				//					menuDisabled: true,
				//					sortable: false,
				//					renderer: function(value, metaData, record, row, col) {
				//						var chItem = record.data['CH_GBN'];
				//						
				//						if (chItem == 'PLANT_CODE' || chItem == 'JOIN_DATE') {
				//							metaData['tdCls'] = 'x-item-disabled';
				//						} else {
				//							metaData['tdCls'] = '';
				//						}
				//						
				//						return new Ext.ux.CheckColumn().renderer(value);
				//					}
				//				}
			]
		}
	]
});