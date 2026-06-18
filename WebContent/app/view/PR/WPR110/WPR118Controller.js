/***************************************************************************
 * 프로그램명 : 생산관리 > 기초정보 > 사업부별 보유인원등록
 * 파  일  명 : WPR118Controller
 * 작  성  자 : 고혜미
 * 작  성  일 : 2026.04.13
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 사업부별 보유인원등록 WPR118Controller
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR110.WPR118Controller', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WPR118',

	init: function () {
		this.control(
			{
				'WPR118': {
					boxready: 'onBoxReady'
				},
				'WPR118 #WPR118_VW_Previous': {
					click: 'uLMonthPrevious',
				},
				'WPR118 #WPR118_VW_Next': {
					click: 'uLMonthNext',
				},
				'WPR118 #WPR118_VW_btnApplyPrevMonth': {
					click: 'onApplyPrevMonth'
				},
				'WPR118 grid': {
					edit: 'onGridCellChange'
				}
			}
		);

	},

	onBoxReady: function () {
		var me = this;
		me.getView().down('#WPR118_VW_cboFactory').setValue(gFactoryCode);

		me.onView();
	},

	onView: function () {
		var me = this;

		var store = me.getViewModel().getStore('store_01');

		store.load({
			params: {
				FACTORY_CODE: me.getView().down('#WPR118_VW_cboFactory').getValue(),
				SEARCH_YM: Ext.util.Format.date(me.getView().down('#WPR118_VW_yymm').getValue(), 'Ym')
			},
			callback: function (records, op, success) {
				if (success) {
					var grid = me.getView().down('#grid_01');
					var record = grid.store.getAt(0);
					var iru = record.data['IRU'];
					if (iru == '') {
						me.getView().down('#WPR118_VW_tf_SAVE_YN').setValue('<font  color="red">미저장</font>');
					} else {
						me.getView().down('#WPR118_VW_tf_SAVE_YN').setValue('<font  color="blue">저장완료</font>');
					}
				}
			}
		});

	},

	onReg: function () {
		var me = this;
		var view = me.getView();

		var grid = view.down('#grid_01');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords();
		var removeRecords = store.getRemovedRecords();

		if (modifiedRecords.length === 0 && removeRecords.length === 0) {
			showToast('알림', '저장 할 내용이 없습니다.');
			return;
		}

		Ext.MessageBox.show({
			title: '알림',
			msg: '저장하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.QUESTION,
			buttonText: {
				yes: '예',
				no: '아니요'
			},
			fn: function (btn) {
				if (btn == 'yes') {
					var map = [
						{ outorderFlag: 0, plantCode: '001', workerCnt: 'OWN_CNT_WORKER_CNT', prodCapa: 'OWN_CNT_PROD_CAPA' },
						{ outorderFlag: 0, plantCode: '002', workerCnt: 'OWN_CAB_WORKER_CNT', prodCapa: 'OWN_CAB_PROD_CAPA' },
						{ outorderFlag: 0, plantCode: '003', workerCnt: 'OWN_EVC_WORKER_CNT', prodCapa: 'OWN_EVC_PROD_CAPA' },
						{ outorderFlag: 1, plantCode: '001', workerCnt: 'OUT_CNT_WORKER_CNT', prodCapa: 'OUT_CNT_PROD_CAPA' },
						{ outorderFlag: 1, plantCode: '002', workerCnt: 'OUT_CAB_WORKER_CNT', prodCapa: 'OUT_CAB_PROD_CAPA' },
						{ outorderFlag: 1, plantCode: '003', workerCnt: 'OUT_EVC_WORKER_CNT', prodCapa: 'OUT_EVC_PROD_CAPA' }
					];

					var saveList = [];

					Ext.each(modifiedRecords, function (rec) {
						var data = rec.getData();
						var modiData = rec.getChanges();

						Ext.each(map, function (item) {
							if (modiData.hasOwnProperty(item.workerCnt) || modiData.hasOwnProperty(item.prodCapa)) {
								saveList.push({
									FACTORY_CODE: data.FACTORY_CODE,
									PROD_DATE: data.HD_DATE,
									OUTORDER_FLAG: item.outorderFlag,
									PLANT_CODE: item.plantCode,
									WORKER_CNT: Ext.isEmpty(data[item.workerCnt]) ? null : data[item.workerCnt],
									PROD_CAPA: Ext.isEmpty(data[item.prodCapa]) ? null : data[item.prodCapa]
								});
							}
						});
					});
					Ext.Ajax.request({
						url: Ext.manifest.api_url + '/com/PR/WPR110/jvWPR118_01_IUD',
						params: {
							data: Ext.encode(saveList)
						},
						success: function () {
							Ext.Msg.alert('알림', '저장되었습니다.');
							store.commitChanges();
							me.onView(); // 저장 후 재조회
						},
						failure: function () {
							Ext.Msg.alert('오류', '저장 중 오류가 발생하였습니다.');
						}
					});
				}
			}
		});
	},

	uLMonthPrevious: function () {
		var me = this;
		var strDate;

		var nYymm = me.getView().down('#WPR118_VW_yymm').getValue();

		strDate = nYymm.substr(0, 4) + '-' + nYymm.substr(5, 2) + '-' + '01';
		var nDate = new Date(strDate);
		nDate = Ext.Date.add(nDate, Ext.Date.MONTH, -1);

		var mm = (nDate.getMonth() + 1).toString(); //January is 0!
		var yyyy = nDate.getFullYear().toString();
		mm = mm[1] ? mm : '0' + mm[0];
		me.getView().down('#WPR118_VW_yymm').setValue(yyyy + '-' + mm);

		me.onView();
	},

	uLMonthNext: function () {
		var me = this;
		var strDate;
		var nYymm = me.getView().down('#WPR118_VW_yymm').getValue();

		strDate = nYymm.substr(0, 4) + '-' + nYymm.substr(5, 2) + '-' + '01';
		var nDate = new Date(strDate);
		nDate = Ext.Date.add(nDate, Ext.Date.MONTH, 1);

		var mm = (nDate.getMonth() + 1).toString(); //January is 0!
		var yyyy = nDate.getFullYear().toString();
		mm = mm[1] ? mm : '0' + mm[0];

		me.getView().down('#WPR118_VW_yymm').setValue(yyyy + '-' + mm);

		me.onView();
	},

	onGridCellChange: function (editor, context, eOpts) {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var sel_model = grid.getSelectionModel();
		var record = sel_model.getSelection()[0];
		var worker_cnt;

		if (context.field == 'OWN_CNT_WORKER_CNT') {
			worker_cnt = record.get('OWN_CNT_WORKER_CNT');

			if (Ext.isEmpty(worker_cnt)) {
				record.set('OWN_CNT_PROD_CAPA', null);
			} else {
				record.set('OWN_CNT_PROD_CAPA', parseFloat(worker_cnt) * 8);
			}
		} else if (context.field == 'OWN_CAB_WORKER_CNT') {
			worker_cnt = record.get('OWN_CAB_WORKER_CNT')

			if (Ext.isEmpty(worker_cnt)) {
				record.set('OWN_CAB_PROD_CAPA', null);
			} else {
				record.set('OWN_CAB_PROD_CAPA', parseFloat(worker_cnt) * 8);
			}
		} else if (context.field == 'OWN_EVC_WORKER_CNT') {
			worker_cnt = record.get('OWN_EVC_WORKER_CNT')

			if (Ext.isEmpty(worker_cnt)) {
				record.set('OWN_EVC_PROD_CAPA', null);
			} else {
				record.set('OWN_EVC_PROD_CAPA', parseFloat(worker_cnt) * 8);
			}
		} else if (context.field == 'OUT_CNT_WORKER_CNT') {
			worker_cnt = record.get('OUT_CNT_WORKER_CNT')

			if (Ext.isEmpty(worker_cnt)) {
				record.set('OUT_CNT_PROD_CAPA', null);
			} else {
				record.set('OUT_CNT_PROD_CAPA', parseFloat(worker_cnt) * 8);
			}
		} else if (context.field == 'OUT_CAB_WORKER_CNT') {
			worker_cnt = record.get('OUT_CAB_WORKER_CNT')

			if (Ext.isEmpty(worker_cnt)) {
				record.set('OUT_CAB_PROD_CAPA', null);
			} else {
				record.set('OUT_CAB_PROD_CAPA', parseFloat(worker_cnt) * 8);
			}
		} else if (context.field == 'OUT_EVC_WORKER_CNT') {
			worker_cnt = record.get('OUT_EVC_WORKER_CNT')

			if (Ext.isEmpty(worker_cnt)) {
				record.set('OUT_EVC_PROD_CAPA', null);
			} else {
				record.set('OUT_EVC_PROD_CAPA', parseFloat(worker_cnt) * 8);
			}
		}

	},

	onApplyPrevMonth: function () {
		var me = this;
		var store_02 = me.getViewModel().getStore('store_02');

		Ext.MessageBox.show({
			title: '알림',
			msg: '전월 마지막 CAPA를 일괄적용하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.QUESTION,
			buttonText: {
				yes: '예',
				no: '아니요'
			},
			fn: function (btn) {
				if (btn == 'yes') {
					store_02.load({
						params: {
							FACTORY_CODE: me.getView().down('#WPR118_VW_cboFactory').getValue(),
							SEARCH_YM: Ext.util.Format.date(me.getView().down('#WPR118_VW_yymm').getValue(), 'Ym')

						},
						callback: function (records, op, success) {
							if (success) {
								if (records.length === 0) {
									Ext.Msg.alert('알림', '적용할 데이터가 없습니다.');
									return;
								}

								Ext.Array.each(records, function (record) {
									var OWN_CNT_WORKER_CNT = record.get('OWN_CNT_WORKER_CNT');
									var OWN_CNT_PROD_CAPA = record.get('OWN_CNT_PROD_CAPA');
									var OWN_CAB_WORKER_CNT = record.get('OWN_CAB_WORKER_CNT');
									var OWN_CAB_PROD_CAPA = record.get('OWN_CAB_PROD_CAPA');
									var OWN_EVC_WORKER_CNT = record.get('OWN_EVC_WORKER_CNT');
									var OWN_EVC_PROD_CAPA = record.get('OWN_EVC_PROD_CAPA');

									var OUT_CNT_WORKER_CNT = record.get('OUT_CNT_WORKER_CNT');
									var OUT_CNT_PROD_CAPA = record.get('OUT_CNT_PROD_CAPA');
									var OUT_CAB_WORKER_CNT = record.get('OUT_CAB_WORKER_CNT');
									var OUT_CAB_PROD_CAPA = record.get('OUT_CAB_PROD_CAPA');
									var OUT_EVC_WORKER_CNT = record.get('OUT_EVC_WORKER_CNT');
									var OUT_EVC_PROD_CAPA = record.get('OUT_EVC_PROD_CAPA');

									for (var i = 0; i < me.getViewModel().getStore('store_01').getCount(); i++) {
										var hdGbn = me.getViewModel().getStore('store_01').getAt(i).get('HD_GBN');

										if (hdGbn == '001') {
											me.getViewModel().getStore('store_01').getAt(i).set('OWN_CNT_WORKER_CNT', OWN_CNT_WORKER_CNT);
											me.getViewModel().getStore('store_01').getAt(i).set('OWN_CNT_PROD_CAPA', OWN_CNT_PROD_CAPA);
											me.getViewModel().getStore('store_01').getAt(i).set('OWN_CAB_WORKER_CNT', OWN_CAB_WORKER_CNT);
											me.getViewModel().getStore('store_01').getAt(i).set('OWN_CAB_PROD_CAPA', OWN_CAB_PROD_CAPA);
											me.getViewModel().getStore('store_01').getAt(i).set('OWN_EVC_WORKER_CNT', OWN_EVC_WORKER_CNT);
											me.getViewModel().getStore('store_01').getAt(i).set('OWN_EVC_PROD_CAPA', OWN_EVC_PROD_CAPA);

											me.getViewModel().getStore('store_01').getAt(i).set('OUT_CNT_WORKER_CNT', OUT_CNT_WORKER_CNT);
											me.getViewModel().getStore('store_01').getAt(i).set('OUT_CNT_PROD_CAPA', OUT_CNT_PROD_CAPA);
											me.getViewModel().getStore('store_01').getAt(i).set('OUT_CAB_WORKER_CNT', OUT_CAB_WORKER_CNT);
											me.getViewModel().getStore('store_01').getAt(i).set('OUT_CAB_PROD_CAPA', OUT_CAB_PROD_CAPA);
											me.getViewModel().getStore('store_01').getAt(i).set('OUT_EVC_WORKER_CNT', OUT_EVC_WORKER_CNT);
											me.getViewModel().getStore('store_01').getAt(i).set('OUT_EVC_PROD_CAPA', OUT_EVC_PROD_CAPA);
										}
									}
								});
							}
						}
					});
				}
			}
		});
	}

});