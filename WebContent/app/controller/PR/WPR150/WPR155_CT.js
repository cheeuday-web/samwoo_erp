/***************************************************************************
 * 프로그램명 : 생산관리>자산관리>실사이력 
 * 파  일  명 : WPR155_CT.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.02.21
 * 수정이력 
 *    1. 0000.00.00
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 실사이력 조회 controller
 ***************************************************************************/

/*=========================================================================
 * 주요 이벤트 
 *-------------------------------------------------------------------------
 *	1) onView()
 *		- 조회버튼 클릭
 *	2) onReg()
 *		- 입력 또는 수정된 작업실 데이터 저장
 *=========================================================================*/

Ext.define('iPlusERP.controller.PR.WPR150.WPR155_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WPR155_CT',
    
    rSelect: 0,
	searchIndex: 0,
    searchStr: '',
	init: function() {
		this.control(
			{
				'WPR155_VW': {
					beforeclose: this.onBeforeClose
				},
				'WPR155_VW textfield': {
					keypress: this.onKeyPress,
					change: this.onChange
				},
				'WPR155_VW combo': {
					render: this.onRender,
					change: this.onChange,
				},
				'WPR155_VW button': {
					click: this.onBtnClick
				},
				'WPR155_VW #grid_01': {
					itemdblclick: this.onGriddbClick,
				},
			}
		);
		
		onSetCommonCombo(this, 'storeCombo_Plant', '301'); // 사업장 콤보
		onSetCommonCombo(this, 'storeCombo_EquipKind2', '917'); // 설비구분 콤보
		onSetCommonCombo(this, 'storeCombo_EquipKind', '916'); // 설비종류 콤보
		
		this.onView_Tree();
	},
	
	onGriddbClick: function( ee, record, item, index, e, eOpts){
		var me= this;
		console.log(record);
		console.log('onGriddbClick__');
		me.onMove_TPR151(record);
	},
	
	onMove_TPR151:function(record){
		var me = this;
		if (!record) {
			Ext.Msg.alert('알림', '자산정보를 선택하세요.');
			return;
		}
		
		var tabPanel = Ext.getCmp('GroupWare');

		var tree = Ext.ComponentQuery.query('Tree')[0];
		var store = tree.getStore();
		var childNode = store.findRecord('viewType', 'WPR152_VW');
		if (!childNode) {
			var xtype = onCreateTap('WPR152_VW', '자산등록');
			tabPanel.getActiveTab().getController().pRecord = record;
			tabPanel.getActiveTab().getController().onView2(record.get('EQUIP_SYS_CD'));
			return;
		}

		var parentNode = store.findRecord('id', childNode.get('MOCODE'));
		parentNode.expand(false, function(aoChildren) {
			tree.getSelectionModel().select(childNode);				
			iPlusERP.getApplication().getController('Root').onCallTreeDoublClick(childNode);
			tabPanel.getActiveTab().getController().pRecord = record;
			tabPanel.getActiveTab().getController().onView2(record.get('EQUIP_SYS_CD'));
		});
	},
	onView_Tree: function(){
		
		var me = this;
		var store = Ext.create('Ext.data.TreeStore', {
			autoLoad: false,
			autoSync: false,
			root: {
				id: '999999',
				text: '전체1__',
				expanded: true 
			},
			fields: [
				{name: 'checked', type: 'bool'},
			],
			proxy: {
				type: 'ajax',
				api: {
					read: Ext.manifest.api_url + '/com/PR/WPR150/jvWPR151_02_LIST'
                },
                extraParams: {
                	
                },
				reader: {
					type: 'json',
					rootProperty: 'children'
				},
				writer: {
					type: 'json',
					writeAllFields: true,
					encode : true,
					rootProperty: 'data'
				}
			}
		});
		console.log(store);
		me.getView().down('treepanel').setStore(store);
		me.getView().down('treepanel').getRootNode().expand(true);	
	},
	
	// 조회버튼 클릭
	onView: function() {
		var me = this;
		
		var cboPlant = me.getView().down('#cboPlant').getValue();
		
		if (!cboPlant) {
			Ext.Msg.alert('알림', '사업장을 선택하세요.');
			return;			
		}
		
		me.onView_Grid();

	},
	
	onView_Grid: function() {
		var me = this;
		
		var plant = me.getView().down('#cboPlant').getValue();
		var equipKind = me.getView().down('#cboEquipKind').getValue();
		var equipKind2 = me.getView().down('#cboEquipKind2').getValue();
		var mngDept = me.getView().down('#tf_MngDept').tagValue;
		var useDept = me.getView().down('#tf_UseDept').tagValue;
		var equipCD = me.getView().down('#tf_EquipCD').getValue();
		var equipNM = me.getView().down('#tf_EquipNM').getValue();
		var searchName = me.getView().down('#tf_search').getValue();
		var store = this.getViewModel().getStore('gridStore_01');
		
		const treepanel = me.getView().down('#tree_01');
		const tree_store = me.getView().down('#tree_01').getStore();
		var itemKind1 = '';
		var itemKind2 = '';
		var itemKind3 = '';
		var arr1 = [], arr2 = [], arr3 = [];
		var index = 0;
		
		//배열 생성
		for (var i=0; i<tree_store.getCount(); i++) {
			var rec = tree_store.getAt(i);
			if(rec.get('checked')){
				console.log('asdfasdf__');
				arr1.push(rec.get('ITEM_KIND1'));
				arr2.push(rec.get('ITEM_KIND2'));
				arr3.push(rec.get('ITEM_KIND3'));
			}
		}		

		//배열 중목제거(Set이용)
		const set1 = new Set(arr1);
		arr1 = [...set1];
		const set2 = new Set(arr2);
		arr2 = [...set2];
		const set3 = new Set(arr3);
		arr3 = [...set3];
		
		arr1.forEach( function(){
			itemKind1 += arr1[index] +',';
			index += 1;
		});
		
		index = 0;
		arr2.forEach( function(){
			itemKind2 += arr2[index] +',';
			index += 1;
		});
		index = 0;
		
		arr3.forEach( function(){
			itemKind3 += arr3[index] +',';
			index += 1;
		});
		
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode,
				EQUIP_KIND: itemKind1,
				EQUIP_KIND2: itemKind2,
				EQUIP_KIND3: itemKind3,
				MNG_DEPT: mngDept,
				USE_DEPT: useDept,
				EQUIP_CD: equipCD,
				EQUIP_NM: equipNM,
				SEARCH_NAME: searchName,
				OPMAN_CODE: gUserId
			},
			callback: function(records, op, success) {
				if (success) {
					
				}
			}
		});
	},
	
	onKey_Search: function(textfield, event, options) {
			if(event.getKey() == event.ENTER){
	            this.onView();
	        }
	},
		
	onBtnNew01: function(btn) {
		var me = this;
		
//		var grid = me.getView().down('#grid_01');
		var grid = btn.up('grid');
		var store = grid.getStore();
		
		var cboPlant = me.getView().down('#cboPlant').getValue();
		
		if (!cboPlant) {
			Ext.Msg.alert('알림', '사업장을 선택하세요.');
			return;
		}
		
		var record = {
			FACTORY_CODE: cboPlant,
			EQUIP_SYS_CD: '',
			EQUIP_CD: '',
			EQUIP_NM: '',
			EQUIP_SPEC: '',
			EQUIP_KIND2: '',
			EQUIP_KIND: '',
			PROD_QTY_H: '',
			MNG_DEPT: '',
			USE_DEPT: '',
			PROD_DEPT: '',
			PUR_DATE: '',
			PUR_AMOUNT: '',
			PUR_CUST: '',
			MAK_CUST: '',
			STATUS_FLAG: '',
			USE_FLAG: '1',
			FINAL_OPMAN_NAME: '',
			FINAL_OPTIME: '',
			EQUIP_CD_F: '1',
			OPMAN_CODE: gUserId,
			IUD: 'IU'
		}
		
		store.add(record);
		onCellEditFocus2(store.getCount()-1, 'EQUIP_CD', grid);
	},
	
	onBtnDelete01: function(btn) {
		var me = this;
		
//		var grid = me.getView().down('#grid_01');
		var grid = btn.up('grid');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];
		
		if (sm) {
			if (sm.get('EQUIP_CD_F') == '1') {
				store.remove(sm);
			} else {
				Ext.MessageBox.show({
					title:'알림',
					msg: '정말로 삭제하시겠습니까?',
					buttons: Ext.Msg.YESNO,
					icon: Ext.MessageBox.WARNING, 
					buttonText:{ 
						yes: '예(Y)', 
						no: '아니요(N)' 
					},
					fn: function(btn){
						if (btn == 'yes'){
//							sm.set('DELETE_FLAG', '1');
							sm.set('OPMAN_CODE', gUserId);
							sm.set('IUD', 'D');
							store.remove(sm);
						    
						    store.sync({
						    	success: function() {
						    		showToast('알림', '삭제 하였습니다.');
						    	},
						    	callback: function() {	
						    		store.reload();					    		
						    	}
						    });
						}
					}
				});
			}
		} else {
			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
			return;
		}
		
		
	},
	
	onReg: function() {
		var me = this;
		
		var modifiedCheck = me.onModifiedCheck();
		
		if (!modifiedCheck) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}
		
		var validCheck = me.onValidCheck();
		
		if (!validCheck) {
			showToast('알림', '유성성체크!');
			return;
		}
		
		me.onReg_Grid();
	},
	
	onReg_Grid: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		
		store.sync({
			success: function() {
				showToast('알림', '저장 하였습니다.');
				me.onView();
			}
		});
	},
	
	onModifiedCheck: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		
		var modifiedRecords = store.getModifiedRecords();
		var removedRecords = store.getRemovedRecords();
		
		if (modifiedRecords.length == 0 && removedRecords.length == 0) {
			return false;
		}
		
		return true;
	},
	
	onValidCheck: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		
		for (var i=0; i<store.getCount(); i++) {
			var rec = store.getAt(i);
			
			
//				console.log(rec);
				
				if (rec.get('EQUIP_CD') == '' || rec.get('EQUIP_CD') == undefined) {
					Ext.Msg.alert('알림', '설비코드를 입력하세요.');
					onCellEditFocus2(i, 'EQUIP_CD', grid);
					return;
				}
				
				if (rec.get('EQUIP_NM') == '' || rec.get('EQUIP_NM') == undefined) {
					Ext.Msg.alert('알림', '설비명을 입력하세요.');
					onCellEditFocus2(i, 'EQUIP_NM', grid);
					return;
				}
				
				if (rec.get('EQUIP_KIND2') == '' || rec.get('EQUIP_KIND2') == undefined) {
					Ext.Msg.alert('알림', '설비구분을 입력하세요.');
					onCellEditFocus2(i, 'EQUIP_KIND_NAME2', grid);
					return;
				} else if (rec.get('EQUIP_KIND2') != '' && rec.get('EQUIP_KIND_NAME2') == '') {
					Ext.Msg.alert('알림', '설비구분을 다시 확인하세요.');
					onCellEditFocus2(i, 'EQUIP_KIND_NAME2', grid);
					return;
				}
				
				if (rec.get('EQUIP_KIND') == '' || rec.get('EQUIP_KIND') == undefined) {
					Ext.Msg.alert('알림', '설비종류를 입력하세요.');
					onCellEditFocus2(i, 'EQUIP_KIND_NAME', grid);
					return;
				} else if (rec.get('EQUIP_KIND') != '' && rec.get('EQUIP_KIND_NAME') == '') {
					Ext.Msg.alert('알림', '설비종류를 다시 확인하세요.');
					onCellEditFocus2(i, 'EQUIP_KIND_NAME', grid);
					return;
				}
				
				if (rec.get('PROD_QTY_H') == '' || rec.get('PROD_QTY_H') == undefined) {
					Ext.Msg.alert('알림', '생산용량을 입력하세요.');
					onCellEditFocus2(i, 'PROD_QTY_H', grid);
					return;
				}
				
				if (rec.get('MNG_DEPT') == '' || rec.get('MNG_DEPT') == undefined) {
					Ext.Msg.alert('알림', '관리부서를 입력하세요.');
					onCellEditFocus2(i, 'MNG_DEPT_NAME', grid);
					return;
				} else if (rec.get('MNG_DEPT') != '' && rec.get('MNG_DEPT_NAME') == '') {
					Ext.Msg.alert('알림', '관리부서를 다시 확인하세요.');
					onCellEditFocus2(i, 'MNG_DEPT_NAME', grid);
					return;
				}
				
				if (rec.get('USE_DEPT') == '' || rec.get('USE_DEPT') == undefined) {
					Ext.Msg.alert('알림', '운용부서를 입력하세요.');
					onCellEditFocus2(i, 'USE_DEPT_NAME', grid);
					return;
				} else if (rec.get('USE_DEPT') != '' && rec.get('USE_DEPT_NAME') == '') {
					Ext.Msg.alert('알림', '운용부서를 다시 확인하세요.');
					onCellEditFocus2(i, 'USE_DEPT_NAME', grid);
					return;
				}
				
				if (rec.get('WORKCENTER_NAME') == '' || rec.get('WORKCENTER_NAME') == undefined) {
					Ext.Msg.alert('알림', '공정을 입력하세요.');
					onCellEditFocus2(i, 'WORKCENTER_NAME', grid);
					return;
				}
				
				
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
			
		}
		
		return true;
	},
	
	onRender: function(field) {
		var me = this;
		
		switch (field.itemId) {
			case 'cboPlant': {
				me.onSet_LocalStorage(field);
				break;
			}
		}
	},
	
	onSet_LocalStorage: function(field) {
		var me = this;

		var LS_PROD_DEPT = window.localStorage.getItem("WPR151_VW");
		
		if(LS_PROD_DEPT != "" && LS_PROD_DEPT != null) {
			me.getView().down('#cboPlant').setValue(LS_PROD_DEPT);
		}
	},
	
	onKeyPress: function(textfield, event, options) {
		var me = this;
		
		switch(textfield.itemId) {
			case 'tf_MngDept':
			case 'tf_UseDept': {
				if (event.getKey() == event.ENTER) {
					me.onView();
				}
				break;
			}
		}
	},
	
	onChange: function(field, value) {
		var me = this;
		
		switch (field.itemId) {
			case 'cboPlant': { // 생산부서
				window.localStorage.setItem("WPR151_VW", value);
				me.onView();
				break;
			}
			case 'cboEquipKind2': {
				if (value == null) {
					field.getTrigger('clear').hide();
					field.setValue('');
				} else if (value.length > 0) {
					field.getTrigger('clear').show();
				} else {
					field.getTrigger('clear').hide();
					field.setValue('');
				}
				me.onView();
				break;
			}
			case 'cboEquipKind': {
				if (value == null) {
					field.getTrigger('clear').hide();
					field.setValue('');
				} else if (value.length > 0) {
					field.getTrigger('clear').show();
				} else {
					field.getTrigger('clear').hide();
					field.setValue('');
				}
				me.onView();
				break;
			}
			case 'tf_MngDept':
			case 'tf_UseDept': {
				if (value.length > 0) {
					field.getTrigger('search').hide();
					field.getTrigger('clear').show();
				} else {
					field.getTrigger('search').show();
					field.getTrigger('clear').hide();
					
					me.onRemove_FieldValue(field);
				}
				break;
			}
			case 'tf_EquipCD':
			case 'tf_EquipNM': {
				if (value.length > 0) {
					field.getTrigger('clear').show();
				} else {
					field.getTrigger('clear').hide();
					
					me.onRemove_FieldValue(field);
				}
				break;
			}
		}
	},
	
	onClearTrigger: function(field) {
		var me = this;
		
		me.onRemove_FieldValue(field);
	},
	
	onRemove_FieldValue: function(field) {
		var me = this;
		
		switch (field.itemId) {
			case 'cboEquipKind2':
			case 'cboEquipKind':
			case 'tf_EquipCD':
			case 'tf_EquipNM': {
				field.setValue('');
				break;
			}
			case 'tf_MngDept':
			case 'tf_UseDept': {
				field.setValue('');
				field.tagValue = '';
				me.onView();
				break;
			}
		}
	},
	
	onOpenWindow: function(field) {
		var me = this;
		
		var win,
			cboPlant = me.getView().down('#cboPlant').getValue();
		
		switch (field.itemId) {
			case 'tf_MngDept': { // 검색필드 내 관리부서
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.FrmHR108_Window');
					win.getController().onSetView(me, 'tf_MngDept', '');
				}
				win.show();
				break;
			}
			case 'tf_UseDept': { // 검색필드 내 관리부서
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.FrmHR108_Window');
					win.getController().onSetView(me, 'tf_UseDept', '');
				}
				win.show();
				break;
			}
			case 'grid01_EQ_KIND2': {
				if (!win) {
					win = Ext.create('iPlusERP.view.PR.WPR150.WPR151_WIN01');
					win.getController().pCtrl = me;
					win.getController().pSingleFlag = '1';
					win.getController().pParent = 'EQ_Kind2';
					win.getController().pParam1 = '917';
					win.down('grid').setTitle('설비구분');
					win.getController().onView();
				}
				win.show();
				break;
			}
			case 'grid01_EQ_KIND': {
				if (!win) {
					win = Ext.create('iPlusERP.view.PR.WPR150.WPR151_WIN01');
					win.getController().pCtrl = me;
					win.getController().pSingleFlag = '1';
					win.getController().pParent = 'EQ_Kind';
					win.getController().pParam1 = '916';
					win.down('grid').setTitle('설비종류');
					win.getController().onView();
				}
				win.show();
				break;
			}
			case 'grid01_MNG_DEPT': {
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.FrmHR108_Window');
					win.getController().onSetView(me, 'grid_MngDept', '');
				}
				win.show();
				break;
			}
			case 'grid01_USE_DEPT': {
				if (!win) {
					win = Ext.create('iPlusERP.view.common.window.FrmHR108_Window');
					win.getController().onSetView(me, 'grid_UseDept', '');
				}
				win.show();
				break;
			}
			case 'grid01_WORKCENTER': {
				if (!win) {
					win = Ext.create('iPlusERP.view.PR.WPR150.WPR151_WIN01');
					win.getController().pCtrl = me;
					win.getController().pSingleFlag = '1';
					win.getController().pParent = 'WORKCENTER';
					win.getController().pParam1 = cboPlant;
					win.down('grid').setTitle('공정');
					win.getController().onView();
				}
				win.show();
				break;
			}
