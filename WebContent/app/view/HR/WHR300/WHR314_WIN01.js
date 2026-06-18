Ext.define('iPlusERP.view.HR.WHR300.WHR314_WIN01', {
	extend: 'Ext.panel.Panel',
	xtype: 'WHR314_WIN01',
	title: '근무시간 일괄생성',
    height: 250,
    width: 500,
	modal: true,
	resizable: false,
	maximizable: true, 
	monitorResize: true,
	scrollable: true,	
	baseParams : {
		ParmaFunc:''
	},
	requires: [
		'iPlusERP.controller.HR.WHR300.WHR314_WIN_CT',
		'iPlusERP.store.HR.WHR300.WHR314_WIN_ST'
	],
	controller: 'WHR314_WIN_CT',
	
	viewModel: {
		type: 'WHR314_WIN_ST'
    },
	layout: 'fit',
    items: [
        {
            xtype: 'gridpanel',
            itemId : 'grid_01',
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
                    flex: 3.5,
                    style: 'text-align:center;',
                    sortable : false,
    				menuDisabled : true,
                    dataIndex: 'WG_NAME',
                    text: '근무조'
                },          
                {
                	text: '근무시간',
                    sortable : false,
    				menuDisabled : true,
    				columns: [
                        {
                        	text: '시작시간',
                        	flex: 3,
            				width : 90,
                            style: 'text-align:center;',
                            align: 'center',
                            sortable : false,
            				menuDisabled : true,
    	                    dataIndex: 'WG_FROM',
    	                    editor: { 
                                 xtype :'textfield',
                                 maxLength: 4,
                                 minLength: 4,
                                 action: 'update'
    	                    },
    	                    renderer: function(value) {
  							   return value.replace(/^(\d{2})(\d{2})$/, '$1:$2');
     	                    }
                        },
                        {
                            text: '종료시간',
                            flex: 3,
            				width : 90,
                            style: 'text-align:center;',
                            align: 'center',
                            sortable : false,
            				menuDisabled : true,
                            dataIndex: 'WG_TO',
    	                    editor: { 
                                 xtype :'textfield',
                                 maxLength: 4,
                                 action: 'update'
    	                    },
    	                    renderer: function(value) {
  							   return value.replace(/^(\d{2})(\d{2})$/, '$1:$2');
     	                    }
                        }
    				]
                },
                {
                    xtype: 'checkcolumn',
                    dataIndex: 'SELECT_FLAG',
                    text: '선택',
                    width: 50,
                    sortable: false,
		            menuDisabled: true,
                	renderer: function(value, meta, rec) {     										
						return new Ext.ux.CheckColumn().renderer(value);
					},
                }
            ]
        }
    ],
    dockedItems: [
        {
            xtype: 'toolbar',
            dock: 'bottom',
            layout: {
                type: 'hbox',
                pack: 'end'
            },
            items: [
                {
                    xtype: 'button',
                    itemId : 'btnAllpy',
                    margin: '0 1 0 0',
                    ui: 'default-small',
                    text: '적용',
                    handler: 'onBtnClick'
//                    handler: function () { this.up('.window').close(); }
                
                },
//                {
//                    xtype: 'button',
//                    ui: 'default-small',
//                    text: '닫기'
//                }
            ]
        }
    ]
});