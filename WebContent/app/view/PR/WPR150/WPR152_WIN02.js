/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>자산등록 회계자산구분 도움화면
 * 파  일  명 : WPR152_WIN02.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2020.02.26
 * 수정이력 
 *    1. 2020.02.26
 *       - 수정자   : 손다연
 *       - 수정내역 : 

 * 설      명 : 자산등록 회계자산구분 도움화면 view
 ***************************************************************************/

Ext.define('iPlusERP.view.PR.WPR150.WPR152_WIN02', {
	extend: 'Ext.window.Window',
	xtype: 'WPR152_WIN02',
	title: '회계자산 구분 도움화면',
	width: 400,
	height: 500,
	constrain: true,
	maximizable: true,
	modal: true,
	resizable: false,
	scrollable: true,
    closeToolText: '닫기',
    layout: 'fit',
	requires: [
		'iPlusERP.controller.PR.WPR150.WPR152_WIN02_CT',
		'iPlusERP.store.PR.WPR150.WPR152_WIN02_ST'
	],
	controller: 'WPR152_WIN02_CT',
	viewModel: {
		type: 'WPR152_WIN02_ST'
    },
	items: [
		{
			xtype: 'gridpanel',
			itemId: 'grid_01',
			title: '회계자산 구분 항목',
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
					dataIndex: 'ACT_NAME',
					text: '항목명',
//					width: 100,
					flex: 1,
					style: 'text-align:center;',
					align: 'left',
					menuDisabled: true,
					sortable: false
				}
			]
		}
	]
});