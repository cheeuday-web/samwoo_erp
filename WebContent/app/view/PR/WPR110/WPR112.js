/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 자재임율일괄변경
 * 파  일  명 : WPR112
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.09.13
 * 테  이  블 : 	
 * 참조 테이블: 
 * 
 * 설      명 : 자재임율일괄변경 view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR110.WPR112', {
	extend: 'Ext.panel.Panel',
	xtype: 'WPR112',

	controller: 'WPR112',
	viewModel: {
		type: 'WPR112'
	},

	layout: {
		type: 'vbox',
		align: 'stretch',
	},

	dockedItems: [
		{
			xtype: 'commonToolbar2',
		}
	],
	tbar: [
		{
			xtype: 'fieldcontainer',
			flex: 1,
			margin: '0 5 0 0',
			collapsible: false,
			layout: {
				type: 'vbox',
				align: 'stretch'
			},
			items: [
				{
					xtype: 'fieldset',
					title: replaceLocale('상세검색'),
					flex: 1,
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
											xtype: 'button',
											ytype: true,
											text: '검색어',
											iconAlign: 'right',
											// iconCls: 'x-fa fa-caret-down',
											ui: 'btnCls_other3',
											menu: {
												plain: true,
												defaults: {
													padding: '5 0 0 0'
												},
												items: [
													{
														xtype: 'textfield',
														itemId: 'txtMaterialCode',
														emptyText: '품목코드검색',
														autoEl: {
															'data-qtip': "품목코드검색"
														},
														enableKeyEvents: true
													},
													{
														xtype: 'textfield',
														itemId: 'txtMaterialName',
														emptyText: '품목명검색',
														autoEl: {
															'data-qtip': "품목명검색"
														},
														enableKeyEvents: true
													},
													{
														xtype: 'textfield',
														itemId: 'txtMaterialSpec',
														emptyText: '규격검색',
														autoEl: {
															'data-qtip': "규격검색"
														},
														enableKeyEvents: true
													},
													{
														xtype: 'textfield',
														itemId: 'txtManuFactory',
														emptyText: '제조사검색',
														autoEl: {
															'data-qtip': "제조사검색"
														},
														enableKeyEvents: true
													},
													{
														xtype: 'textfield',
														itemId: 'txtPartNo',
														emptyText: 'Part No검색',
														autoEl: {
															'data-qtip': "Part No검색"
														},
														enableKeyEvents: true
													},
													{
														xtype: 'textfield',
														itemId: 'txtDrawingNo',
														emptyText: '도면번호검색',
														autoEl: {
															'data-qtip': "도면번호검색"
														},
														enableKeyEvents: true
													},
													{
														xtype: 'toolbar',
														padding: '5 0',
														items: [
															{
																xtype: 'button',
																itemId: 'btn_Search',
																ui: 'btnCls_other2',
																text: '검색'
															},
															'->',
															{
																xtype: 'button',
																itemId: 'btn_SearchReset',
																ui: 'btnCls_other3',
																text: '초기화'
															}
														]
													}
												]
											}
										},
										{
											xtype: 'button',
											text: '선택사항',
											iconAlign: 'right',
											// iconCls: 'x-fa fa-caret-down',
											ui: 'btnCls_other3',
											ytype: true,
											menu: {
												plain: true,
												defaults: {
													padding: '5 0 0 0'
												},
												items: [
													{
														xtype: 'combobox',
														itemId: 'cbo_Factory',
														emptyText: '사업장',
														autoEl: {
															'data-qtip': "사업장"
														},
														queryMode: 'local',
														displayField: 'CODE_NAME',
														valueField: 'CODE_ID',
														bind: {
															store: '{storeCombo_Factory}'
														},
														forceSelection: true,
														hidden: true
													},
													{
														xtype: 'combobox',
														itemId: 'cbo_Account',
														emptyText: '계정분류검색',
														autoEl: {
															'data-qtip': "계정분류검색"
														},
														queryMode: 'local',
														displayField: 'CODE_NAME',
														valueField: 'CODE_ID',
														bind: {
															store: '{storeCombo_01}'
														},
														forceSelection: true,
													},
													{
														xtype: 'combobox',
														itemId: 'combo_01',
														emptyText: '대분류',
														autoEl: {
															'data-qtip': "대분류"
														},
														queryMode: 'local',
														displayField: 'CODE_NAME',
														valueField: 'CODE_ID',
														bind: {
															store: '{storeCombo_02}'
														},
														forceSelection: true,
													},
													{
														xtype: 'combobox',
														itemId: 'combo_02',
														emptyText: '중분류',
														autoEl: {
															'data-qtip': "중분류"
														},
														queryMode: 'local',
														displayField: 'CODE_NAME',
														valueField: 'CODE_ID',
														bind: {
															store: '{storeCombo_03}'
														},
														forceSelection: true,
													},
													{
														xtype: 'combobox',
														itemId: 'combo_03',
														emptyText: '소분류',
														autoEl: {
															'data-qtip': "소분류"
														},
														queryMode: 'local',
														displayField: 'CODE_NAME',
														valueField: 'CODE_ID',
														bind: {
															store: '{storeCombo_04}'
														},
														forceSelection: true,
													},
													{
														xtype: 'combobox',
														itemId: 'cbo_Lot',
														emptyText: 'Lot관리',
														autoEl: {
															'data-qtip': "Lot관리"
														},
														queryMode: 'local',
														displayField: 'CODE_NAME',
														valueField: 'CODE_ID',
														bind: {
															store: '{storeCombo_01}'
														},
														forceSelection: true,
														hidden: true
													},
													{
														xtype: 'combobox',
														itemId: 'cbo_RoHS',
														emptyText: 'RoHS적용',
														autoEl: {
															'data-qtip': "RoHS적용"
														},
														queryMode: 'local',
														displayField: 'CODE_NAME',
														valueField: 'CODE_ID',
														bind: {
															store: '{storeCombo_01}'
														},
														forceSelection: true,
														hidden: true
													},
													{
														xtype: 'toolbar',
														padding: '5 0',
														items: [
															{
																xtype: 'button',
																itemId: 'btn_OptionApply',
																ui: 'btnCls_other2',
																text: '적용하기'
															},
															'->',
															{
																xtype: 'button',
																itemId: 'btn_OptionReset',
																ui: 'btnCls_other3',
																text: '초기화'
															}
														]
													}
												]
											}
										},
									]
								}
							]
						}
					]
				},
				{
					xtype: 'fieldset',
					title: replaceLocale('표준임율(원/sec)'),
					collapsible: true,
					itemid: 'copyItem',
					layout: {
						type: 'vbox',
						align: 'stretch'
					},
					items: [
						{
							xtype: 'fieldcontainer',
							layout: 'hbox',
							defaults: {
								margin: '0 10 0 0'
							},
							items: [
								{
									xtype: 'textfield',
									fieldLabel: '사내임율',
									itemId: 'txtInManRate',
									enableKeyEvents: true
								},
								{
									xtype: 'textfield',
									fieldLabel: '외주임율',
									itemId: 'txtOutManRate',
									enableKeyEvents: true
								},
								{
									xtype: 'button',
									itemId: 'btn_Apply',
									margin: '0 5 0 0',
									text: replaceLocale('적용'),
									ui: 'btnCls_other2',
								},
								//                                {
								// 	                                 xtype: 'displayfield',
								// 	                                 value: "※ 메인의 저장버튼은 임의로 조정할때만 사용하며, '표준임율 일괄적용'. '공정등록 임율반영' 버튼은 일괄 처리시 사용합니다.",
								// 	                                 fieldStyle: 'font-weight:bold; font-size:14px; color:#FF696A'
								// 	                            },
							]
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
			title: replaceLocale('자재임율일괄변경'),
			flex: 3,
			bind: {
				store: '{gridStore_01}'
			},
			selModel: 'cellmodel',
			columnLines: true,
			viewConfig: {
				enableTextSelection: true,
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
				overItemCls: 'row-over-color-none'
			},
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1,
				},
				{
					ptype: 'gridexporter'
				}
			],
			//            tools: [
			//            	{
			//					xtype: 'button',
			//					itemId: 'btn_AddReqItem',
			//		            margin: '0 5 0 0',
			//					text: replaceLocale('1.표준임율 일괄적용'),
			//					autoEl: {
			//						'data-qtip': "표준임율을 조회된 품목의 기준정보에 일괄 저장합니다."
			//					},
			//					ui: 'btnCls_other2',
			//				}, 
			//            	{
			//					xtype: 'button',
			//					itemId: 'btn_AddReqItem1',
			//					text: replaceLocale('2.공정등록 임율반영'),
			//					autoEl: {
			//						'data-qtip': "조회된 품목 기준정보의 임율을 공정절차에 반영합니다."
			//					},
			//					ui: 'btnCls_other2',
			//				},    
			//            ],
			columns: [
				{
					xtype: 'rownumberer',
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'ITEM_KIND_NAME1',
					text: replaceLocale('대분류명'),
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MATERIAL_CODE',
					text: replaceLocale('품목코드'),
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MATERIAL_NAME',
					width: 150,
					text: replaceLocale('품목명'),
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MATERIAL_SPEC',
					text: replaceLocale('규격'),
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MANUFACTORY',
					text: replaceLocale('제조사'),
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'PART_NO',
					text: replaceLocale('Part No'),
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'ITEM_ENG_NAME',
					text: replaceLocale('영문명'),
				},
				{
					xtype: 'checkcolumn',
					dataIndex: 'ROHS_FLAG',
					width: 90,
					text: replaceLocale('RoHS<br>적용'),
					editor: null,
					listeners: {
						beforecheckchange: function (checkcolumn, rowIndex, checked, record) {
							return false; // 체크 동작 비활성화
						}
					}
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'SAFE_INVOICE',
					text: replaceLocale('안전재고'),
					align: 'end',
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'STANDARD_PRICE',
					text: replaceLocale('표준단가'),
					align: 'end',
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'LABOR_COST',
					text: replaceLocale('직접노무비'),
					align: 'end',
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MANU_EXPENSES',
					text: replaceLocale('표준경비'),
					align: 'end',
				},
				{
					xtype: 'numbercolumn',
					dataIndex: 'IN_MAN_RATE',
					text: replaceLocale('사내임율<br>(원/sec)'),
					cls: 'editColumnCls',
				},
				{
					xtype: 'numbercolumn',
					dataIndex: 'OUT_MAN_RATE',
					text: replaceLocale('외주임율<br>(원/sec)'),
					cls: 'editColumnCls',
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('구매소요일'),
					dataIndex: 'LEAD_TIME',
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'UNIT_NAME',
					text: replaceLocale('단중<br>(g/EA)'),
				},
				{
					xtype: 'checkcolumn',
					dataIndex: 'FLOWINOUT',
					text: replaceLocale('외자'),
					editor: null,
					listeners: {
						beforecheckchange: function (checkcolumn, rowIndex, checked, record) {
							return false; // 체크 동작 비활성화
						}
					}
				},
				{
					xtype: 'checkcolumn',
					dataIndex: 'INSPECT_FLAG',
					text: replaceLocale('입고<br>검사'),
					editor: null,
					listeners: {
						beforecheckchange: function (checkcolumn, rowIndex, checked, record) {
							return false; // 체크 동작 비활성화
						}
					}
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'LEVEL_NAME',
					text: replaceLocale('등급'),
				},
				{
					xtype: 'checkcolumn',
					dataIndex: 'LOT_FLAG',
					text: replaceLocale('Lot<br>관리'),
					editor: null,
					listeners: {
						beforecheckchange: function (checkcolumn, rowIndex, checked, record) {
							return false; // 체크 동작 비활성화
						}
					}
				},
				{
					xtype: 'checkcolumn',
					dataIndex: 'SAFE_INVOICE_CALL_FLAG',
					text: replaceLocale('안전 재고<br>미달 알림'),
					width: 90,
					editor: null,
					listeners: {
						beforecheckchange: function (checkcolumn, rowIndex, checked, record) {
							return false; // 체크 동작 비활성화
						}
					}
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'HS_CD',
					text: replaceLocale('HS_CODE'),
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'LOCATION',
					text: replaceLocale('Location'),
				},
				{
					xtype: 'checkcolumn',
					dataIndex: 'STD_BOM_USE',
					width: 100,
					text: replaceLocale('표준BOM<br>사용'),
					editor: null,
					listeners: {
						beforecheckchange: function (checkcolumn, rowIndex, checked, record) {
							return false; // 체크 동작 비활성화
						}
					}
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'PLANT_NAME',
					text: replaceLocale('사업장'),
				},
			]
		},
		{
			xtype: 'grid',
			itemId: 'grid_02',
			title: replaceLocale('자재임율일괄변경'),
			flex: 1,
			hidden: true,
			bind: {
				store: '{gridStore_02}'
			},
			selModel: 'cellmodel',
			columnLines: true,
			viewConfig: {
				enableTextSelection: true,
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
				overItemCls: 'row-over-color-none'
			},
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1,
				},
				{
					ptype: 'gridexporter'
				}
			],
			tools: [
				{
					xtype: 'button',
					itemId: 'btn_DetailReg',
					margin: '0 5 0 0',
					text: replaceLocale('저장'),
					ui: 'btnCls_other2',
				},
			],
			columns: [
				{
					xtype: 'rownumberer',
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'PLANT_NAME',
					text: replaceLocale('사업부'),
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MATERIAL_CODE',
					text: replaceLocale('품목코드'),
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'MATERIAL_NAME',
					text: replaceLocale('품목명'),
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'CUSTOMER_CODE',
					text: replaceLocale('외주처코드'),
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'CUSTOMER_NAME',
					text: replaceLocale('외주처명'),
				},
				{
					xtype: 'numbercolumn',
					dataIndex: 'OUT_MAN_RATE',
					text: replaceLocale('외주임율<br>(원/sec)'),
					format: '0,000.0',
					editor: {
						xtype: 'numberfield', // 소수점 에디터
						allowBlank: false,
						decimalPrecision: 1 // 소수점 자릿수
					},
					cls: 'editColumnCls',
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'BIGO',
					text: replaceLocale('비고'),
					editor: {
						xtype: 'textfield',
					},
					cls: 'editColumnCls',
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'LAST_OP_NAME',
					text: replaceLocale('최종수정일'),
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'LAST_OPTIME',
					text: replaceLocale('최종수정자'),
				},
			]
		}
	]
});