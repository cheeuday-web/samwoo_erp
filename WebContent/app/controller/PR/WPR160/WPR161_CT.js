Ext.define('iPlusERP.controller.PR.WPR160.WPR161_CT', {
	extend: 'Ext.app.ViewController',

	alias: 'controller.WPR161_CT',

	rSelect: 0,

	init: function () {
		this.control(
			{
				'WPR161_VW': {

				},
				'WPR161_VW combo': {
					render: this.onRender,
					change: this.onChange,
				},
				'WPR161_VW textfield': {
					change: this.onChange
				},
				'WPR161_VW datefield': {
					change: this.onChange
				},
				'WPR161_VW button': {
					click: this.onClick_Btn
				},
				'WPR161_VW #grid_01': {
					select: this.onSelect
				},
			}
		);

		onSetCommonCombo(this, 'storeCombo_Plant', '131'); // 사업장 콤보
		this.onInit();
	},

	onInit: function () {
		var me = this;
		me.getView().down('#cboPlant').setValue(gFactoryCode);
	},

	onSelect: function (grid, record, index, eOpts) {
		var me = this;

		me.rSelect = index;
		me.rRecord = record;
	},

	// 로컬스토리지 저장 시작
	onRender: function (field) {
		var me = this;

		switch (field.itemId) {
			case 'cboPlant': {
				me.onSet_LocalStorage(field);
				break;
			}
		}
	},
	onSet_LocalStorage: function (field) {
		var me = this;

		var LS_PROD_DEPT = window.localStorage.getItem("WSA323_VW");

		if (LS_PROD_DEPT != "" && LS_PROD_DEPT != null) {
			me.getView().down('#cboPlant').setValue(LS_PROD_DEPT);
		}
	},
	// 로컬스토리지 저장 끝
	onViewParam: function (pSearchDate) {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = me.getViewModel().getStore('gridStore_01');

		var cboPlant = me.getView().down('#cboPlant').getValue();
		var searchYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');
		var tf_EquipNM = me.getView().down('#tf_EquipNM').getValue();
		//			console.log( grid.headerCt)
		//pSearchDate = '20230404';
		store.load({
			params: {
				FACTORY_CODE: cboPlant,
				IYEAR: searchYear,
				EQUIP_NM: tf_EquipNM ? tf_EquipNM : '',
				SEARCH_DATE: pSearchDate
			},
			callback: function (records, op, success) {
				if (success) {
					//						console.log(records);
				}
			}
		});
	},
	onView: function () {
		this.onViewParam('');
	},




	onClick_Btn: function (btn) {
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
			case 'btn_Move': {
				me.onMove(btn);
				break;
			}
		}
	},

	onChange: function (field, value) {
		var me = this;


		switch (field.itemId) {
			case 'cboPlant': {
				window.localStorage.setItem("WQC532_VW", value);
				//me.onView();
				break;
			}
			case 'df_year': {
				var grid = me.getView().down('#grid_01');
				var searchYear = me.getView().down('#df_year').getValue();
				grid.headerCt.getHeaderAtIndex(7).setText(searchYear.getFullYear() - 1); //작년
				grid.headerCt.getHeaderAtIndex(8).setText(searchYear.getFullYear()); //지금
				grid.headerCt.getHeaderAtIndex(9).setText(searchYear.getFullYear() + 1); //내년
				break;
			}
			case 'tf_EquipNM': {
				//me.onView();
				break;
			}
		}
	},

	onClearTrigger: function (field) {
		field.setValue('');
	},

	// 검색필드 생산일자 화살표 시작
	onArrowLeft: function (btn) {
		var me = this;
		me.onSet_WorkDT_DATE(btn, 'l');
		me.onView();
	},
	onArrowRight: function (btn) {
		var me = this;

		me.onSet_WorkDT_DATE(btn, 'r');

		me.onView();
	},

	onSet_WorkDT_DATE: function (btn, inr) {
		var me = this;

		switch (btn.itemId) {
			case 'btn_ArrowLeft':
			case 'btn_ArrowRight': {
				var WORKDT_DATE = me.getView().down('#df_year').getValue();

				if (inr == 'l') {
					WORKDT_DATE.setYear(WORKDT_DATE.getFullYear() - 1);
				} else if (inr == 'r') {
					WORKDT_DATE.setYear(WORKDT_DATE.getFullYear() + 1);
				}
				me.getView().down('#df_year').setValue(WORKDT_DATE);
				//me.onView();
				break;
			}
		}
	},
	// 검색필드 생산일자 화살표 끝
	onMove: function (btn) {
		var me = this;

		if (!me.rRecord) {
			Ext.Msg.alert('알림', '관리번호 선택하세요.');
			return;
		}

		var tabPanel = Ext.getCmp('GroupWare');

		var tree = Ext.ComponentQuery.query('Tree')[0];
		var store = tree.getStore();

		var childNode = store.findRecord('viewType', 'WPR152_VW_01');
		if (!childNode) {
			var xtype = onCreateTap('WPR152_VW_01', '자산등록[신규]');
			var code = me.rRecord.get('EQUIP_SYS_CD');

			if (code) {
				tabPanel.getActiveTab().down('#equidField').setValue(code);
				Ext.defer(function () {
					tabPanel.getActiveTab().getController().onView_01(code);
				}, 250);
			} else {
				tabPanel.getActiveTab().down('#equidField').setValue('');
			}
			return;
		}

		var parentNode = store.findRecord('id', childNode.get('MOCODE'));
		var code = me.rRecord.get('EQUIP_SYS_CD');
		parentNode.expand(false, function (aoChildren) {
			tree.getSelectionModel().select(childNode);
			iPlusERP.getApplication().getController('Root').onCallTreeDoublClick(childNode);


			if (code) {
				tabPanel.getActiveTab().down('#equidField').setValue(code);
				Ext.defer(function () {
					tabPanel.getActiveTab().getController().onView_01(code);
				}, 250);
			} else {
				tabPanel.getActiveTab().down('#equidField').setValue('');
			}
		});
	},

	//		onCellMove: function(cell, td, cellIndex, record, tr, rowIndex, e, eOpts ) {
	//			var me = this;
	//			
	//			var dataIndex = cell.getGridColumns()[cellIndex].dataIndex;
	//			if(dataIndex == 'EQUIP_SYS_CD') {
	//				var tabPanel = Ext.getCmp('GroupWare');
	//
	//			      var tree = Ext.ComponentQuery.query('Tree')[0];
	//			      var store = tree.getStore();
	//
	//			      var childNode = store.findRecord('viewType', 'WPR152_VW_01');
	//			      if (!childNode) {
	//			         var xtype = onCreateTap('WPR152_VW_01', '자산등록[신규]');
	//			         var code = record.get('EQUIP_SYS_CD');
	//						
	//						if (code) {
	//							tabPanel.getActiveTab().down('#equidField').setValue(code);
	//							Ext.defer(function() {
	//								tabPanel.getActiveTab().getController().onView_01(code);
	//							}, 250);
	//						} else {
	//							tabPanel.getActiveTab().down('#equidField').setValue('');
	//						}
	//			         return;
	//			      }
	//
	//			      var parentNode = store.findRecord('id', childNode.get('MOCODE'));
	//			      parentNode.expand(false, function(aoChildren) {
	//			         tree.getSelectionModel().select(childNode);            
	//			         iPlusERP.getApplication().getController('Root').onCallTreeDoublClick(childNode);
	//			         var code = record.get('EQUIP_SYS_CD');
	//						
	//						if (code) {
	//							tabPanel.getActiveTab().down('#equidField').setValue(code);
	//							Ext.defer(function() {
	//								tabPanel.getActiveTab().getController().onView_01(code);
	//							}, 250);
	//						} else {
	//							tabPanel.getActiveTab().down('#equidField').setValue('');
	//						}
	//			      });
	//			} else {
	//				return;
	//			}
	//			
	//			
	//		},

	// 엑셀 다운로드
	onExcel: function () {
		var me = this;

		var cboPlant = me.getView().down('#cboPlant').getValue();
		var cboPlantName = me.getView().down('#cboPlant').rawValue;

		if (!cboPlant || cboPlant == '') {
			Ext.Msg.alert('알림', '사업장을 선택하세요.');
			return;
		}

		var excelArray = [];
		var grid_tab01 = me.getView().down('#grid_01');
		var store_tab01 = grid_tab01.getStore();
		grid_tab01.excelTitle = cboPlantName + '검사장비 검교정 점검표';
		excelArray.push(grid_tab01);

		var win;
		if (!win) {
			win = Ext.create('iPlusERP.view.common.window.FrmSY112_Window');
			win.getController().pCtrl = me;
			win.getController().pLocation = '';
			win.getController().pParam1 = excelArray;
			win.getController().pParam2 = '';
			win.getController().onSetExcel();
		}
		win.show();
	},


	onPrint: function (btn) {
		var me = this;
		var grid = me.getView().down('#grid_01')
		var store = grid.getStore();
		var url = reportUrl + 'PR/WPR150/WPR161_01_REPORT.jsp?';
		var cboPlant = me.getView().down('#cboPlant').getValue();
		var searchYear = Ext.util.Format.date(me.getView().down('#df_year').getValue(), 'Y');
		var tf_EquipNM = me.getView().down('#tf_EquipNM').getValue();
		var form = document.getElementById('printForm_WPR161');

		form.action = url;
		form.target = "viewer";
		form.FACTORY_CODE.value = cboPlant;
		form.IYEAR.value = searchYear;
		form.EQUIP_NM.value = tf_EquipNM;
		form.method = "post";
		form.submit();
	}

});