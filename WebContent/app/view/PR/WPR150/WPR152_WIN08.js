/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 중분류 도움화면
 * 파  일  명 : WPR152_WIN08.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.26
 * 수정이력 
 *    1. 2020.02.26
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 중분류 도움화면 view
 ***************************************************************************/

Ext.define('iPlusERP.view.PR.WPR150.WPR152_WIN08', {
	extend: 'Ext.window.Window',
	xtype: 'WPR152_WIN08',
	title: '자산 소분류 도움화면',
	width: 500,
	height: 500,
	constrain: true,
	maximizable: true,
	modal: true,
	resizable: false,
	scrollable: true,
    closeToolText: '닫기',
    layout: 'fit',
	requires: [
		'iPlusERP.controller.PR.WPR150.WPR152_WIN08_CT',
		'iPlusERP.store.PR.WPR150.WPR152_WIN08_ST'
	],
	controller: 'WPR152_WIN08_CT',
	viewModel: {
		type: 'WPR152_WIN08_ST'
    },
	items: [
		{
			xtype: 'gridpanel',
			itemId: 'grid_01',
//			title: '대분류 항목',
			flex: 1,
			bind: {
				store: '{gridStore_01}'
			},
			columnLines: true,
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: true,
				getRowClass: function (record) { //멀티라인
					return 'multilineGridCls';
				}
			},
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1
				}
			],
			tbar: [
				{
					xtype: 'button',
					itemId: 'btn_addRow',
					text: '행추가',
					margin: '0 5 0 0',
					ui: 'btnCls_other2'
				},
				{
					xtype: 'button',
					itemId: 'btn_deleteRow',
					text: '행삭제',
					ui: 'btnCls_other2'
				},
				'->',
				{
					xtype: 'button',
					itemId: 'btn_onReg',
					text: '저장',
					margin: '0 5 0 0',
					ui: 'btnCls_other2'
				},
				{
					xtype: 'button',
					itemId: 'btn_onClose',
					text: '닫기',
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
					menuDisabled: true,
					sortable: false
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'ITEM_KIND_NAME1',
					text: '대분류',
					style: 'text-align:center;',
					align: 'left',
					width: 100,
					menuDisabled: true,
					sortable: false,
					renderer: function (value, meta, record, rowIndex, colIndex, store) {
	                    var first = !rowIndex || store.getAt(rowIndex).get('ITEM_KIND1') !== store.getAt(rowIndex - 1).get('ITEM_KIND1'),
	                        last = rowIndex >= store.getCount() - 1 || store.getAt(rowIndex).get('ITEM_KIND1') !== store.getAt(rowIndex + 1).get('ITEM_KIND1'),
	                        i, rowHeight, padding, height;
	                        
	                    meta.css += 'row-span' + (first ? ' row-span-first' : '') +  (last ? ' row-span-last' : '');
	                    
	                    if (first) {
	                        i = rowIndex + 1;
	                        while (i < store.getCount() && store.getAt(rowIndex).get('ITEM_KIND1') === store.getAt(i).get('ITEM_KIND1')) {
	                            i++;
	                        }
	                        rowHeight = 20, padding = 6,
	                            height = (rowHeight * (i - rowIndex) - padding) + 'px';
	                        meta.attr = 'style="height:' + height + ';line-height:' + height + ';"';
	                    }
	                    return first ? value : '';
                	}
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'ITEM_KIND_NAME2',
					text: '중분류 항목명',
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false,
					editor: {
						xtype: 'textfield'
					}
				},
				{
					xtype: 'gridcolumn',
					dataIndex: 'ITEM_KIND_NAME3',
					text: '소분류 항목명',
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false,
					editor: {
						xtype: 'textfield'
					}
				}
			]
		}
	]
});