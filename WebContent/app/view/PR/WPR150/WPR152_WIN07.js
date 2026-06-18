/***************************************************************************
 * 프로그램명 : 생산관리 > 자산관리 > 자산등록
 * 파  일  명 : WPR152_WIN07.js
 * 작  성  자 : 안재홍
 * 작  성  일 : 2020.03.04
 * 수정이력 
 *    1. 2020.03.04
 *       - 수정자   : 안재홍
 *       - 수정내역 : 

 * 설      명 : 인쇄 양식 선택 도움창 window view
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR150.WPR152_WIN07', {
	extend: 'Ext.window.Window',
	xtype: 'WPR152_WIN07',
	title: '인쇄 양식 선택',
//    width: 900,
//	height: 800,
	width: '30%',
	height: '20%',
	modal: true,
	constrain: true,
	resizable: false,
	scrollable: true,
	maximizable: true,
    closeToolText: '닫기',
    requires: [
		'iPlusERP.controller.PR.WPR150.WPR152_WIN07_CT',
		'iPlusERP.store.PR.WPR150.WPR152_WIN07_ST'
	],
	controller: 'WPR152_WIN07_CT',
	viewModel: {
	    type: 'WPR152_WIN07_ST'
	},
    layout: {
        type: 'vbox',
        align: 'stretch'
    },
    dockedItems: [
        {
            xtype: 'form',
            itemId: 'from_Slip',
            dock: 'top',
            padding: 0,
            layout: {
                type: 'hbox',
                padding: '0 0 10 0'
            },
            items: [
                {
                    xtype: 'fieldset',
                    flex: 1,
                    margin: 0,
                    collapsible: true,
                    title: '',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            flex: 1,
                            margin: 0,
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                                align: 'stretch',
                                padding: '0 0 1px 0'
                            },
                            items: [
                            	{
		                            xtype: 'combobox',
		                            margin: '0 0 0 0',
		                            fieldLabel: '출력 양식', 
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
		                            itemId : 'cboPrintFlag',
	                                labelWidth: 60,
	                                minWidth: 280,
		                            editable: false,
									queryMode: 'local', 
									displayField: 'PRINT_FLAG_NAME',
									valueField: 'PRINT_FLAG',
									bind: {
										store: '{cboStore_printFlag}'
									},
									value: '1'
	                            },
                                {
                                    xtype: 'button',
                                    itemId: 'printDo',
                                    margin: '0 5 0 0',
                                    ui: 'btnCls_other2',
                                    text: '출력'
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'printCancel',
                                    margin: '0 5 0 0',
                                    ui: 'btnCls_other2',
                                    text: '취소'
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]


});