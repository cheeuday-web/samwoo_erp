/***************************************************************************
 * 프로그램명 : 인사급여>인사정보>인사명령처리 팝업
 * 파  일  명 : WHR902_WIN01.js
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.04.19
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 인사명령처리 팝업 view
 ***************************************************************************/
Ext.define('iPlusERP.view.HR.WHR900.WHR902_WIN01', {
	extend: 'Ext.window.Window',
	xtype: 'WHR902_WIN01',

	controller: 'WHR902_WIN01',
	viewModel: 'WHR902_WIN01',

	title: '명령항목',

	width: 300,
	height: 500,
	scrollable: true,

	layout: 'fit',

	items: [
		{
			xtype: 'grid',
			itemId: 'grid',
			flex: 1,
			bind: {
				store: '{store_01}'
			},
			viewConfig: {
				enableTextSelection: true,
				emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
				overItemCls: 'row-over-color-none'
			},
			columnLines: true,
			tbar: [
				'->',
				{
					xtype: 'textfield',
					reference: 'field_01',
					itemId: 'field_01',
					margin: '0 25 0 0',
					fieldLabel: '검색어',
					enableKeyEvents: true,
					triggers: {
						clear: {
							cls: 'x-form-clear-trigger',
							handler: 'onClearTriggerClick',
							hidden: true
						}
					},
					listeners: {
						change: 'onChange',
						specialkey: 'onKeyPress',
						render: function (field) {
							this.searchField = field;
						}
					}
				}
			],
			columns: [
				{
					xtype: 'rownumberer',
				},
				{
					dataIndex: 'RCD_CODE',
					text: '명령항목 코드',
					flex: 1,
					align: 'center',
					renderer: function (value, meta, record) {
						meta.tdCls = 'fontImpotantCls';
						return value;
					}
				},
				{
					dataIndex: 'RCD_NAME',
					text: '명령항목명',
					flex: 1,
					renderer: 'onRednerer_01'
				}
			]
		}
	]
});