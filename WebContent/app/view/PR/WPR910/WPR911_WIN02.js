Ext.define('iPlusERP.view.PR.WPR910.WPR911_WIN02', {
	extend: 'Ext.window.Window',
	xtype: 'WPR911_WIN02',
	title: '상세정보',
    width: 1000,
	height: 700,
	modal: true,
	resizable: false,
	scrollable: true,	
    closeToolText: '닫기',
    layout: {
    	type: 'hbox',
    	align: 'stretch'
    },

	controller: 'WPR911_WIN02',
	viewModel: {
		type: 'WPR911_WIN02'
    },
    tbar: [
		'->',
		{
            xtype: 'fieldcontainer',
            layout: 'hbox',
            fieldLabel: '조회년',
            width: 250,
            labelWidth: 60,
            labelAlign: 'right',
            items: [
            	{
            		xtype: 'datefield',
            		itemId: 'df_year',
            		fieldStyle: 'text-align:center;',
        			readOnlyCls: 'fieldReadOnlyCls',
            		format: 'Y',
            		width: 75,
            		margin: '0 20 0 0',
            		value: new Date(),
        			readOnly: true,
        			editable: false
            	},
        		{
        			xtype: 'button',
        			text: '닫기',
        			ui: 'default-small',
        			itemId: 'onClose'
        		}
            ]
        },
	],
	items: [
		{
            xtype: 'gridpanel',
            itemId: 'grid_01',
            margin: '0 15px 0 15px',
			flex: 1,
			bind: {
				store: '{gridStore_01}'
			},
			viewConfig: {
				emptyText: '<center>데이터가 없습니다.</center>',
				stripeRows: false,
				enableTextSelection: true
			},
			plugins: [
				{
					ptype: 'cellediting',
					pluginId: 'cellEditing',
					clicksToEdit: 1
				},
			],
			features: [
				{
			        ftype: 'summary',
			        dock: 'bottom'
				}
			],
            columns: [
            	{
                    xtype: 'rownumberer',
                    style: 'text-align:center;',
                    align: 'center',
                    width: gColdWidth_RowNumber3,
                    dataIndex: 'string',
                    text: 'No',
                    summaryType: 'sum',
			        summaryRenderer: function(value, summaryData, dataIndex) {
			        	return '합계';
			        }
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    align: 'left',
                    width: 100,
                    dataIndex: 'EQUIP_NM',
                    text: '설비명',
                    renderer: function (value, meta, record, rowIndex, colIndex, store) {
	                    var first = !rowIndex || value !== store.getAt(rowIndex - 1).get('EQUIP_NM'),
	                        last = rowIndex >= store.getCount() - 1 || value !== store.getAt(rowIndex + 1).get('EQUIP_NM');
	                    meta.css += 'row-span' + (first ? ' row-span-first' : '') +  (last ? ' row-span-last' : '');
	                    if (first) {
	                        var i = rowIndex + 1;
	                        while (i < store.getCount() && value === store.getAt(i).get('EQUIP_NM')) {
	                            i++;
	                        }
	                        var rowHeight = 20, padding = 6,
	                            height = (rowHeight * (i - rowIndex) - padding) + 'px';
	                        meta.attr = 'style="height:' + height + ';line-height:' + height + ';"';
	                    }
	                    return first ? value : '';
                	}
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    align: 'left',
                    width: 150,
                    dataIndex: 'CUSTOMER_NAME',
                    text: '거래처',
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    align: 'left',
                    width: 300,
                    dataIndex: 'MATERIAL_NAME',
                    text: '제품명',
                },
                {
                    xtype: 'gridcolumn',
                    style: 'text-align:center;',
                    align: 'left',
                    width: 200,
                    dataIndex: 'MATERIAL_SPEC',
                    text: '규격',
                },
                {
                    xtype: 'numbercolumn',
                    style: 'text-align:center;',
                    width: gColdWidth_AccAmount,
                    format:'0,000.0',
                    align: 'end',
                    dataIndex: 'G_QTY',
                    text: '생산량',
                    summaryType: 'sum',
					summaryRenderer: function(value, summaryData, dataIndex) {
			            return Ext.util.Format.number(value, '0,000.0');	                			            
			        },
                }
            ]
        }

	]
});