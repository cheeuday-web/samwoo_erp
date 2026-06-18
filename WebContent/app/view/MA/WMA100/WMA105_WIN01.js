Ext.define('iPlusERP.view.MA.WMA100.WMA105_WIN01', {
	extend: 'Ext.window.Window',
	xtype: 'WMA105_WIN01',
	title: '자재입출고 예정내역',
	width: '80%',
	height: '80%',
	modal: true,
	resizable: false,
	scrollable: true,
	closeToolText: '닫기',
	controller: 'WMA105_WIN01_CT',
	viewModel: {
		type: 'WMA105_WIN01_ST'
	},
	layout: 'border',
	tbar: [
		{
			xtype: 'fieldcontainer',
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
					layout: {
						type: "vbox",
						align: "stretch",
					},
					items: [
						{
							xtype: 'fieldcontainer',
							// layout: 'hbox',
							// defaults: {
							// 	flex: 1,
							// 	margin: '0 5 0 0'
							// },
							layout: {
								type: "hbox",
								align: "stretch",
							},
							margin: "0 0 5 0",
							items: [
								{
									xtype: 'button',
									itemId: 'btn_SearchDate01',
									dfLink: 'df_Search01',
									text: '조회기준일',
									iconAlign: 'right',
									ui: 'btnCls_other3',
									ytype: true,
									menu: {
										plain: true,
										items: [
											{ text: '기본', gubun: '00', handler: 'onBtn_Menu_Click' },
											{ text: '1일', gubun: '01', handler: 'onBtn_Menu_Click' },
											{ text: '1주', gubun: '02', handler: 'onBtn_Menu_Click' },
											{ text: '1개월', gubun: '03', handler: 'onBtn_Menu_Click' },
											{ text: '1년', gubun: '04', handler: 'onBtn_Menu_Click' },
											{ xtype: 'menuseparator' },
											{ text: '직접입력' },
											{
												xtype: 'datefield',
												itemId: 'df_Search01_FromDate',
												emptyText: 'From',
												format: 'Y-m-d',
												width: 120,
												// value: Ext.Date.add(new Date(), Ext.Date.MONTH, -3),
												editable: false
											},
											{
												xtype: 'datefield',
												itemId: 'df_Search01_ToDate',
												emptyText: 'To',
												format: 'Y-m-d',
												width: 120,
												// value: new Date(),
												editable: false
											},
											{
												xtype: 'button',
												itemId: 'btn_Apply',
												margin: 5,
												gubun: '05',
												ui: 'btnCls_other2',
												text: '적용하기'
											}
										]
									}
								}
							]
						},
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
									fieldLabel: '품목명',
									itemId: 'txtMaterialName',
									name: 'MATERIAL_NAME',
									readOnly: true
								},
								{
									xtype: 'textfield',
									fieldLabel: '품목코드',
									itemId: 'txtMaterialCode',
									name: 'MATERIAL_CODE',
									hidden: true,
									readOnly: true
								},
								{
									xtype: 'textfield',
									fieldLabel: '규격',
									itemId: 'txtMaterialSpec',
									name: 'MATERIAL_SPEC',
									readOnly: true
								},
								{
									xtype: 'textfield',
									fieldLabel: '구매소요일',
									itemId: 'txtLeadTime',
									name: 'LEAD_TIME',
									readOnly: true
								},
								{
									xtype: 'numberfield',
									fieldLabel: '안전재고량',
									itemId: 'txtSafeInvoice',
									name: 'SAFE_INVOICE',
									readOnly: true
								},
								{
									xtype: 'numberfield',
									fieldLabel: '현재고',
									itemId: 'txtNowQty',
									name: 'NOW_QTY',
									readOnly: true
								},
							]
						}
					]
				}
			]
		}
	],
	items: [
		{
			region: 'west',
			split: {
				size: 6,
				style: "background-color: #3892d4 !important; border: none;"
			},
			xtype: 'container',
			layout: {
				type: 'vbox',
				align: 'stretch'
			},
			width: 300,
			// margin: '0 5 0 0',
			items: [
				{
					xtype: 'grid',
					itemId: 'grid_01',
					flex: 1,
					bind: {
						store: '{gridStore_01}'
					},
					viewConfig: {
						emptyText: '<center>데이터가 없습니다.</center>',
						stripeRows: false,
						enableTextSelection: true
					},
					features: [{
						ftype: 'summary',
						dock: 'top'
					}],
					columns: [
						{
							xtype: 'rownumberer',
							summaryType: 'sum',
							summaryRenderer: function (value, summaryData, dataIndex, meta) {
								return '합계';
							}
						},
						{
							xtype: 'datecolumn',
							dataIndex: 'PLAN_DATE',
							itemId: 'PLAN_DATE',
							text: replaceLocale('일자'),
						},
						{
							xtype: 'numbercolumn',
							dataIndex: 'NOT_INPUT_QTY',
							text: replaceLocale('입고예정'),
							summaryType: 'sum',
							summaryRenderer: function (value, summaryData, dataIndex) {
								return Ext.util.Format.number(value, '0,000.00');
							}
						},
						{
							xtype: 'numbercolumn',
							dataIndex: 'NOT_OUTPUT_QTY',
							text: replaceLocale('불출예정'),
							summaryType: 'sum',
							summaryRenderer: function (value, summaryData, dataIndex) {
								return Ext.util.Format.number(value, '0,000.00');
							}
						},
						{
							xtype: 'numbercolumn',
							dataIndex: 'SAFE_INVOICE',
							text: replaceLocale('예상재고'),
							summaryType: 'sum',
							summaryRenderer: function (value, summaryData, dataIndex) {
								return Ext.util.Format.number(value, '0,000.00');
							}
						},
					]
				}
			]
		},
		{
			region: 'center',
			xtype: 'container',
			layout: {
				type: 'vbox',
				align: 'stretch'
			},
			items: [
				{
					xtype: 'grid',
					itemId: 'grid_02',
					bind: {
						store: '{gridStore_02}'
					},
					viewConfig: {
						emptyText: '<center>데이터가 없습니다.</center>',
						stripeRows: false,
						enableTextSelection: true
					},
					flex: 1,
					title: '▣ 자재입고예정 상세내역',
					columns: [
						{
							xtype: 'rownumberer',
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'ORDER_NO',
							text: replaceLocale('발주번호'),
						},
						{
							xtype: 'datecolumn',
							dataIndex: 'ORDER_DATE',
							text: replaceLocale('발주일'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'ORDER_EMP_NAME',
							text: replaceLocale('발주작성자'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'CUSTOMER_NAME',
							text: replaceLocale('구매처'),
						},
						{
							xtype: 'checkcolumn',
							dataIndex: 'STATUS_GBN',
							text: replaceLocale('발주<br>상태'),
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
							dataIndex: 'MATERIAL_SPEC',
							text: replaceLocale('규격'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'DRAWING_NO',
							text: replaceLocale('도면번호'),
						},
						{
							xtype: 'numbercolumn',
							dataIndex: 'ORDER_QTY',
							text: replaceLocale('발주수량'),
						},
						{
							xtype: 'numbercolumn',
							dataIndex: 'TOTAL_INPUT_QTY',
							text: replaceLocale('입고수량'),
						},
						{
							xtype: 'numbercolumn',
							dataIndex: 'ESTIMATE_UPRICE',
							text: replaceLocale('견적단가'),
						},
						{
							xtype: 'numbercolumn',
							dataIndex: 'ORDER_UPRICE',
							text: replaceLocale('발주단가'),
						},
						{
							xtype: 'numbercolumn',
							dataIndex: 'string',
							text: replaceLocale('발주금액'),
						},
						{
							xtype: 'datecolumn',
							dataIndex: 'DELIVERY_DATE',
							text: replaceLocale('납기일'),
						},
						{
							xtype: 'datecolumn',
							dataIndex: 'MAX_INPUT_DATE',
							text: replaceLocale('최종입고일'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'T_ORDER_NO',
							text: replaceLocale('수주/생산No'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'T_ITEM_CODE',
							text: replaceLocale('제품코드'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'T_ITEM_NAME',
							text: replaceLocale('제품명'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'WAREHOUSE_NAME',
							text: replaceLocale('창고'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'REFERENCE',
							text: replaceLocale('참고사항'),
						},
					]
				},
				{
					xtype: "splitter",
					style: "background-color: #3892d4 !important; border: none;",
					height: 6,
				},
				{
					xtype: 'grid',
					itemId: 'grid_03',
					bind: {
						store: '{gridStore_03}'
					},
					viewConfig: {
						emptyText: '<center>데이터가 없습니다.</center>',
						stripeRows: false,
						enableTextSelection: true
					},
					flex: 1,
					title: '▣ 자재불출요청 상세내역',
					columns: [
						{
							xtype: 'rownumberer',
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'OUTPUT_REQ_NO',
							text: replaceLocale('출고의뢰번호'),
						},
						{
							xtype: 'datecolumn',
							dataIndex: 'OUT_DATE',
							text: replaceLocale('출고의뢰일'),
						},
						{
							xtype: 'datecolumn',
							dataIndex: 'REQ_DATE',
							text: replaceLocale('불출요청일'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'ORD_DEPT_NM',
							text: replaceLocale('요청부서'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'ORD_EMP_NAME',
							text: replaceLocale('요청자'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'MAT_CODE',
							text: replaceLocale('품목코드'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'MATERIAL_NAME',
							text: replaceLocale('품목명'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'MATERIAL_SPEC',
							text: replaceLocale('규격'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'DRAWING_NO',
							text: replaceLocale('도면번호'),
						},
						{
							xtype: 'numbercolumn',
							dataIndex: 'ORDER_QTY',
							text: replaceLocale('요청수량'),
						},
						{
							xtype: 'numbercolumn',
							dataIndex: 'TOTAL_OUTPUT_QTY',
							text: replaceLocale('출고수량'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'REFE',
							text: replaceLocale('비고'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'T_ORDER_NO',
							text: replaceLocale('수주/생산No'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'T_ITEM_CODE',
							text: replaceLocale('제품코드'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'T_ITEM_NAME',
							text: replaceLocale('제품명'),
						},
						{
							xtype: 'gridcolumn',
							dataIndex: 'REFE',
							text: replaceLocale('참고사항'),
						},
					]
				}
			]
		}
	],
	buttons: [
		{
			xtype: 'button',
			itemId: 'btn_Search',
			text: replaceLocale('조회'),
			ui: 'btnCls_other2',
			scale: 'small'
		},
		{
			xtype: 'button',
			itemId: 'btn_Close',
			text: replaceLocale('닫기'),
			ui: 'btnCls_other2',
			scale: 'small'
		}
	]
});
