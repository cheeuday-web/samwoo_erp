Ext.define('iPlusERP.view.PR.WPR500.WPR501_WIN02', {
	extend: 'Ext.window.Window',
	xtype: 'WPR501_WIN02',
	title: 'LOT 생성',
    width: 500,
	height: 600,
	modal: true,
	resizable: false,
	scrollable: true,	
    closeToolText: '닫기',
    layout: {
    	type: 'hbox',
    	align: 'stretch'
    },
	controller: 'WPR501_WIN02Controller',
     viewModel: {
         type: 'WPR501_WIN02_ST'
     },
    dockedItems: [
    	{
			xtype: 'container',
			flex: 1,
			margin: '1 1 1 1',
			padding: 0,
			items: [
				{
					xtype: 'form',
					itemId: 'form_01',
					flex: 1,
					items: [
						{
		                    xtype: 'fieldset',
		                    flex: 1,
		                    margin: 0,
		                    layout: {
		                        type: 'vbox',
		                        align: 'stretch'
		                    },
		                    items: [
		                        {
		                            xtype: 'fieldcontainer',
		                            layout: 'vbox',
		                            items: [
		                            	{
		                                    xtype: 'textfield',
		                                    name: 'ITEM_CODE',
		                                    fieldLabel: '품목코드',
		                                    labelAlign: 'right',
		                                    labelSeparator: ' ',
		                                    labelWidth: 60,
		                                    margin: '5 0 5 0',
		                                    editable: false,
		                                    readOnly: true,
		                                    readOnlyCls: 'fieldReadOnlyCls'
		                            	},
		                                {
		                                    xtype: 'textfield',
		                                    name: 'ITEM_NAME',
		                                    fieldLabel: '품목명',
		                                    labelAlign: 'right',
		                                    labelSeparator: ' ',
		                                    labelWidth: 60,
		                                    width: 400,
		                                    editable: false,
		                                    readOnly: true,
		                                    readOnlyCls: 'fieldReadOnlyCls'
		                                },
		                                {
		                                    xtype: 'textfield',
		                                    name: 'MATERIAL_SPEC',
		                                    fieldLabel: '규격',
		                                    labelAlign: 'right',
		                                    labelSeparator: ' ',
		                                    labelWidth: 60,
		                                    width: 400,
		                                    editable: false,
		                                    readOnly: true,
		                                    readOnlyCls: 'fieldReadOnlyCls'
		                                },
		                                {
		                                    xtype: 'textfield',
		                                    name: 'PART_NO',
		                                    fieldLabel: 'Part No',
		                                    labelAlign: 'right',
		                                    labelSeparator: ' ',
		                                    labelWidth: 60,
		                                    width: 400,
		                                    editable: false,
		                                    readOnly: true,
		                                    readOnlyCls: 'fieldReadOnlyCls'
		                                },
		                                {
		                                    xtype: 'textfield',
		                                    name: 'MANUFACTORY',
		                                    fieldLabel: '제조사',
		                                    labelAlign: 'right',
		                                    labelSeparator: ' ',
		                                    labelWidth: 60,
		                                    width: 400,
		                                    editable: false,
		                                    readOnly: true,
		                                    readOnlyCls: 'fieldReadOnlyCls'
		                                },
		                                {
		                                    xtype: 'numberfield',
		                                    itemId: 'GOOD_QTY',
		                                    name: 'GOOD_QTY',
		                                    fieldLabel: '합격량',
		                                    labelAlign: 'right',
		                                    labelSeparator: ' ',
		                                    labelWidth: 60,
		                                    width: 150,
		                                    format: '0,000',
		        	    					decimalPrecision: 0,
		        	    					hideTrigger: true,
		        	    					keyNavEnabled: false,
		        	    					mouseWheelEnabled: false
		                                }
		                            ]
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
            xtype: 'gridpanel',
            itemId: 'grid_01',
			flex: 1,
			bind: {
				store: '{gridStore_01}'
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: true,
				enableTextSelection: true
			},
			plugins: [
				{
					ptype: 'cellediting',
					clicksToEdit: 1
				}
			],
			tbar: [
				'->',
				{
					xtype: 'button',
					itemId: 'btn_Lot',
					text: 'Lot 생성'
				},
				{
					xtype: 'button',
					itemId: 'btn_onReg',
					text: '저장',
					margin: '0 0 0 5',
					disabled: true
				},
				{
					xtype: 'button',
					itemId: 'btn_onLabel',
					text: '라벨출력',
					margin: '0 0 0 5',
					disabled: true
				},
				{
					xtype: 'button',
					itemId: 'btn_Close',
					text: '닫기',
					margin: '0 0 0 5'
				}
			],
            columns: [
            	{
					xtype: 'rownumberer'
				},
				{
    				xtype: 'checkcolumn',
    				dataIndex: 'PRINT_FLAG',
    				text: '라벨 출력',
    				align: 'center',
    				width: 60,
    				menuDisabled: true,
    				sortable: false
    			},
				{
					xtype: 'gridcolumn',
					dataIndex: 'LOT_NO',
					text: 'Lot No.',
					width: 120
				},
				{
    				xtype: 'numbercolumn',
    				dataIndex: 'INPUT_QTY',
    				text: '입고량',
    				style: 'text-align:center;',
    				align: 'end',
    				width: 60,
    				format: '0,000',
//    				getEditor: function(record, field) {
//    					if (!record.get('INPUT_FLAG')) {
//    						return Ext.create('Ext.grid.CellEditor', {
//    							field: Ext.create('Ext.form.field.Number', {
//    								format: '0,000',
//    								maskRe: /[0-9]/,
//        	    					decimalPrecision: 0,
//        	    					hideTrigger: true,
//        	    					keyNavEnabled: false,
//        	    					mouseWheelEnabled: false,
//        	    					minValue: 0
//    							})
//    						});
//    					}
//
//    					return false;
//    				}
    			},
    			{
    				xtype: 'gridcolumn',
    				dataIndex: 'FINAL_OPMAN_NAME',
    				text: '등록자',
    				align: 'center'
    			},
    			{
    				xtype: 'datecolumn',
    				dataIndex: 'FINAL_OPTIME',
    				text: '등록일시',
    				align: 'center',
    				format: 'Y-m-d'
    			}
            ]
        }
	]
});