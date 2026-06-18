/***************************************************************************
 * 프로그램명 : 품질관리>시정조치요구/결과>부적합접수/처리등록 도움폼
 * 파  일  명 : WQC335_WIN01
 * 작  성  자 : 김남기
 * 작  성  일 : 2020.10.23
 * 수정이력 
 *    1. 2020.10.23
 *       - 수정자   : 김남기
 *       - 수정내역 : 

 * 설      명 : 부적합접수/저리등록 불량유형 선택 도움폼
 ***************************************************************************/
Ext.define('iPlusERP.view.QC.WQC330.WQC335_WIN01', {
	extend: 'Ext.window.Window',
	xtype: 'WQC335_WIN01',
	title: '불량유형 선택',
    width: 800,
	height: 500,
	modal: true,
	resizable: false,
	scrollable: true,	
    closeToolText: '닫기',
    layout: {
    	type: 'hbox',
    	align: 'stretch'
    },
	controller: 'WQC335_WIN01_CT',	
	viewModel: 'WQC335_WIN01_ST',
    dockedItems: [ 
    	{
			xtype: 'commonToolbar3'
		}
	],
	items: [
		{
            xtype: 'gridpanel',
            itemId: 'grid_INCON_GBN1',
            flex: 1,
            margin: '0 5 0 0',
            enableColumnHide: false,
            enableColumnMove: false,
			bind: {
				store: '{gridStore_INCON_GBN1}'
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
                    margin: '0 1 0 0',
                    ui: 'btnCls_other2',
                    text: '부품군 추가'
                }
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
                    dataIndex: 'CODE_NAME',
                    text: '부품군',
                	editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
                },
                { 
					xtype: 'actioncolumn',
		            text: '삭<br>제',
					width: 40, 
					align: 'center',  
					dataIndex: 'DELETE1',
					menuDisabled: true,
                    sortable: false,
        			autoSizeColumn: true,
                    items: [
                    	{
	                        handler: 'onCodeRemove',
	                        getClass: function(v, meta, rec) {
	                            return 'x-fas fa-minus-square';
	                        }
                    	}
                    ]
				}
            ]
        },
        {
            xtype: 'gridpanel',
            itemId: 'grid_INCON_GBN2',
            flex: 1,
            margin: '0 5 0 0',
			bind: {
				store: '{gridStore_INCON_GBN2}'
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
                    itemId: 'BtnAdd02',
                    margin: '0 1 0 0',
                    ui: 'btnCls_other2',
                    text: '불량유형 추가'
                },
                {
                	xtype: 'displayfield',
                	value: '※ 불량유형을 더블클릭하여 선택합니다.',
                	margin: '0 0 -5 15'
                }
            ],
            columns: [
                {
                	xtype: 'rownumberer',
                    text: 'No',
					menuDisabled: true,
					sortable: false
                },
                {
                    xtype: 'gridcolumn',
                    flex: 1,
                    style: 'text-align:center;',
                    defaultWidth: 60,
                    dataIndex: 'CODE_NAME',
                    text: '불량유형',
                	editor: {
						xtype: 'textfield',
						selectOnFocus: true
					}
                },
                { 
					xtype: 'actioncolumn',
		            text: '삭<br>제',
					width: 40, 
					align: 'center',  
					dataIndex: 'DELETE2',
					menuDisabled: true,
                    sortable: false,
        			autoSizeColumn: true,
                    items: [
                    	{
	                        handler: 'onCodeRemove',
	                        getClass: function(v, meta, rec) {
	                            return 'x-fas fa-minus-square';
	                        }
                    	}
                    ]
				}
            ]
        },
	]
});