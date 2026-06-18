Ext.define('iPlusERP.controller.SA.WSA200.WSA207_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WSA207_CT',

	init: function() {
		this.control(
			{
				'WSA207_VW': {
					show: this.onView
				},
				'WSA207_VW button': {
					click: this.onBtn_Click
				},
			}
		);
	},

	onView: function () {
		var me = this;

		me.onView_ChartBar();
		me.onView_GridAll();
	},

	onView_ChartBar: function () {
		var me = this;

		var store = me.getViewModel().getStore('chartStore_Bar');
		store.load({
			params: {
				PLAN_YM: Ext.util.Format.date(me.getView().down('#df_PlanYm').getValue(), 'Y'),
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

	onView_GridAll: function () {
		var me = this;

		var grid = me.getView().down('#grid_All');
		var store = me.getViewModel().getStore('gridStore_All');

		store.load({
			params: {
				PLAN_YM: Ext.util.Format.date(me.getView().down('#df_PlanYm').getValue(), 'Y'),
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}

					records[1].set('PLAN_GOAL_PER', records[0].get('SUM_RESULT') > 0 ? Ext.util.Format.number(records[3].get('SUM_RESULT') / records[0].get('SUM_RESULT') * 100, '0,000') + '%' : '');
					records[2].set('PLAN_GOAL_PER', records[1].get('SUM_RESULT') > 0 ? Ext.util.Format.number(records[2].get('SUM_RESULT') / records[1].get('SUM_RESULT') * 100, '0,000') + '%' : '');
					records[3].set('PLAN_GOAL_PER', records[1].get('SUM_RESULT') > 0 ? Ext.util.Format.number(records[3].get('SUM_RESULT') / records[1].get('SUM_RESULT') * 100, '0,000') + '%' : '');

					store.commitChanges();

					me.onSet_Guage(records);					
				}
			}
		});
	},

	onSet_Guage: function (records) {
		var me = this;

		var panel = me.getView().down('#panel_Guage');
		panel.removeAll();

		var sprite1 = new Ext.draw.sprite.Text({
			type: 'text',
			x: 110,
			y: 210,
			text: records[1].get('SUM_RESULT') > 0 ? Ext.util.Format.number(records[2].get('SUM_RESULT') / records[1].get('SUM_RESULT') * 100, '0,000') + '%' : '',
			fontSize: 30,
			fontWeight: 'bold',
			fontFamily: 'Verdana'
		});

		var sprite2 = new Ext.draw.sprite.Text({
			type: 'text',
			x: 110,
			y: 210,
			text: records[1].get('SUM_RESULT') > 0 ? Ext.util.Format.number(records[3].get('SUM_RESULT') / records[1].get('SUM_RESULT') * 100, '0,000') + '%' : '',
			fontSize: 30,
			fontWeight: 'bold',
			fontFamily: 'Verdana'
		});
		
		var sprite3 = new Ext.draw.sprite.Text({
			type: 'text',
			x: 110,
			y: 210,
			text: records[0].get('SUM_RESULT') > 0 ? Ext.util.Format.number(records[3].get('SUM_RESULT') / records[0].get('SUM_RESULT') * 100, '0,000') + '%' : '',
			fontSize: 30,
			fontWeight: 'bold',
			fontFamily: 'Verdana'
		});

		var charts = [];
		charts.push(
			{
				xtype: 'polar',
				flex: 1,
				captions: {
					title: {
						text: '● 사업계획vs매출',
						align: 'left',
						style: {
							fontSize: 15,
							fontWeight: 'bold',
							fontFamily: 'Verdana'
						}
					}
				},
				sprites: [sprite3],
				series: {
					type: 'gauge',
					donut: 70,
					totalAngle: Math.PI,
					minimum: 0,
					maximum: 100,
					sectors: [{
						end: Ext.util.Format.number(records[3].get('SUM_RESULT') / records[0].get('SUM_RESULT') * 100),
						label: Ext.util.Format.number(records[3].get('SUM_RESULT'), '0,000.0'),
						color: '#D63C64'
					}, {
						end: 100,
						color: '#E0E0C9'
					}],
					colors: ['#D63C64', '#E0E0C9']
				},
				resizeHandler: function(size) {
					this.scheduleLayout();
					
					var sprite = this.sprites[0];
					if (sprite) {
						var imageSize = 30; 
						  var insetPadding = this.insetPadding.top;
						var legendHeight = 0;
						if (this.getLegend()) {
							legendHeight = this.getLegend().getHeight();
						}
						sprite.setAttributes({
							x: ((size.width/2 - insetPadding) - imageSize),
							y: (((size.height - legendHeight)/2 - insetPadding) + 35)
						});
					}
				}
			},
			{
				xtype: 'polar',
				flex: 1,
				captions: {
					title: {
						text: '● 실행계획vs수주',
						align: 'left',
						style: {
							fontSize: 15,
							fontWeight: 'bold',
							fontFamily: 'Verdana'
						}
					}
				},
				sprites: [sprite1],
				series: {
					type: 'gauge',
					donut: 70,
					totalAngle: Math.PI,
					minimum: 0,
					maximum: 100,
					sectors: [{
						end: Ext.util.Format.number(records[2].get('SUM_RESULT') / records[1].get('SUM_RESULT') * 100),
						label: Ext.util.Format.number(records[2].get('SUM_RESULT'), '0,000.0'),
						color: '#39a8c9'
					}, {
						end: 100,
						color: '#CFD2D9'
					}],
					colors: ['#39a8c9', '#CFD2D9']
				},
				resizeHandler: function(size) {
					this.scheduleLayout();
					
					var sprite = this.sprites[0];
					if (sprite) {
						var imageSize = 30; 
						  var insetPadding = this.insetPadding.top;
						var legendHeight = 0;
						if (this.getLegend()) {
							legendHeight = this.getLegend().getHeight();
						}
						sprite.setAttributes({
							x: ((size.width/2 - insetPadding) - imageSize),
							y: (((size.height - legendHeight)/2 - insetPadding) + 35)
						});
					}
				}
			},
			{
				xtype: 'polar',
				flex: 1,
				captions: {
					title: {
						text: '● 실행계획vs매출',
						align: 'left',
						style: {
							fontSize: 15,
							fontWeight: 'bold',
							fontFamily: 'Verdana'
						}
					}
				},
				sprites: [sprite2],
				series: {
					type: 'gauge',
					donut: 70,
					totalAngle: Math.PI,
					minimum: 0,
					maximum: 100,
					sectors: [{
						end: Ext.util.Format.number(records[3].get('SUM_RESULT') / records[1].get('SUM_RESULT') * 100),
						label: Ext.util.Format.number(records[3].get('SUM_RESULT'), '0,000.0'),
						fontSize: 25,
						color: '#d63c64'
					}, {
						end: 100,
						color: '#CFD2D9'
					}],
					colors: ['#d63c64', '#CFD2D9']
				},
				resizeHandler: function(size) {
					this.scheduleLayout();
					
					var sprite = this.sprites[0];
					if (sprite) {
						var imageSize = 30; 
						  var insetPadding = this.insetPadding.top;
						var legendHeight = 0;
						if (this.getLegend()) {
							legendHeight = this.getLegend().getHeight();
						}
						sprite.setAttributes({
							x: ((size.width/2 - insetPadding) - imageSize),
							y: (((size.height - legendHeight)/2 - insetPadding) + 35)
						});
					}
				}
			}
		);

		panel.add(charts);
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
				var WORKDT_DATE = me.getView().down('#df_PlanYm').getValue();
				
				if (inr == 'l') {
					WORKDT_DATE.setFullYear(WORKDT_DATE.getFullYear()-1);
				} else if (inr == 'r') {
					WORKDT_DATE.setFullYear(WORKDT_DATE.getFullYear()+1);
				}
				me.getView().down('#df_PlanYm').setValue(WORKDT_DATE);
				me.onView();
				break;
			}
		}
	},

	onAxisLabelRender: function(axis, label, layoutContext) {
		var me = this;
		
		return Ext.util.Format.number(label, '0,000.0');
	},

	onBarTipRender: function(tooltip, record, item) {
		var me = this;
		
        var fieldIndex = Ext.Array.indexOf(item.series.getYField(), item.field),
        title = item.series.getTitle()[fieldIndex];

        tooltip.setHtml(title + ' ' +
                record.get('IMONTH') + '<br>' +
                Ext.util.Format.number(record.get(item.field), '0,000.0'));
	}
});