Ext.define('iPlusERP.controller.EIS.WEIS410.WEIS412Controller', {
	extend: 'Ext.app.ViewController',
    alias: 'controller.WEIS412',
    rSelect: 0,
    isThere: true,
    rSRecord : false,
    
	init: function() {
		this.control(
			{
				'WEIS412': {
					
				},
				'WEIS412 button': {
					click: this.onBtn_Click
				},
				'WEIS412 combobox': {
					select : 'onComboChange',
				},
			}
		);
//		onSetCommonCombo(this, 'storeCombo_Factory', '131'); // 사업장 콤보
//		onSetCommonCombo(this, 'storeCombo_Unit', '518'); // 금액단위 콤보
		this.onHeaderSet_01();
		this.onHeaderSet_02();
		this.onInit()
	},
	
	onInit: function() {
		var me = this;

		me.onSetCombo_Factory();
		me.getView().down('#cboUnit').setValue('2');
		me.onView();
		
	},
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onComboChange()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/
	onComboChange : function(field){
		var me = this;
		
		switch(field.itemId){
		
			case 'cboUnit' :
			case 'cbo_Session1' : 
			case 'cbo_Session2' : 
				me.onHeaderSet_01();
				me.onHeaderSet_02();
				break;
		}
	},

	onHeaderSet_01 : function() {
		var me = this;
		var Mon1 = me.getView().down('#cbo_Session1').getValue();
		var Mon2 = me.getView().down('#cbo_Session2').getValue();
		var vColumns = [];
		
		vColumns.push(
	    	{
				xtype: 'rownumberer',
				style: 'text-align:center;',
				text: 'No',
				width : 55,
				draggable: false,
	            menuDisabled: true,
	            summaryType: 'sum',
		        summaryRenderer: function(value, summaryData, dataIndex) {
		            return '합계';
		        }
	        },
	        {
	            xtype: 'gridcolumn',
	            style: 'text-align:center;',
	            dataIndex: 'VC_REQ_MONTH',
				menuDisabled: true,
	            text: '년도',
				align: 'center',
				width: gColdWidth_RowNumber4,
	        },
	        {
				xtype: 'numbercolumn',
				style: 'text-align:center;',
				dataIndex: 'TOTAL_AMT',
				text: '합계',
				align: 'end',
				minWidth: 150,
				format: '0,000',
				menuDisabled: true,
	        	autoSizeColumn: true,
	        	exportRenderer: true,
		        summaryType: 'sum',
		        summaryRenderer: function(value, summaryData, dataIndex) {
		            return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		        },
		        renderer: function(value, meta, record, rowIndex, colIndex, store) {
			    	if(record.get('GBN_CODE') == '3'){
			    		if (value < 0 ) {
			    			meta.tdStyle = 'font-weight:bold;background-color:#fff;border:1px solid #fff;color:red;';
//			    			return value = "↓"
			    			return value = '<i class="fa fa-arrow-down">' + Ext.util.Format.number(value, '0,000') + '</i>';
						}else if(value == 0){
							
							return value = "-"
						}else{
							meta.tdStyle = 'font-weight:bold;background-color:#fff;border:1px solid #fff;color:blue;';
							return value = '<i class="fa fa-arrow-up">' + Ext.util.Format.number(value, '0,000') + '</i>';
						}	
			    	}else{
			    		return value != 0 ? Ext.util.Format.number(value, '0,000') : '';	
			    	}
			    }
			}
		)

		var colCnt = Number(Mon2) - Number(Mon1);
		
		for (var i=0; i<=colCnt; i++) {
			vColumns.push(
				{
					xtype: 'numbercolumn',
					dataIndex: 'MONTH' + (Number(Mon1) + i) + '_AMT',
					text:  (Number(Mon1) + i) + '월',
					style: 'text-align:center;',
					align: 'end',
					minWidth: 120,
					format: '0,000',
					menuDisabled: true,
					autoSizeColumn: true,
					exportRenderer: true,
				    summaryType: 'sum',
				    summaryRenderer: function(value, summaryData, dataIndex) {
				        return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
				    },
				    renderer: function(value, meta, record, rowIndex, colIndex, store) {
				    	if(record.get('GBN_CODE') == '3'){
				    		if (value < 0 ) {
				    			meta.tdStyle = 'font-weight:bold;background-color:#fff;border:1px solid #fff;color:red;';
				    			return value = '<i class="fa fa-arrow-down">' + Ext.util.Format.number(value, '0,000') + '</i>';
							}else if(value == 0){
								
								return value = "-"
							}else{
								meta.tdStyle = 'font-weight:bold;background-color:#fff;border:1px solid #fff;color:blue;';
								return value = '<i class="fa fa-arrow-up">' + Ext.util.Format.number(value, '0,000') + '</i>';
							}	
				    	}else{
				    		return value != 0 ? Ext.util.Format.number(value, '0,000') : '';	
				    	}
				    }
				}
			)
		}
		
	    var grid = me.getView().down('#grid_01');
	    grid.reconfigure(null, vColumns);
	    grid.getView().refresh();
	    me.onView();
	},
	
	onHeaderSet_02 : function() {
		var me = this;
		var Mon1 = me.getView().down('#cbo_Session1').getValue();
		var Mon2 = me.getView().down('#cbo_Session2').getValue();
		var vColumns = [];
		
		vColumns.push(
	    	{
				xtype: 'rownumberer',
				style: 'text-align:center;',
				text: 'No',
				width : 55,
				draggable: false,
	            menuDisabled: true,
	            summaryType: 'sum',
		        summaryRenderer: function(value, summaryData, dataIndex) {
		            return '합계';
		        }
	        },
            {
                xtype: 'gridcolumn',
                style: 'text-align:center;',
                dataIndex: 'GBN_NAME',
				menuDisabled: true,
                text: '구분',
				align: 'center',
				width: gColdWidth_RowNumber4,
            },
	        {
				xtype: 'numbercolumn',
				style: 'text-align:center;',
				dataIndex: 'TOTAL_AMT',
				text: '합계',
				align: 'end',
				minWidth: 150,
				format: '0,000',
				menuDisabled: true,
	        	autoSizeColumn: true,
	        	exportRenderer: true,
		        summaryType: 'sum',
		        summaryRenderer: function(value, summaryData, dataIndex) {
		            return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
		        },
		        renderer: function(value, meta, record, rowIndex, colIndex, store) {
			    	if(record.get('GBN_CODE') == '3'){
			    		return value != 0 ? Ext.util.Format.number(value, '0,000.0') + '%': '';	
			    	}else{
			    		return value != 0 ? Ext.util.Format.number(value, '0,000') : '';	
			    	}
		        }
			}
		)

		var colCnt = Number(Mon2) - Number(Mon1);
		
		for (var i=0; i<=colCnt; i++) {
			vColumns.push(
				{
					xtype: 'numbercolumn',
					dataIndex: 'MONTH' + (Number(Mon1) + i) + '_AMT',
					text:  (Number(Mon1) + i) + '월',
					style: 'text-align:center;',
					align: 'end',
					minWidth: 120,
					format: '0,000',
					menuDisabled: true,
					autoSizeColumn: true,
					exportRenderer: true,
				    summaryType: 'sum',
				    summaryRenderer: function(value, summaryData, dataIndex) {
				        return value > 0 ? Ext.util.Format.number(value, '0,000') : '';
				    },
			        renderer: function(value, meta, record, rowIndex, colIndex, store) {
				    	if(record.get('GBN_CODE') == '3'){
				    		return value != 0 ? Ext.util.Format.number(value, '0,000.0') + '%': '';	
				    	}else{
				    		return value != 0 ? Ext.util.Format.number(value, '0,000') : '';	
				    	}
			        }
				    
				}
			)
		}
		
	    var grid = me.getView().down('#grid_02');
	    grid.reconfigure(null, vColumns);
	    grid.getView().refresh();
	    me.onView();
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
				var WORKDT_DATE = me.getView().down('#serchYear').getValue();
				
				if (inr == 'l') {
					WORKDT_DATE.setFullYear(WORKDT_DATE.getFullYear()-1);
				} else if (inr == 'r') {
					WORKDT_DATE.setFullYear(WORKDT_DATE.getFullYear()+1);
				}
				me.getView().down('#serchYear').setValue(WORKDT_DATE);
				me.onView();
				break;
			}
		}
	},
	onSetCombo_Factory: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('storeCombo_Factory');
		store.load({
			params: {
				CODE_ID1: '131'
			},
			callback: function(records, operation, success) {
				if (success) {
					me.getView().down('#cboFactory').setStore(store);
					me.getView().down('#cboFactory').setValue(store.getAt(0));
					me.onSetCombo_Unit();

				}
			}
		});
	},
	onSetCombo_Unit: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('storeCombo_Unit');
		store.load({
			params: {
				CODE_ID1: '518'
			},
			callback: function(records, operation, success) {
				if (success) {
					me.getView().down('#cboUnit').setStore(store);
					me.getView().down('#cboUnit').setValue(store.getAt(0));
					
					me.onView();
				}
			}
		});
	},
	onKeyPress: function(textfield, event, options) {
		if(event.getKey() == event.ENTER){

            this.onView();
        }
	},

	onView: function() {
		var me = this;
		
		me.onView_grid01();
		me.onView_grid02();
	},
	
	onView_grid01: function() {
		var me = this;
		var chart = me.getView().down('#chart_01');
		
		var FACTORY_CODE	= me.getView().down('#cboFactory').getValue();
		var nYear			= Ext.util.Format.date( me.getView().down('#serchYear').getValue(), 'Y');
		var nMonth1			= me.getView().down('#cbo_Session1').getValue();
		var nMonth2			= me.getView().down('#cbo_Session2').getValue();
		var UNIT			= me.getView().down('#cboUnit').getValue();
		
		chart.series[0].setTitle([((String)((Number(nYear) - 1))) + '년', nYear + '년'])
		
		var store = this.getViewModel().getStore('store_01');
		store.load({
			params: {
				FACTORY_CODE : FACTORY_CODE,
				YEAR : nYear,
				MONTH_FR : nMonth1,
				MONTH_TO : nMonth2,
				UNIT : UNIT
				
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
					me.onView_chart01();
				}
			}
		});
	},
	onView_chart01: function() {
		var me = this;

		var FACTORY_CODE 		= me.getView().down('#cboFactory').getValue();
		var nYear				= Ext.util.Format.date( me.getView().down('#serchYear').getValue(), 'Y');
		var nMonth1				= me.getView().down('#cbo_Session1').getValue();
		var nMonth2				= me.getView().down('#cbo_Session2').getValue();
		var UNIT				= me.getView().down('#cboUnit').getValue();
		var store 				= this.getViewModel().getStore('chartStore_01');
		
		var chart = me.getView().down('#chart_01');
		
		//console.log(chart);
		chart.axes[0].config.maximum = 99999999;
		//chart.axis.maximum = 1000000;
		//chart.axes.getAt(1).maximum = 1000000;
		store.load({
			params: {
				FACTORY_CODE : FACTORY_CODE,
				YEAR : nYear,
				MONTH_FR : nMonth1,
				MONTH_TO : nMonth2,
				UNIT : UNIT
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},	

	onView_grid02: function() {
		var me = this;
		var chart = me.getView().down('#chart_02');
		
		var FACTORY_CODE	= me.getView().down('#cboFactory').getValue();
		var nYear			= Ext.util.Format.date( me.getView().down('#serchYear').getValue(), 'Y');
		var nMonth1			= me.getView().down('#cbo_Session1').getValue();
		var nMonth2			= me.getView().down('#cbo_Session2').getValue();
		var UNIT			= me.getView().down('#cboUnit').getValue();
//		var SEARCH_GBN		= me.getView().down('#search_Gbn').getValue();
		
//		if(SEARCH_GBN){
//			SEARCH_GBN = '1';
//		}else {
//			SEARCH_GBN = '0';
//		}
		
		chart.series[0].setTitle(['매입', '매출'])
		
		
		var store = this.getViewModel().getStore('store_02');
		store.load({
			params: {
				FACTORY_CODE : FACTORY_CODE,
				YEAR : nYear,
				MONTH_FR : nMonth1,
				MONTH_TO : nMonth2,
				UNIT : UNIT,
				SEARCH_GBN : '0'
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
					me.onView_chart02();
				}
			}
		});
	},
	onView_chart02: function() {
		var me = this;

		var FACTORY_CODE 	= me.getView().down('#cboFactory').getValue();
		var nYear			= Ext.util.Format.date( me.getView().down('#serchYear').getValue(), 'Y');
		var nMonth1			= me.getView().down('#cbo_Session1').getValue();
		var nMonth2			= me.getView().down('#cbo_Session2').getValue();
		var UNIT			= me.getView().down('#cboUnit').getValue();
		var store 			= this.getViewModel().getStore('chartStore_02');
//		var SEARCH_GBN		= me.getView().down('#search_Gbn').getValue();
//		
//		if(SEARCH_GBN){
//			SEARCH_GBN = '1';
//		}else {
//			SEARCH_GBN = '0';
//		}
		
		store.load({
			params: {
				FACTORY_CODE : FACTORY_CODE,
				YEAR : nYear,
				MONTH_FR : nMonth1,
				MONTH_TO : nMonth2,
				UNIT : UNIT,
				SEARCH_GBN : '0'
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
			}
		});
	},	
	onReg: function() {
		var me = this;

	},
	onNew: function() {
		var me = this;
		

	},
	onDelete: function() {	
		var me = this;
		var isThare = false;

	},
	onAxisLabelRender: function (axis, label, layoutContext) {
		var me = this;
		//axis.config.maximum = 99999999;
		//console.log(axis);		
		return Ext.util.Format.number(label, '0,000');
	},
	onBarTipRender: function (tooltip, record, item) {
		var me = this;

		var fieldIndex = Ext.Array.indexOf(item.series.getYField(), item.field),
			title = item.series.getTitle()[fieldIndex];

		tooltip.setHtml(title + ' ' +
			record.get('IMONTH') + '<br>' +
			Ext.util.Format.number(record.get(item.field), '0,000'));
	},

	
});