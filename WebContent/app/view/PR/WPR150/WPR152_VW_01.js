Ext.define('iPlusERP.view.PR.WPR150.WPR152_VW_01', {
	extend: 'Ext.panel.Panel',
	xtype: 'WPR152_VW_01',

	controller: 'WPR152_CT_01',
	viewModel: {
		type: 'WPR152_ST_01'
	},

	layout: {
		type: 'hbox',
		align: 'stretch'
	},

	dockedItems: [
		{
			xtype: 'commonToolbar2',
		}
	],
	items: [
		{
			xtype: 'treepanel',
			itemId: 'tree_01',
			rootVisible: false,
			useArrows: true,
			rowLines: true,
			columnLines: true,
			title: '<span style="font-weight:bold;color:#3892D4;">|</span> 자산현황',
			ui: 'light',
			region: 'west',
			width: 300,
			collapsible: true,
			collapseDirection: 'left',
			collapsed: true,
			hidden: true,
			style: 'border-right:1px solid #F2F2F2;',
			viewConfig: {
				enableTextSelection: true,
				emptyText: '<center>' + '데이터가 없습니다.' + '</center>',
				columnLines: true,
				trackOver: false,
				listeners: {
					itemcontextmenu: 'onitemcontextmenu_01',
					select: 'onitemclick',
				}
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
							} else if (context.field == 'SORT_ORD') {
								if (context.record.data.depth == 1) {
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
					title: '상세검색',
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
									fieldLabel: '통합검색',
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
											fieldLabel: '통합검색',
											emptyText: '분류명 검색',
											inputType: 'search',
											checkChangeBuffer: 300,
											width: 140,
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
					text: '분류명',
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false,
					dataIndex: 'CATE_NM',
					renderer: 'onRenderer_Search'
				}
			]
		},
		{
			xtype: 'panel',
			flex: 1,
			layout: {
				type: 'vbox',
				align: 'stretch'
			},
			region: 'center',
			items: [
				{
					xtype: 'form',
					itemId: 'form_01',
					flex: 0.75,
					margin: '0 0 2 0',
					layout: {

						type: 'vbox',
						align: 'stretch'
					},
					items: [
						{
							xtype: 'fieldset',
							margin: '0 10 5 10',
							flex: 1,
							layout: {
								type: 'hbox',
								align: 'stretch'
							},
							collapsible: false,
							items: [
								{
									xtype: 'fieldcontainer',
									margin: '0 5 0 0',
									layout: {
										type: 'vbox',
										padding: '10 0 1 0'
									},
									defaults: {
										labelAlign: 'right',
										labelSeparator: ' ',
										labelWidth: 90,
										margin: '0 0 1 0'
									},
									items: [
										{
											xtype: 'fieldcontainer',
											margin: '0 1 0 0',
											layout: {
												type: 'hbox',
												padding: '0 0 1 0'
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [
												{
													xtype: 'combobox',
													itemId: 'cboPlant',
													fieldLabel: '회사코드',
													labelAlign: 'right',
													labelSeparator: ' ',
													labelWidth: 90,
													editable: false,
													enableKeyEvents: true,
													queryMode: 'local',
													displayField: 'CODE_NAME_FULL',
													valueField: 'CODE_ID2',
													bind: {
														store: '{storeCombo_Plant}'
													},
													readOnlyCls: 'fieldReadOnlyCls01',
													value: '000001'
													// readOnly: true
													// hidden: true,
												},
												{
													xtype: 'component',
													hidden: true,
													html: '<form id="printForm_WPR152_01">'
														+ '<input name="EQUIP_SYS_CD">'
														+ '<input name="OPMAN_CODE">'
														+ '</form>'
												},
												{
													xtype: 'textfield',
													name: 'FACTORY_CODE',
													hidden: true
												},
												{
													xtype: 'textfield',
													name: 'OPMAN_CODE',
													hidden: true
												},
												{
													xtype: 'textfield',
													name: 'IUD',
													hidden: true
												},
												{
													xtype: 'button',
													itemId: 'btn_addNewCode',
													text: '다른 코드로 저장',
													disabled: true
												}
											]
										},
										{
											xtype: 'fieldcontainer',
											margin: '0 1 0 0',
											layout: {
												type: 'hbox',
												padding: '0 0 1 0'
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [
												{
													xtype: 'textfield',
													itemId: 'equidField',
													name: 'EQUIP_SYS_CD',
													fieldLabel: '시스템코드',
													editable: false,
													triggers: {
														search: {
															cls: "x-form-search-trigger",
															handler: "onOpenWindow",
														},
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															handler: 'onClearTrigger'
														}
													}
												},
												{
													xtype: 'combobox',
													name: 'STATUS_FLAG',
													fieldLabel: '상태',
													beforeLabelTextTpl: [
														'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
													],
													queryMode: 'local',
													displayField: 'CODE_NAME_FULL',
													valueField: 'CODE_ID2',
													bind: {
														store: '{storeCombo_Status}'
													},
													editable: false,
													allowBlank: false,
													triggers: {
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															hideOnReadOnly: false,
															handler: 'onClearTrigger'
														}
													}
												},
											]
										},
										{
											xtype: 'fieldcontainer',
											margin: '0 1 0 0',
											layout: {
												type: 'hbox',
												padding: '0 0 1 0'
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [
												{
													xtype: 'textfield',
													name: 'EQUIP_CD',
													fieldLabel: '관리번호'
												},
												{
													xtype: 'combobox',
													name: 'COMPANY_CODE',
													fieldLabel: '사업장',
													beforeLabelTextTpl: [
														'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
													],
													queryMode: 'local',
													displayField: 'CODE_NAME_FULL',
													valueField: 'CODE_ID2',
													bind: {
														store: '{storeCombo_Company}'
													},
													editable: false,
													allowBlank: false,
													triggers: {
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															hideOnReadOnly: false,
															handler: 'onClearTrigger'
														}
													}
												},
												{
													xtype: 'textfield',
													name: 'AC_ADMIN_NO',
													fieldLabel: '회계관리번호',
													hidden: true
												}
											]
										},
										{
											xtype: 'textfield',
											name: 'EQUIP_NM',
											fieldLabel: '품명',
											beforeLabelTextTpl: [
												'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
											],
											width: 530,
											allowBlank: false
										},
										{
											xtype: 'textfield',
											name: 'EQUIP_SPEC',
											fieldLabel: '모델',
											width: 530
										},
										{
											xtype: 'fieldcontainer',
											margin: '0 1 0 0',
											layout: {
												type: 'hbox',
												padding: '0 0 1 0'
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [
												{
													xtype: 'textfield',
													name: 'SPEC',
													fieldLabel: '규격1'
												},
												{
													xtype: 'textfield',
													name: 'SPEC2',
													fieldLabel: '규격2'
												}
											]
										},
										{
											xtype: 'fieldcontainer',
											layout: {
												type: 'hbox',
												align: 'stretch',
												padding: 0
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [
												{
													xtype: 'textfield',
													name: 'MAK_CUST',
													fieldLabel: '제조사'
												},
												{
													xtype: 'textfield',
													name: 'PROD_NO',
													fieldLabel: '제조번호'
												}
											]
										},
										{
											xtype: 'fieldcontainer',
											layout: {
												type: 'hbox',
												align: 'stretch',
												padding: 0
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [
												{
													xtype: 'textfield',
													name: 'PRODUCT_NATION',
													fieldLabel: '제조국가',
													hidden: true,
												},
												{
													xtype: 'numberfield',
													name: 'MOTOR_CNT',
													fieldLabel: '설비모터수',
													format: '0,000',
													decimalPrecision: 0,
													maskRe: /[0-9.]/,
													value: 0,
													maxValue: 99,
													minValue: 0,
													hidden: true,
												}
											]
										},
										{
											xtype: 'fieldcontainer',
											layout: {
												type: 'hbox',
												align: 'stretch',
												padding: 0
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [
												{
													xtype: 'combobox',
													itemId: 'cbo_Work',
													name: 'cbo_Work',
													fieldLabel: '공정',
													labelAlign: 'right',
													labelSeparator: ' ',
													labelWidth: 90,
													margin: '0 0 0 0',
													width: 265,
													queryMode: 'local',
													displayField: 'CODE_NAME',
													valueField: 'CODE_ID',
													bind: {
														store: '{cboStore_Work}'
													},
													triggers: {
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															handler: 'onClearTrigger'
														}
													},
													hidden: true,
												},

											]
										},
										{
											xtype: 'fieldcontainer',
											hidden: true,
											layout: {
												type: 'hbox',
												align: 'stretch',
												padding: 0
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [
												{
													xtype: 'numberfield',
													name: 'USE_AMOUNT_H',
													fieldLabel: '수량',
													fieldStyle: 'text-align:right;',
													format: '0,000',
													maskRe: /[0-9.]/,
													decimalPrecision: 0,
													hideTrigger: true,
													keyNavEnabled: false,
													mouseWheelEnabled: false
												},
												{
													xtype: 'combobox',
													name: 'PROD_DEPT',
													fieldLabel: '생산팀',
													beforeLabelTextTpl: [
														'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
													],
													queryMode: 'local',
													displayField: 'CODE_NAME_FULL',
													valueField: 'CODE_ID2',
													bind: {
														store: '{storeCombo_ProdDept}'
													},
													editable: false,
													triggers: {
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															hideOnReadOnly: false,
															handler: 'onClearTrigger'
														}
													}
												}
											]
										},
										{
											xtype: 'fieldcontainer',
											// hidden: true,
											layout: {
												type: 'hbox',
												align: 'stretch',
												padding: 0
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [
												{
													xtype: 'textfield',
													name: 'MNG_DEPT_NAME',
													fieldLabel: '관리부서',
													beforeLabelTextTpl: [
														'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
													],
													editable: false,
													triggers: {
														search: {
															cls: "x-form-search-trigger",
															handler: "onOpenWindow",
														},
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															handler: 'onClearTrigger'
														}
													}
												},
												{
													xtype: 'textfield',
													name: 'MNG_DEPT',
													hidden: true
												},
												{
													xtype: 'textfield',
													name: 'USE_DEPT_NAME',
													fieldLabel: '사용부서',
													editable: false,
													triggers: {
														search: {
															cls: "x-form-search-trigger",
															handler: "onOpenWindow",
														},
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															handler: 'onClearTrigger'
														}
													}
												},
												{
													xtype: 'textfield',
													name: 'USE_DEPT',
													hidden: true
												}
											]
										},



										{
											xtype: 'textfield',
											name: 'SETUP_PLACE_NAME3',
											fieldLabel: '설치위치(소)',
											beforeLabelTextTpl: [
												'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
											],
											editable: false,
											//    	    	    						allowBlank: false,
											triggers: {
												search: {
													cls: 'x-fa fa-search',
													hideOnReadOnly: false,
													handler: 'onOpenWindow'
												},
												clear: {
													cls: 'x-form-clear-trigger',
													hidden: true,
													hideOnReadOnly: false,
													handler: 'onClearTrigger'
												}
											},
											hidden: true,
										},
										{
											xtype: 'textfield',
											name: 'SETUP_PLACE_KIND3',
											hidden: true
										},
										{
											xtype: 'fieldcontainer',
											layout: {
												type: 'hbox',
												align: 'stretch',
												padding: 0
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90,
												editable: false,
												readOnlyCls: 'fieldReadOnlyCls01',
												readOnly: true
											},
											items: [
												{
													xtype: 'textfield',
													name: 'FINAL_OPMAN_NAME',
													fieldLabel: '최종 등록자',
													readOnly: true,
													readOnlyCls: 'fieldReadOnlyCls',
												},
												{
													xtype: 'datefield',
													name: 'FINAL_OPTIME',
													fieldLabel: '최종 등록일시',
													format: 'Y-m-d',
													readOnly: true,
													readOnlyCls: 'fieldReadOnlyCls',
												}
											]
										},
									]
								},
								{
									xtype: 'fieldcontainer',
									margin: 0,
									layout: {
										type: 'vbox',
										padding: '10 0 1 0'
									},
									defaults: {
										labelAlign: 'right',
										labelSeparator: ' ',
										labelWidth: 90,
										margin: '0 0 1 0'
									},
									items: [

										{
											xtype: 'fieldcontainer',
											layout: {
												type: 'hbox',
												align: 'stretch',
												padding: 0
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [

												{
													xtype: 'radiogroup',
													itemId: 'rd_01',
													name: 'USE_FLAG',
													fieldLabel: '사용여부',
													beforeLabelTextTpl: [
														'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
													],
													columns: [80, 80, 80],
													items: [
														{ boxLabel: '사용', name: 'USE_FLAG', inputValue: '1', checked: true },
														{ boxLabel: '미사용', name: 'USE_FLAG', inputValue: '0' },
														{ boxLabel: '판매', name: 'USE_FLAG', inputValue: '2' }
													],
													allowBlank: false,
													simpleValue: true
												}
											]
										},
										{
											xtype: 'fieldcontainer',
											layout: {
												type: 'hbox',
												align: 'stretch',
												padding: 0
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [
												{
													xtype: 'textfield',
													name: 'EQUIP_KIND_NAME',
													fieldLabel: '대분류',
													beforeLabelTextTpl: [
														'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
													],
													editable: false,
													allowBlank: false,
													triggers: {
														search: {
															cls: "x-form-search-trigger",
															handler: "onOpenWindow",
														},
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															handler: 'onClearTrigger'
														}
													}
												},
												{
													xtype: 'textfield',
													name: 'EQUIP_KIND',
													hidden: true
												},
												{
													xtype: 'textfield',
													name: 'EQUIP_KIND_NAME2',
													fieldLabel: '중분류',
													beforeLabelTextTpl: [
														'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
													],
													editable: false,
													allowBlank: false,
													triggers: {
														search: {
															cls: "x-form-search-trigger",
															handler: "onOpenWindow",
														},
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															handler: 'onClearTrigger'
														}
													}
												},
												{
													xtype: 'textfield',
													name: 'EQUIP_KIND2',
													hidden: true
												},


											]
										},
										{
											xtype: 'fieldcontainer',
											hidden: true,
											layout: {
												type: 'hbox',
												align: 'stretch',
												padding: 0
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [
												{
													xtype: 'textfield',
													name: 'EQUIP_KIND_NAME3',
													fieldLabel: '소분류',
													editable: false,
													triggers: {
														search: {
															cls: "x-form-search-trigger",
															handler: "onOpenWindow",
														},
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															handler: 'onClearTrigger'
														}
													}
												},
												{
													xtype: 'textfield',
													name: 'EQUIP_KIND3',
													hidden: true
												}
											]
										},
										{
											xtype: 'fieldcontainer',
											layout: {
												type: 'hbox',
												align: 'stretch',
												padding: 0
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [
												{
													xtype: 'textfield',
													name: 'SETUP_PLACE_NAME1',
													fieldLabel: '설치위치(대)',
													editable: false,
													triggers: {
														search: {
															cls: "x-form-search-trigger",
															handler: "onOpenWindow",
														},
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															handler: 'onClearTrigger'
														}
													}
												},
												{
													xtype: 'textfield',
													name: 'SETUP_PLACE_KIND1',
													hidden: true
												},
												{
													xtype: 'textfield',
													fieldLabel: '설치위치(중)',
													name: 'SETUP_PLACE_NAME2',
													editable: false,
													triggers: {
														search: {
															cls: "x-form-search-trigger",
															handler: "onOpenWindow",
														},
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															handler: 'onClearTrigger'
														}
													}
												},
												{
													xtype: 'textfield',
													name: 'SETUP_PLACE_KIND2',
													hidden: true
												}
											]
										},
										{
											xtype: 'fieldcontainer',
											layout: {
												type: 'hbox',
												align: 'stretch',
												padding: 0
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [
												{
													xtype: 'textfield',
													name: 'MANAGER1_NAME',
													fieldLabel: '관리담당자(정)',
													editable: false,
													triggers: {
														search: {
															cls: "x-form-search-trigger",
															handler: "onOpenWindow",
														},
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															handler: 'onClearTrigger'
														}
													}
												},
												{
													xtype: 'textfield',
													name: 'MANAGER1_CODE',
													hidden: true
												},
												{
													xtype: 'textfield',
													name: 'MANAGER2_NAME',
													fieldLabel: '관리담당자(부)',
													editable: false,
													triggers: {
														search: {
															cls: "x-form-search-trigger",
															handler: "onOpenWindow",
														},
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															handler: 'onClearTrigger'
														}
													}
												},
												{
													xtype: 'textfield',
													name: 'MANAGER2_CODE',
													hidden: true
												}
											]
										},
										{
											xtype: 'fieldcontainer',
											layout: {
												type: 'hbox',
												align: 'stretch',
												padding: 0
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [
												{
													xtype: 'textfield',
													name: 'PUR_CUST_NAME',
													fieldLabel: '구매처',
													editable: false,
													triggers: {
														search: {
															cls: "x-form-search-trigger",
															handler: "onOpenWindow",
														},
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															handler: 'onClearTrigger'
														}
													}
												},
												{
													xtype: 'textfield',
													name: 'PUR_CUST',
													fieldLabel: '구매처 코드',
													hidden: true
												},
												{
													xtype: 'datefield',
													name: 'PUR_DATE',
													fieldLabel: '구매일',
													format: 'Y-m-d'
												}
											]
										},
										{
											xtype: 'fieldcontainer',
											hidden: true,
											layout: {
												type: 'hbox',
												align: 'stretch',
												padding: 0
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [

												{
													xtype: 'textfield',
													name: 'AC_GBN_CODE',
													hidden: true
												},
												{
													xtype: 'numberfield',
													name: 'PUR_AMOUNT3',
													fieldLabel: '회계금액',
													fieldStyle: 'text-align:right;',
													format: '0,000',
													maskRe: /[0-9.]/,
													decimalPrecision: 0,
													hideTrigger: true,
													keyNavEnabled: false,
													mouseWheelEnabled: false
												}
											]
										},
										{
											xtype: 'fieldcontainer',
											layout: {
												type: 'hbox',
												align: 'stretch',
												padding: 0
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [
												{
													xtype: 'numberfield',
													name: 'PUR_AMOUNT',
													fieldLabel: '구매가격',
													fieldStyle: 'text-align:right;',
													format: '0,000',
													maskRe: /[0-9.]/,
													decimalPrecision: 0,
													hideTrigger: true,
													keyNavEnabled: false,
													mouseWheelEnabled: false
												},
												{
													xtype: 'textfield',
													name: 'AC_GBN_NAME',
													fieldLabel: '회계자산구분',
													beforeLabelTextTpl: [
														'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
													],
													editable: false,
													allowBlank: false,
													triggers: {
														search: {
															cls: "x-form-search-trigger",
															handler: "onOpenWindow",
														},
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															handler: 'onClearTrigger'
														}
													}
												},
												{
													xtype: 'numberfield',
													name: 'PUR_AMOUNT2',
													fieldLabel: '국고보조금',
													fieldStyle: 'text-align:right;',
													format: '0,000',
													maskRe: /[0-9.]/,
													decimalPrecision: 0,
													hideTrigger: true,
													keyNavEnabled: false,
													mouseWheelEnabled: false,
													hidden: true
												}
											]
										},

										{
											xtype: 'fieldcontainer',
											height: 100,
											width: 530,
											margin: 0,
											layout: {
												type: 'hbox',
												align: 'stretch'
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90
											},
											items: [
												{
													xtype: 'textareafield',
													name: 'BIGO',
													fieldLabel: '설비용량<br> / 기타<br>기재사항',
													flex: 1
												}
											]
										}
									]
								},
								{
									xtype: 'fieldcontainer',
									margin: 0,
									layout: {
										type: 'vbox',
										padding: '10 0 1 0'
									},
									items: [
										{
											xtype: 'fieldcontainer',
											margin: 0,
											layout: {
												type: 'vbox',
												padding: '10 0 1 0'
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90,
												margin: '0 0 1 0'
											},
											items: [
												{
													xtype: 'combobox',
													name: 'INS_ITEM',
													fieldLabel: '검교정항목',
													queryMode: 'local',
													displayField: 'CODE_NAME_FULL',
													valueField: 'CODE_ID2',
													hidden: true,
													bind: {
														store: '{storeCombo_INS_ITEM}'
													},
													// editable: false,
													allowBlank: true,
													triggers: {
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															hideOnReadOnly: false,
															handler: 'onClearTrigger'
														}
													}
												},
												{
													xtype: 'combobox',
													name: 'INS_TERM',
													fieldLabel: '검교정주기',
													queryMode: 'local',
													displayField: 'CODE_NAME_FULL',
													valueField: 'CODE_ID2',
													hidden: true,
													bind: {
														store: '{storeCombo_INS_TERM}'
													},
													// editable: false,
													allowBlank: true,
													triggers: {
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															hideOnReadOnly: false,
															handler: 'onClearTrigger'
														}
													}
												},
												{
													xtype: 'combobox',
													name: 'INS_METHOD',
													fieldLabel: '검교정방법',
													queryMode: 'local',
													displayField: 'CODE_NAME_FULL',
													valueField: 'CODE_ID2',
													hidden: true,
													bind: {
														store: '{storeCombo_INS_METHOD}'
													},
													editable: false,
													allowBlank: true,
													triggers: {
														clear: {
															cls: 'x-form-clear-trigger',
															hidden: true,
															hideOnReadOnly: false,
															handler: 'onClearTrigger'
														}
													}
												},
											]
										},
										{
											xtype: 'fieldset',
											title: '<span style="font-weight:bold;color:#3892D4;">|</span> 검/교정 예약설정',
											style: 'border:2px solid ' + gPointColor2,
											flex: 0.5,
											ui: 'light',
											margin: '0 0 10 10',
											hidden: true,
											layout: {
												type: 'vbox',
												padding: '0 0 0 0'
											},
											defaults: {
												labelAlign: 'right',
												labelSeparator: ' ',
												labelWidth: 90,
												margin: '0 0 1 10'
											},
											items: [
												{
													xtype: 'fieldcontainer',
													layout: {
														type: 'vbox',
														align: 'stretch',
														padding: 0
													},
													defaults: {
														labelAlign: 'right',
														labelSeparator: ' ',
														labelWidth: 90
													},
													items: [

														{
															xtype: 'radiogroup',
															name: 'INSPECT_FLAG',
															fieldLabel: '검/교정여부',
															beforeLabelTextTpl: [
																'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
															],
															columns: [80, 80],
															items: [
																{ boxLabel: '관리함', inputValue: '1', checked: true },
																{ boxLabel: '관리안함', inputValue: '0' }
															],
															simpleValue: true
														},
														{
															xtype: 'fieldcontainer',
															layout: 'hbox',
															margin: '0 0 0 0',
															hidden: false,
															items: [
																{
																	xtype: 'datefield',
																	margin: '0 0 0 0',
																	name: 'INSPECT_DATE',
																	fieldLabel: '검교정일',
																	format: 'Y-m-d',
																	labelAlign: 'right',
																	labelSeparator: ' '
																},
																{
																	xtype: 'fieldcontainer',
																	layout: 'hbox',
																	margin: '0 0 0 0',
																	items: [
																		{
																			xtype: 'numberfield',
																			name: 'NOTICE_CNT',
																			fieldLabel: ' ',
																			labelAlign: 'right',
																			labelSeparator: ' ',
																			labelWidth: 0,
																			width: 40,
																			format: '0,000',
																			decimalPrecision: 0,
																			hideTrigger: true,
																			keyNavEnabled: false,
																			mouseWheelEnabled: false
																		},
																		{
																			xtype: 'displayfield',
																			margin: '0 0 0 1',
																			height: 20,
																			value: '일 전 알림'
																		},
																	]
																},

															]
														},
														{
															xtype: 'fieldcontainer',
															layout: 'hbox',
															items: [
																{
																	xtype: 'textfield',
																	name: 'CALIBRATION_CNT',
																	padding: 0,
																	labelAlign: 'right',
																	labelSeparator: ' ',
																	width: 150,
																	fieldLabel: '점검주기(년)',
																	readOnlyCls: 'fieldReadOnlyCls01',
																	readOnly: true
																},
																{
																	xtype: 'displayfield',
																	margin: '0 0 0 1',
																	height: 20,
																	value: '회'
																},
															],
															hidden: true
														},
														{
															xtype: 'fieldcontainer',
															layout: 'hbox',
															hidden: true,
															items: [
																{
																	xtype: 'fieldcontainer',
																	items: [
																		{
																			xtype: 'fieldcontainer',
																			layout: 'hbox',
																			margin: '0 0 0 0',
																			items: [
																				{
																					xtype: 'textfield',
																					name: 'MONTH1',
																					padding: 0,
																					labelAlign: 'right',
																					labelSeparator: ' ',
																					width: 150,
																					fieldLabel: '1월',
																				},
																				{
																					xtype: 'displayfield',
																					margin: '0 0 0 1',
																					height: 20,
																					value: '일'
																				}
																			]
																		},
																		{
																			xtype: 'fieldcontainer',
																			layout: 'hbox',
																			margin: '0 0 0 0',
																			items: [
																				{
																					xtype: 'textfield',
																					name: 'MONTH2',
																					padding: 0,
																					labelAlign: 'right',
																					labelSeparator: ' ',
																					width: 150,
																					fieldLabel: '2월',
																				},
																				{
																					xtype: 'displayfield',
																					margin: '0 0 0 1',
																					height: 20,
																					value: '일'
																				},
																			],
																		},
																		{
																			xtype: 'fieldcontainer',
																			layout: 'hbox',
																			margin: '0 0 0 0',
																			items: [
																				{
																					xtype: 'textfield',
																					itemId: 'tf_Month_03',
																					name: 'MONTH3',
																					padding: 0,
																					labelAlign: 'right',
																					labelSeparator: ' ',
																					width: 150,
																					fieldLabel: '3월',
																				},
																				{
																					xtype: 'displayfield',
																					margin: '0 0 0 1',
																					height: 20,
																					value: '일'
																				}
																			]
																		},
																		{
																			xtype: 'fieldcontainer',
																			layout: 'hbox',
																			margin: '0 0 0 0',
																			items: [
																				{
																					xtype: 'textfield',
																					itemId: 'tf_Month_04',
																					name: 'MONTH4',
																					padding: 0,
																					labelAlign: 'right',
																					labelSeparator: ' ',
																					width: 150,
																					fieldLabel: '4월',
																				},
																				{
																					xtype: 'displayfield',
																					margin: '0 0 0 1',
																					height: 20,
																					value: '일'
																				},
																			],
																		},
																		{
																			xtype: 'fieldcontainer',
																			layout: 'hbox',
																			margin: '0 0 0 0',
																			items: [
																				{
																					xtype: 'textfield',
																					itemId: 'tf_Month_05',
																					name: 'MONTH5',
																					padding: 0,
																					labelAlign: 'right',
																					labelSeparator: ' ',
																					width: 150,
																					fieldLabel: '5월',
																				},
																				{
																					xtype: 'displayfield',
																					margin: '0 0 0 1',
																					height: 20,
																					value: '일'
																				}
																			]
																		},
																		{
																			xtype: 'fieldcontainer',
																			layout: 'hbox',
																			margin: '0 0 0 0',
																			items: [
																				{
																					xtype: 'textfield',
																					name: 'MONTH6',
																					padding: 0,
																					labelAlign: 'right',
																					labelSeparator: ' ',
																					width: 150,
																					fieldLabel: '6월',
																				},
																				{
																					xtype: 'displayfield',
																					margin: '0 0 0 1',
																					height: 20,
																					value: '일'
																				},
																			],
																		}
																	]
																},
																{
																	xtype: 'fieldcontainer',
																	padding: '0 0 0 0',
																	items: [
																		{
																			xtype: 'fieldcontainer',
																			layout: 'hbox',
																			margin: '0 0 0 0',
																			items: [
																				{
																					xtype: 'textfield',
																					name: 'MONTH7',
																					labelAlign: 'right',
																					labelSeparator: ' ',
																					labelWidth: 50,
																					width: 100,
																					fieldLabel: '7월',
																				},
																				{
																					xtype: 'displayfield',
																					margin: '0 0 0 1',
																					height: 20,
																					value: '일'
																				}
																			]
																		},
																		{
																			xtype: 'fieldcontainer',
																			layout: 'hbox',
																			margin: '0 0 0 0',
																			items: [
																				{
																					xtype: 'textfield',
																					name: 'MONTH8',
																					labelAlign: 'right',
																					labelSeparator: ' ',
																					labelWidth: 50,
																					width: 100,
																					fieldLabel: '8월',
																				},
																				{
																					xtype: 'displayfield',
																					margin: '0 0 0 1',
																					height: 20,
																					value: '일'
																				},
																			],
																		},
																		{
																			xtype: 'fieldcontainer',
																			layout: 'hbox',
																			margin: '0 0 0 0',
																			items: [
																				{
																					xtype: 'textfield',
																					name: 'MONTH9',
																					labelAlign: 'right',
																					labelSeparator: ' ',
																					labelWidth: 50,
																					width: 100,
																					fieldLabel: '9월',
																				},
																				{
																					xtype: 'displayfield',
																					margin: '0 0 0 1',
																					height: 20,
																					value: '일'
																				}
																			]
																		},
																		{
																			xtype: 'fieldcontainer',
																			layout: 'hbox',
																			margin: '0 0 0 0',
																			items: [
																				{
																					xtype: 'textfield',
																					name: 'MONTH10',
																					labelAlign: 'right',
																					labelSeparator: ' ',
																					labelWidth: 50,
																					width: 100,
																					fieldLabel: '10월',
																				},
																				{
																					xtype: 'displayfield',
																					margin: '0 0 0 1',
																					height: 20,
																					value: '일'
																				},
																			],
																		},
																		{
																			xtype: 'fieldcontainer',
																			layout: 'hbox',
																			margin: '0 0 0 0',
																			items: [
																				{
																					xtype: 'textfield',
																					name: 'MONTH11',
																					labelAlign: 'right',
																					labelSeparator: ' ',
																					labelWidth: 50,
																					width: 100,
																					fieldLabel: '11월',
																				},
																				{
																					xtype: 'displayfield',
																					margin: '0 0 0 1',
																					height: 20,
																					value: '일'
																				}
																			]
																		},
																		{
																			xtype: 'fieldcontainer',
																			layout: 'hbox',
																			margin: '0 0 0 0',
																			items: [
																				{
																					xtype: 'textfield',
																					name: 'MONTH12',
																					labelAlign: 'right',
																					labelSeparator: ' ',
																					labelWidth: 50,
																					width: 100,
																					fieldLabel: '12월',
																				},
																				{
																					xtype: 'displayfield',
																					margin: '0 0 0 1',
																					height: 20,
																					value: '일'
																				},
																			],
																		}
																	]
																}
															]
														}
													]
												}
											]
										}
									]
								},

							]
						}
					]
				},
				{
					xtype: 'tabpanel',
					itemId: 'tabpanel_01',
					margin: '0 10 0 10',
					flex: 1,
					items: [
						{
							xtype: 'panel',
							itemId: 'panel_01',
							title: '실사이력',
							layout: {
								type: 'hbox',
								align: 'stretch'
							},
							items: [
								{
									xtype: 'gridpanel',
									itemId: 'grid_01',
									title: '실사등록',
									flex: 1,
									bind: {
										store: '{gridStore_01}'
									},
									viewConfig: {
										emptyText: '<center>데이터가 없습니다.</center>',
										stripeRows: true,
										enableTextSelection: true,
									},
									tools: [
										{
											xtype: 'button',
											itemId: 'btn_addRow01',
											text: '행 추가',
											margin: '0 5 5 0',
											ui: 'default-small',
											disabled: true
										},
										{
											xtype: 'button',
											itemId: 'btn_deleteRow01',
											text: '행 삭제',
											margin: '0 20 5 0',
											ui: 'default-small',
											disabled: true
										},
										{
											xtype: 'button',
											itemId: 'btn_onReg01',
											text: '저장',
											ui: 'default-small',
											disabled: true
										}
									],
									plugins: [
										{
											ptype: 'cellediting',
											clicksToEdit: 1
										}
									],
									columns: [
										{
											xtype: 'rownumberer',
											text: 'No',
											style: 'text-align:center;',
											align: 'center',
											width: 50,
											menuDisabled: true
										},
										{
											xtype: 'datecolumn',
											dataIndex: 'INSPECT_DATE',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>실사일',
											style: 'text-align:center;',
											align: 'center',
											width: 100,
											format: 'Y-m-d',
											menuDisabled: true,
											editor: {
												xtype: 'datefield',
												format: 'Y-m-d'
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'INSPECT_CHARGE_NAME',
											name: 'INSPECT_CHARGE_NAME',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>실사자',
											style: 'text-align:center;',
											align: 'left',
											menuDisabled: true,
											editor: {
												xtype: 'textfield',
												editable: false,
												triggers: {
													search: {
														cls: "x-form-search-trigger",
														handler: 'onOpenWindow'
													},
													clear: {
														cls: 'x-form-clear-trigger',
														hidden: true,
														hideOnReadOnly: false,
														handler: 'onClearTrigger'
													}
												}
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'INSPECT_CHARGE',
											text: '실사자코드',
											hidden: true,
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'STATUS_FLAG',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>상태',
											style: 'text-align:center;',
											align: 'center',
											menuDisabled: true,
											editor: {
												xtype: 'combobox',
												align: 'center',
												queryMode: 'local',
												displayField: 'CODE_NAME_FULL',
												valueField: 'CODE_ID2',
												bind: {
													store: '{storeCombo_Status}'
												},
												editable: false,
												triggers: {
													clear: {
														cls: 'x-form-clear-trigger',
														hidden: true,
														hideOnReadOnly: false,
														handler: 'onClearTrigger'
													}
												}
											},
											renderer: 'onRenderer_Combo01'
										},
										{
											xtype: 'gridcolumn',
											// dataIndex: 'BIGO',
											text: '입력장치',
											style: 'text-align:center;',
											align: 'left',
											menuDisabled: true,
											// editor: {
											// 	xtype: 'textfield'
											// }
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'BIGO',
											text: '비고',
											style: 'text-align:center;',
											align: 'left',
											width: 250,
											menuDisabled: true,
											editor: {
												xtype: 'textfield'
											}
										}
									]
								}
							]
						},
						{
							xtype: 'panel',
							itemId: 'panel_02',
							title: '점검이력',
							layout: {
								type: 'hbox',
								align: 'stretch'
							},
							items: [
								{
									xtype: 'gridpanel',
									itemId: 'grid_02',
									title: '점검등록',
									flex: 1,
									margin: '0 5 0 0',
									bind: {
										store: '{gridStore_02}'
									},
									viewConfig: {
										emptyText: '<center>데이터가 없습니다.</center>',
										stripeRows: true,
										enableTextSelection: true,
									},
									tools: [
										{
											xtype: 'datefield',
											itemId: 'grid02_INSPECT_DATE',
											fieldLabel: '점검일',
											labelAlign: 'right',
											labelSeparator: ' ',
											labelWidth: 60,
											width: 190,
											format: 'Y-m-d',
											value: new Date()
										},
										{
											xtype: 'button',
											itemId: 'btn_onReg02',
											text: '저장',
											margin: '0 5 0 5',
											ui: 'btnCls_other2',
											disabled: true
										},
										{
											xtype: 'button',
											itemId: 'btn_onSetInspect',
											name: 'btn_onSetInspect',
											text: '점검항목설정',
											ui: 'btnCls_other2',
											//    	    	    						disabled: true
										}
									],
									plugins: [
										{
											ptype: 'cellediting',
											clicksToEdit: 1
										}
									],
									columns: [
										{
											xtype: 'rownumberer',
											text: 'No',
											style: 'text-align:center;',
											align: 'center',
											width: 50,
											menuDisabled: true
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'INSPECT_SCOPE',
											text: '점검부분',
											style: 'text-align:center;',
											align: 'left',
											width: 100,
											menuDisabled: true
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'INSPECT_NAME',
											text: '점검항목',
											style: 'text-align:center;',
											align: 'left',
											width: 100,
											menuDisabled: true
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'INSPECT_RESULT',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>점검결과',
											style: 'text-align:center;',
											align: 'center',
											width: 100,
											menuDisabled: true,
											editor: {
												xtype: 'textfield'
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'INSPECT_COMMENT',
											text: '조치사항',
											style: 'text-align:center;',
											align: 'left',
											width: 150,
											menuDisabled: true,
											editor: {
												xtype: 'textfield'
											}
										}
									]
								},
								{
									xtype: 'gridpanel',
									itemId: 'grid_03',
									title: '점검이력',
									flex: 1.5,
									bind: {
										store: '{gridStore_03}'
									},
									viewConfig: {
										emptyText: '<center>데이터가 없습니다.</center>',
										stripeRows: true,
										enableTextSelection: true,
									},
									tools: [
										{
											xtype: 'button',
											itemId: 'btn_onDelete03',
											text: '삭제',
											ui: 'btnCls_other2'
										}
									],
									columns: [
										{
											xtype: 'rownumberer',
											text: 'No',
											style: 'text-align:center;',
											align: 'center',
											width: 50,
											menuDisabled: true
										},
										{
											xtype: 'datecolumn',
											dataIndex: 'INSPECT_DATE',
											text: '점검일',
											style: 'text-align:center;',
											align: 'left',
											width: 100,
											format: 'Y-m-d',
											menuDisabled: true,
											renderer: function (value, meta, record, rowIdx, colIdx, store, view) {
												var first = !rowIdx || Ext.util.Format.date(store.getAt(rowIdx).get('INSPECT_DATE'), 'Ymd') !== Ext.util.Format.date(store.getAt(rowIdx - 1).get('INSPECT_DATE'), 'Ymd'),
													last = rowIdx >= store.getCount() - 1 || Ext.util.Format.date(store.getAt(rowIdx).get('INSPECT_DATE'), 'Ymd') !== Ext.util.Format.date(store.getAt(rowIdx + 1).get('INSPECT_DATE'), 'Ymd');

												return (first) ? Ext.util.Format.date(value, 'Y-m-d') : '';
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'INSPECT_SCOPE',
											text: '점검부분',
											style: 'text-align:center;',
											align: 'left',
											width: 100,
											menuDisabled: true
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'INSPECT_NAME',
											text: '점검항목',
											style: 'text-align:center;',
											align: 'left',
											width: 100,
											menuDisabled: true
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'INSPECT_RESULT',
											text: '점검결과',
											style: 'text-align:center;',
											align: 'center',
											width: 100,
											menuDisabled: true
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'INSPECT_COMMENT',
											text: '조치사항',
											style: 'text-align:center;',
											align: 'left',
											width: 150,
											menuDisabled: true
										},
										{
											xtype: 'checkcolumn',
											dataIndex: 'DELETE_FLAG',
											text: '삭제',
											style: 'text-align:center;',
											align: 'center',
											width: 50,
											sortable: false,
											menuDisabled: true
										}
									]
								}
							]
						},
						{
							xtype: 'panel',
							itemId: 'panel_03',
							title: '수리이력',
							layout: {
								type: 'hbox',
								align: 'stretch'
							},
							items: [
								{
									xtype: 'gridpanel',
									itemId: 'grid_04',
									title: '수리내역등록',
									flex: 1.5,
									margin: '0 5 0 0',
									bind: {
										store: '{gridStore_04}'
									},
									viewConfig: {
										emptyText: '<center>데이터가 없습니다.</center>',
										stripeRows: true,
										enableTextSelection: true,
									},
									tools: [
										{
											xtype: 'button',
											itemId: 'btn_addRow04',
											text: '행 추가',
											margin: '0 5 0 0',
											ui: 'btnCls_other2'
										},
										{
											xtype: 'button',
											itemId: 'btn_deleteRow04',
											text: '행 삭제',
											margin: '0 20 0 0',
											ui: 'btnCls_other2'
										},
										{
											xtype: 'button',
											itemId: 'btn_onReg04',
											text: '저장',
											ui: 'btnCls_other2'
										}
									],
									plugins: [
										{
											ptype: 'cellediting',
											clicksToEdit: 1
										}
									],
									columns: [
										{
											xtype: 'rownumberer',
											text: 'No',
											style: 'text-align:center;',
											align: 'center',
											width: 50,
											menuDisabled: true
										},
										{
											xtype: 'datecolumn',
											dataIndex: 'REPAIR_DATE',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>시작일',
											style: 'text-align:center;',
											align: 'left',
											width: 115,
											format: 'Y-m-d',
											menuDisabled: true,
											editor: {
												xtype: 'datefield',
												format: 'Y-m-d'
											}
										},
										{
											xtype: 'datecolumn',
											dataIndex: 'REPAIR_DATE_END',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>완료일',
											style: 'text-align:center;',
											align: 'left',
											width: 115,
											format: 'Y-m-d',
											menuDisabled: true,
											editor: {
												xtype: 'datefield',
												format: 'Y-m-d'
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'REPAIR_SPOT',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>수리처',
											style: 'text-align:center;',
											align: 'left',
											width: 100,
											menuDisabled: true,
											editor: {
												xtype: 'textfield'
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'REPAIR_CNT',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>수리내용',
											style: 'text-align:center;',
											align: 'left',
											width: 250,
											menuDisabled: true,
											editor: {
												xtype: 'textarea',
												grow: true
											},
											renderer: function (value) {
												return '<div style="white-space:normal;word-break:break-word;">'
													+ Ext.util.Format.htmlEncode(value)
													+ '</div>';

											}
										},
										{
											xtype: 'numbercolumn',
											dataIndex: 'REPAIR_AMT',
											text: '금액',
											style: 'text-align:center;',
											align: 'end',
											width: 80,
											format: '0,000.0',
											menuDisabled: true,
											editor: {
												xtype: 'numberfield',
												fieldStyle: 'text-align:right;',
												decimalPrecision: 1,
												format: '0,000.0',
												maskRe: /[0-9.]/,
												hideTrigger: true,
												keyNavEnabled: false,
												mouseWheelEnabled: false
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'REQ_MAN_NAME',
											text: '의뢰자',
											style: 'text-align:center;',
											align: 'left',
											width: 80,
											menuDisabled: true,
											editor: {
												xtype: 'textfield',
												editable: false,
												triggers: {
													search: {
														cls: "x-form-search-trigger",
														handler: 'onOpenWindow'
													},
													clear: {
														cls: 'x-form-clear-trigger',
														hidden: true,
														hideOnReadOnly: false,
														handler: 'onClearTrigger'
													}
												}
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'REQ_MAN_CODE',
											text: '의뢰자코드',
											hidden: true,
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'REQ_DEPT_NAME',
											name: 'REQ_DEPT_NAME',
											text: '의뢰부서',
											style: 'text-align:center;',
											align: 'left',
											width: 80,
											menuDisabled: true
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'REQ_DEPT_CODE',
											text: '의뢰부서코드',
											hidden: true,
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'REPAIR_DEPT_NAME',
											name: 'REPAIR_DEPT_NAME',
											text: '수리부서',
											style: 'text-align:center;',
											align: 'left',
											width: 80,
											menuDisabled: true,
											editor: {
												xtype: 'textfield',
												editable: false,
												triggers: {
													search: {
														cls: "x-form-search-trigger",
														handler: 'onOpenWindow'
													},
													clear: {
														cls: 'x-form-clear-trigger',
														hidden: true,
														hideOnReadOnly: false,
														handler: 'onClearTrigger'
													}
												}
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'REPAIR_DEPT_CODE',
											text: '수리부서코드',
											hidden: true,
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'FINAL_OPMAN_NAME',
											text: '등록자',
											style: 'text-align:center;',
											align: 'left',
											width: 80,
											menuDisabled: true,
										},
										{
											xtype: 'datecolumn',
											dataIndex: 'FINAL_OPTIME',
											text: '등록일시',
											style: 'text-align:center;',
											align: 'center',
											width: 100,
											format: 'Y-m-d',
											menuDisabled: true,
											editor: null,
											editable: false,
										}
									]
								},
								{
									xtype: 'form',
									itemId: 'form_Docu01',
									flex: 1,
									layout: {
										type: 'vbox',
										align: 'stretch'
									},
									items: [
										{
											xtype: 'gridpanel',
											itemId: 'grid_05',
											title: '수리 관련 문서첨부',
											flex: 1,
											bind: {
												store: '{gridStore_05}'
											},
											viewConfig: {
												emptyText: '<center>데이터가 없습니다.</center>',
												stripeRows: true,
												enableTextSelection: true,
											},
											tools: [
												{
													xtype: 'filefield',
													id: 'filefield_01',
													name: 'uploadFile01',
													emptyText: '첨부파일을 선택해주세요.',
													buttonOnly: true,
													hidden: true,
													listeners: {
														change: 'uploadChange02'
													}
												},
												{
													xtype: 'button',
													itemId: 'btn_fileUpload01',
													text: '첨부 등록',
													margin: '0 5 0 0',
													ui: 'btnCls_other2',
													handler: 'onAddFile01',
													disabled: true
												},
												{
													xtype: 'button',
													itemId: 'btn_deleteRow05',
													text: '첨부 삭제',
													ui: 'btnCls_other2',
													disabled: true
												}
											],
											columns: [
												{
													xtype: 'rownumberer',
													text: 'No',
													style: 'text-align:center;',
													align: 'center',
													width: 50,
													menuDisabled: true
												},
												{
													xtype: 'gridcolumn',
													dataIndex: 'DOCU_NAME',
													text: '문서명',
													style: 'text-align:center;',
													align: 'left',
													width: 200,
													menuDisabled: true,
													renderer: function (value, meta, record) {
														return (value) ? '<div class="docuLink_css">' + value + '</div>' : '';
													}
												},
												{
													xtype: 'numbercolumn',
													dataIndex: 'FILE_SIZE',
													text: '크기',
													style: 'text-align:center;',
													align: 'end',
													width: 60,
													decimalPrecision: '0',
													format: '0,000',
													menuDisabled: true,
													readOnly: true,
													readOnlyCls: 'fieldReadOnlyCls',
												},
												{
													xtype: 'gridcolumn',
													text: '상태',
													style: 'text-align:center;',
													align: 'center',
													width: 60,
													menuDisabled: true,
													readOnly: true,
													readOnlyCls: 'fieldReadOnlyCls',
												},
												{
													xtype: 'gridcolumn',
													dataIndex: 'FINAL_OPMAN_NAME',
													text: '등록자',
													style: 'text-align:center;',
													align: 'left',
													width: 80,
													menuDisabled: true,
													readOnly: true,
													readOnlyCls: 'fieldReadOnlyCls',
												},
												{
													xtype: 'datecolumn',
													dataIndex: 'FINAL_OPTIME',
													text: '등록일',
													style: 'text-align:center;',
													align: 'center',
													width: 100,
													format: 'Y-m-d',
													menuDisabled: true,
													readOnly: true,
													readOnlyCls: 'fieldReadOnlyCls',
												}
											],
											listeners: {
												cellclick: 'onDownloadFile'
											}
										}
									]
								}
							]
						},
						{
							xtype: 'panel',
							itemId: 'panel_04',
							title: '소요자재이력',
							layout: {
								type: 'hbox',
								align: 'stretch'
							},
							items: [
								{
									xtype: 'gridpanel',
									itemId: 'grid_06',
									title: '소요자재등록',
									flex: 1,
									bind: {
										store: '{gridStore_06}'
									},
									viewConfig: {
										emptyText: '<center>데이터가 없습니다.</center>',
										stripeRows: true,
										enableTextSelection: true,
									},
									tools: [
										{
											xtype: 'button',
											itemId: 'btn_addRow06',
											text: '행 추가',
											margin: '0 5 0 0',
											ui: 'btnCls_other2'
										},
										{
											xtype: 'button',
											itemId: 'btn_deleteRow06',
											text: '행 삭제',
											margin: '0 20 0 0',
											ui: 'btnCls_other2'
										},
										{
											xtype: 'button',
											itemId: 'btn_onReg06',
											text: '저장',
											ui: 'btnCls_other2'
										}
									],
									plugins: [
										{
											ptype: 'cellediting',
											clicksToEdit: 1
										}
									],
									columns: [
										{
											xtype: 'rownumberer',
											text: 'No',
											style: 'text-align:center;',
											align: 'center',
											width: 50,
											menuDisabled: true
										},
										{
											xtype: 'datecolumn',
											dataIndex: 'REQ_DATE',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>소요일',
											style: 'text-align:center;',
											align: 'center',
											width: 100,
											format: 'Y-m-d',
											menuDisabled: true,
											editor: {
												xtype: 'datefield',
												format: 'Y-m-d'
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'MATERIAL_NAME',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>소요자재명',
											style: 'text-align:center;',
											align: 'left',
											menuDisabled: true,
											editor: {
												xtype: 'textfield',
												editable: false,
												triggers: {
													search: {
														cls: "x-form-search-trigger",
														handler: 'onOpenWindow'
													},
													clear: {
														cls: 'x-form-clear-trigger',
														hidden: true,
														hideOnReadOnly: false,
														handler: 'onClearTrigger'
													}
												}
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'MATERIAL_CODE',
											text: '자재코드',
											hidden: true,
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'MATERIAL_SPEC',
											text: '규격',
											style: 'text-align:center;',
											align: 'left',
											menuDisabled: true,
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'UNIT',
											text: '단위',
											style: 'text-align:center;',
											align: 'center',
											menuDisabled: true,
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'UNIT_CODE',
											text: '단위코드',
											hidden: true,
										},
										{
											xtype: 'numbercolumn',
											dataIndex: 'REQ_QTY',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>수량',
											style: 'text-align:center;',
											align: 'end',
											format: '0,000.0',
											menuDisabled: true,
											editor: {
												xtype: 'numberfield',
												fieldStyle: 'text-align:right;',
												decimalPrecision: 1,
												format: '0,000.0',
												maskRe: /[0-9.]/,
												hideTrigger: true,
												keyNavEnabled: false,
												mouseWheelEnabled: false,
												enableKeyEvents: true
											}
										},
										{
											xtype: 'numbercolumn',
											dataIndex: 'REQ_UPRICE',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>단가',
											style: 'text-align:center;',
											align: 'end',
											format: '0,000.0',
											menuDisabled: true,
											editor: {
												xtype: 'numberfield',
												fieldStyle: 'text-align:right;',
												decimalPrecision: 1,
												format: '0,000.0',
												maskRe: /[0-9.]/,
												hideTrigger: true,
												keyNavEnabled: false,
												mouseWheelEnabled: false,
												enableKeyEvents: true
											}
										},
										{
											xtype: 'numbercolumn',
											dataIndex: 'REQ_PRICE',
											text: '금액',
											style: 'text-align:center;',
											align: 'end',
											format: '0,000.0',
											menuDisabled: true
										}
									]
								}
							]
						},
						{
							xtype: 'panel',
							itemId: 'panel_05',
							title: '이동/폐기이력',
							layout: {
								type: 'hbox',
								align: 'stretch'
							},
							items: [
								{
									xtype: 'gridpanel',
									itemId: 'grid_07',
									title: '이동/폐기 등록',
									flex: 1,
									bind: {
										store: '{gridStore_07}'
									},
									viewConfig: {
										emptyText: '<center>데이터가 없습니다.</center>',
										stripeRows: true,
										enableTextSelection: true,
									},
									tools: [
										{
											xtype: 'button',
											itemId: 'btn_addRow07',
											text: '행 추가',
											margin: '0 5 0 0',
											ui: 'btnCls_other2'
										},
										{
											xtype: 'button',
											itemId: 'btn_deleteRow07',
											text: '행 삭제',
											margin: '0 20 0 0',
											ui: 'btnCls_other2'
										},
										{
											xtype: 'button',
											itemId: 'btn_onReg07',
											text: '저장',
											ui: 'btnCls_other2'
										}
									],
									plugins: [
										{
											ptype: 'cellediting',
											clicksToEdit: 1
										}
									],
									columns: [
										{
											xtype: 'rownumberer',
											text: 'No',
											style: 'text-align:center;',
											align: 'center',
											width: 50,
											menuDisabled: true
										},
										{
											xtype: 'datecolumn',
											dataIndex: 'MOVE_DATE',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>이동일',
											style: 'text-align:center;',
											align: 'center',
											width: 100,
											format: 'Y-m-d',
											menuDisabled: true,
											editor: {
												xtype: 'datefield',
												format: 'Y-m-d'
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'MOVE_FROM_SPOT',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>이동전 장소',
											style: 'text-align:center;',
											align: 'left',
											menuDisabled: true,
											editor: {
												xtype: 'textfield'
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'MOVE_TO_SPOT',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>이동후 장소',
											style: 'text-align:center;',
											align: 'left',
											menuDisabled: true,
											editor: {
												xtype: 'textfield'
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'MOVE_CNT',
											text: '이동사유',
											style: 'text-align:center;',
											align: 'left',
											menuDisabled: true,
											editor: {
												xtype: 'textfield'
											}
										}
									]
								}
							]
						},
						{
							xtype: 'panel',
							itemId: 'panel_06',
							title: '검교정이력',
							layout: {
								type: 'hbox',
								align: 'stretch'
							},
							items: [
								{
									xtype: 'gridpanel',
									itemId: 'grid_08',
									title: '검교정등록',
									flex: 1,
									bind: {
										store: '{gridStore_08}'
									},
									viewConfig: {
										emptyText: '<center>데이터가 없습니다.</center>',
										stripeRows: true,
										enableTextSelection: true,
									},
									tools: [
										{
											xtype: 'button',
											itemId: 'btn_addRow08',
											text: '행 추가',
											margin: '0 5 0 0',
											ui: 'btnCls_other2'
										},
										{
											xtype: 'button',
											itemId: 'btn_deleteRow08',
											text: '행 삭제',
											margin: '0 20 0 0',
											ui: 'btnCls_other2'
										},
										{
											xtype: 'button',
											itemId: 'btn_onReg08',
											text: '저장',
											ui: 'btnCls_other2'
										}
									],
									plugins: [
										{
											ptype: 'cellediting',
											clicksToEdit: 1
										}
									],
									columns: [
										{
											xtype: 'rownumberer',
											text: 'No',
											style: 'text-align:center;',
											align: 'center',
											width: 50,
											menuDisabled: true
										},
										{
											xtype: 'datecolumn',
											dataIndex: 'PROOF_DAY',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>교정일',
											style: 'text-align:center;',
											align: 'center',
											width: 100,
											format: 'Y-m-d',
											menuDisabled: true,
											editor: {
												xtype: 'datefield',
												format: 'Y-m-d'
											}
										},
										{
											xtype: 'datecolumn',
											dataIndex: 'EXPIRED_DAY',
											text: '교정만료일',
											style: 'text-align:center;',
											align: 'center',
											width: 100,
											format: 'Y-m-d',
											menuDisabled: true,
											editor: {
												xtype: 'datefield',
												format: 'Y-m-d'
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'CUSTOMER_NAME',
											text: '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>교정업체',
											style: 'text-align:center;',
											align: 'left',
											menuDisabled: true,
											editor: {
												xtype: 'textfield'
											}
										},
										{
											xtype: 'numbercolumn',
											dataIndex: 'PROOF_AMT',
											text: '검교정금액',
											style: 'text-align:center;',
											align: 'end',
											format: '0,000.0',
											menuDisabled: true,
											editor: {
												xtype: 'numberfield',
												decimalPrecision: 1,
												format: '0,000.0',
												maskRe: /[0-9.]/,
												hideTrigger: true,
												keyNavEnabled: false,
												mouseWheelEnabled: false
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'BIGO',
											text: '비고',
											style: 'text-align:center;',
											align: 'left',
											menuDisabled: true,
											editor: {
												xtype: 'textfield'
											}
										},
										{
											xtype: 'gridcolumn',
											dataIndex: 'FINAL_OPMAN_NAME',
											text: '등록자',
											style: 'text-align:center;',
											align: 'left',
											menuDisabled: true
										},
										{
											xtype: 'datecolumn',
											dataIndex: 'FINAL_OPTIME',
											text: '등록일',
											style: 'text-align:center;',
											align: 'center',
											width: 100,
											format: 'Y-m-d',
											menuDisabled: true,
											editor: null
										}
									]
								}
							]
						},
						{
							xtype: 'panel',
							itemId: 'panel_07',
							title: '매뉴얼/취급설명서',
							layout: {
								type: 'hbox',
								align: 'stretch'
							},
							items: [
								{
									xtype: 'form',
									itemId: 'form_Docu02',
									flex: 1,
									layout: {
										type: 'vbox',
										align: 'stretch'
									},
									items: [
										{
											xtype: 'gridpanel',
											itemId: 'grid_09',
											title: '매뉴얼/취급설명서 문서첨부',
											flex: 1,
											bind: {
												store: '{gridStore_09}'
											},
											viewConfig: {
												emptyText: '<center>데이터가 없습니다.</center>',
												stripeRows: true,
												enableTextSelection: true,
											},
											tools: [
												{
													xtype: 'filefield',
													id: 'filefield_02',
													name: 'uploadFile02',
													emptyText: '첨부파일을 선택해주세요.',
													buttonOnly: true,
													hidden: true,
													listeners: {
														change: 'uploadChange03'
													}
												},
												{
													xtype: 'button',
													itemId: 'btn_fileUpload02',
													text: '첨부 등록',
													margin: '0 5 0 0',
													ui: 'btnCls_other2',
													handler: 'onAddFile02',
													disabled: true
												},
												{
													xtype: 'button',
													itemId: 'btn_deleteRow09',
													text: '첨부 삭제',
													ui: 'btnCls_other2',
													disabled: true
												}
											],
											columns: [
												{
													xtype: 'rownumberer',
													text: 'No',
													style: 'text-align:center;',
													align: 'center',
													width: 50,
													menuDisabled: true
												},
												{
													xtype: 'gridcolumn',
													dataIndex: 'DOCU_NAME',
													text: '문서명',
													style: 'text-align:center;',
													align: 'left',
													width: 200,
													menuDisabled: true,
													renderer: function (value, meta, record) {
														return (value) ? '<div class="docuLink_css">' + value + '</div>' : '';
													}
												},
												{
													xtype: 'numbercolumn',
													dataIndex: 'FILE_SIZE',
													text: '크기',
													style: 'text-align:center;',
													align: 'end',
													width: 60,
													decimalPrecision: 0,
													format: '0,000',
													menuDisabled: true,
												},
												{
													xtype: 'gridcolumn',
													text: '상태',
													style: 'text-align:center;',
													align: 'left',
													hidden: true,
													menuDisabled: true,
												},
												{
													xtype: 'gridcolumn',
													dataIndex: 'FINAL_OPMAN_NAME',
													text: '등록자',
													style: 'text-align:center;',
													align: 'left',
													width: 80,
													menuDisabled: true,
												},
												{
													xtype: 'datecolumn',
													dataIndex: 'FINAL_OPTIME',
													text: '등록일',
													style: 'text-align:center;',
													align: 'center',
													width: 100,
													format: 'Y-m-d',
													menuDisabled: true,
												}
											],
											listeners: {
												cellclick: 'onDownloadFile'
											}
										}
									]
								}
							]
						}
					]
				}
			]
		},
		{
			xtype: 'gridpanel',
			itemId: 'grid_Image',
			title: '사진',
			width: 220,
			expandToolText: '열기',
			collapseToolText: '닫기',
			collapsible: true,
			collapsed: true,
			collapseDirection: 'left',
			useArrows: true,
			rowLines: true,
			rootVisible: false,
			columnLines: true,
			region: 'east',
			ui: 'light',
			style: 'border-right:1px solid #F2F2F2;',
			bind: {
				store: '{gridStore_Image}'
			},
			viewConfig: {
				emptyText: '<center>등록된 사진이 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: false
			},
			tbar: [
				'->',
				{
					xtype: 'filefield',
					itemId: 'filefield_WPR152',
					name: 'uploadFile',
					emptyText: '첨부파일을 선택해주세요.',
					buttonText: '이미지 선택',
					buttonOnly: true,
					ui: 'default-small',
					disabled: true
				}
			],
			columns: [
				{
					xtype: 'gridcolumn',
					dataIndex: 'EQUIP_IMAGE',
					text: '사진',
					flex: 1,
					align: 'center',
					menuDisabled: true,
					sortable: false,
					renderer: 'onRenderer_Image'
				},
				{
					xtype: 'actioncolumn',
					text: '삭제',
					width: 50,
					align: 'center',
					menuDisabled: true,
					sortable: false,
					items: [
						{
							iconCls: 'x-fas fa-minus-square',
							handler: 'onDelete_Image'
						}
					]
				}
			]
		}
	]
});
