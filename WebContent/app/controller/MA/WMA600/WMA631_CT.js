Ext.define('iPlusERP.controller.MA.WMA600.WMA631_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WMA631_CT',
    
    rFromYearMonth: false,
    
	init: function() {
		this.control(
			{
				'WMA631_VW': {
					show: this.onShow
				},
				'WMA631_VW combo': {
					change: this.onChange
				},
				'WMA631_VW button': {
					click: this.onBtnClick
				}
			}
		);
		
//		onSetCommonCombo(this, 'cboStore_Factory', '131'); // 사업장 콤보
	},
	
	onShow: function() {
		var me = this;
		
//		me.getView().down('#cboFactory').setValue(gFactoryCode);
		me.onSetCombo_01();
	},
	
	/*-------------------------------------------------------------------------
	 * 이벤트명 : onSetCombo_01()
	 * 내용설명 : 
	 *-------------------------------------------------------------------------*/	
	onSetCombo_01: function() {
		var me = this;
		var store = this.getViewModel().getStore('cboStore_Factory');
		store.load({
			params: {
				SYS_ID: window.localStorage.getItem('sysId'),
				LANG_CD: window.localStorage.getItem('lang'),
				CODE_ID1: '131'
			},
			callback: function(records, operation, success) {
				if (success) {
					me.getView().down('#cboFactory').setStore(store);
					me.getView().down('#cboFactory').setValue(store.getAt(0));

				}
			}
		});
	},
	
	onView: function() {
		var me = this,
			from_date = Ext.util.Format.date(me.getView().down('#df_YearMonth_From').getValue(), 'Y'),
			to_date = Ext.util.Format.date(me.getView().down('#df_YearMonth_To').getValue(), 'Y');
		
		if (from_date != to_date) {
			Ext.Msg.alert('알림', '동일년도 내에서 조회하실 수 있습니다.');
			return;
		}
		me.onGetData();
	},
	
	onGetData: function() {
		var me = this,
			store = this.getViewModel().getStore('getData'),
			factory_code = me.getView().down('#cboFactory').getValue(),
			warehouse_type = me.getView().down('#cboWareHouseType').getValue(),
			warehouse_type_name = me.getView().down('#cboWareHouseType').rawValue,
			year_month_to = Ext.util.Format.date(me.getView().down('#df_YearMonth_To').getValue(), 'Ym'),
			comment, dt, to_date, from_date, now_date;
		
		store.load({
			params: {
				FACTORY_CODE: factory_code,
				WAREHOUSE_TYPE: warehouse_type,
				YEAR_MONTH_TO: year_month_to,
				OPMAN_CODE: gUserId
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length > 0) {
						me.getView().down('#df_FinalYearMonth').setValue(records[0].data['YEAR_MONTH']);
						
						if (!me.rFromYearMonth) {
							me.rFromYearMonth = Ext.Date.add(records[0].data['YEAR_MONTH'], Ext.Date.MONTH, 1);
							me.getView().down('#df_YearMonth_From').setValue(me.rFromYearMonth);
							
							to_date = Ext.util.Format.date(me.getView().down('#df_YearMonth_To').getValue(), 'Ym');
							from_date = Ext.util.Format.date(me.getView().down('#df_YearMonth_From').getValue(), 'Ym');
							now_date = Ext.util.Format.date(getServerDateSync(), 'Ym');
							
							if (parseInt(now_date) < parseInt(from_date)) {
								me.getView().down('#df_YearMonth_To').setValue(me.getView().down('#df_YearMonth_From').getValue());
							}
						}
						
						dt = Ext.util.Format.date(records[0].data['YEAR_MONTH'], 'Y-m');
						comment = '<span style="font-weight:bold;">' + warehouse_type_name + '</span>의 최종 수불 마감월은 <span style="font-weight:bold;">' +  dt.split('-')[0] + '년 ' + dt.split('-')[1] + '월</span> 입니다.';
						me.getView().down('#display_FinalYearMonth').setValue(comment);
					} else {
						me.getView().down('#df_FinalYearMonth').setValue('');
						
						comment = '<span style="font-weight:bold;">' + warehouse_type_name + '</span>의 최종 수불 마감 이력이 없습니다.';
						me.getView().down('#display_FinalYearMonth').setValue(comment);
					}
				}
			}
		});
	},
	
	onSupplyClose: function() {
		var me = this,
			final_year_month = Ext.util.Format.date(me.getView().down('#df_FinalYearMonth').getValue(), 'Ym'),
			from_year_month = Ext.util.Format.date(me.getView().down('#df_YearMonth_From').getValue(), 'Ym'),
			to_year_month = Ext.util.Format.date(me.getView().down('#df_YearMonth_To').getValue(), 'Ym'),
			custom_msg = '수불 월마감을 진행하시겠습니까?';
		
		if (final_year_month >= from_year_month && final_year_month <= to_year_month) {
			custom_msg = '마감처리된 기간이 포함되어 있습니다.<br>수불 월마감을 진행하시겠습니까?';
		}
		
		Ext.MessageBox.show({
			title: '알림',
			msg: custom_msg,
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING, 
			buttonText:{ 
				yes: '예(Y)', 
				no: '아니요(N)' 
			},
			fn: function(btn){
				if (btn == 'yes') {
					me.doSupply();
				} else if (btn == 'no') {
					return;
				}
			}
		});
	},
	
	doSupply: function() {
		var me = this,
			factory_code = me.getView().down('#cboFactory').getValue(),
			warehouse_type = me.getView().down('#cboWareHouseType').getValue(),
			year_month_from = Ext.util.Format.date(me.getView().down('#df_YearMonth_From').getValue(), 'Ym'),
			year_month_to = Ext.util.Format.date(me.getView().down('#df_YearMonth_To').getValue(), 'Ym'),
			start_time, final_time, now_time, log,
			record = {
				FACTORY_CODE: factory_code,
				WAREHOUSE_TYPE: warehouse_type,
				YEAR_MONTH_FROM: year_month_from,
				YEAR_MONTH_TO: year_month_to,
				TARGET_DATE: '',
				OPMAN_CODE: gUserId
			};
		
		start_time = Ext.util.Format.date(getServerDateSync(), 'Y-m-d H:i:s');
		me.getView().down('#LOG_FIELD').setValue('<span style="font-weight:bold;">수불 마감을 시작합니다. ' + start_time + '</span>');
		
		for (i = year_month_from; i <= year_month_to; i++) {
			record['TARGET_DATE'] = i;
			
			now_time = Ext.util.Format.date(getServerDateSync(), 'Y-m-d H:i:s');
			log = me.getView().down('#LOG_FIELD').getValue();
			me.getView().down('#LOG_FIELD').setValue(log + '<br><br><span style="font-weight:bold;">' + String(i).substring(4, 6) + '월 수불마감 시작 (' + now_time + ')');
			
			Ext.Ajax.request({
				url: Ext.manifest.api_url + '/com/MA/WMA600/jvWMA631_01_IUD',
				method: 'POST',
				async: false,
				params: {
					data: Ext.util.JSON.encode(record)
				},
				success: function(response) {
					now_time = Ext.util.Format.date(getServerDateSync(), 'Y-m-d H:i:s');
					log = me.getView().down('#LOG_FIELD').getValue();
					me.getView().down('#LOG_FIELD').setValue(log + '<br><span style="font-weight:bold;">' + String(i).substring(4, 6) + '월 수불마감 완료 (' + now_time + ')');
				},
				failure: function() {
					Ext.Msg.alert('알림', '수불마감 중에 문제가 발생하였습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
					return;
				}
			});
		}
		
		final_time = Ext.util.Format.date(getServerDateSync(), 'Y-m-d H:i:s');
		log = me.getView().down('#LOG_FIELD').getValue();
		me.getView().down('#LOG_FIELD').setValue(log + '<br><br><span style="font-weight:bold;">수불 마감을 완료하였습니다. ' + final_time + '</span>');
		me.onView();
	},
	
	onBtnClick: function(btn) {
		var me = this;
		
		switch (btn.itemId) {
			case 'btn_ArrowLeft_From': {
				me.onArrowLeft_From(btn);
				break;
			}
			case 'btn_ArrowLeft_To': {
				me.onArrowLeft_To(btn);
				break;
			}
			case 'btn_ArrowRight_From': {
				me.onArrowRight_From(btn);
				break;
			}
			case 'btn_ArrowRight_To': {
				me.onArrowRight_To(btn);
				break;
			}
			case 'btn_Supply_Close': {
				me.onSupplyClose();
				break;
			}
		}
	},
	
	onArrowLeft_From: function(btn) {
		var me = this,
			max_year_month = me.getView().down('#df_FinalYearMonth').getValue(),
			year_month = me.getView().down('#df_YearMonth_From').getValue(),
			new_year_month;
		
		// 최종마감월 정보가 없으면 마감년월 To 정보를 가져온다.
		if (!max_year_month) {
			max_year_month = me.getView().down('#df_YearMonth_To').getValue();
		}
		
		new_year_month = Ext.Date.add(year_month, Ext.Date.MONTH, -1);
		max_year_month = Ext.Date.add(max_year_month, Ext.Date.MONTH, 1);
		
		// 제한된 날짜보다 이후를 선택하면 Max 값으로 고정세팅
		me.rFromYearMonth = (new_year_month.getTime() > max_year_month.getTime()) ? max_year_month : new_year_month;
		me.getView().down('#df_YearMonth_From').setValue(me.rFromYearMonth);
	},
	
	onArrowRight_From: function(btn) {
		var me = this,
			max_year_month = me.getView().down('#df_FinalYearMonth').getValue(),
			to_year_month = me.getView().down('#df_YearMonth_To').getValue(),
			year_month = me.getView().down('#df_YearMonth_From').getValue(),
			new_year_month;
		
		// 최종마감월 정보가 없으면 마감년월 To 정보를 가져온다.
		if (!max_year_month) {
			max_year_month = me.getView().down('#df_YearMonth_To').getValue();
		}
		
		new_year_month = Ext.Date.add(year_month, Ext.Date.MONTH, 1);
		max_year_month = Ext.Date.add(max_year_month, Ext.Date.MONTH, 1);
		
		// 제한된 날짜보다 이후를 선택하면 Max 값으로 고정세팅
		me.rFromYearMonth = (new_year_month.getTime() > max_year_month.getTime()) ? max_year_month : new_year_month;
		
		if (me.rFromYearMonth.getTime() > to_year_month.getTime()) {
			me.rFromYearMonth = to_year_month;
		}
		
		me.getView().down('#df_YearMonth_From').setValue(me.rFromYearMonth);
	},
	
	onArrowLeft_To: function(btn) {
		var me = this,
			from_year_month = me.getView().down('#df_YearMonth_From').getValue(),
			year_month = me.getView().down('#df_YearMonth_To').getValue(),
			new_year_month;
		
		new_year_month = Ext.Date.add(year_month, Ext.Date.MONTH, -1);
		
		if (new_year_month.getTime() < from_year_month.getTime()) {
			me.rFromYearMonth = new_year_month;
			me.getView().down('#df_YearMonth_From').setValue(me.rFromYearMonth);
		}
		me.getView().down('#df_YearMonth_To').setValue(new_year_month);
	},
	
	onArrowRight_To: function(btn) {
		var me = this,
			year_month = me.getView().down('#df_YearMonth_To').getValue(),
			new_year_month;
		
		new_year_month = Ext.Date.add(year_month, Ext.Date.MONTH, 1);
		me.getView().down('#df_YearMonth_To').setValue(new_year_month);
	},
	
	onChange: function(field) {
		var me = this;
		
		switch (field.itemId) {
			case 'cboFactory':
			case 'cboWareHouseType':
			{
				me.onView();
				break;
			}
		}
	}
});