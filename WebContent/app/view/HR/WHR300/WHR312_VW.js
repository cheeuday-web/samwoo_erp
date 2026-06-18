/***************************************************************************

f * 프로그램명 : 인사급여>근태관리>근무조별 근태설정
 * 파  일  명 : WHR312_VW.js
 * 작  성  자 : 유은조
 * 작  성  일 : 2018.10.23
 * 수정이력 
 *    1. 2018.10.23
 *       - 수정자   : 유은조
 *       - 수정내역 : 

 * 설      명 : 근무조별 근태설정
 ***************************************************************************/
Ext.define('iPlusERP.view.HR.WHR300.WHR312_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WHR312_VW',
	requires: [
		'iPlusERP.controller.HR.WHR300.WHR312_CT',
		'iPlusERP.store.HR.WHR300.WHR312_ST'
	],
	controller: 'WHR312_CT',

	viewModel: {
		type: 'WHR312_ST'
	},

	layout: 'fit',

	dockedItems: [
		{
			xtype: 'commonToolbar2',
		},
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
				}
			},
			items: [
				{
					xtype: 'fieldcontainer',
					items: [
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							defaults: {
								flex: 1,
								margin: '0 5 0 0'
							},
							items: [
								{
									xtype: 'combobox',
									itemId: 'cboFactory',
									name: 'FACTORY_CODE',
									fieldLabel: replaceLocale('회사명'),
									queryMode: 'local',
									displayField: 'CODE_NAME_FULL',
									valueField: 'CODE_ID2',
									editable: false,
									enableKeyEvents: true,
									bind: {
										store: '{cboStore_Factory}'
									},
									listeners: {
										change: 'onchange'
									}
								}
							]
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					items: [
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							defaults: {
								flex: 1,
								margin: '0 5 0 0'
							},
							items: [
								{
									xtype: 'combobox',
									itemId: 'cboWG',
									fieldLabel: replaceLocale('근무조'),
									queryMode: 'local',
									displayField: 'WG_NAME',
									valueField: 'WG_CODE',
									value: '001',
									bind: {
										store: '{cboStore_WorkForce}'
									},
									editable: false,
									enableKeyEvents: true,
									listeners: {
										change: 'onchange'
									},
								}
							]
						}
					]
				},
				{
					xtype: 'fieldcontainer',
					items: [
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							defaults: {
								flex: 1,
								margin: '0 5 0 0'
							},
							items: [
								{
									xtype: 'combobox',
									itemId: 'cboHDGbn',
									name: 'WG_HDGBN',
									fieldLabel: replaceLocale('휴무일구분'),
									queryMode: 'local',
									displayField: 'CODE_NAME_FULL',
									valueField: 'CODE_ID2',
									value: '001',
									bind: {
										store: '{cboStore_HDDbn}'
									},
									editable: false,
									enableKeyEvents: true,
									listeners: {
										change: 'onchange'
									},
								}
							]
						}
					]
				}
			]
		}
	],
	items: [
		{
			xtype: 'tabpanel',

			items: [
				/* =======================
				   첫 번째 탭
				   ======================= */
				{
					xtype: 'panel',
					title: '근무조별 근태설정',
					layout: 'fit',

					tbar: [
						{
							xtype: 'container',
							layout: {
								type: 'vbox',
								align: 'stretch'
							},
							width: '100%',
							items: [
								{
									xtype: 'fieldset',
									width: '100%',
									title: replaceLocale('지각처리방법'),
									collapsible: true,
									layout: 'hbox',
									items: [
										{
											xtype: 'fieldcontainer',
											items: [
												{
													xtype: 'fieldcontainer',
													layout: 'hbox',
													defaults: {
														flex: 1,
														margin: '0 5 0 0'
													},
													items: [
														{
															xtype: 'textfield',
															itemId: 'tf_WG_Late',
															fieldLabel: replaceLocale('지각 근태항목'),
															editable: false,
															triggers: {
																search: {
																	cls: 'x-form-search-trigger',
																	handler: 'onOpenWindow'
																},
																clear: {
																	cls: 'x-form-clear-trigger',
																	handler: 'onClearField'
																}
															}
														},
														{
															xtype: 'textfield',
															itemId: 'tf_WG_Late_Code',
															name: 'WG_LATE_CODE',
															hidden: true

														},
														{
															xtype: 'combobox',
															itemId: 'tf_WG_Late_Time',
															name: 'WG_LATE_TIME',
															fieldLabel: replaceLocale('지각 처리시간'),
															queryMode: 'local',
															editable: false,
															enableKeyEvents: true,
															displayField: 'CODE_NAME',
															valueField: 'CODE_SEQ',
															renderer: 'onrenderer_HHMM',
															bind: {
																store: '{storeCombo_HHMM}'
															},
														},
														{
															xtype: 'radiogroup',
															itemId: 'rg_Late_Group',
															items: [
																{
																	xtype: 'radiofield',
																	itemId: 'rf_Late1',
																	name: 'WG_LATE_GBN',
																	margin: '0 10 0 0',
																	boxLabel: replaceLocale('근태항목에서 지각처리'),
																	inputValue: '1'
																},
																{
																	xtype: 'radiofield',
																	itemId: 'rf_Late2',
																	name: 'WG_LATE_GBN',
																	margin: '0 10 0 0',
																	boxLabel: replaceLocale('지각근태항목에서 처리'),
																	inputValue: '0'
																}
															]
														}
													]
												}
											]
										},
									]
								},
								{
									xtype: 'fieldset',
									width: '100%',
									title: replaceLocale('조퇴/외출 처리방법'),
									collapsible: true,
									layout: 'hbox',
									items: [
										{
											xtype: 'fieldcontainer',
											items: [
												{
													xtype: 'fieldcontainer',
													layout: 'hbox',
													defaults: {
														flex: 1,
														margin: '0 5 0 0'
													},
													items: [
														{
															xtype: 'textfield',
															itemId: 'tf_WG_Early',
															fieldLabel: replaceLocale('조퇴 근태항목'),
															editable: false,
															triggers: {
																search: {
																	cls: 'x-form-search-trigger',
																	handler: 'onOpenWindow'
																},
																clear: {
																	cls: 'x-form-clear-trigger',
																	handler: 'onClearField'
																}
															}
														},
														{
															xtype: 'textfield',
															itemId: 'tf_WG_Early_Code',
															name: 'WG_EARLY_CODE',
															hidden: true

														},
														{
															xtype: 'combobox',
															itemId: 'tf_WG_Early_Time',
															name: 'WG_EARLY_TIME',
															fieldLabel: replaceLocale('조퇴 처리시간'),
															queryMode: 'local',
															editable: false,
															enableKeyEvents: true,
															displayField: 'CODE_NAME',
															valueField: 'CODE_SEQ',
															renderer: 'onrenderer_HHMM',
															bind: {
																store: '{storeCombo_HHMM}'
															},
														},
														{
															xtype: 'textfield',
															itemId: 'tf_Out',
															name: 'WG_EARLY_TIME',
															fieldLabel: replaceLocale('외출 근태항목'),
															editable: false,
															triggers: {
																search: {
																	cls: 'x-form-search-trigger',
																	handler: 'onOpenWindow'
																},
																clear: {
																	cls: 'x-form-clear-trigger',
																	handler: 'onClearField'
																}
															}
														},
														{
															xtype: 'textfield',
															itemId: 'tf_Out_Code',
															name: 'WG_OUT_CODE',
															hidden: true

														}
													]
												}
											]
										},
									]
								},
								{
									xtype: 'container',
									layout: 'hbox',
									margin: '5 0 5 0',
									items: [
										{
											xtype: 'button',
											text: replaceLocale('행추가'),
											itemId: 'BtnAdd01',
											ui: 'btnCls_other2',
											margin: '0 5 0 0'
										},
										{
											xtype: 'button',
											text: replaceLocale('행삭제'),
											itemId: 'BtnDelete01',
											ui: 'btnCls_other2'
										}
									]
								}
							]
						}
					],

					items: [
						{
							xtype: 'grid',
							itemId: 'grid_01',
							reference: 'grid_01',
							bind: {
								store: '{store_01}'
							},
							selModel: 'cellmodel',
							columnLines: true,
							plugins: [
								{
									ptype: 'cellediting',
									clicksToEdit: 1
								}
							],
							viewConfig: {
								enableTextSelection: true,
								emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>'
							},
							columns: [
								{
									xtype: 'rownumberer'
								},
								{
									text: replaceLocale('근태항목'),
									width: 200,
									menuDisabled: true,
									sortable: false,
									dataIndex: 'DS_NAME',
									editor: {
										xtype: 'textfield',
										//reference: 'columns_tf01',
										itemId: 'columns_tf01',
										editable: false,
										triggers: {
											search: {
												cls: 'x-form-search-trigger',
												handler: 'onOpenWindow'
											}
										}
									},
									renderer: function (value, meta) {
										return value;
									}
								},
								{
									text: replaceLocale('근무시간'),
									menuDisabled: true,
									sortable: false,
									columns: [
										{
											text: replaceLocale('시작'),
											style: 'text-align:center;',
											width: 150,
											align: 'center',
											menuDisabled: true,
											sortable: false,
											dataIndex: 'WG_FROM',
											renderer: 'onrenderer_HHMM',
											editor: {
												xtype: 'combo',
												queryMode: 'local',
												displayField: 'CODE_NAME',
												valueField: 'CODE_SEQ',
												editable: false,
												allowBlank: false,
												bind: {
													store: '{storeCombo_HHMM}'
												}
											}
										},
										{
											text: replaceLocale('종료'),
											editable: true,
											menuDisabled: true,
											style: 'text-align:center;',
											width: 150,
											align: 'center',
											menuDisabled: true,
											sortable: false,
											dataIndex: 'WG_TO',
											renderer: 'onrenderer_HHMM',
											editor: {
												xtype: 'combo',
												queryMode: 'local',
												displayField: 'CODE_NAME',
												valueField: 'CODE_SEQ',
												editable: false,
												allowBlank: false,
												bind: {
													store: '{storeCombo_HHMM}'
												}
											}
										}
									]
								}
							]
						}
					]
				},

				/* =======================
				   두 번째 탭
				   ======================= */
				{
					xtype: 'panel',
					title: '휴식시간설정',
					layout: 'fit',
					tbar: [
						{
							xtype: 'container',
							layout: {
								type: 'vbox',
								align: 'stretch'
							},
							width: '100%',
							items: [
								{
									xtype: 'container',
									layout: 'hbox',
									margin: '5 0 5 0',
									items: [
										{
											xtype: 'button',
											text: replaceLocale('행추가'),
											itemId: 'BtnAdd02',
											ui: 'btnCls_other2',
											margin: '0 5 0 0'
										},
										{
											xtype: 'button',
											text: replaceLocale('행삭제'),
											itemId: 'BtnDelete02',
											ui: 'btnCls_other2'
										}
									]
								}
							]
						}
					],
					items: [
						{
							xtype: 'grid',
							itemId: 'grid_02',
							bind: {
								store: '{store_02}'
							},
							selModel: 'cellmodel',
							columnLines: true,
							plugins: [
								{
									ptype: 'cellediting',
									clicksToEdit: 1
								}
							],
							viewConfig: {
								enableTextSelection: true,
								emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>'
							},
							columns: [
								{
									xtype: 'rownumberer',
									text: 'No'
								},
								{
									text: replaceLocale('휴식시간'),
									columns: [
										{
											text: replaceLocale('시작'),
											dataIndex: 'WG_FROM',
											width: 150,
											menuDisabled: true,
											sortable: false,
											renderer: 'onrenderer_HHMM',
											editor: {
												xtype: 'combo',
												queryMode: 'local',
												displayField: 'CODE_NAME',
												valueField: 'CODE_SEQ',
												editable: false,
												allowBlank: false,
												bind: {
													store: '{storeCombo_HHMM}'
												}
											}
										},
										{
											text: replaceLocale('종료'),
											dataIndex: 'WG_TO',
											width: 150,
											menuDisabled: true,
											sortable: false,
											renderer: 'onrenderer_HHMM',
											editor: {
												xtype: 'combo',
												queryMode: 'local',
												displayField: 'CODE_NAME',
												valueField: 'CODE_SEQ',
												editable: false,
												allowBlank: false,
												bind: {
													store: '{storeCombo_HHMM}'
												}
											}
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
});