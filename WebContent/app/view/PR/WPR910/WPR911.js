/***************************************************************************
 * 프로그램명 : 생산관리>보고자료>반기보고자료
 * 파  일  명 : WPR911_VW.js
 * 작  성  자 : 김남기
 * 작  성  일 : 2020.07.07
 * 수정이력 
 *    1. 2020.07.07
 *       - 수정자   : 김남기
 *       - 수정내역 : 

 * 설      명 : 반기보고자료 화면 VIEW
 ***************************************************************************/

Ext.define('iPlusERP.view.PR.WPR910.WPR911', {
    extend: 'Ext.panel.Panel',
    xtype: 'WPR911',

	controller: 'WPR911',
	viewModel: {
		type: 'WPR911'
    },
    layout: {
        type: 'vbox',
        align: 'stretch'
    },
    dockedItems: [
		{
			xtype: 'commonToolbar2',
        },
        {
            xtype: 'form',
            flex: 1,
            padding: '0 10 0 10',
            items: [
                {
                    xtype: 'fieldset',
                    flex: 1,
					padding: '0 0 5 5',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    collapsible: true,
                    items: [
                        {
                            xtype: 'fieldcontainer',

                            margin: '0 0 1 0',
                            padding: '0 0 1 0',
                            fieldLabel: 'Label',
                            hideLabel: true,
                            layout: {
                                type: 'hbox',
                            },
                            items: [
                                {
                                	xtype: 'combobox',
                                    itemId: 'cbo_FactoryInfo',
                                    name: 'FACTORY_CODE',
		                            fieldLabel: '회사명',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
                                    labelWidth: 90,
									queryMode: 'local',
                                    margin: '0 25 0 0',
									displayField: 'FACTORY_NAME',
									valueField: 'FACTORY_CODE',
									bind: {
										store: '{cboStore_FactoryInfo}'
									},
									editable: false,
									enableKeyEvents: true
                                },
                                {
                                    xtype: 'combobox',
                                    itemId: 'cbo_ProdDept',
                                    name: 'PROD_DEPT',
		                            fieldLabel: '생산부서',
		                            labelAlign: 'right',
		                            labelSeparator: ' ',
                                    labelWidth: 90,
                                    margin: '0 25 0 0',
									queryMode: 'local',
									displayField: 'CODE_NAME_FULL',
									valueField: 'CODE_ID2',
									bind: {
										store: '{cboStore_ProdDept}'
									},
									editable: false,
									enableKeyEvents: true,
                                    triggers: {
                                    	clear: {
                                    		cls: 'x-form-clear-trigger',
                                    		hidden: true,
                                    		hideOnReadOnly: false,
                                    		handler: 'onClearTrigger'
                                    	}
                                    },
                                    value: '002'
                                },
                                {
                                    xtype: 'displayfield',
                                    itemId: 'df_infoMsg',
                                    margin: '0 25 0 60',
                                    value: '<span style="color:red;">* 단위: 톤(t)</span>'
                                },                                
                            ]
                        },
                        {
                        	xtype: 'fieldcontainer',
                        	margin: '0 0 1 0',
                        	padding: '0 0 1 0',
                        	fieldLabel: 'Label',
                        	hideLabel: true,
                        	layout: {
                        		type: 'hbox',
                        	},
                        	items: [
                        		{
                                    xtype: 'fieldcontainer',
                                    layout: 'hbox',
                                    fieldLabel: '년도',
                                    labelAlign: 'right',
                                    labelSeparator: ' ',
                                    labelWidth: 90,
                                    width: 265,
                                    margin: '0 25 0 0',
                                    items: [
                                        {
                                            xtype: 'button',
                                            itemId: 'btn_ArrowLeft',
                                            iconCls: 'x-fa fa-angle-left'
                                        },
                                        {
                                            xtype: 'datefield',
                                            itemId: 'df_G_YEAR',
                                            name: 'PLAN_YM',
                                            fieldStyle: 'text-align:center;',
                                            format: 'Y',
                                            width: 105,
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
                                },
                        		{
                        			xtype: 'combobox',
                        			itemId: 'cbo_SessionGbn',
                        			name: 'SESSION_GBN',
                        			fieldLabel: '기간구분',
                        			labelAlign: 'right',
                        			labelSeparator: ' ',
                        			labelWidth: 90,
                        			queryMode: 'local',
                        			margin: '0 0 0 0',
                        			displayField: 'GBN_NAME',
                        			valueField: 'SESS_GBN',
                        			bind: {
                        				store: '{cboStore_SessionGbn}'
                        			},
                        			editable: false,
                        			enableKeyEvents: true,
                        			value: 'GBN_Y'
                        		},                                
                        		{
                        			xtype: 'combobox',
                        			itemId: 'cbo_Session1',
                        			name: 'SESSION1',
                        			fieldLabel: '기간',
                        			labelAlign: 'right',
                        			labelSeparator: ' ',
                        			labelWidth: 90,
                        			queryMode: 'local',
                        			margin: '0 0 0 0',
                        			displayField: 'SESS_NAME',
                        			valueField: 'SESS',
                        			bind: {
                        				store: '{cboStore_Session_Temp}'
                        			},
                        			editable: false,
                        			enableKeyEvents: true,
                        			value: 'H1',
                        			disabled: true
                        		},     
                        		{
                                    xtype: 'label',
                                    padding: '6 7 0 7',
                                    text: '~'
                                },
                        		{
                        			xtype: 'combobox',
                        			itemId: 'cbo_Session2',
                        			name: 'SESSION2',
                        			labelAlign: 'right',
                        			labelSeparator: ' ',
                        			labelWidth: 90,
                        			queryMode: 'local',
                        			margin: '0 25 0 0',
                        			displayField: 'SESS_NAME',
                        			valueField: 'SESS',
                        			bind: {
                        				store: '{cboStore_Session_Temp}'
                        			},
                        			editable: false,
                        			enableKeyEvents: true,
                        			value: 'H1',
                        			disabled: true
                        		},                                
                    		]
                        },
                    ]
                }
            ]
        },
    ],
    items: [
    	{
            xtype: 'tabpanel',
            flex: 1,
            margin: '0 10 0 10',
            activeTab: 0,
            items: [
                {
                    xtype: 'panel',
                    title: '월별 누적생산량비교',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                    	{
                            flex: 3,
                            layout: {
                                type: 'hbox',
                                align: 'stretch'
                            },
                            items: [
                                {
                    	            xtype: 'cartesian',
                    	            itemId: 'chart_Month',
                    	            flex: 1,
                    	            scrollable: true,
                    	            plugins: {			//이코드를 넣어줘야 차트이벤트가 발생함
                    	                chartitemevents: {
                    	                    moveEvents: true
                    	                }
                    	            },
                    	            bind: {
                    	            	store: '{chartStore_Month}'
                    	            },
                                    background: '#F3F4F5',
                                    innerPadding: {
                                    	top: 25 //top,left,right,bottom
                                    },
                    	            axes: [{
                    	                type: 'numeric',
                    	                position: 'left',
                    	                adjustByMajorUnit: true,
                    	                grid: true,
                    	                fields: [ 'G_PRE_QTY', 'G_CUR_QTY' ],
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
										style: {
											minGapWidth: 10,
											maxBarWidth: 50,
										},
                    	                title: [ '2019년', '2020년' ],
                    	                xField: 'IMONTH',
                    	                yField: [ 'G_PRE_QTY', 'G_CUR_QTY' ],
                    	                stacked: false,
                    	                tooltip: {
                    	                    trackMouse: true,
                    	                    renderer: 'onBarTipRender_Month'
                    	                },
                                        subStyle: {
                                            strokeStyle: ['#39a8c9', '#e45353'],
                                            fill: ['#39a8c9', '#e45353']
                                        },
                                        label: {
                                        	field: [ 'G_PRE_QTY', 'G_CUR_QTY' ],
                                        	display: 'outside',
                                        	renderer: function(v){
                                        		return Ext.util.Format.number(v, '0,000.0')
                                        	},
//                                        	color: '#FFF',
//                                        	orientation: 'horizontal'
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
                            itemId: 'grid_Month',
                            flex: 1,
                            bind: '{gridStore_Month}',
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: false
                            },
                            columns: [
                                {
                                    xtype: 'gridcolumn',
                                    align: 'center',
                                    dataIndex: 'G_YEAR',
                                    text: '구분',
                                    width: 80,
									sortable : false,
						            menuDisabled: true
                                },
                                {
                                    xtype: 'numbercolumn',
                                    align: 'end',
                                    style: 'text-align: center;',
                                    dataIndex: 'M1',
                                    text: '1월',
                                    format: '0,000.0',
									sortable : false,
						            menuDisabled: true
                                },
                                {
                                    xtype: 'numbercolumn',
                                    align: 'end',
                                    style: 'text-align: center;',
                                    dataIndex: 'M2',
                                    text: '2월',
                                    format: '0,000.0',
									sortable : false,
						            menuDisabled: true
                                },
                                {
                                    xtype: 'numbercolumn',
                                    align: 'end',
                                    style: 'text-align: center;',
                                    dataIndex: 'M3',
                                    text: '3월',
                                    format: '0,000.0',
									sortable : false,
						            menuDisabled: true
                                },
                                {
                                    xtype: 'numbercolumn',
                                    align: 'end',
                                    style: 'text-align: center;',
                                    dataIndex: 'M4',
                                    text: '4월',
                                    format: '0,000.0',
									sortable : false,
						            menuDisabled: true
                                },
                                {
                                    xtype: 'numbercolumn',
                                    align: 'end',
                                    style: 'text-align: center;',
                                    dataIndex: 'M5',
                                    text: '5월',
                                    format: '0,000.0',
									sortable : false,
						            menuDisabled: true
                                },
                                {
                                    xtype: 'numbercolumn',
                                    align: 'end',
                                    style: 'text-align: center;',
                                    dataIndex: 'M6',
                                    text: '6월',
                                    format: '0,000.0',
									sortable : false,
						            menuDisabled: true
                                },
                                {
                                    xtype: 'numbercolumn',
                                    align: 'end',
                                    style: 'text-align: center;',
                                    dataIndex: 'M7',
                                    text: '7월',
                                    format: '0,000.0',
									sortable : false,
						            menuDisabled: true
                                },
                                {
                                    xtype: 'numbercolumn',
                                    align: 'end',
                                    style: 'text-align: center;',
                                    dataIndex: 'M8',
                                    text: '8월',
                                    format: '0,000.0',
									sortable : false,
						            menuDisabled: true
                                },
                                {
                                    xtype: 'numbercolumn',
                                    align: 'end',
                                    style: 'text-align: center;',
                                    dataIndex: 'M9',
                                    text: '9월',
                                    format: '0,000.0',
									sortable : false,
						            menuDisabled: true
                                },
                                {
                                    xtype: 'numbercolumn',
                                    align: 'end',
                                    style: 'text-align: center;',
                                    dataIndex: 'M10',
                                    text: '10월',
                                    format: '0,000.0',
									sortable : false,
						            menuDisabled: true
                                },
                                {
                                    xtype: 'numbercolumn',
                                    align: 'end',
                                    style: 'text-align: center;',
                                    dataIndex: 'M11',
                                    text: '11월',
                                    format: '0,000.0',
									sortable : false,
						            menuDisabled: true
                                },
                                {
                                    xtype: 'numbercolumn',
                                    align: 'end',
                                    style: 'text-align: center;',
                                    dataIndex: 'M12',
                                    text: '12월',
                                    format: '0,000.0',
									sortable : false,
						            menuDisabled: true
                                },
                                {
                                    xtype: 'numbercolumn',
                                    align: 'end',
                                    style: 'text-align: center;',
                                    dataIndex: 'SUM_RESULT',
                                    text: '합계',
                                    format: '0,000.0',
                                    width: 100,
									sortable : false,
						            menuDisabled: true
                                },
                                {
                                    xtype: 'numbercolumn',
                                    align: 'end',
                                    style: 'text-align: center;',
                                    dataIndex: 'AVG_RESULT',
                                    text: '평균',
                                    format: '0,000.0',
                                    width: 80,
									sortable : false,
						            menuDisabled: true
                                },                
                            ]
                        }                    	
                    ]
                },
                {
                    xtype: 'panel',
                    title: '설비별 누적생산량비교',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                    	{
                            flex: 3,
                            layout: {
                                type: 'hbox',
                                align: 'stretch'
                            },
                            items: [
                                {
                    	            xtype: 'cartesian',
                    	            itemId: 'chart_EquipQty',
                    	            flex: 1,
                    	            plugins: {			//이코드를 넣어줘야 차트이벤트가 발생함
                    	                chartitemevents: {
                    	                    moveEvents: true
                    	                }
                    	            },
                    	            bind: {
                    	            	store: '{chartStore_EquipQty}'
                    	            },
                                    background: '#F3F4F5',
                                    innerPadding: {
                                    	top: 25 //top,left,right,bottom
                                    },
                    	            axes: [{
                    	                type: 'numeric',
                    	                position: 'left',
                    	                adjustByMajorUnit: true,
                    	                grid: true,
                    	                fields: [ 'G_PRE_QTY', 'G_CUR_QTY' ],
                    	                renderer: 'onAxisLabelRender',
                    	                minimum: 0
                    	            }, {
                    	                type: 'category',
                    	                position: 'bottom',
                    	                grid: true,
                    	                fields: ['PACKING_EQUIP_CD'],
                    	                label: {
                    	                	fontWeight: 'bold'
                    	                },
                    	                renderer: 'onAxisBottomRenderer'
                    	            }],
                    	            series: [{
                    	                type: 'bar',
										style: {
											minGapWidth: 10,
											maxBarWidth: 50,
										},
                    	                title: [ '2019년', '2020년' ],
                    	                xField: 'PACKING_EQUIP_CD',
                    	                yField: [ 'G_PRE_QTY', 'G_CUR_QTY' ],
                    	                stacked: false,
                    	                tooltip: {
                    	                    trackMouse: true,
                    	                    renderer: 'onBarTipRender_Equip'
                    	                },
                    	                subStyle: {
                                            strokeStyle: ['#39a8c9', '#e45353'],
                                            fill: ['#39a8c9', '#e45353']
                                        },
                                        label: {
                                        	field: [ 'G_PRE_QTY', 'G_CUR_QTY' ],
                                        	display: 'outside',
                                        	renderer: function(v){
                                        		return Ext.util.Format.number(v, '0,000.0')
                                        	},
//                                        	color: '#FFF',
//                                        	orientation: 'horizontal'
                                        }
                    	            }],
                    	            legend: {
                    	                docked: 'top'
                    	            }
                    	        },
                    	        {
                                    xtype: 'grid',
                                    flex: 0.5,
                                    margin: '0 0 0 0',
                                    itemId : 'chart_EquipQty_right_grid',
                                    bind : {
                                    	store : '{chartStore_EquipQty_right_grid}'
                                    },
                            		viewConfig: {
                        				emptyText: '<center>데이터가 없습니다.</center>',
                        				stripeRows: false,
                        				enableTextSelection: true,
                        				getRowClass: function(record) {
                        					if (record.get('ROW_SEQ') == '1') {
                        						return 'stripeRows-flag1';
                        					}

                        					return '';
                        				},
                        			},
                                    columnLines: true,
                                    columns: [
                                        {
                                            xtype: 'rownumberer',
                                            style: 'text-align:center;',
                                            align: 'center',
                                            width: gColdWidth_RowNumber3,
                                            dataIndex: 'string',
                                            text: 'No'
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
                                            width: 150,
                                            dataIndex: 'MATERIAL_NAME',
                                            text: '제품명',
                                        },
{
                                            xtype: 'gridcolumn',
                                            style: 'text-align:center;',
                                            align: 'left',
                                            width: 100,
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
                                            text: '생산량'
                                        }
                                    ]
                                },
                            ]
                        },
                        {
                            xtype: 'grid',
                            itemId: 'grid_EquipQty',
                            flex: 1,
                            hidden: true,	//동방 요청으로 히든 처리함 (20220622)
                            bind: '{gridStore_EquipQty}',
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: false
                            },
                            columns: []
                        }                    	
                    ]
                },
                {
                    xtype: 'panel',
                    title: '설비별 수율비교',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                    	{
                            flex: 3,
                            layout: {
                                type: 'hbox',
                                align: 'stretch'
                            },
                            items: [
                                {
                    	            xtype: 'cartesian',
                    	            itemId: 'chart_EquipRatio',
                    	            flex: 1,
                    	            plugins: {			//이코드를 넣어줘야 차트이벤트가 발생함
                    	                chartitemevents: {
                    	                    moveEvents: true
                    	                }
                    	            },
                    	            bind: {
                    	            	store: '{chartStore_EquipRatio}'
                    	            },
                                    background: '#F3F4F5',
                                    innerPadding: {
                                    	top: 25 //top,left,right,bottom
                                    },
                    	            axes: [{
                    	                type: 'numeric',
                    	                position: 'left',
                    	                adjustByMajorUnit: true,
                    	                grid: true,
                    	                fields: [ 'G_PRE_RATIO', 'G_CUR_RATIO' ],
                    	                renderer: 'onAxisLabelRender',
                    	                minimum: 0
                    	            }, {
                    	                type: 'category',
                    	                position: 'bottom',
                    	                grid: true,
                    	                fields: ['PACKING_EQUIP_CD'],
                    	                label: {
                    	                	fontWeight: 'bold'
                    	                },
                    	                renderer: 'onAxisBottomRenderer_Ratio'
                    	            }],
                    	            series: [{
                    	                type: 'bar',
										style: {
											minGapWidth: 10,
											maxBarWidth: 50,
										},
                    	                title: [ '2019년', '2020년' ],
                    	                xField: 'PACKING_EQUIP_CD',
                    	                yField: [ 'G_PRE_RATIO', 'G_CUR_RATIO' ],
                    	                stacked: false,
                    	                tooltip: {
                    	                    trackMouse: true,
                    	                    renderer: 'onBarTipRender_Equip'
                    	                },
                    	                subStyle: {
                                            strokeStyle: ['#39a8c9', '#e45353'],
                                            fill: ['#39a8c9', '#e45353']
                                        },
                                        label: {
                                        	field: [ 'G_PRE_RATIO', 'G_CUR_RATIO' ],
                                        	display: 'outside',
                                        	renderer: function(v){
                                        		return Ext.util.Format.number(v, '0,000.0')
                                        	},
//                                        	color: '#FFF',
//                                        	orientation: 'horizontal'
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
                            itemId: 'grid_EquipRatio',
                            flex: 1,
                            bind: '{gridStore_EquipRatio}',
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: false
                            },
                            columns: []
                        }                    	
                    ]
                },
                {
                    xtype: 'panel',
                    title: '설비별 비중비교',
                    layout: {
                        type: 'vbox',
                        align: 'stretch'
                    },
                    items: [
                    	{
                            flex: 3,
                            layout: {
                                type: 'hbox',
                                align: 'stretch'
                            },
                            items: [
                            	{
                      	            xtype: 'cartesian',
                      	            flex: 1,
                      	            plugins: {			//이코드를 넣어줘야 차트이벤트가 발생함
	                  	                chartitemevents: {
	                  	                    moveEvents: true
	                  	                }
	                  	            },
                      	            bind: {
                      	            	store: '{chartStore_EquipWeight}'
                      	            },
                      	            innerPadding: {
                      	            	top: 25 //top,left,right,bottom
                                    },
                      	            axes: [
                      	            	{
                      	                type: 'numeric',
                      	                position: 'left',
                      	                grid: true,
                      	                fields: 'WEIGHT' ,
                      	                renderer: 'onAxisLabelRender',
                      	                minimum: 0
                      	            	},
                      	            	{
                        	                type: 'category',
                        	                position: 'bottom',
                        	                grid: true,
                        	                fields: ['EQUIP_NM'],
                        	                label: {
                        	                	fontWeight: 'bold'
                        	                }
                        	            }
                      	            ],
                      	            series: [{
                      	                type: 'bar',
										style: {
											minGapWidth: 10,
											maxBarWidth: 50,
										},
                      	                xField: 'EQUIP_NM',
                      	                yField:  'WEIGHT' ,
                      	                stacked: false,
                      	                field:'WEIGHT',
                                        label: {
                                      	field: 'WEIGHT',
                                      	display: 'outside',
                                      	orientation: 'horizontal'
                                      }
                      	            }],
                      	        },

                            ]
                        },
                        {
                            xtype: 'grid',
                            itemId: 'grid_EquipWeight',
                            flex: 1,
                            bind: '{gridStore_EquipWeight}',
                            viewConfig: {
                                emptyText: '<center>데이터가 없습니다.</center>',
                                stripeRows: true,
                                enableTextSelection: false
                            },
                            columns: []
                        }                    	
                    ]
                },
                {
	                xtype: 'panel',
	                title: '년도별 생산량 및 수율비교',
	                layout: {
	                    type: 'vbox',
	                    align: 'stretch'
	                },
	                items: [
	                	{
	                        flex: 3,
	                        layout: {
	                            type: 'hbox',
	                            align: 'stretch'
	                        },
	                        items: [
	                            {
	                	            xtype: 'cartesian',
	                	            itemId: 'chart_QtyRatio',
//	                	            flex: 1,
	                	            width: '65%',
	                	            plugins: {			//이코드를 넣어줘야 차트이벤트가 발생함
                    	                chartitemevents: {
                    	                    moveEvents: true
                    	                }
                    	            },
	                	            bind: {
	                	            	store: '{chartStore_QtyRatio}'
	                	            },
	                                background: '#F3F4F5',
	                                innerPadding: {
	                                	top: 25, //top,left,right,bottom
	                                	left: 200,
	                                	right: 200
	                                },
	                	            axes: [{
	                	            	type: 'numeric',
	                	            	position: 'left',
	                	            	adjustByMajorUnit: true,
	                	            	grid: true,
	                	            	fields: [ 'G_QTY' ],
	                	            	renderer: 'onAxisLabelRender',
	                	            	minimum: 0
	                	            },{
	                	                type: 'numeric',
	                	                position: 'right',
	                	                adjustByMajorUnit: true,
	                	                grid: false,
	                	                fields: [ 'PROD_RATIO' ],
	                	                renderer: 'onAxisLabelRender',
	                	                minimum: 0,
//	                	                maximum: 100
	                	            }, {
	                	                type: 'category',
	                	                position: 'bottom',
	                	                grid: true,
	                	                fields: ['G_YEAR'],
	                	                label: {
	                	                	fontWeight: 'bold'
	                	                }
	                	            }],
	                	            series: [{
	                	                type: 'line',
	                	                title: [ '생산량(t)' ],
	                	                xField: 'G_YEAR',
	                	                yField: [ 'G_QTY' ],
	                	                stacked: false,
	                	                tooltip: {
	                	                    trackMouse: true,
	                	                    renderer: 'onLineTipRender_QtyRatio'
	                	                },
	                	                style: {
	                                        lineWidth: 4
	                                    },
	                	                marker: {
	                                        radius: 4
	                                    },
	                                    subStyle: {
	                                        strokeStyle: ['#39a8c9'],
	                                        fill: ['#39a8c9']
	                                    },
	                                    label: {
	                                    	field: [ 'G_QTY' ],
	                                    	display: 'over',
	                                    	orientation: 'horizontal',
	                                    	renderer: function(v){
                                        		return Ext.util.Format.number(v, '0,000.0')
                                        	},
	                                    }
	                	            }, {
	                	                type: 'line',
	                	                title: [ '수율(%)' ],
	                	                xField: 'G_YEAR',
	                	                yField: [ 'PROD_RATIO' ],
	                	                stacked: false,
	                	                tooltip: {
	                	                    trackMouse: true,
	                	                    renderer: 'onLineTipRender_QtyRatio'
	                	                },
	                	                style: {
	                                        lineWidth: 4
	                                    },
	                	                marker: {
	                                        radius: 4
	                                    },
	                                    subStyle: {
	                                        strokeStyle: ['#e45353'],
	                                        fill: ['#e45353']
	                                    },
	                                    label: {
	                                    	field: [ 'PROD_RATIO' ],
	                                    	display: 'over',
	                                    	orientation: 'horizontal',
	                                    	renderer: function(v){
                                        		return Ext.util.Format.number(v, '0,000.0')
                                        	},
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
	                        itemId: 'grid_QtyRatio',
	                        flex: 1,
	                        bind: '{gridStore_QtyRatio}',
	                        viewConfig: {
	                            emptyText: '<center>데이터가 없습니다.</center>',
	                            stripeRows: true,
	                            enableTextSelection: false
	                        },
	                        columns: [
	                            {
	                                xtype: 'gridcolumn',
	                                align: 'center',
	                                dataIndex: 'G_YEAR',
	                                text: '구분',
	                                width: 140,
									sortable : false,
						            menuDisabled: true
	                            },
	                            {
	                                xtype: 'numbercolumn',
	                                align: 'end',
	                                style: 'text-align: center;',
	                                dataIndex: 'G_QTY',
	                                text: '생산량(t)',
                                    format: '0,000.0',
	                                width: 140,
									sortable : false,
						            menuDisabled: true
	                            },
	                            {
	                                xtype: 'numbercolumn',
	                                align: 'end',
	                                style: 'text-align: center;',
	                                dataIndex: 'PROD_RATIO',
	                                text: '수율(t)',
	                                format: '0,000.0',
	                                width: 140,
									sortable : false,
						            menuDisabled: true
	                            },
	                        ]
	                    }                    	
	                ]
				},
            ]
    	},
        
    ]
});