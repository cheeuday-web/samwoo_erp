/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>설비등록
 * 파  일  명 : WPR151_VW.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.04.08
 * 수정이력 
 *    1. 2019.04.08
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 설비등록 view
 ***************************************************************************/

Ext.define('iPlusERP.view.PR.WPR150.WPR151_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WPR151_VW',

	controller: 'WPR151_CT',
	viewModel: {
		type: 'WPR151_ST'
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
			xtype: 'fieldset',
			itemId: 'fs_DetailSearch',
			flex: 1,
			title: replaceLocale('상세검색'),
			collapsible: true,
			layout: {
				type: 'hbox',
				align: 'stretch',
			},
			defaults: {
				anchor: '100%',
				flex: 1,
				fieldDefaults: {
					labelSeparator: '',
				},
			},
			items: [
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					defaults: {
						margin: '0 5 5 0',
					},
					items: [
						{
							xtype: 'button',
							text: replaceLocale('선택사항'),
							iconAlign: 'right',
							ui: 'btnCls_other3',
							ytype: true,
							menu: {
								plain: true,
								defaults: {
									padding: '5 0 0 0',
								},
								items: [
									{
										xtype: 'tagfield',
										itemId: 'cboPlant',
										emptyText: replaceLocale('사업장'),
										autoEl: {
											'data-qtip': '사업장',
										},
										queryMode: 'local',
										displayField: 'CODE_NAME',
										valueField: 'CODE_ID',
										bind: {
											store: '{cboStore_Plant}',
										},
										publishes: 'value',
										forceSelection: true,
										editable: true,
									},
									{
										xtype: 'combo',
										itemId: 'cboUseFlag',
										emptyText: replaceLocale('사용여부'),
										autoEl: {
											'data-qtip': '사용여부'
										},
										queryMode: 'local',
										displayField: 'CODE_NAME',
										valueField: 'CODE_ID',
										editable: false,
										forceSelection: true,
										value: '1',   // 기본값: 사용
										store: Ext.create('Ext.data.Store', {
											fields: ['CODE_ID', 'CODE_NAME'],
											data: [
												{ CODE_ID: '', CODE_NAME: '전체' },
												{ CODE_ID: '1', CODE_NAME: '사용' },
												{ CODE_ID: '0', CODE_NAME: '미사용' },
												{ CODE_ID: '2', CODE_NAME: '판매' }
											]
										})
									},
									{
										xtype: 'textfield',
										itemId: 'tf_MngDept',
										emptyText: replaceLocale('관리부서'),
										autoEl: {
											'data-qtip': '관리부서'
										},
										editable: true,
										forceSelection: true,
										triggers: {
											search: {
												cls: 'x-form-search-trigger',
												hideOnReadOnly: false,
												handler: 'onOpenWindow'
											},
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
										itemId: 'tf_UseDept',
										emptyText: replaceLocale('운용부서'),
										autoEl: {
											'data-qtip': '운용부서'
										},
										editable: true,
										triggers: {
											search: {
												cls: 'x-form-search-trigger',
												hideOnReadOnly: false,
												handler: 'onOpenWindow'
											},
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
										itemId: 'tf_Manager',
										emptyText: replaceLocale('관리담당자'),
										autoEl: {
											'data-qtip': '관리담당자'
										},
										editable: true,
										triggers: {
											search: {
												cls: 'x-form-search-trigger',
												hideOnReadOnly: false,
												handler: 'onOpenWindow'
											},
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
										itemId: 'searchEquipKind01',
										emptyText: replaceLocale('대분류'),
										autoEl: {
											'data-qtip': '대분류'
										},
										editable: true,
										triggers: {
											search: {
												cls: 'x-form-search-trigger',
												hideOnReadOnly: false,
												handler: 'onOpenWindow'
											},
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
										itemId: 'equipKind1',
										hidden: true
									},
									{
										xtype: 'textfield',
										itemId: 'searchEquipKind02',
										emptyText: replaceLocale('중분류'),
										autoEl: {
											'data-qtip': '중분류'
										},
										editable: true,
										triggers: {
											search: {
												cls: 'x-form-search-trigger',
												hideOnReadOnly: false,
												handler: 'onOpenWindow'
											},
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
										itemId: 'equipKind2',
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
												text: replaceLocale('적용하기'),
											},
											'->',
											{
												xtype: 'button',
												itemId: 'btn_OptionReset',
												ui: 'btnCls_other3',
												text: replaceLocale('초기화'),
											},
										],
									},
								],
							},
						},
						{
							xtype: 'button',
							ytype: true,
							text: replaceLocale('검색어'),
							iconAlign: 'right',
							// iconCls: 'x-fa fa-caret-down',
							ui: 'btnCls_other3',
							menu: {
								plain: true,
								defaults: {
									padding: '5 0 0 0',
								},
								items: [
									{
										xtype: 'textfield',
										itemId: 'serchEquipCd',
										emptyText: replaceLocale('관리번호'),
										autoEl: {
											'data-qtip': '관리번호',
										},
										enableKeyEvents: true,
									},
									{
										xtype: 'textfield',
										itemId: 'serchEquipNm',
										emptyText: replaceLocale('품명'),
										autoEl: {
											'data-qtip': '품명',
										},
										enableKeyEvents: true,
									},
									{
										xtype: 'textfield',
										itemId: 'serchProdNo',
										emptyText: replaceLocale('제조번호'),
										autoEl: {
											'data-qtip': '제조번호',
										},
										enableKeyEvents: true,
									},
									{
										xtype: 'textfield',
										itemId: 'serchEquipSpec',
										emptyText: replaceLocale('모델'),
										autoEl: {
											'data-qtip': '모델',
										},
										enableKeyEvents: true,
									},
									{ xtype: 'menuseparator' },
									{
										xtype: 'textfield',
										itemId: 'serchCustomerName',
										emptyText: replaceLocale('교정업체'),
										autoEl: {
											'data-qtip': '교정업체',
										},
										enableKeyEvents: true,
									},
									{
										xtype: 'textfield',
										itemId: 'serchBigo',
										emptyText: replaceLocale('비고'),
										autoEl: {
											'data-qtip': '비고',
										},
										enableKeyEvents: true,
									},
									{
										xtype: 'toolbar',
										padding: '5 0',
										items: [
											{
												xtype: 'button',
												itemId: 'btn_Search',
												ui: 'btnCls_other2',
												text: replaceLocale('검색'),
											},
											'->',
											{
												xtype: 'button',
												itemId: 'btn_SearchReset',
												ui: 'btnCls_other3',
												text: replaceLocale('초기화'),
											},
										],
									},
								],
							},
						},
						{
							xtype: 'button',
							itemId: 'btn_SearchDate01',
							dfLink: 'df_Search01',
							text: '교정일',
							iconAlign: 'right',
							// iconCls: 'x-fa fa-caret-down',
							ui: 'btnCls_other3',
							ytype: true,
							menu: {
								plain: true,
								items: [
									{
										text: '기본',
										gubun: '00',
										handler: 'onBtn_Menu_Click',
									},
									{ text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
									{ text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
									{
										text: '1개월',
										gubun: '03',
										handler: 'onBtn_Menu_Click',
									},
									{ text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
									{ xtype: 'menuseparator' },
									{ text: '직접입력' },
									{
										xtype: 'datefield',
										itemId: 'df_Search01_FromDate',
										emptyText: 'From',
										width: 130,
										padding: '5 0',
									},
									{
										xtype: 'datefield',
										itemId: 'df_Search01_ToDate',
										emptyText: 'To',
										width: 130,
									},
									{
										xtype: 'button',
										itemId: 'btn_Apply01',
										margin: 5,
										gubun: '05',
										ui: 'btnCls_other2',
										text: '적용하기',
									},
								],
							},
						},
						{
							xtype: 'button',
							itemId: 'btn_SearchDate02',
							dfLink: 'df_Search02',
							text: '교정만료일',
							iconAlign: 'right',
							// iconCls: 'x-fa fa-caret-down',
							ui: 'btnCls_other3',
							ytype: true,
							menu: {
								plain: true,
								items: [
									{
										text: '기본',
										gubun: '00',
										handler: 'onBtn_Menu_Click',
									},
									{ text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
									{ text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
									{
										text: '1개월',
										gubun: '03',
										handler: 'onBtn_Menu_Click',
									},
									{ text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
									{ xtype: 'menuseparator' },
									{ text: '직접입력' },
									{
										xtype: 'datefield',
										itemId: 'df_Search02_FromDate',
										emptyText: 'From',
										width: 130,
										padding: '5 0',
									},
									{
										xtype: 'datefield',
										itemId: 'df_Search02_ToDate',
										emptyText: 'To',
										width: 130,
									},
									{
										xtype: 'button',
										itemId: 'btn_Apply02',
										margin: 5,
										gubun: '05',
										ui: 'btnCls_other2',
										text: '적용하기',
									},
								],
							},
						},
						{
							xtype: 'tbspacer',
							flex: 1,
						},
						{
							xtype: 'textfield',
							itemId: 'tf_Search',
							fieldLabel: '통합검색',
							emptyText: '품명, 관리번호, 규격, 모델, 제조번호 통합검색',
							flex: 2,
							inputType: 'search',
							checkChangeBuffer: 300,
							enableKeyEvents: true,
						},
					],
				},
			],
		},
	],
	items: [
		{
			xtype: 'gridpanel',
			itemId: 'grid_01',
			title: replaceLocale('자산검색'),
			flex: 1,
			bind: {
				store: '{gridStore_01}'
			},
			stateful: true,
			stateId:
				'WPR151_grid_01_V1' + window.sessionStorage.getItem('loginFlagUser'),
			selModel: 'cellmodel',
			//columnLines: true,
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: true,
				enableTextSelection: true,
				getRowClass: function (record) {

					if (record.get('USE_FLAG') == '0') {
						return 'boldText3';
					}
					else if (record.get('USE_FLAG') == '1') {
						return 'boldText2';
					}
				},
			},
			// plugins: [

			// 	{ ptype: 'gridexporter' },
			// 	{ ptype: 'gridfilters' }
			// ],
			features: [
				{
					ftype: 'summary',
					dock: 'bottom'
				}
			],
			tools: [
				{
					xtype: 'button',
					itemId: 'onMove_WPR152',
					text: replaceLocale('자산등록 이동'),
					ui: 'btnCls_other2',
					margin: '0 5 0 0',
				},
			],
			columns: [
				{
					xtype: 'rownumberer',
					// width: 40,
					// text: 'No',
					locked: true,
				},
				{
					text: replaceLocale('시스템번호'),
					dataIndex: 'EQUIP_SYS_CD',
					minWidth: 100,
					locked: true,
				},
				{
					text: replaceLocale('관리번호'),
					dataIndex: 'EQUIP_CD',
					minWidth: 100,
					locked: true,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('품명'),
					dataIndex: 'EQUIP_NM',
					minWidth: 200,
					locked: true,
				},

				{
					xtype: 'gridcolumn',
					text: replaceLocale('대분류'),
					dataIndex: 'EQUIP_KIND_NAME',
					minWidth: 100,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('중분류'),
					dataIndex: 'EQUIP_KIND_NAME2',
					minWidth: 100,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('소분류'),
					dataIndex: 'EQUIP_KIND_NAME3',
					minWidth: 100,
					hidden: true,
				},
				{
					xtype: 'datecolumn',
					text: replaceLocale('구입일'),
					dataIndex: 'PUR_DATE',
					format: 'Y-m-d',
					minWidth: 100,
					editor: null,
				},
				{
					xtype: 'numbercolumn',
					text: replaceLocale('구입가격'),
					dataIndex: 'PUR_AMOUNT',
					format: '0,000',
					minWidth: 100,
					editor: null,
					summaryType: 'sum',
					summaryRenderer: function (value, summaryData, dataIndex, metaData) {
						if (value > 0) {
							metaData.style = 'border-bottom:2px solid #32404E;color:#32404E';
							return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
						}
					},
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('관리부서'),
					dataIndex: 'MNG_DEPT_NAME',
					minWidth: 100,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('운용부서'),
					dataIndex: 'USE_DEPT_NAME',
					minWidth: 100,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('관리담당자(정)'),
					dataIndex: 'MANAGER1_NAME',
					minWidth: 100,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('관리담당자(부)'),
					dataIndex: 'MANAGER2_NAME',
					minWidth: 100,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('사용공정'),
					dataIndex: 'WORKCENTER_NAME',
					minWidth: 100,
					hidden: true,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('규격1'),
					dataIndex: 'SPEC',
					minWidth: 100,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('규격2'),
					dataIndex: 'SPEC2',
					minWidth: 100,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('모델'),
					dataIndex: 'EQUIP_SPEC',
					minWidth: 100,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('구입처'),
					dataIndex: 'PUR_CUST',
					minWidth: 100,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('제조사'),
					dataIndex: 'MAK_CUST',
					minWidth: 100,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('제조번호'),
					dataIndex: 'PROD_NO',
					minWidth: 100,
				},
				{
					xtype: 'datecolumn',
					text: replaceLocale('교정일'),
					dataIndex: 'PROOF_DAY',
					format: 'Y-m-d',
					minWidth: 100,
				},
				{
					xtype: 'datecolumn',
					text: replaceLocale('교정만료일'),
					dataIndex: 'EXPIRE_DATE',
					format: 'Y-m-d',
					minWidth: 100,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('교정업체'),
					dataIndex: 'CUSTOMER_NAME',
					minWidth: 140,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('교정비고'),
					dataIndex: 'BIGO',
					minWidth: 200,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('상태'),
					dataIndex: 'STATUS_FLAG_NAME',
					minWidth: 50,
					hidden: true,
				},

				{
					xtype: 'gridcolumn',
					text: replaceLocale('매뉴얼/<br/>취급설명서'),
					dataIndex: 'MANUAL_FILE_CNT',
					width: 90,
					align: 'right',
					renderer: function (value, metaData, record) {
						if (value > 0) {
							return value + '건';
						} else {
							return '';
						}
					}
				},

				{
					xtype: 'gridcolumn',
					text: replaceLocale('사용<br/>여부'),
					dataIndex: 'USE_FLAG_NAME',
					width: 60,
				},
				{
					xtype: 'gridcolumn',
					text: replaceLocale('최종<br/>수정자'),
					dataIndex: 'FINAL_OPMAN_NAME',
					minWidth: 100,
					readOnly: true
				},
				{
					xtype: 'datecolumn',
					text: replaceLocale('최종<br/>수정시간'),
					dataIndex: 'FINAL_OPTIME',
					format: 'Y-m-d H:i',
					minWidth: 150,
					editor: null,
				}
			]
		}
	]
});