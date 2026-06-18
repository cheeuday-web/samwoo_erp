var me = this;
var today = new Date();
var mm = (today.getMonth()+1).toString(); //January is 0!
var yyyy = (today.getFullYear()).toString();
mm = (mm[1] ? mm : '0'+mm[0]);
        
Ext.define('iPlusERP.view.HR.WHR300.WHR315_VW', {
	extend: 'Ext.panel.Panel',
	xtype: 'WHR315_VW',
	requires: [
		'iPlusERP.controller.HR.WHR300.WHR315_CT',
		'iPlusERP.store.HR.WHR300.WHR315_ST'
	],
	controller: 'WHR315_CT',

	viewModel: {
		type: 'WHR315_VM'
    },
    layout: 'fit',

	dockedItems: [
		    {
		      xtype: 'commonToolbar2',
		    },
		  ],
	
    items: [
        {
            xtype: 'panel',
            region: 'center',
//            scrollable: 'vertical',
            
            layout: {
                type: 'vbox',
                align: 'stretch'
            },
            dockedItems: [
                {
                    xtype: 'toolbar',
                    dock: 'top',
                    padding: '0 10 10 10',
                    items: [
                        {
                            xtype: 'fieldset',
                            flex: 1,
                            margin: 0,
                            collapsible: true,
                            title: '조회조건',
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
                                            itemId: 'combo_01',
                                            margin: '0 25px 0 0',
                                            fieldLabel: '회사명',
                                            beforeLabelTextTpl: [
        					                    '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>'
        						            ],
                                            labelAlign: 'right',
                                            labelSeparator: ' ',
                                            labelWidth: 90,
                                            margin: '0 25 0 0',
                							editable: false,
                							queryMode: 'local',
                							displayField: 'CODE_NAME_FULL',
                							valueField: 'CODE_ID2',                                            
                							bind: {
                								store: '{cboStore_FACTORY}'
                							}
                                        },
//                                        {		
//	   										 xtype: 'label',
//	   										 text: '기준년월',
//	   										 labelAlign: 'right',
//	   										 Width: 60,
//	   										 margin: '8 2px 5 45',
//	   									},
	   									{
                                            xtype: 'displayfield',
                                            margin: '0 5 0 30',
                                            height: 20,
                                            value: '기준년월'
                                        },
	   									{
	   	                                    xtype: 'button',
	   	                                    text: '&lt;',
	   	                                    itemId: 'WHR315_VW_Previous',
	   	                                    margin: '0 0 0 0',
	   	                                    ui: 'default-small',
	   	                                    scope: me
	   	                                },
	   									{		
	   										 xtype: 'textfield',
	   										 name: 'searchField',
	   					                     value: yyyy + '-' + mm,
	   					                     itemId: 'WHR315_VW_yymm',
	   					                     fieldStyle: 'text-align:center',
	   										 hideLabel: true,
	   										 margin: '0 0 0 0',
	   										 width: 75
	   									},
	   									{
	   										xtype: 'button',
	   										text: '&gt;',
	   										itemId: 'WHR315_VW_Next',
	   					                    margin: '0 0 0 0',
	   					                    ui: 'default-small',
	   										scope: me
	   									},
//	   									{		
//	   										 xtype: 'label',
//	   										 text: '저장여부:',
//	   										 margin: '0 5px 10 70',
//	   									},
	   									{
                                            xtype: 'displayfield',
                                            margin: '0 5 0 50',
                                            height: 20,
                                            value: '저장여부:'
                                        },
	   									{
                                            xtype: 'displayfield',
                                            itemId: 'WHR315_VW_RegGbn',
                                            margin: '0 0 0 0',
                                            height: 20,
                                            value: '<font color="red"></font>'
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
                    region: 'center',
                    padding: '0 10px 10px 10px',
                    height: 250,
//                    flex: 1,
        			bind: {
        				store: '{store_01}'
        			},
        			viewConfig: {
        				emptyText: '<center>데이터가 없습니다.</center>',
        				stripeRows: false,
        				enableTextSelection: true
        			},
        			plugins: [{
        				ptype: 'cellediting',
        				clicksToEdit: 1
        			}],
                    columns: [
                    	{
                            xtype: 'rownumberer',
                            style: 'text-align:center;',
                            align: 'center',
                            width: gColdWidth_RowNumber3,
                            text: 'No'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            menuDisabled: true,
        					sortable: false,
                            width: 120,
                            dataIndex: 'HD_NAME',
                            text: '휴무일구분'
                        },
                        {
//                            xtype: 'combobox',
                            style: 'text-align:center;',
                            menuDisabled: true,
        					sortable: false,
                            width: 120,
                            dataIndex: 'CHUL_CODE1',
                            text: '출근시근무형태',
                            editor: {
        						xtype: 'combo',
        						queryMode: 'local',
        						displayField: 'CODE_NAME_FULL',
        						valueField: 'CODE_ID2',
        						allowBlank: false,
        						editable: false,
        						bind: {
        							store: '{cboStore_CHUL_GBN1}'
        						}
        					},
        					renderer: 'onRenderer_storeCombo_01'
                        },
                        {
//                            xtype: 'combobox',
                            style: 'text-align:center;',
                            menuDisabled: true,
        					sortable: false,
                            width: 120,
                            dataIndex: 'CHUL_CODE2',
                            text: '기본근무형태',
                            editor: {
        						xtype: 'combo',
        						queryMode: 'local',
        						displayField: 'CODE_NAME_FULL',
        						valueField: 'CODE_ID2',
        						allowBlank: false,
        						editable: false,
        						bind: {
        							store: '{cboStore_CHUL_GBN2}'
        						}
        					},
        					renderer: 'onRenderer_storeCombo_02'
                        }
                    ]
                },
                {
                	xtype: 'gridpanel',
                    itemId: 'grid_02',
                    region: 'center',
                    padding: '0 10px 10px 10px',
                    flex: 1,
        			bind: {
        				store: '{store_02}'
        			},
        			viewConfig: {
        				emptyText: '<center>데이터가 없습니다.</center>',
        				stripeRows: false,
        				enableTextSelection: true
        			},
        			plugins: [{
        				ptype: 'cellediting',
        				clicksToEdit: 1
        			}],
                    columns: [
                    	{
                            xtype: 'rownumberer',
                            style: 'text-align:center;',
                            align: 'center',
                            width: gColdWidth_RowNumber3,
                            text: 'No'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            align: 'center',
                            menuDisabled: true,
        					sortable: false,
        					width: 80,
                            dataIndex: 'HD_DATE_MMDD',
                            text: '일자',
                            renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
                                var newvalue;
                                var HdCode;
                                
                                HdCode = record.getData().HD_GBN_CODE;
                                
                                if(HdCode == '001')
                                {
                                    newvalue = "<span style='color:black;' >"+value+"</span>";
                                }
                                else if(HdCode == '002' || HdCode == '003' || HdCode == '004')
                                {
                                    newvalue = "<span style='color:blue;' >"+value+"</span>";
                                }
                                else
                                {
                                    newvalue = "<span style='color:red;' >"+value+"</span>";
                                }
                                return newvalue;
                            }
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            align: 'center',
                            menuDisabled: true,
        					sortable: false,
        					width: 70,
                            dataIndex: 'WEEKDAY_NAME',
                            text: '요일',
                            renderer: function (value, metaData, record, rowIndex, colIndex, store, view) {
                                var newvalue;
                                var HdCode;
                                
                                HdCode = record.getData().HD_GBN_CODE;
                                
                                if(HdCode == '001')
                                {
                                    newvalue = "<span style='color:black;' >"+value+"</span>";
                                }
                                else if(HdCode == '002' || HdCode == '003' || HdCode == '004')
                                {
                                    newvalue = "<span style='color:blue;' >"+value+"</span>";
                                }
                                else
                                {
                                    newvalue = "<span style='color:red;' >"+value+"</span>";
                                }
                                return newvalue;
                            }
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            menuDisabled: true,
        					sortable: false,
                            width: 120,
                            dataIndex: 'HD_GBN_CODE',
                            text: '휴무일구분',
                            editor: {
        						xtype: 'combo',
        						queryMode: 'local',
        						displayField: 'CODE_NAME_FULL',
        						valueField: 'CODE_ID2',
        						allowBlank: false,
        						editable: false,
        						bind: {
        							store: '{cboStore_HD_GBN}'
        						}
        					},
        					renderer: 'onRenderer_storeCombo_03'
                        },
                        {
                            xtype: 'gridcolumn',
                            style: 'text-align:center;',
                            menuDisabled: true,
        					sortable: false,
                            width: 500,
                            dataIndex: 'BIGO',
                            text: '비고',
                            editor: { 
                                xtype :'textfield'
                            }
                        }
                    ]
                }
            ]
        }
    ]
});