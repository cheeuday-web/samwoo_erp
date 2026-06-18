/***************************************************************************
 * 프로그램명 : 생산/개발관리 > RFID 관리 > 파렛트 재고현황
 * 파  일  명 : WPR603Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.06.27
 * 테  이  블 : TMA810	
 * 참조 테이블: TCO101
 * 
 * 설      명 : 파렛트 재고현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.PR.WPR600.WPR603Controller', {
	extend: 'Ext.app.ViewController',
	alias: 'controller.WPR603',

	rSelectRecord: false,
	rIoCustomerRecord: false,

	init: function () {
		this.control(
			{
				'WPR603': {
					boxready: 'onBoxReady'
				},
				'WPR603 #gridWPR603_01': {
					//select: 'onSelect'
					cellclick: 'onCellClick_CNT'
				},
				'WPR603 #gridWPR603_02': {
					//select: 'onSelect'
					cellclick: 'onCellClick_CNT2'
				}
			}
		);

	},

	onBoxReady: function () {
		var me = this;
	},

	onSelect: function (grid, record, index, eOpts) {
		var me = this;

		me.rSelectRecord = record;
	},

	// 파렛트 유형별tab에서 "사외" 셀 클릭시
	onCellClick_CNT: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;
		me.rSelectRecord = record;

		const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
		var tabPanel = me.getView().down('#tab');
		var tabIoCustomer = me.getView().down('#gridWPR603_02'); // 출고처별 tab

		if (dataIndex == 'CNT') {
			// 출고처별 tab으로 이동
			tabPanel.setActiveTab(tabIoCustomer);
			me.onCellClickIoCustomer();
		}
	},

	// 출고처별 "사외" 셀 클릭시
	onCellClickIoCustomer: function () {
		var me = this;
		var grid = me.getView().down('#gridWPR603_02')
		var store = me.getViewModel().getStore('storeWPR603_02');

		store.load({
			params: {
				PLANT_CODE: me.rSelectRecord ? me.rSelectRecord.get('PLANT_CODE') : '999',                     // 파렛트유형
				FROMDATE: Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd'),  // 기준일
				IO_CUSTOMER: me.getView().down('#tf_CUSTOMER_NAME').getCodeValue(),                            // 출고처 (code 저장)                               
				PALLET_TYPE: me.rSelectRecord ? me.rSelectRecord.get('PALLET_TYPE') : ''                       // 파렛트유형
			},

			callback: function (records, operation, success) {
				if (success) {

				}
			}
		});

	},

	// 출고처별tab에서 "재고량 or 수량" 클릭시 => 도움창 이동
	onCellClick_CNT2: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;

		me.rIoCustomerRecord = record; // 출고처별 레코드

		const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

		let GUBUN = ''
		if (dataIndex == 'IO_CNT0') {         // 1개월 미만
			GUBUN = '01'
		} else if (dataIndex == 'IO_CNT1') {  // 1개월 이상
			GUBUN = '02'
		} else if (dataIndex == 'IO_CNT2') {  // 2개월 이상
			GUBUN = '03'
		} else if (dataIndex == 'IO_CNT3') {  // 3개월 이상
			GUBUN = '04';
		} else {                              // 재고량 합계
			GUBUN = '00';
		}

		// 도움창 => 파렛트 상태 변경하는 기능
		me.onReg_PalletStatus(GUBUN);
	},


	// 도움창 => 파렛트 상태 수정, 일괄 상태 변경 가능
	onReg_PalletStatus: function (GUBUN) {
		var me = this;

		GUBUN = GUBUN
		const win = Ext.create('Ext.window.Window', {
			title: replaceLocale('파렛트 조회'),
			width: '30%',
			maxHeight: 500,
			layout: {
				type: 'vbox',
				align: 'stretch'
			},
			bodyPadding: 5,
			items: [
				{
					xtype: 'grid',
					itemId: 'gridWPR603_Win_02',
					flex: 1,
					selModel: 'cellmodel',
					columnLines: true,
					viewConfig: {
						enableTextSelection: true,
						emptyText: '<center>' + replaceLocale('데이터가 없습니다.') + '</center>',
						overItemCls: 'row-over-color-none'
					},
					plugins: [
						{
							ptype: 'cellediting',
							clicksToEdit: 1
						},
						{
							ptype: 'gridexporter'
						}
					],
					store: Ext.create('Ext.data.Store', {
						autoLoad: true,
						fields: [
							{ name: 'CHECK', type: 'bool' },           // 선택
							{ name: 'IO_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' }, // 출고일
							{ name: 'PLANT_CODE', type: 'string' },   // 사업장
							{ name: 'STATUS_GBN', type: 'string' },   // 파렛트 상태
							{ name: 'STATUS_CHANGE_DATE', type: 'date', dateReadFormat: 'Ymd', dateWriteFormat: 'Ymd' }, // 파렛트 상태 변경일
						],
						proxy: {
							type: 'ajax',
							url: Ext.manifest.api_url + '/com/PR/WPR600/jvWPR603_Window_02_LIST',
							extraParams: {
								PLANT_CODE: me.rIoCustomerRecord ? me.rIoCustomerRecord.get('PLANT_CODE') : '',                // 파렛트유형
								FROMDATE: Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd'),  // 기준일
								IO_CUSTOMER: me.rIoCustomerRecord ? me.rIoCustomerRecord.get('IO_CUSTOMER_CODE') : '',         // 거래처
								GUBUN: me.rIoCustomerRecord ? GUBUN : '',													   // 조회버튼 클릭시 PALLET_TYPE은 필요없음  
								PALLET_TYPE: me.rIoCustomerRecord ? me.rIoCustomerRecord.get('PALLET_TYPE') : ''
							},
							reader: {
								type: 'json',
								rootProperty: 'data'
							}
						}
					}),
					tbar: [
						'->',
						{
							xtype: 'button',
							text: replaceLocale('일괄변경'), // 조회
							ui: 'btnCls_other2',
							listeners: {
								click: function (btn) {
									let grid = btn.up('grid');
									let store = grid.getStore();
									var isThere = false;

									store.each(function (record) {
										if (record.get('CHECK')) {
											isThere = true;
										}
									})

									if (!isThere) {
										Ext.Msg.alert('알림', '파렛트를 선택해주세요')
										return;
									}

									me.onReg_PalletStatusAll(btn)
								}
							}
						}
					],
					columns: [
						{
							xtype: 'rownumberer'
						},
						{
							xtype: 'checkcolumn',
							text: replaceLocale('선택'),
							dataIndex: 'CHECK',
							headerCheckbox: true
						},
						{
							text: replaceLocale('파렛트번호'),
							dataIndex: 'PALLET_CODE',
							align: 'center',
							width: 110,
							editor: null,
							renderer: function (value, meta, record) {
								meta.tdCls = 'fontImpotantCls';
								return value;
							}
						},
						{
							text: replaceLocale('파렛트상태'),
							dataIndex: 'STATUS_GBN',
							cls: 'editColumnCls',
							editor: {
								xtype: 'combo',
								queryMode: 'local',
								displayField: 'CODE_NAME',
								valueField: 'CODE_ID',
								store: me.getViewModel().getStore('cboStore_statusGbn')
							},
							align: 'center',
							renderer: function (value, meta, record, rowIndex) {  // 파렛트상태 (CODE_NAME으로 반환)
								const store = me.getViewModel().getStore('cboStore_statusGbn');
								if (value) {
									var findRecord = store.findRecord('CODE_ID2', value);
									if (findRecord) {
										return findRecord.get('CODE_NAME_FULL');
									}
								}
							}
						},
						{
							xtype: 'datecolumn',
							text: replaceLocale('파렛트상태 변경일'),
							dataIndex: 'STATUS_CHANGE_DATE',
							align: 'center',
							cls: 'editColumnCls',
							width: 150,
							editor: {
								xtype: 'datefield',
							},
						}
					]
				}
			],
			bbar: {
				ui: 'footer',
				items: [
					'->',
					{
						xtype: 'button',
						text: replaceLocale('저장'),
						ui: 'default-small',
						listeners: {
							click: function (btn) {
								var grid = win.down('#gridWPR603_Win_02');
								var store = grid.getStore();

								var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
								var removedRecords = store.getRemovedRecords();   //삭제여부 확인    
								if (modifiedRecords.length == 0 && removedRecords.length == 0) {
									Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_CHECK_STORE));
									return;
								}

								win.getEl().mask(replaceLocale('데이터 처리중..'));

								var items = [];
								for (var i = 0; i < store.getCount(); i++) {
									var record = store.getAt(i);

									if (record.dirty) {
										record.set('FACTORY_CODE', gFactoryCode);
										record.set('STATUS_CHANGE_DATE2', Ext.util.Format.date(record.get('STATUS_CHANGE_DATE'), 'Ymd'));
										record.set('IUD', 'U');
										items.push(record.data);
									}
								}

								Ext.Ajax.request({
									url: Ext.manifest.api_url + '/com/PR/WPR600/jvWPR603_Window_02_U',
									method: 'POST',
									params: {
										items: Ext.util.JSON.encode(items)
									},
									success: function (response) {
										win.getEl().unmask();

										var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
										if (obj && obj.success == 'false') {
											win.getEl().unmask();
											Ext.MessageBox.show({
												title: TITLE_ERROR,
												msg: obj.message,
												icon: Ext.MessageBox.ERROR,
												buttons: Ext.Msg.OK
											});
											return;
										}
										// win창 재조회
										store.reload();
									},
									failure: function () {
										win.getEl().unmask();
									}
								});


							}
						}
					},
					{
						xtype: 'button',
						text: replaceLocale('닫기'),
						ui: 'btnCls_other5',
						listeners: {
							click: function (btn) {
								btn.up('window').close();
							}
						}
					}
				]
			}
		});
		win.on('close', function () {
			// 출고처별 "사외" 셀 클릭시
			me.onCellClickIoCustomer();
			//  파렛트유형별 조회 (조회버튼 클릭시)
			me.onViewPalletType();
		});
		win.show();
	},

	// 파렛트 상태 일괄 입력
	onReg_PalletStatusAll: function (btn) {
		var me = this;

		var win = Ext.create('Ext.window.Window', {
			title: replaceLocale('파렛트 상태 일괄 입력'),
			maxHeight: 300,
			layout: {
				type: 'vbox',
				align: 'stretch'
			},
			bodyPadding: 5,
			items: [
				{
					xtype: 'fieldcontainer',
					layout: 'hbox',
					items: [
						{
							xtype: 'combo',
							itemId: 'cboPalletStatus',
							fieldLabel: replaceLocale('파렛트상태'),
							queryMode: 'local',
							displayField: 'CODE_NAME',
							valueField: 'CODE_ID',
							store: me.getViewModel().getStore('cboStore_statusGbn')
						}
					]
				}
			],
			bbar: {
				ui: 'footer',
				items: [
					'->',
					{
						xtype: 'button',
						text: replaceLocale('적용'),
						listeners: {
							click: function (button) {
								var grid = btn.up('#gridWPR603_Win_02');
								var store = grid.getStore();

								var fieldPalletStatus = win.down('#cboPalletStatus').getValue();
								if (!fieldPalletStatus) {
									Ext.Msg.alert('알림', '파렛트 상태를 선택해주세요');
									return;
								}

								Ext.MessageBox.show({
									title: replaceLocale(TITLE_INFO),
									msg: replaceLocale('파렛트 상태를 변경하시겠습니까?'),
									buttons: Ext.Msg.YESNO,
									icon: Ext.MessageBox.INFO,
									fn: function (btn) {
										if (btn == 'yes') {

											for (var i = 0; i < store.getCount(); i++) {
												var record = store.getAt(i);
												var check = record.get('CHECK')

												if (check) {
													record.set('STATUS_GBN', fieldPalletStatus);
												}
											}
											win.close();
										}
									}
								});
							}
						}
					},
					{
						xtype: 'button',
						itemId: 'onClose',
						text: replaceLocale('닫기'),
						ui: 'btnCls_other5',
						listeners: {
							click: function (btn) {
								btn.up('window').close();
							}
						}
					}
				]
			}
		});

		win.show();
	},


	// 조회 기능
	onView: function () {
		var me = this;
		me.rSelectRecord = false;

		//  파렛트유형별 조회 (조회 버튼 클릭시)
		me.onViewPalletType();
		// 출고처별 조회 (조회 버튼 클릭시)
		me.onViewIoCustomer();
	},

	// 파렛트유형별 조회 (조회버튼 클릭시)
	onViewPalletType: function () {
		var me = this;
		var grid = me.getView().down('#gridWPR603_01')
		var store = me.getViewModel().getStore('storeWPR603_01');

		store.load({
			params: {
				PLANT_CODE: me.getView().down('#tf_PLANT_CODE').getValue(),                                   // 파렛트유형
				FROMDATE: Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd'),  // 기준일   
			},

			callback: function (records, operation, success) {
				if (success) {
					if (records.length == 0) {
						me.rSelectRecord = false;
					}

				}
			}
		});

	},

	// 출고처별 조회 (조회버튼 클릭시)
	onViewIoCustomer: function () {
		var me = this;

		var grid = me.getView().down('#gridWPR603_02')
		var store = me.getViewModel().getStore('storeWPR603_02');

		store.load({
			params: {
				PLANT_CODE: me.getView().down('#tf_PLANT_CODE').getValue(),                                    // 파렛트유형
				FROMDATE: Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd'),  // 기준일
				IO_CUSTOMER: me.getView().down('#tf_CUSTOMER_NAME').getCodeValue(),                             // 출고처 (code 저장)
				PALLET_TYPE: me.rSelectRecord ? me.rSelectRecord.get('PALLET_TYPE') : '',
			},

			callback: function (records, operation, success) {
				if (success) {
					if (records.length == 0) {
						me.rSelectRecord = false;
					}

				}
			}
		});

	},

	// 등록일 관련
	onKeyUp_Search: function (field, event) {
		if (event.getKey() == event.ENTER) {
			this.onView();
		}
	},

	// 상세조건 => 입출처 keyup
	onKeyUpCustomer: function (field, event) {
		var me = this;

		if (event.getKey() == event.ENTER) {
			me.onSearchCustomer(field);
		}
	},

	// 상세조건 => 입출처 win(1)
	onSearchCustomer: function (field) {
		var me = this;

		const win = Ext.create('iPlusERP.view.common.window.AddCustomer');
		win.getController().pCtrl = me;
		win.getController().pLocation = field;
		win.getController().onSetSearchName(field.getValue());
		win.show();
	},
	// 상세조건 => 입출처 win(2)
	onSetSingleCustomer: function (field, pRecord) {
		var me = this;

		field.setValue(pRecord.get('CUSTOMER_NAME'));
		field.setCodeValue(pRecord.get('CUSTOMER_CODE'));
	},

	// 사업장 (CODE_NAME으로 반환)
	onRenderer_PLANT_CODE: function (value, meta, record) {
		var me = this;

		const store = this.getViewModel().getStore('cboStore_SearchPlantCode');
		if (value) {
			var findRecord = store.findRecord('CODE_ID2', value);
			if (findRecord) {
				return findRecord.get('CODE_NAME_FULL');
			}
		}
	},

	// 사업장 (CODE_NAME으로 반환)
	onRenderer_PALLET_TYPE: function (value, meta, record) {
		var me = this;

		const store = this.getViewModel().getStore('rendererPalletType');
		if (value) {
			var findRecord = store.findRecord('CODE_ID2', value);
			if (findRecord) {
				return findRecord.get('CODE_NAME_FULL');
			}
		}
	},

});