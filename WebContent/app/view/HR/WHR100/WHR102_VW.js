/***************************************************************************
 * 프로그램명 : 인사급여 > 인사정보 > 부서등록
 * 파  일  명 : WHR102_VW
 * 작  성  자 : 조예찬
 * 작  성  일 : 2024.04.12
 * 테  이  블 : 
 * 참조 테이블: 
 * 
 * 수정이력 
 *    1. 2024.04.17
 *       - 수정자   : 김유진
 *       - 수정내역 : 

 * 설      명 : 임직원등록 view
 ***************************************************************************/
Ext.define('iPlusERP.view.HR.WHR100.WHR102_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WHR102_VW',

	controller: 'WHR102',
	viewModel: 'WHR102',

	dockedItems: [
		{
			xtype: 'commonToolbar2',
		},
	],

	layout: {
		type: 'vbox',
		align: 'stretch'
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
									xtype: 'combo',
									itemId: 'WHR102_VW_cboFactory',
									fieldLabel: '회사명',
									beforeLabelTextTpl: [
										'<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
									],
									editable: false,
									queryMode: 'local',
									displayField: 'CODE_NAME',
									valueField: 'CODE_ID',
									bind: {
										store: '{storeCombo_Plant}'
									}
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
			flex: 1,
			layout: {
				type: 'border',
				align: 'stretch'
			},
			items: [
				{
					flex: 3,
					layout: {
						type: 'vbox',
						align: 'stretch'
					},
					region: 'center',
					scrollable: true,
					items: [
						{
							xtype: 'form',
							title: '세부정보',
							minWidth: 1200,
							bodyPadding: 5,
							items: [
								{
									xtype: 'fieldcontainer',
									flex: 1,
									layout: {
										type: 'vbox',
										align: 'stretch',
									},
									items: [
										{
											xtype: 'fieldcontainer',
											flex: 1,
											layout: {
												type: 'hbox',
												align: 'stretch',
											},
											items: [
												{
													xtype: 'fieldcontainer',
													flex: 1,
													layout: {
														type: 'hbox',
														align: 'stretch'
													},
													defaults: {
														margin: '0 10 0 0',
													},
													items: [
														{
															xtype: 'textfield',
															itemId: 'tf_01',
															name: 'tf_01',
															fieldLabel: '부서명',
															flex: 1,
															readOnlyCls: 'fieldReadOnlyCls',
															readOnly: true
														},
														{
															xtype: 'textfield',
															itemId: 'tf_02',
															flex: 1,
															name: 'tf_02',
															readOnlyCls: 'fieldReadOnlyCls',
															readOnly: true
														},
														{
															xtype: 'fieldcontainer',
															flex: 3,
														}
													]
												}

											]
										},
										{
											xtype: 'fieldcontainer',
											flex: 1,
											layout: {
												type: 'hbox',
												align: 'stretch',
											},
											items: [
												{
													xtype: 'fieldcontainer',
													flex: 1,
													layout: {
														type: 'hbox',
														align: 'stretch'
													},
													defaults: {
														margin: '0 10 0 0',
													},
													items: [
														{
															xtype: 'textfield',
															itemId: 'tf_03',
															name: 'CHANGE_DATE',
															fieldLabel: '생성일',
															readOnlyCls: 'fieldReadOnlyCls',
															readOnly: true,
															flex: 1
														},
														{
															xtype: 'radiogroup',
															name: 'radioGroup',
															itemId: 'radioGroup',
															reference: 'radiogroup',
															// width: 210,
															flex: 1,
															columns: 3,
															vertical: true,
															items: [
																{ boxLabel: '<span style="color:' + gPointColor + '">재직</span>', name: 'rb_01', inputValue: '1', padding: '0 0 0 0', checked: true },
																{ boxLabel: '<span style="color:red">퇴직</span>', name: 'rb_01', inputValue: '2', padding: '0 0 0 0' },
																{ boxLabel: '전체', name: 'rb_01', inputValue: '3', padding: '0 0 0 0' }
															],
															listeners: {
																change: 'onchange'
															}
														},
														{
															xtype: 'fieldcontainer',
															flex: 3,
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
							xtype: 'grid',
							itemId: 'grid_01',
							scrollable: true,
							bind: {
								store: '{storeWHR102_02}'
							},
							viewConfig: {
								emptyText: '<center>데이터가 없습니다.</center>',
								stripeRows: true,
								enableTextSelection: false
							},
							selModel: 'cellmodel',
							features: [
								{
									ftype: 'grouping',
									collapsible: true,
									startCollapsed: false,
									groupHeaderTpl: '<font style="font-weight:bold;color:#000;">{name}</font> ({children.length})',
									expandTip: replaceLocale('열기. CTRL + 클릭시 다른 모든 항목 닫힘'),
									collapseTip: replaceLocale('닫기. CTRL + 클릭시 다른 모든 항목 닫힘')
								}
							],
							plugins: [
								{
									ptype: 'cellediting',
									clicksToEdit: 1,
								}
							],
							columns: [
								{
									xtype: 'rownumberer'
								},

								{
									text: '부서',
									width: 120,
									align: 'center',
									dataIndex: 'DEPARTMENT_NAME'
								},
								{
									text: '직위',
									width: 70,
									dataIndex: 'LEVEL_NAME'
								},
								{
									xtype: 'checkcolumn',
									text: '부서장',
									width: 70,
									dataIndex: 'DEPARTMENT_HEAD',
									renderer: function (value, meta, record) {
										var cssPrefix = Ext.baseCSSPrefix,
											cls = cssPrefix + 'grid-checkcolumn';
										if (record.get('DEPARTMENT_HEAD_FLAG') == '1') {
											cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
										}
										return '<div class="' + cls + '"></div>';
									},
									listeners: {
										beforecheckchange: 'onbeforecheckchange'
									}
								},
								{
									text: '사원번호',
									align: 'center',
									width: 100,
									dataIndex: 'EMPLOYEE_NO'
								},
								{
									text: '이름',
									width: 100,
									align: 'center',
									dataIndex: 'BASE_NAME',
									getRowClass: function (record) {
										console.log(!record.get('RETIRE_DATE'))
										if (!record.get('RETIRE_DATE')) {
											return 'textChangeColor_red';
										} else {
											meta.tdCls = 'boldText3';
										}
										return value;
									}
								},
								{
									text: "영문이름",
									width: 100,
									dataIndex: 'ENGLISH_NAME',
									hidden: true
								},
								{
									text: "닉네임",
									width: 100,
									dataIndex: 'NICK_NAME',
									hidden: true
								},
								{
									xtype: 'datecolumn',
									text: '입사일자',
									width: 100,
									dataIndex: 'JOIN_DATE'
								},
								{
									xtype: 'datecolumn',
									text: '퇴사일자',
									width: 100,
									dataIndex: 'RETIRE_DATE'
								},
								{
									text: '마스터',
									width: 80,
									hidden: true,
									dataIndex: 'SUSER_GBN',
									editor: {
										xtype: 'combo',
										queryMode: 'local',
										displayField: 'CODE_NAME',
										valueField: 'CODE_ID',
										editable: false,
										bind: {
											store: '{storeCOMBO_01}'
										}
									},
									renderer: 'onrenderer_storeCombo_01'
								},
								{
									xtype: 'checkcolumn',
									text: '공개여부',
									width: 70,
									hidden: true,
									hidden: true,
									dataIndex: 'SUSER_OPEN',
									renderer: function (value, meta, record) {
										var cssPrefix = Ext.baseCSSPrefix,
											cls = cssPrefix + 'grid-checkcolumn';
										if (record.get('SUSER_OPEN_FLAG') == '1') {
											cls += ' ' + cssPrefix + 'grid-checkcolumn-checked';
										}
										return '<div class="' + cls + '"></div>';
									},
									listeners: {
										beforecheckchange: 'onbeforecheckchange'
									}
								}
							]
						}
					]
				},
				{
					region: 'west',
					flex: 1,
					xtype: 'treepanel',
					reference: 'treepanel',
					itemId: 'treePanel',
					width: 350,
					rootVisible: true,
					rowLines: true,
					useArrows: true,
					split: true,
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
					plugins: [
						{
							ptype: 'cellediting',
							clicksToEdit: 2,
							listeners: {
								edit: 'onedit'
							}
						}
					],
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
					],
				},
			]
		}
	]
});