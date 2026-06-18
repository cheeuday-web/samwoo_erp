Ext.define('iPlusERP.view.CO.A0239.WCO301_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WCO301_VW',
	requires: [
		'iPlusERP.controller.CO.WCO300.WCO301_CT',
		'iPlusERP.store.CO.WCO300.WCO301_ST'
	],
	controller: 'WCO301_CT',
	viewModel: {
		type: 'WCO301_ST'
	},
	layout: {
		type: 'vbox',
		align: 'stretch'
	},
	dockedItems: [
		{
			xtype: 'commonToolbar2',
			//			baseParams: {
			//				MODULE_ID: 'A0000', // 프로그램 모듈 최상부모코드
			//				FORM_ID: 'WCO301_VW'	// 프로그램 화면명
			//			}
		}
	],
	items: [
		{
			height: 400,
			layout: {
				type: 'hbox',
				align: 'stretch'
			},
			items: [
				{
					xtype: 'gridpanel',
					itemId: 'grid_ITEM_KIND1',
					flex: 1,
					margin: '0 5 0 0',
					bind: {
						store: '{gridStore_ITEM_KIND1}'
					},
					viewConfig: {
						emptyText: '<center>데이터가 없습니다.</center>',
						stripeRows: true,
						enableTextSelection: true
					},
					plugins: [{
						ptype: 'cellediting',
						clicksToEdit: 1
					}],
					tbar: [
						{
							xtype: 'button',
							itemId: 'BtnAdd01',
							text: replaceLocale('행추가'),
							ui: 'btnCls_other2'
						},
						{
							xtype: 'deleteButton',
							itemId: 'BtnDelete01',
							text: replaceLocale('행삭제'),
							ui: 'btnCls_other2'
						}
						//                    	{
						//                            xtype: 'button',
						//                            itemId: 'BtnAdd01',
						//                            margin: '0 1 0 0',
						//                            ui: 'default-small',
						//                            text: '행추가'
						//                        },
						//                        {
						//                            xtype: 'button',
						//                            itemId: 'BtnDelete01',
						//                            margin: '0 1 0 0',
						//                            ui: 'default-small',
						//                            text: '행삭제'
						//                        }
					],
					columns: [
						{
							xtype: 'rownumberer',
							text: 'No'
						},
						{
							xtype: 'gridcolumn',
							flex: 1,
							style: 'text-align:center;',
							defaultWidth: 60,
							dataIndex: 'ITEM_KIND_NAME1',
							text: '대분류명',
							editor: {
								xtype: 'textfield',
								selectOnFocus: true
							}
						},
						{
							xtype: 'checkcolumn',
							text: replaceLocale('삭제'),
							dataIndex: 'DELETE',
							listeners: {
								beforecheckchange: function (column, rowIndex, checked, record) {
									var grid = column.up('grid');
									var store = grid.getStore();
								}
							}
						},
					]
				},
				{
					xtype: 'gridpanel',
					itemId: 'grid_ITEM_KIND2',
					flex: 1,
					margin: '0 5 0 0',
					bind: {
						store: '{gridStore_ITEM_KIND2}'
					},
					viewConfig: {
						emptyText: '<center>데이터가 없습니다.</center>',
						stripeRows: true,
						enableTextSelection: true
					},
					plugins: [{
						ptype: 'cellediting',
						clicksToEdit: 1
					}],
					features: [{
						ftype: 'summary',
						dock: 'bottom'
					}],
					tbar: [
						{
							xtype: 'button',
							text: replaceLocale('행추가'),
							itemId: 'BtnAdd02',
							ui: 'btnCls_other2'
						},
						{
							xtype: 'deleteButton',
							text: replaceLocale('행삭제'),
							itemId: 'BtnDelete02',
							ui: 'btnCls_other2'
						}
						//                    	{
						//                            xtype: 'button',
						//                            itemId: 'BtnAdd02',
						//                            margin: '0 1 0 0',
						//                            ui: 'default-small',
						//                            text: '행추가'
						//                        },
						//                        {
						//                            xtype: 'button',
						//                            itemId: 'BtnDelete02',
						//                            margin: '0 1 0 0',
						//                            ui: 'default-small',
						//                            text: '행삭제'
						//                        }
					],
					columns: [
						{
							xtype: 'rownumberer',
							text: 'No'
						},
						{
							xtype: 'gridcolumn',
							flex: 1,
							style: 'text-align:center;',
							defaultWidth: 60,
							dataIndex: 'ITEM_KIND_NAME2',
							text: '중분류명',
							editor: {
								xtype: 'textfield',
								selectOnFocus: true
							},
							summaryRenderer: function (value, summaryData, dataIndex) {
								return "합계";
							}
						},
						{
							xtype: 'numbercolumn',
							align: 'end',
							dataIndex: 'PROD_RATIO',
							width: 80,
							format: '0,000.0',
							text: '투입공수',
							sortable: false,
							editor: {
								xtype: 'numberfield',
								fieldStyle: 'text-align:right;',
								decimalPrecision: 1,
								selectOnFocus: true,
								hideTrigger: true,
								keyNavEnabled: false,
								mouseWheelEnabled: false
							},
							summaryType: 'sum',
							summaryRenderer: function (value, summaryData, dataIndex) {
								return Ext.util.Format.number(value, '0,000.0');
							}
						},
						{
							xtype: 'checkcolumn',
							text: replaceLocale('삭제'),
							dataIndex: 'DELETE',
							listeners: {
								beforecheckchange: function (column, rowIndex, checked, record) {
									var grid = column.up('grid');
									var store = grid.getStore();
								}
							}
						},
					]
				},
				{
					xtype: 'gridpanel',
					itemId: 'grid_ITEM_KIND3',
					flex: 1,
					bind: {
						store: '{gridStore_ITEM_KIND3}'
					},
					viewConfig: {
						emptyText: '<center>데이터가 없습니다.</center>',
						stripeRows: true,
						enableTextSelection: true
					},
					plugins: [{
						ptype: 'cellediting',
						clicksToEdit: 1
					}],
					tbar: [
						{
							xtype: 'button',
							text: replaceLocale('행추가'),
							itemId: 'BtnAdd03',
							ui: 'btnCls_other2'
						},
						{
							xtype: 'deleteButton',
							text: replaceLocale('행삭제'),
							itemId: 'BtnDelete03',
							ui: 'btnCls_other2'
						}
						//                    	{
						//                            xtype: 'button',
						//                            itemId: 'BtnAdd03',
						//                            margin: '0 1 0 0',
						//                            ui: 'default-small',
						//                            text: '행추가'
						//                        },
						//                        {
						//                            xtype: 'button',
						//                            itemId: 'BtnDelete03',
						//                            margin: '0 1 0 0',
						//                            ui: 'default-small',
						//                            text: '행삭제'
						//                        }
					],
					columns: [
						{
							xtype: 'rownumberer',
							text: 'No'
						},
						{
							xtype: 'gridcolumn',
							flex: 1,
							style: 'text-align:center;',
							defaultWidth: 60,
							dataIndex: 'ITEM_KIND_NAME3',
							text: '소분류명',
							editor: {
								xtype: 'textfield',
								selectOnFocus: true
							}
						},
						{
							xtype: 'checkcolumn',
							text: replaceLocale('삭제'),
							dataIndex: 'DELETE',
							listeners: {
								beforecheckchange: function (column, rowIndex, checked, record) {
									var grid = column.up('grid');
									var store = grid.getStore();
								}
							}
						},
					]
				}
			]
		},
		{
			xtype: 'gridpanel',
			itemId: 'grid_ITEM_ALL',
			flex: 1,
			title: '등록내역 현황',
			bind: {
				store: '{gridStore_ITEM_ALL}'
			},
			advanceGroupFlag: true,
			features: [{
				ftype: 'advancedgrouping',
				groupsColumnWidth: 200,
				groupHeaderTpl: '{name} ({group.items.length})',
				groupSummaryTpl: '합계: {name}',
				groupSummaryPosition: 'bottom',
				expandTip: window.localStorage.getItem('lang') == 'ko_KR' ? '열기. CTRL + 클릭시 다른 모든 항목 닫힘' : 'Click to collapse. CTRL/click collapses all others',
				collapseTip: window.localStorage.getItem('lang') == 'ko_KR' ? '닫기. CTRL + 클릭시 다른 모든 항목 닫힘' : 'Click to expand. CTRL/click collapses all others',
			}, {
				ftype: 'summary',
				dock: 'bottom'
			}],
			columns: [
				{
					xtype: 'rownumberer',
					text: 'No'
				},
				{
					xtype: 'gridcolumn',
					style: 'text-align:center;',
					width: 300,
					defaultWidth: 60,
					dataIndex: 'ITEM_KIND_NAME1',
					text: '대분류명',
					// renderer: function (value, meta, record, rowIndex, colIndex, store) {
					// 	var first = !rowIndex || value !== store.getAt(rowIndex - 1).get('ITEM_KIND_NAME1'),
					// 		last = rowIndex >= store.getCount() - 1 || value !== store.getAt(rowIndex + 1).get('ITEM_KIND_NAME1');
					// 	meta.css += 'row-span' + (first ? ' row-span-first' : '') + (last ? ' row-span-last' : '');
					// 	if (first) {
					// 		var i = rowIndex + 1;
					// 		while (i < store.getCount() && value === store.getAt(i).get('ITEM_KIND_NAME1')) {
					// 			i++;
					// 		}
					// 		var rowHeight = 20, padding = 6,
					// 			height = (rowHeight * (i - rowIndex) - padding) + 'px';
					// 		meta.attr = 'style="height:' + height + ';line-height:' + height + ';"';
					// 	}
					// 	return first ? value : '';
					// }
				},
				{
					xtype: 'gridcolumn',
					style: 'text-align:center;',
					width: 300,
					defaultWidth: 60,
					dataIndex: 'ITEM_KIND_NAME2',
					text: '중분류명',
					// renderer: function (value, meta, record, rowIndex, colIndex, store) {
					// 	var first = !rowIndex || value !== store.getAt(rowIndex - 1).get('ITEM_KIND_NAME2'),
					// 		last = rowIndex >= store.getCount() - 1 || value !== store.getAt(rowIndex + 1).get('ITEM_KIND_NAME2');
					// 	meta.css += 'row-span' + (first ? ' row-span-first' : '') + (last ? ' row-span-last' : '');
					// 	if (first) {
					// 		var i = rowIndex + 1;
					// 		while (i < store.getCount() && value === store.getAt(i).get('ITEM_KIND_NAME2')) {
					// 			i++;
					// 		}
					// 		var rowHeight = 20, padding = 6,
					// 			height = (rowHeight * (i - rowIndex) - padding) + 'px';
					// 		meta.attr = 'style="height:' + height + ';line-height:' + height + ';"';
					// 	}
					// 	return first ? value : '';
					// },
					// summaryRenderer: function (value, summaryData, dataIndex) {
					// 	return "합계";
					// }
				},
				{
					xtype: 'numbercolumn',
					align: 'end',
					dataIndex: 'PROD_RATIO',
					width: 80,
					format: '0,000.0',
					text: '투입공수',
					sortable: false,
					summaryType: 'sum',
					summaryRenderer: function (value, summaryData, dataIndex) {
						return Ext.util.Format.number(value, '0,000.0');
					}
				},
				{
					xtype: 'gridcolumn',
					style: 'text-align:center;',
					width: 300,
					defaultWidth: 60,
					dataIndex: 'ITEM_KIND_NAME3',
					text: '소분류명'
				}
			]
		}
	]
});