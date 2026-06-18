/***************************************************************************
 * 프로그램명 : 영업관리 > 수금관리 > 채권잔액(월별)
 * 파  일  명 : WSA534
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.03.27
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 채권잔액(월별) VIEW
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA530.WSA534', {
	extend: 'Ext.panel.Panel',
	xtype: 'WSA534',

	controller: 'WSA534',
	viewModel: {
		type: 'WSA534',
	},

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
									itemId: 'WSA534_VW_cboFactory',
									fieldLabel: replaceLocale('회사명'),
									editable: false,
									queryMode: 'local',
									displayField: 'CODE_NAME_FULL',
									valueField: 'CODE_ID2',
									bind: {
										store: '{cboStore_Factory}'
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
							fieldLabel: replaceLocale('조회년도'),
							labelWidth: 90,
							layout: 'hbox',
							defaults: {
								margin: '0 5 0 0'
							},
							items: [
								{
									xtype: 'button',
									itemId: 'WSA534_VW_Previous',
									width: 30,
									margin: '0 5 0 0',
									iconCls: 'x-fa fa-angle-left'
								},
								{
									xtype: 'textfield',
									itemId: 'WSA534_VW_yymm',
									name: 'searchField',
									width: 99,
									value: yyyy,
									fieldStyle: 'text-align:center;',
									margin: '0 5 0 0'
								},
								{
									xtype: 'button',
									itemId: 'WSA534_VW_Next',
									width: 30,
									iconCls: 'x-fa fa-angle-right'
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
									xtype: 'textfield',
									id: 'WSA534_VW_tf_Customer',
									itemId: 'WSA534_VW_tf_Customer',
									fieldLabel: replaceLocale('거래처'),
									inputType: 'search',
									checkChangeBuffer: 300,
									width: 300,
									enableKeyEvents: true,
									listeners: {
										keyup: 'onKeyUp_Search'
									}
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
			xtype: 'tabpanel',
			flex: 1,
			scrollable: true,
			activeTab: 0,
			items: [
				{
					xtype: 'panel',
					title: '월 기준',
					layout: {
						type: 'vbox',
						align: 'stretch'
					},
					items: [
						{
							xtype: 'gridpanel',
							itemId: 'WSA534_VW_grid_01',
							margin: '0 5 10 5',
							flex: 1,
							bind: {
								store: '{gridStore_01}'
							},
							columnLines: true,
							viewConfig: {
								emptyText: '<center>데이터가 없습니다.</center>',
								stripeRows: false,
								enableTextSelection: true,
								getRowClass: function (record) {
									if (record.get('CUSTOMER_NAME') == '총계') {
										return '';
									}

									if (record.get('CSS_FLAG') == '1') {
										return 'x-grid-item-alt';
									}

									return '';
								}
							},
							plugins: [
								{ ptype: 'gridexporter' }
							],
							columns: [
								{
									xtype: 'rownumberer',
									width: gColdWidth_RowNumber3
								},
								{
									xtype: 'gridcolumn',
									dataIndex: 'CUSTOMER_NAME',
									text: replaceLocale('거래처'),
									style: 'text-align: center;',
									align: 'left',
									width: 150,
									renderer: function (value, meta, record, rowIndex, colIndex, store) {
										var first = !rowIndex || value !== store.getAt(rowIndex - 1).get('CUSTOMER_NAME'),
											last = rowIndex >= store.getCount() - 1 || value !== store.getAt(rowIndex + 1).get('CUSTOMER_NAME');

										meta.css += 'row-span' + (first ? ' row-span-first' : '') + (last ? ' row-span-last' : '');

										if (value == '총계') {
											meta.css += ' row-full-total';
										}

										if (first) {
											var i = rowIndex + 1;
											while (i < store.getCount() && value === store.getAt(i).get('CUSTOMER_NAME')) {
												i++;
											}
											var rowHeight = 20, padding = 6,
												height = (rowHeight * (i - rowIndex) - padding) + 'px';
											meta.attr = 'style="height:' + height + ';line-height:' + height + ';"';
										} else if (last) {
											meta.css += ' row-full-lcgray';
										}

										return first ? value : '';
									}
								},
								{
									xtype: 'gridcolumn',
									dataIndex: 'GBN',
									text: replaceLocale('구분'),
									style: 'text-align: center;',
									align: 'left',
									width: 60,
									renderer: function (value, meta, record, rowIndex, colIndex, store) {
										var first = !rowIndex || record.get('CUSTOMER_NAME') !== store.getAt(rowIndex - 1).get('CUSTOMER_NAME'),
											last = rowIndex >= store.getCount() - 1 || record.get('CUSTOMER_NAME') !== store.getAt(rowIndex + 1).get('CUSTOMER_NAME');

										if (last) {
											meta.css += ' row-full-lcgray';
										}

										if (record.get('CUSTOMER_NAME') == '총계') {
											meta.css += ' row-full-total';
										}

										if (value == '매출') {
											meta.css += ' row-full-cblue';
										} else if (value == '결재') {
											meta.css += ' row-full-cyellow';
										} else if (value == '미결재') {
											meta.css += ' row-full-cgreen';
										}

										return value;
									}
								},
								{
									xtype: 'numbercolumn',
									dataIndex: 'TOTAL_AMOUNT',
									text: replaceLocale('합계'),
									style: 'text-align: center;',
									align: 'end',
									width: 120,
									format: '0,000.0',
									allowExponential: false,
									exportRenderer: function (value, meta, record, rowIdx, colIdx, store) {
										if (parseInt(value) == 0) {
											value = '';
										} else if (parseInt(value) > 0) {
											value = Ext.util.Format.number(value, '0,000.0');
										} else if (parseInt(value) < 0) {
											value = Math.round(value).toFixed(1).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
										}

										return value;
										//    	    	                		return parseInt(value) > 0 ? Ext.util.Format.number(value, '0,000.0') : 0;
									},
									renderer: function (value, meta, record, rowIndex, colIndex, store) {
										var me = this,
											first = !rowIndex || record.get('CUSTOMER_NAME') !== store.getAt(rowIndex - 1).get('CUSTOMER_NAME'),
											last = rowIndex >= store.getCount() - 1 || record.get('CUSTOMER_NAME') !== store.getAt(rowIndex + 1).get('CUSTOMER_NAME');

										if (last) {
											meta.css += ' row-full-lcgray';
										}

										if (record.get('CUSTOMER_NAME') == '총계') {
											meta.tdStyle = 'font-weight:bold;';

											if (record.get('GBN') == '결재') {
												meta.tdStyle = 'color:blue;font-weight:bold';
											} else if (record.get('GBN') == '미결재') {
												meta.tdStyle = 'color:red;font-weight:bold';
											}
										}

										if (parseInt(value) == 0) {
											value = '';
										} else if (parseInt(value) > 0) {
											value = Ext.util.Format.number(value, '0,000.0');
										} else if (parseInt(value) < 0) {
											value = Math.round(value).toFixed(1).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
										}

										return value;
									}
								},
								{
									xtype: 'numbercolumn',
									dataIndex: 'AMOUNT0',
									text: replaceLocale('이월'),
									style: 'text-align: center;',
									align: 'end',
									width: 100,
									format: '0,000',
									exportRenderer: function (value, meta, record, rowIdx, colIdx, store) {
										return parseInt(value) > 0 ? Ext.util.Format.number(value, '0,000.0') : 0;
									},
									renderer: 'onRenderer_Number'
								},
								{
									xtype: 'gridcolumn',
									text: replaceLocale('년'),
									sortable: false,
									columns: [
										{
											xtype: 'numbercolumn',
											dataIndex: 'AMOUNT1',
											text: replaceLocale('1월'),
											style: 'text-align: center;',
											align: 'end',
											width: 100,
											format: '0,000',
											exportRenderer: function (value, meta, record, rowIdx, colIdx, store) {
												return parseInt(value) > 0 ? Ext.util.Format.number(value, '0,000.0') : 0;
											},
											renderer: 'onRenderer_Number'
										},
										{
											xtype: 'numbercolumn',
											dataIndex: 'AMOUNT2',
											text: replaceLocale('2월'),
											style: 'text-align: center;',
											align: 'end',
											width: 100,
											format: '0,000',
											exportRenderer: function (value, meta, record, rowIdx, colIdx, store) {
												return parseInt(value) > 0 ? Ext.util.Format.number(value, '0,000.0') : 0;
											},
											renderer: 'onRenderer_Number'
										},
										{
											xtype: 'numbercolumn',
											dataIndex: 'AMOUNT3',
											text: replaceLocale('3월'),
											style: 'text-align: center;',
											align: 'end',
											width: 100,
											format: '0,000',
											exportRenderer: function (value, meta, record, rowIdx, colIdx, store) {
												return parseInt(value) > 0 ? Ext.util.Format.number(value, '0,000.0') : 0;
											},
											renderer: 'onRenderer_Number'
										},
										{
											xtype: 'numbercolumn',
											dataIndex: 'AMOUNT4',
											text: replaceLocale('4월'),
											style: 'text-align: center;',
											align: 'end',
											width: 100,
											format: '0,000',
											exportRenderer: function (value, meta, record, rowIdx, colIdx, store) {
												return parseInt(value) > 0 ? Ext.util.Format.number(value, '0,000.0') : 0;
											},
											renderer: 'onRenderer_Number'
										},
										{
											xtype: 'numbercolumn',
											dataIndex: 'AMOUNT5',
											text: replaceLocale('5월'),
											style: 'text-align: center;',
											align: 'end',
											width: 100,
											format: '0,000',
											exportRenderer: function (value, meta, record, rowIdx, colIdx, store) {
												return parseInt(value) > 0 ? Ext.util.Format.number(value, '0,000.0') : 0;
											},
											renderer: 'onRenderer_Number'
										},
										{
											xtype: 'numbercolumn',
											dataIndex: 'AMOUNT6',
											text: replaceLocale('6월'),
											style: 'text-align: center;',
											align: 'end',
											width: 100,
											format: '0,000',
											exportRenderer: function (value, meta, record, rowIdx, colIdx, store) {
												return parseInt(value) > 0 ? Ext.util.Format.number(value, '0,000.0') : 0;
											},
											renderer: 'onRenderer_Number'
										},
										{
											xtype: 'numbercolumn',
											dataIndex: 'AMOUNT7',
											text: replaceLocale('7월'),
											style: 'text-align: center;',
											align: 'end',
											width: 100,
											format: '0,000',
											exportRenderer: function (value, meta, record, rowIdx, colIdx, store) {
												return parseInt(value) > 0 ? Ext.util.Format.number(value, '0,000.0') : 0;
											},
											renderer: 'onRenderer_Number'
										},
										{
											xtype: 'numbercolumn',
											dataIndex: 'AMOUNT8',
											text: replaceLocale('8월'),
											style: 'text-align: center;',
											align: 'end',
											width: 100,
											format: '0,000',
											exportRenderer: function (value, meta, record, rowIdx, colIdx, store) {
												return parseInt(value) > 0 ? Ext.util.Format.number(value, '0,000.0') : 0;
											},
											renderer: 'onRenderer_Number'
										},
										{
											xtype: 'numbercolumn',
											dataIndex: 'AMOUNT9',
											text: replaceLocale('9월'),
											style: 'text-align: center;',
											align: 'end',
											width: 100,
											format: '0,000',
											exportRenderer: function (value, meta, record, rowIdx, colIdx, store) {
												return parseInt(value) > 0 ? Ext.util.Format.number(value, '0,000.0') : 0;
											},
											renderer: 'onRenderer_Number'
										},
										{
											xtype: 'numbercolumn',
											dataIndex: 'AMOUNT10',
											text: replaceLocale('10월'),
											style: 'text-align: center;',
											align: 'end',
											width: 100,
											format: '0,000',
											exportRenderer: function (value, meta, record, rowIdx, colIdx, store) {
												return parseInt(value) > 0 ? Ext.util.Format.number(value, '0,000.0') : 0;
											},
											renderer: 'onRenderer_Number'
										},
										{
											xtype: 'numbercolumn',
											dataIndex: 'AMOUNT11',
											text: replaceLocale('11월'),
											style: 'text-align: center;',
											align: 'end',
											width: 100,
											format: '0,000',
											exportRenderer: function (value, meta, record, rowIdx, colIdx, store) {
												return parseInt(value) > 0 ? Ext.util.Format.number(value, '0,000.0') : 0;
											},
											renderer: 'onRenderer_Number'
										},
										{
											xtype: 'numbercolumn',
											dataIndex: 'AMOUNT12',
											text: replaceLocale('12월'),
											style: 'text-align: center;',
											align: 'end',
											width: 100,
											format: '0,000',
											exportRenderer: function (value, meta, record, rowIdx, colIdx, store) {
												return parseInt(value) > 0 ? Ext.util.Format.number(value, '0,000.0') : 0;
											},
											renderer: 'onRenderer_Number'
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