//			case 'grid01_PROD_DEPT': {
//				if (!win) {
//					win = Ext.create('iPlusERP.view.PR.WPR150.WPR151_WIN01');
//					win.getController().pCtrl = me;
//					win.getController().pSingleFlag = '1';
//					win.getController().pParent = 'ProdDept';
//					win.getController().pParam1 = '134';
//					win.down('grid').setTitle('생산팀');
//					win.getController().onView();
//				}
//				win.show();
//				break;
//			}
			case 'grid01_Status': {
				if (!win) {
					win = Ext.create('iPlusERP.view.PR.WPR150.WPR151_WIN01');
					win.getController().pCtrl = me;
					win.getController().pSingleFlag = '1';
					win.getController().pParent = 'Status';
					win.getController().pParam1 = '324';
					win.setTitle('상태 도움화면');
					win.getController().onView();
				}
				win.show();
				break;
			}
		}
	},
	
	onSetAddrDept: function(cGrid, cName, deptCode, deptName) {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var sm = grid.getSelectionModel().getSelection()[0];
		
		switch (cGrid) {
			case 'tf_MngDept': {
				me.getView().down('#tf_MngDept').setValue(deptName);
				me.getView().down('#tf_MngDept').tagValue = deptCode;
				me.onView();
				break;
			}
			case 'tf_UseDept': {
				me.getView().down('#tf_UseDept').setValue(deptName);
				me.getView().down('#tf_UseDept').tagValue = deptCode;
				me.onView();
				break;
			}
			case 'grid_MngDept': {
				sm.set('MNG_DEPT', deptCode);
				sm.set('MNG_DEPT_NAME', deptName);
				break;
			}
			case 'grid_UseDept': {
				sm.set('USE_DEPT', deptCode);
				sm.set('USE_DEPT_NAME', deptName);
				break;
			}
		}
	},
	
	onSet_PopValue: function(record, type) {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var sm = grid.getSelectionModel().getSelection()[0];
		
		switch(type) {
			case 'EQ_Kind2': {
				sm.set('EQUIP_KIND2', record.get('CODE_ID2'));
				sm.set('EQUIP_KIND_NAME2', record.get('CODE_NAME_FULL'));
				break;
			}
			case 'EQ_Kind': {
				sm.set('EQUIP_KIND', record.get('CODE_ID2'));
				sm.set('EQUIP_KIND_NAME', record.get('CODE_NAME_FULL'));
				break;
			}
			case 'WORKCENTER': {
				sm.set('WORKCENTER_CODE', record.get('CODE_ID2'));
				sm.set('WORKCENTER_NAME', record.get('CODE_NAME_FULL'));
				break;
			}
			case 'Status': {
				sm.set('STATUS_FLAG', record.get('CODE_ID2'));
				sm.set('STATUS_FLAG_NAME', record.get('CODE_NAME_FULL'));
				break;
			}
		}
	},
	
	onBtnClick: function(btn) {
		var me = this;
		
//		switch (btn.itemId) {
//			case 'onBtnNew01': { // 그리드 행 추가
//				me.onBtnNew01(btn);
//				break;
//			}
//			case 'onBtnDelete01': { // 그리드 행 삭제
//				me.onBtnDelete01(btn);
//				break;
//			}
//		}
	},
	
	onExcel: function() {
		var me = this;
		
		var excelArray = [];
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		
		if (store.getCount() < 1) {
			Ext.Msg.alert('알림', '데이터가 없습니다.');
			return;
		}
		
		grid.excelTitle = '등록 설비 목록';
		excelArray.push(grid);
		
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
	
	// 변경 전으로 초기화
	onCommitChanges: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		
		store.commitChanges();
	},
	
	onBeforeClose: function() {
		var me = this;
		
		var modifiedCheck = me.onModifiedCheck();
		
		if (modifiedCheck) {
			Ext.MessageBox.show({
				title:'알림',
				msg: '변경된 내역이 있습니다. <br>저장하시겠습니까?',
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.INFO,
				buttonText:{ 
					yes: '예(Y)', 
					no: '아니요(N)' 
				},
				fn: function(btn){
					if (btn == 'yes'){
						me.onReg();
					} else if (btn == 'no') {
						me.onCommitChanges();
						me.getView().up('tabpanel').getTabBar().closeTab(me.getView().tab);
					}
				}
			});
			return false;
		}
	},
	onRenderer_Search: function(value) {
		var me = this;
		
		var searchString = me.getView().down('#searchField').getValue();

        if (searchString.length > 0) {
            return me.strMarkRedPlus(searchString, value);
        }
        return value;
	},
	strMarkRedPlus: function(search, subject) {
        return subject.replace(new RegExp('(' + search + ')', "gi"), "<span style='color:red;'><b>$1</b></span>");
    },
    
	onKeyUp_Search: function (field, event, options) {
		var me = this;

		const treepanel = me.getView().down('#tree_01');

		const store = treepanel.getStore();
		
		if(event.getKey() != event.ENTER){
			return;
		}
		
		if (field.value.length == 0) {

			me.searchIndex = 0;
			treepanel.getView().refreshView();
			return;
		}

		if (field.value != me.searchStr) { 
			me.searchStr = field.value;
			me.searchIndex = 0;
			treepanel.getView().refreshView();
		}

//		store.getRootNode().findChildBy(function (child) {
//			child.findChildBy(function (child2) {
//				child2.collapse();
//				child2.findChildBy(function (child3) {
//					if (new RegExp(field.value, 'gi').test(child3.data.text)) {
//						child3.parentNode.expand();
//					}
//				});
//			});
//		});
		
		store.getRootNode().findChildBy(function (child) {
			child.findChildBy(function (child2) {
				child2.collapse();
				child2.findChildBy(function (child3) {
					if (new RegExp(field.value, 'gi').test(child3.data.text)) {
						child3.parentNode.expand();
					}
				});
			});
		});
		console.log(store);
		const findRecord = store.findRecord('text', new RegExp(field.value, 'gi'), me.searchIndex);
		if (!findRecord) {
			if (me.searchIndex == 0) {
				Ext.Msg.alert('알림', '검색결과가 없습니다.');
				return;
			}
			me.searchIndex = 0;
			Ext.Msg.alert('알림', '더이상 검색결과가 없습니다.');
			return;
		}
		
		treepanel.setSelection(findRecord);
		me.searchIndex = store.indexOf(findRecord) + 1;	
		treepanel.getView().focusRow(me.searchIndex); //해당 위치로 스크롤 이동
		field.focus();
	},
	
	// 실사이력 탭 실사등록 그리드 내 상태
	onRenderer_Combo01: function(value, meta, record) {
		var me = this,
			store = this.getViewModel().getStore('storeCombo_Status'),
			rec;
		
		if (value) {
			rec = store.findRecord('CODE_ID2', value);
			
			if (rec) {
				return rec.get('CODE_NAME_FULL');
			}
		}
	},
});