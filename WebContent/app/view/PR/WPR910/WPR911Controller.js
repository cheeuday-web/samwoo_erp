Ext.define('iPlusERP.view.PR.WPR910.WPR911Controller', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WPR911',

	init: function() {
		this.control(
			{
				'WPR911': {
//					show: this.onView
				},
				'WPR911 button': {
					click: this.onBtn_Click
				},
				'WPR911 combo': {
					select: this.onSelect_Combo
				},
				'WPR911 cartesian': {
					itemclick: this.onClickChartBar
				},
			}
		);
		
		this.onSetCombo_FactoryCode(); // 사업장 콤보 
//		onSetCommonCombo(this, 'cboStore_ProdDept', '134'); // 생산부서 콤보
	},
	onClickChartBar: function ( series, item, event, eOpts ) {
		var me = this;
		var win;
		var gYear = Ext.util.Format.date(me.getView().down('#df_G_YEAR').getValue(), 'Y');
		var SESS_GBN = me.getView().down('#cbo_SessionGbn').getValue();
		var SESS1 = me.getView().down('#cbo_Session1').getValue();
		var SESS2 = me.getView().down('#cbo_Session2').getValue();
		var PROD_DEPT_CODE = me.getView().down('#cbo_ProdDept').getValue();
		
		switch (series.itemId) {
			case 'chart_EquipQty': {
				if (!win) {
					win = Ext.create('iPlusERP.view.PR.WPR910.WPR911_WIN02');
					win.getController().rRecord = item.record;
					win.getController().pCtrl = me;
					win.getController().pParam1 = gYear;	
					win.getController().pParam2 = SESS_GBN;
					win.getController().pParam3 = SESS1;
					win.getController().pParam4 = SESS2;
					win.getController().pParam5 = PROD_DEPT_CODE;
					win.getController().onView();
				}
				win.show();
				break;
			}
		}
		
		
//		console.log(item.record.get('G_PRE_QTY'));
	},
	
	onView: function () {
		var me = this;

		me.onView_ChartMonth();
		me.onView_GridMonth();
		
		me.onView_ChartEquipQty();
		me.onView_ChartEquipQtyRightGrid();
		me.onView_GridEquipQty_Columns();
		
		me.onView_ChartEquipRatio();
		me.onView_GridEquipRatio_Columns();
		
		me.onView_ChartEquipWeight();
		me.onView_GridEquipWeight_Columns();
		
		me.onView_ChartQtyRatio();
		me.onView_GridQtyRatio();
	},

	onView_ChartMonth: function () {
		var me = this;
		var chart = me.getView().down('#chart_Month');
		var store = me.getViewModel().getStore('chartStore_Month');
		var gYear = Ext.util.Format.date(me.getView().down('#df_G_YEAR').getValue(), 'Y');
		
		chart.series[0].setTitle([((String)((Number(gYear) - 1))) + '년', gYear + '년'])
		
		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},

	onView_GridMonth: function () {
		var me = this;

		var grid = me.getView().down('#grid_Month');
		var store = me.getViewModel().getStore('gridStore_Month');
		var gYear = Ext.util.Format.date(me.getView().down('#df_G_YEAR').getValue(), 'Y');

		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
					var month1 = records[0].get('MONTH1') //SP에서 계산된 값을 가져와 사용함.
					,	month2 = records[0].get('MONTH2');
					
					for (var i = 1; i <= 12; i++) {
						
						if (month1 <= i && i <= month2) {
							grid.columnManager.getHeaderByDataIndex('M' + i).setHidden(false);
						} else {
							grid.columnManager.getHeaderByDataIndex('M' + i).setHidden(true);
						}
					}
					
					grid.getView().refresh();
				}
			}
		});
	},

	onView_ChartEquipQty: function () {
		var me = this;
		var chart = me.getView().down('#chart_EquipQty');
		var store = me.getViewModel().getStore('chartStore_EquipQty');
		var gYear = Ext.util.Format.date(me.getView().down('#df_G_YEAR').getValue(), 'Y');
		
		chart.series[0].setTitle([((String)((Number(gYear) - 1))) + '년', gYear + '년'])
		
		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},
	onView_ChartEquipQtyRightGrid: function () {
		var me = this;
		var chart = me.getView().down('#chart_EquipQty_right_grid');
		var store = me.getViewModel().getStore('chartStore_EquipQty_right_grid');
		var gYear = Ext.util.Format.date(me.getView().down('#df_G_YEAR').getValue(), 'Y');
		
//		chart.series[0].setTitle([((String)((Number(gYear) - 1))) + '년', gYear + '년'])
		
		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},
	
	onView_GridEquipQty_Columns: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_EquipQty');
		var store = me.getViewModel().getStore('gridStore_EquipQty_Columns');
		var gYear = Ext.util.Format.date(me.getView().down('#df_G_YEAR').getValue(), 'Y');
		var PreYear = gYear - 1 ;
		
		store.removeAll();
		
		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						me.getViewModel().getStore('gridStore_EquipQty').removeAll();
						return;
					}
					
					var vColumns = [];
					
					vColumns.push(
						{
                            xtype: 'gridcolumn',
                            align: 'center',
                            dataIndex: 'SEQ',
                            text: '구분',
                            width: 80,
                            renderer: function(value, meta, record) {
                            	if (value == '1') {
                            		return PreYear + '년';
                            	} else if (value == '2') {
                            		return gYear + '년';
                            	} else if (value == '3') {
                            		return '증감량(t)';
                            	} else if (value == '4') {
                            		return '증감률(%)';
                            	}
                            },
                            sortable : false,
				            menuDisabled: true
                        }
					)
					
					for (var i = 0; i < records.length; i++) {
						
						vColumns.push(
							{
								xtype: 'numbercolumn',
								align: 'end',
								style: 'text-align: center;',
								dataIndex: records[i].get('PACKING_EQUIP_CD'),
								text: records[i].get('EQUIP_NM'),
                                format: '0,000.0',
								width: 110,
								sortable : false,
					            menuDisabled: true
                            }
						)
					}
					vColumns.push(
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
                            }
					)
					
					grid.reconfigure(null, vColumns);
					grid.getView().refresh(true);
					grid.updateLayout();
					
					me.onView_GridEquipQty();
				}
			}
		});
	},
	
	onView_GridEquipQty: function () {
		var me = this;
		
		var grid = me.getView().down('#grid_EquipQty');
		var store = me.getViewModel().getStore('gridStore_EquipQty');
		var gYear = Ext.util.Format.date(me.getView().down('#df_G_YEAR').getValue(), 'Y');
		
		store.removeAll();
		
		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
				}
			}
		});
	},
	
	onView_ChartEquipRatio: function () {
		var me = this;
		var chart = me.getView().down('#chart_EquipRatio');
		var store = me.getViewModel().getStore('chartStore_EquipRatio');
		var gYear = Ext.util.Format.date(me.getView().down('#df_G_YEAR').getValue(), 'Y');
		
		chart.series[0].setTitle([((String)((Number(gYear) - 1))) + '년', gYear + '년'])
		
		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},
	
	onView_GridEquipRatio_Columns: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_EquipRatio');
		var store = me.getViewModel().getStore('gridStore_EquipRatio_Columns');
		var gYear = Ext.util.Format.date(me.getView().down('#df_G_YEAR').getValue(), 'Y');
		var PreYear = gYear - 1;
		store.removeAll();
		
		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						me.getViewModel().getStore('gridStore_EquipRatio').removeAll();
						return;
					}
					
					var vColumns = [];
					
					vColumns.push(
						{
                            xtype: 'gridcolumn',
                            align: 'center',
                            dataIndex: 'SEQ',
                            text: '구분',
                            width: 80,
                            renderer: function(value, meta, recor) {
                            	if (value == '1') {
                            		return PreYear + '년';
                            	} else if (value == '2') {
                            		return gYear + '년';
                            	} else if (value == '3') {
                            		return '증감량';
                            	} else if (value == '4') {
                            		return '증감률(%)';
                            	}
                            },
                            sortable : false,
				            menuDisabled: true
                        }
					)
					
					for (var i = 0; i < records.length; i++) {
						
						vColumns.push(
							{
								xtype: 'numbercolumn',
								align: 'end',
								style: 'text-align: center;',
								dataIndex: records[i].get('PACKING_EQUIP_CD'),
								text: records[i].get('EQUIP_NM'),
								width: 110,
								sortable : false,
					            menuDisabled: true
							}
						)
					}
					vColumns.push(
							{
                                xtype: 'numbercolumn',
                                align: 'end',
                                style: 'text-align: center;',
                                dataIndex: 'SUM_RESULT',
                                text: '합계',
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
                                width: 80,
                                sortable : false,
					            menuDisabled: true
                            }
					)
					
					grid.reconfigure(null, vColumns);
					grid.getView().refresh(true);
					grid.updateLayout();
					
					me.onView_GridEquipRatio();
				}
			}
		});
	},
	
	onView_GridEquipRatio: function () {
		var me = this;
		
		var grid = me.getView().down('#grid_EquipRatio');
		var store = me.getViewModel().getStore('gridStore_EquipRatio');
		var gYear = Ext.util.Format.date(me.getView().down('#df_G_YEAR').getValue(), 'Y');
		
		store.removeAll();
		
		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
				}
			}
		});
	},	
	
	onView_ChartEquipWeight: function () {
		var me = this;
		var chart = me.getView().down('#chart_EquipWeight');
		var store = me.getViewModel().getStore('chartStore_EquipWeight');
		var gYear = Ext.util.Format.date(me.getView().down('#df_G_YEAR').getValue(), 'Y');
		
//		chart.series[0].setTitle([((String)((Number(gYear) - 1))) + '년', gYear + '년'])
		
		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},
	
	onView_GridEquipWeight_Columns: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_EquipWeight');
		var store = me.getViewModel().getStore('gridStore_EquipWeight_Columns');
		var gYear = Ext.util.Format.date(me.getView().down('#df_G_YEAR').getValue(), 'Y');
		
		store.removeAll();
		
		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						me.getViewModel().getStore('gridStore_EquipWeight').removeAll();
						return;
					}
					
					var vColumns = [];
					
					vColumns.push(
						{
                            xtype: 'gridcolumn',
                            align: 'center',
                            dataIndex: 'G_GUBUN',
                            text: '구분',
                            width: 80,
                            sortable : false,
				            menuDisabled: true
                        }
					)
					
					for (var i = 0; i < records.length; i++) {
						
						vColumns.push(
							{
								xtype: 'numbercolumn',
								align: 'end',
								style: 'text-align: center;',
								dataIndex: records[i].get('PACKING_EQUIP_CD'),
								text: records[i].get('EQUIP_NM'),
								width: 110,
								sortable : false,
					            menuDisabled: true
							}
						)
					}
					
					grid.reconfigure(null, vColumns);
					grid.getView().refresh(true);
					grid.updateLayout();
					
					me.onView_GridEquipWeight();
				}
			}
		});
	},
	
	onView_GridEquipWeight: function () {
		var me = this;
		
		var grid = me.getView().down('#grid_EquipWeight');
		var store = me.getViewModel().getStore('gridStore_EquipWeight');
		var gYear = Ext.util.Format.date(me.getView().down('#df_G_YEAR').getValue(), 'Y');
		
		store.removeAll();
		
		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
				}
			}
		});
	},		
	
	onView_ChartQtyRatio: function () {
		var me = this;
		var chart = me.getView().down('#chart_QtyRatio');
		var store = me.getViewModel().getStore('chartStore_QtyRatio');
		var gYear = Ext.util.Format.date(me.getView().down('#df_G_YEAR').getValue(), 'Y');
		
		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
					//그래프의 가독성을 높이기위해 세로축의 값 range를 변경함.
					var minimum = 999;
					var maximum = 0
					for (var i = 0; i < records.length; i++) {
						
						if (parseFloat(records[i].get('PROD_RATIO')) < minimum) {
							minimum = Math.floor(parseFloat(records[i].get('PROD_RATIO')));
						}
						
						if (parseFloat(records[i].get('PROD_RATIO')) > maximum) {
							maximum = Math.ceil(parseFloat(records[i].get('PROD_RATIO')));
						}
					}
					if (minimum == 999) minimum = 0;
					if (maximum == 0) maximum = 100;
					
					chart.getAxes()[1].setMinimum(minimum - 1 > 0 ? minimum - 1 : 0)
					chart.getAxes()[1].setMaximum(maximum + 1 < 100 ? maximum + 1 : 100)
					
					chart.redraw();
				}
			}
		});
	},

	onView_GridQtyRatio: function () {
		var me = this;

		var grid = me.getView().down('#grid_QtyRatio');
		var store = me.getViewModel().getStore('gridStore_QtyRatio');
		var gYear = Ext.util.Format.date(me.getView().down('#df_G_YEAR').getValue(), 'Y');

		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
					grid.getView().refresh();
				}
			}
		});
	},	
	
	onBtn_Click: function (btn) {
		var me = this;

		switch (btn.itemId) {
			case 'btn_ArrowLeft': {
				me.onArrowLeft(btn);
				break;
			}
			case 'btn_ArrowRight': {
				me.onArrowRight(btn);
				break;
			}
		}
	},

	// 검색필드 생산일자 화살표 시작
	onArrowLeft: function(btn) {
		var me = this;
		
		me.onSet_WorkDT_DATE(btn, 'l');
	},

	onArrowRight: function(btn) {
		var me = this;
		
		me.onSet_WorkDT_DATE(btn, 'r');
	},

	onSet_WorkDT_DATE: function(btn, inr) {
		var me = this;
		
		switch (btn.itemId) {
			case 'btn_ArrowLeft':
			case 'btn_ArrowRight': {
				var WORKDT_DATE = me.getView().down('#df_G_YEAR').getValue();
				
				if (inr == 'l') {
					WORKDT_DATE.setFullYear(WORKDT_DATE.getFullYear()-1);
				} else if (inr == 'r') {
					WORKDT_DATE.setFullYear(WORKDT_DATE.getFullYear()+1);
				}
				me.getView().down('#df_G_YEAR').setValue(WORKDT_DATE);
				me.onView();
				break;
			}
		}
	},

	onAxisLabelRender: function(axis, label, layoutContext) {
		var me = this;
		
		return Ext.util.Format.number(label, '0,000.0');
	},

	onBarTipRender_Month: function(tooltip, record, item) {
		var me = this;
		
        var fieldIndex = Ext.Array.indexOf(item.series.getYField(), item.field),
        title = item.series.getTitle()[fieldIndex];

        tooltip.setHtml(title + ' ' +
                record.get('IMONTH') + '<br>' +
                Ext.util.Format.number(record.get(item.field), '0,000.00'));
	},
	
	onBarTipRender_Equip: function(tooltip, record, item) {
		var me = this;
		
		var fieldIndex = Ext.Array.indexOf(item.series.getYField(), item.field),
		title = item.series.getTitle()[fieldIndex];
		
		tooltip.setHtml(title + ' ' +
				record.get('EQUIP_NM') + '<br>' +
				Ext.util.Format.number(record.get(item.field), '0,000.00'));
	},
	
	onAxisBottomRenderer: function(axis, label, layoutContext) {
		var me = this;
		var store = me.getViewModel().getStore('chartStore_EquipQty');
		
		var rec = store.findRecord('PACKING_EQUIP_CD', label)
		
		if (!rec) {
			return '기타';
		}
		
		return rec.get('EQUIP_NM');
	},
	onAxisBottomRenderer_Ratio: function(axis, label, layoutContext) {
		var me = this;
		var store = me.getViewModel().getStore('chartStore_EquipRatio');
		
		var rec = store.findRecord('PACKING_EQUIP_CD', label)
		
		if (!rec) {
			return '기타';
		}
		
		return rec.get('EQUIP_NM');
	},

	onLineTipRender_QtyRatio: function(tooltip, record, item) {
		var me = this;
		
        var fieldIndex = Ext.Array.indexOf(item.series.getYField(), item.field),
        	title = item.series.getTitle()[0];

        tooltip.setHtml(record.get('G_YEAR') + ' ' +
        		title + '<br>' +
                Ext.util.Format.number(record.get(item.field), '0,000.00'));
	},	
	
	onSetCombo_FactoryCode: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('cboStore_FactoryInfo');
		store.load({
			params: {
				EMPLOYEE_NO: ''
			},
			callback: function(records, op, success) {
				if (success) {
					me.getView().down('#cbo_FactoryInfo').setValue(gFactoryCode);
				}
			}
		});
	},
	
	onSelect_Combo: function(field, record) {
		var me = this;
		var cbo_SessionGbn = me.getView().down('#cbo_SessionGbn'),
			cbo_Session1 = me.getView().down('#cbo_Session1'),
			cbo_Session2 = me.getView().down('#cbo_Session2');
		var store_temp = me.getViewModel().getStore('cboStore_Session_Temp'),
			store = me.getViewModel().getStore('cboStore_Session');
		
		switch (field.itemId) {
			case 'cbo_SessionGbn': { // 기간분류
				if (field.getValue() == 'GBN_Y') {
					cbo_Session1.setDisabled(true);
					cbo_Session2.setDisabled(true);
					
				} else {
					cbo_Session1.setDisabled(false);
					cbo_Session2.setDisabled(false);
					
					var gbnFlag = ''
					if (field.getValue() == 'GBN_H') {
						gbnFlag = 'H'
					} else if (field.getValue() == 'GBN_Q') {
						gbnFlag = 'Q'
					} else if (field.getValue() == 'GBN_M') {
						gbnFlag = 'M'
					}
					
					//직전과 기간구분이 같아서 이미 설정되어있다면, 그대로 종료. (하단의 combo.serValue()에서 이미 설정된값을 다시 set하면 선택된 값이 해제됨..;)
					if (gbnFlag == (cbo_Session1.getValue()).substring(0, 1)) {
						break;
					}
					
					//삭제 후 기간구분에 맞는 항목을 가져옴
					store_temp.removeAll();
					for (var i = 0; i < store.getCount(); i++) {
						var rec = store.getAt(i);
						
						if (rec.get('SESS').substring(0, 1) == gbnFlag) {
							store_temp.add(rec);
						}
					}
					
					cbo_Session1.setValue(gbnFlag + '1');
					cbo_Session2.setValue(gbnFlag + '1');
				}
					
				break;
			}
			case 'cbo_Session1': { // 기간1
				
				if (Number((cbo_Session1.getValue()).substring(1, 3)) > Number((cbo_Session2.getValue()).substring(1, 3))) {
					cbo_Session2.setValue(cbo_Session1.getValue())
				}
				break;
			}
			case 'cbo_Session2': { // 기간2

				if (Number((cbo_Session1.getValue()).substring(1, 3)) > Number((cbo_Session2.getValue()).substring(1, 3))) {
					cbo_Session1.setValue(cbo_Session2.getValue())
				}
				break;
			}
		}
		
		me.onView();
	},
//	onAxisLabelRender: function(axis, label, layoutContext) {
//		var me = this;
//		
//		return Ext.util.Format.number(label, '0,000.0');
//	},
});