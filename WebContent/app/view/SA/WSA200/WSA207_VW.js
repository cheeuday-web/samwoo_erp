// 판매계획집계
Ext.define('iPlusERP.view.SA.WSA200.WSA207_VW', {
    extend: 'Ext.panel.Panel',
    xtype: 'WSA207_VW',
	controller: 'WSA207_CT',
	viewModel: 'WSA207_ST',
    layout: {
        type: 'vbox',
        align: 'stretch'
    },
    dockedItems: [
		{
			xtype: 'commonToolbar4',
			baseParams: {
				MODULE_ID: 'B0000',
				FORM_ID: 'WSA207_VW'
			}
        },
        {
            xtype: 'form',
            itemId: 'form_Main',
            layout: {
                type: 'vbox',
                align: 'stretch'
            },
            margin: '0 5',
            items: [
                {
                    xtype: 'fieldset',
                    title: '상세검색',
                    flex: 1,
                    layout: 'hbox',
                    defaults: {
                        margin: '0 5 5 0'
                    },
                    collapsible: true,
                    items: [
                        {
                            xtype: 'fieldcontainer',
                            layout: 'hbox',
                            fieldLabel: '실행계획년',
                            labelAlign: 'right',
                            labelSeparator: ' ',
                            labelWidth: 90,
                            width: 205,
                            items: [
                                {
                                    xtype: 'button',
                                    itemId: 'btn_ArrowLeft',
                                    iconCls: 'x-fa fa-angle-left'
                                },
                                {
                                    xtype: 'datefield',
                                    itemId: 'df_PlanYm',
                                    name: 'PLAN_YM',
                                    fieldStyle: 'text-align:center;',
                                    format: 'Y',
                                    width: 60,
                                    value: new Date(),
                                    editable: false,
                                    readOnly: true
                                },
                                {
                                    xtype: 'button',
                                    itemId: 'btn_ArrowRight',
                                    iconCls: 'x-fa fa-angle-right'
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
            flex: 3,
            layout: {
                type: 'hbox',
                align: 'stretch'
            },
            items: [
                {
                    itemId: 'panel_Guage',
                    flex: 1,
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    bodyPadding: 5
                },
                {
    	            xtype: 'cartesian',
    	            itemId: 'chart_All',
    	            flex: 3,
    	            bind: {
    	            	store: '{chartStore_Bar}'
    	            },
                    background: '#F3F4F5',
    	            axes: [{
    	                type: 'numeric',
    	                position: 'left',
    	                adjustByMajorUnit: true,
    	                grid: true,
    	                fields: [ 'PLAN_AMOUNT2', 'PLAN_AMOUNT', 'ORDER_AMOUNT', 'SHIPPING_AMOUNT' ],
    	                renderer: 'onAxisLabelRender',
    	                minimum: 0
    	            }, {
    	                type: 'category',
    	                position: 'bottom',
    	                grid: true,
    	                fields: ['IMONTH'],
    	                label: {
    	                	fontWeight: 'bold'
    	                }
    	            }],
    	            series: [{
    	                type: 'bar',
    	                title: [ '사업계획', '실행계획', '수주', '매출' ],
    	                xField: 'IMONTH',
    	                yField: [ 'PLAN_AMOUNT2', 'PLAN_AMOUNT', 'ORDER_AMOUNT', 'SHIPPING_AMOUNT' ],
    	                stacked: false,
    	                tooltip: {
    	                    trackMouse: true,
    	                    renderer: 'onBarTipRender'
    	                },
                        subStyle: {
                            strokeStyle: ['#d2d2b3', '#c2c5cc', '#39a8c9', '#d63c64'],
                            fill: ['#e0e0c9', '#cfd2d9', '#39a8c9', '#d63c64']
                        }
    	            }],
    	            legend: {
    	                docked: 'top'
    	            }
    	        }
            ]
        },
        {
            xtype: 'grid',
            itemId: 'grid_All',
            flex: 1,
            bind: '{gridStore_All}',
            viewConfig: {
                emptyText: '<center>데이터가 없습니다.</center>',
                stripeRows: true,
                enableTextSelection: false
            },
            columns: [
                {
                    xtype: 'gridcolumn',
                    align: 'center',
                    dataIndex: 'GUBUN_CODE',
                    text: '구분',
                    width: 80,
                    renderer: function(value) {
                        if (value == '01') {
                            value = '실행계획';
                        } else if (value == '02') {
                            value = '수주실적'
                        } else if (value == '03') {
                            value = '매출실적'
                        } else if (value == '04') {
                            value = '사업계획'
                        } 
                        return value;
                    }
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'SUM_RESULT',
                    text: '총계',
                    width: 100
                },
                {
                    xtype: 'gridcolumn',
                    align: 'end',
                    dataIndex: 'PLAN_GOAL_PER',
                    text: '계획대비<br>달성율',
                    width: 80
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'Q1',
                    text: '1Q'
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'Q2',
                    text: '2Q'
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'Q3',
                    text: '3Q'
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'Q4',
                    text: '4Q'
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'MONTH1',
                    text: '1M'
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'MONTH2',
                    text: '2M'
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'MONTH3',
                    text: '3M'
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'MONTH4',
                    text: '4M'
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'MONTH5',
                    text: '5M'
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'MONTH6',
                    text: '6M'
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'MONTH7',
                    text: '7M'
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'MONTH8',
                    text: '8M'
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'MONTH9',
                    text: '9M'
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'MONTH10',
                    text: '10M'
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'MONTH11',
                    text: '11M'
                },
                {
                    xtype: 'numbercolumn',
                    align: 'end',
                    dataIndex: 'MONTH12',
                    text: '12M'
                }
            ]
        }
    ]
});