Ext.define('iPlusERP.controller.SA.WSA510.WSA515_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WSA515_CT',

	rViewMode: true,

	init: function () {
		this.control(
			{
				'WSA515_VW': {
					show: this.onView
				},
				'WSA515_VW button': {
					click: this.onBtn_Click
				},
			}
		);
	},

	onView: function () {
		var me = this;

		me.onView_ChartBar_01();
		me.onView_ChartBar_02();

		me.onView_GridAll_01();
		me.onView_GridAll_03();

		me.onView_Note();
	},

	onView_ChartBar_01: function () {
		var me = this;

		var store = me.getViewModel().getStore('chartStore_Bar_01');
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

	onView_ChartBar_02: function () {
		var me = this;

		var store = me.getViewModel().getStore('chartStore_Bar_02');
		store.load({
			params: {
				PLAN_YM: Ext.util.Format.date(me.getView().down('#df_PlanYm').getValue(), 'Ym'),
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

	onView_GridAll_01: function () {
		var me = this;

		var grid = me.getView().down('#grid_All_01');
		var store = me.getViewModel().getStore('gridStore_All_01');

		store.load({
			params: {
				PLAN_YM: Ext.util.Format.date(me.getView().down('#df_PlanYm').getValue(), 'Y'),
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}

					grid.columns[1].setText(Ext.util.Format.date(me.getView().down('#df_PlanYm').getValue(), 'Y') + '년');

					me.onSet_Per(records);					
				}
			}
		});
	},

	onView_GridAll_03: function () {
		var me = this;

		var grid = me.getView().down('#grid_All_03');
		var store = me.getViewModel().getStore('gridStore_All_03');

		store.load({
			params: {
				PLAN_YM: Ext.util.Format.date(me.getView().down('#df_PlanYm').getValue(), 'Ym'),
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}

					me.onSet_Per2(records);					
				}
			}
		});
	},

	onSet_Per: function (records) {
		var me = this;

		var grid = me.getView().down('#grid_All_02');
		var store = me.getViewModel().getStore('gridStore_All_02');

		var record = {
			GUBUN_CODE: '04',
			SUM_RESULT: records[0].get('SUM_RESULT') > 0 ? Ext.util.Format.number(records[1].get('SUM_RESULT') / records[0].get('SUM_RESULT') * 100, '0,000') / 100 : 0,
			MONTH1: records[0].get('MONTH1') > 0 ? Ext.util.Format.number(records[1].get('MONTH1') / records[0].get('MONTH1') * 100, '0,000') / 100 : 0,
			MONTH2: records[0].get('MONTH2') > 0 ? Ext.util.Format.number(records[1].get('MONTH2') / records[0].get('MONTH2') * 100, '0,000') / 100 : 0,
			MONTH3: records[0].get('MONTH3') > 0 ? Ext.util.Format.number(records[1].get('MONTH3') / records[0].get('MONTH3') * 100, '0,000') / 100 : 0,
			MONTH4: records[0].get('MONTH4') > 0 ? Ext.util.Format.number(records[1].get('MONTH4') / records[0].get('MONTH4') * 100, '0,000') / 100 : 0,
			MONTH5: records[0].get('MONTH5') > 0 ? Ext.util.Format.number(records[1].get('MONTH5') / records[0].get('MONTH5') * 100, '0,000') / 100 : 0,
			MONTH6: records[0].get('MONTH6') > 0 ? Ext.util.Format.number(records[1].get('MONTH6') / records[0].get('MONTH6') * 100, '0,000') / 100 : 0,
			MONTH7: records[0].get('MONTH7') > 0 ? Ext.util.Format.number(records[1].get('MONTH7') / records[0].get('MONTH7') * 100, '0,000') / 100 : 0,
			MONTH8: records[0].get('MONTH8') > 0 ? Ext.util.Format.number(records[1].get('MONTH8') / records[0].get('MONTH8') * 100, '0,000') / 100 : 0,
			MONTH9: records[0].get('MONTH9') > 0 ? Ext.util.Format.number(records[1].get('MONTH9') / records[0].get('MONTH9') * 100, '0,000') / 100 : 0,
			MONTH10: records[0].get('MONTH10') > 0 ? Ext.util.Format.number(records[1].get('MONTH10') / records[0].get('MONTH10') * 100, '0,000') / 100 : 0,
			MONTH11: records[0].get('MONTH11') > 0 ? Ext.util.Format.number(records[1].get('MONTH11') / records[0].get('MONTH11') * 100, '0,000') / 100 : 0,
			MONTH12: records[0].get('MONTH12') > 0 ? Ext.util.Format.number(records[1].get('MONTH12') / records[0].get('MONTH12') * 100, '0,000') / 100 : 0,
		}

		store.removeAll();
		store.add(record);

		grid.setStore(store);
	},

	onSet_Per2: function (records) {
		var me = this;

		var grid = me.getView().down('#grid_All_04');
		var store = me.getViewModel().getStore('gridStore_All_04');

		var record = {
			GUBUN_CODE: '04',
			SUM_RESULT: records[0].get('SUM_RESULT') > 0 ? Ext.util.Format.number(records[1].get('SUM_RESULT') / records[0].get('SUM_RESULT') * 100, '0,000') / 100 : 0,
			WEEK1: records[0].get('WEEK1') > 0 ? Ext.util.Format.number(records[1].get('WEEK1') / records[0].get('WEEK1') * 100, '0,000') / 100 : 0,
			WEEK2: records[0].get('WEEK2') > 0 ? Ext.util.Format.number(records[1].get('WEEK2') / records[0].get('WEEK2') * 100, '0,000') / 100 : 0,
			WEEK3: records[0].get('WEEK3') > 0 ? Ext.util.Format.number(records[1].get('WEEK3') / records[0].get('WEEK3') * 100, '0,000') / 100 : 0,
			WEEK4: records[0].get('WEEK4') > 0 ? Ext.util.Format.number(records[1].get('WEEK4') / records[0].get('WEEK4') * 100, '0,000') / 100 : 0,
			WEEK5: records[0].get('WEEK5') > 0 ? Ext.util.Format.number(records[1].get('WEEK5') / records[0].get('WEEK5') * 100, '0,000') / 100 : 0
		}

		store.removeAll();
		store.add(record);

		grid.setStore(store);
	},

	onView_Note: function () {
		var me = this;

		const store = me.getViewModel().getStore('storeFunction_Note_01');
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				PLAN_YM: Ext.util.Format.date(me.getView().down('#df_PlanYm').getValue(), 'Ym'),
				PLANT_CODE: gPlantCode
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						me.getView().down('#panel_Content').setHtml('');
						Ext.defer(function () {
							CKEDITOR.instances.editorWSA515_VW.setData('');
						}, 1000);
						return;
					}
					
					me.getView().down('#panel_Content').setHtml(records[0].get('NOTE_CNT'));
					Ext.defer(function () {
						CKEDITOR.instances.editorWSA515_VW.setData(records[0].get('NOTE_CNT'));
					}, 1000);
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
			x: 150,
			y: 220,
			text: records[0].get('SUM_RESULT') > 0 ? Ext.util.Format.number(records[1].get('SUM_RESULT') / records[0].get('SUM_RESULT') * 100, '0,000') + '%' : '',
			fontSize: 35
		});

		var sprite2 = new Ext.draw.sprite.Text({
			type: 'text',
			x: 150,
			y: 220,
			text: records[0].get('SUM_RESULT') > 0 ? Ext.util.Format.number(records[2].get('SUM_RESULT') / records[0].get('SUM_RESULT') * 100, '0,000') + '%' : '',
			fontSize: 35
		});
		
		var charts = [];
		charts.push(
			{
				xtype: 'polar',
				flex: 1,
				captions: {
					title: {
						text: '계획 vs 수주',
						style: {
							fontWeight: 'bold'
						}
					}
				},
				sprites: [sprite1],
				series: {
					type: 'gauge',
					donut: 50,
					totalAngle: Math.PI,
					minimum: 0,
					maximum: 100,
					sectors: [{
						end: Ext.util.Format.number(records[1].get('SUM_RESULT') / records[0].get('SUM_RESULT') * 100),
						label: Ext.util.Format.number(records[1].get('SUM_RESULT'), '0,000.0'),
						fontSize: 25,
						color: '#00B050'
					}, {
						end: 100,
						color: '#5B9BD5'
					}],
					colors: ['black', '#00B050', '#5B9BD5']
				},
				resizeHandler: function (size) {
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
							x: ((size.width / 2 - insetPadding) - imageSize / 2),
							y: (((size.height - legendHeight) / 2 - insetPadding) + 60)
						});
					}
				}
			},
			{
				xtype: 'polar',
				flex: 1,
				captions: {
					title: {
						text: '계획 vs 매출',
						style: {
							fontWeight: 'bold'
						}
					}
				},
				sprites: [sprite2],
				series: {
					type: 'gauge',
					donut: 50,
					totalAngle: Math.PI,
					minimum: 0,
					maximum: 100,
					sectors: [{
						end: Ext.util.Format.number(records[2].get('SUM_RESULT') / records[0].get('SUM_RESULT') * 100),
						label: Ext.util.Format.number(records[2].get('SUM_RESULT'), '0,000.0'),
						fontSize: 25,
						color: '#7030A0'
					}, {
						end: 100,
						color: '#5B9BD5'
					}],
					colors: ['black', '#7030A0', '#5B9BD5']
				},
				resizeHandler: function (size) {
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
							x: ((size.width / 2 - insetPadding) - imageSize / 2),
							y: (((size.height - legendHeight) / 2 - insetPadding) + 60)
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
	onArrowLeft: function (btn) {
		var me = this;
		
		me.onSet_WorkDT_DATE(btn, 'l');
	},

	onArrowRight: function (btn) {
		var me = this;
		
		me.onSet_WorkDT_DATE(btn, 'r');
	},

	onSet_WorkDT_DATE: function (btn, inr) {
		var me = this;
		
		switch (btn.itemId) {
			case 'btn_ArrowLeft':
			case 'btn_ArrowRight': {
				var WORKDT_DATE = me.getView().down('#df_PlanYm').getValue();
				
				if (inr == 'l') {
					WORKDT_DATE.setMonth(WORKDT_DATE.getMonth() - 1);
				} else if (inr == 'r') {
					WORKDT_DATE.setMonth(WORKDT_DATE.getMonth() + 1);
				}
				me.getView().down('#df_PlanYm').setValue(WORKDT_DATE);
				me.onView();
				break;
			}
		}
	},

	onAxisLabelRender: function (axis, label, layoutContext) {
		var me = this;
		
		return Ext.util.Format.number(label, '0,000.0');
	},

	onBarTipRender: function (tooltip, record, item) {
		var me = this;
		
		var fieldIndex = Ext.Array.indexOf(item.series.getYField(), item.field),
			title = item.series.getTitle()[fieldIndex];

		tooltip.setHtml(title + ' ' +
			record.get('IMONTH') + '<br>' +
			Ext.util.Format.number(record.get(item.field), '0,000.0'));
	},
	
	onBarTipRender2: function (tooltip, record, item) {
		var me = this;
		
		var fieldIndex = Ext.Array.indexOf(item.series.getYField(), item.field),
			title = item.series.getTitle()[fieldIndex];

		tooltip.setHtml(title + ' ' +
			record.get('IWEEK') + '<br>' +
			Ext.util.Format.number(record.get(item.field), '0,000.0'));
	},

	onToggle_Mode: function(container, button, pressed) {
		var me = this;

		// me.rViewMode = btn.pressed;

		if (button.getText() == '에디터모드') {
			// btn.setText('뷰모드전환');
			me.getView().down('#panel_Content').setHidden(true);
			me.getView().down('#panel_Content2').setHidden(false);
		} else {
			// btn.setText('에디터모드전환');
			me.getView().down('#panel_Content').setHidden(false);
			me.getView().down('#panel_Content2').setHidden(true);
		}
	},
	
	onReg: function () {
		var me = this;

		if (CKEDITOR.instances.editorWSA515_VW.getData() == '') {
			Ext.Msg.alert('알림', '내용을 입력하세요.');
			return;
		}

		const record = {
			FACTORY_CODE: gFactoryCode,
			PLAN_YM: Ext.util.Format.date(me.getView().down('#df_PlanYm').getValue(), 'Ym'),
			PLANT_CODE: gPlantCode,
			NOTE_CNT: CKEDITOR.instances.editorWSA515_VW.getData(),
			OPMAN_CODE: gUserId,
			IUD: 'IU'
		}

		Ext.Ajax.request({
			url: ipAddr + '/com/SA/WSA510/jvWSA515_05_IUD',
			method: 'POST',
			params: { 
				data: Ext.util.JSON.encode(record)
			},
			success: function (response) {
				showToast('알림', '저장하였습니다.');
				me.onView();
				me.getView().down('#btn_Mode_01').click();
			},
			failure : function(){
				Ext.Msg.alert('알림', '판매노트를 저장하는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
			}
		});
	}
});