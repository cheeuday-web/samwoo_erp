Ext.define('iPlusERP.view.CO.WCO100.WCO101Controller', {	
    extend: 'Ext.app.ViewController',
	alias: 'controller.WCO101',
	
	rSelect: 0,
	rRecord: false,

	init: function () {
        this.control(
			{
				'WCO101': {
					boxready: 'onBoxReady'
				},
				'WCO101 #grid_Group': {
					// select: 'onSelect'
				},
				'WCO101 #grid_02': {
					beforeedit: function (editor, context, eOpts) {
						if (context.field == 'CODE_ID2') {
							const record = context.record;
							if (record.data.REG_FLAG == '1') {
								return false;
							}
						}
					},
					drop: function (node, data, overModel, dropPosition) {
						const grid = data.view;
						const store = grid.getStore();
	
						store.each(function(record, index) {
							record.set('VIEW_SEQ', index+1);
							record.set('OPMAN_CODE', gUserId);
							record.set('IUD', 'IU');
						});
					}
				}
			}
		);	
	},
	
	onBoxReady: function () {
		var me = this;

		me.onView();
	},
	
	onBoxReady_ToolBar: function (toolbar) {
		var me = this;

		var store = Ext.create('Ext.data.Store', {		
			proxy: {
				type: 'ajax',
				url: Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_CommonToolbar_Auth',
				reader: {
					type: 'json',
					rootProperty: 'data'
				}
			}
		});
		
		store.load({
			params: {
				USERID: gUserId,
				MODULE_ID: (me.getViewModel().get('MODULE_ID')) ? me.getViewModel().get('MODULE_ID') : '',
				FORM_ID: (me.getViewModel().get('FORM_ID')) ? me.getViewModel().get('FORM_ID') : ''
			},
			callback: function(records, op, success) {
				if (success) {
					
					if (records.length == 0) {
						return;
					}
	
					if (Number(records[0].get('AUTH_CNT')) > 0) {
						me.getView().down('#onAuthChk').setValue(true);
					}
					
					// 신규 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK01_FLAG') == '1' && records[0].get('DEFAULT_CHECK01') == '1') {
						me.getView().down('#onBtnNew').setHidden(true); // 행추가
						me.onView();
					}
					
					// 조회 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK02_FLAG') == '1' && records[0].get('DEFAULT_CHECK02') == '1') {
						me.getView().down('#onView').setHidden(false); // 조회
					} 
					
					// 저장 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK03_FLAG') == '1' && records[0].get('DEFAULT_CHECK03') == '1') {
						me.getView().down('#onReg').setHidden(false); // 저장
					} 
					
					// 삭제 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK04_FLAG') == '1' && records[0].get('DEFAULT_CHECK04') == '1') {
						me.getView().down('#onBtnDelete').setHidden(true); // 행삭제
					}
					
					// 인쇄 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK05_FLAG') == '1' && records[0].get('DEFAULT_CHECK05') == '1') {
						me.getView().down('#onPrint').setHidden(false);
					}
					
					// 엑셀 관련 버튼 권한을 부여
					if (records[0].get('DEFAULT_CHECK06_FLAG') == '1' && records[0].get('DEFAULT_CHECK06') == '1') {
						me.getView().down('#onExcel').setHidden(false);
					} 
				}
			}
		});	
	},

    onKeyUp: function(field, event, options) {
		if(event.getKey() == event.ENTER){
            this.onView();
        }
	},
    
    onView: function () {
        var me = this;
        
		const grid = this.getView().lookup('grid_01');
        const store = this.getViewModel().getStore('store_01');
        
        
		store.load({
			params: {
				SYS_ID: gSysId,
				LANG_CD: me.getView().down('#cbo_Lang').getValue(),
				CODE_ID2: me.getView().lookup('combo').value,
				CODE_NAME_FULL: me.getView().lookup('tf_01').value
			},
			callback: function(records, operation, success) {
				if (success) {
					if (records.length == 0) {
						me.rSelect = 0;
						me.rRecord = false;
						me.onView_Detail();
						return;
					}
					
					var findRecord = store.findRecord('CODE_ID2', me.rRecord ? me.rRecord.data.CODE_ID2 : '');
					me.rSelect = findRecord ? store.indexOf(findRecord) : 0;
					grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
					grid.getView().focusRow(me.rSelect);
					grid.getSelectionModel().select(me.rSelect);

					me.onSelectCode(grid, me.rSelect);
				}
			}
		});
    },

    onItemWCO101_MAIN: function () {
		var me = this;
		
		var grid = me.getView().down('#grid_Group');
		const store = grid.getStore();
		let items = [];
		
		var modifiedRecords = store.getModifiedRecords();//수정여부확인
		var removedRecords = store.getRemovedRecords();//삭제여부확인
		
		if(modifiedRecords.length == 0 && removedRecords.length == 0){
			return items;
		}
		
		for( var i=0; i<store.getCount(); i++){
			
			var record = store.getAt(i);
			
			if (record.dirty) {
				record.set('IUD', 'IU');
				record.set('OPMAN_CODE', gUserId);
				
				items.push(record.data);
			}
		}

		return items;
		
	},
	
	onItemWCO101_DETAIL: function () {
		var me = this;
		
		var grid = me.getView().down('#grid_02');
		const store = grid.getStore();
		
		let items = [];
		
		var modifiedRecords = store.getModifiedRecords();//수정여부확인
		var removedRecords = store.getRemovedRecords();//삭제여부확인
		
		if(modifiedRecords.length == 0 && removedRecords.length == 0){
			return items;
		}

		for( var i=0; i<store.getCount(); i++){
			var record = store.getAt(i);

			if (record.dirty) {
				record.set('IUD', 'IU');
				record.set('OPMAN_CODE', gUserId);

				items.push(record.data);
			}
			
		}
		return items;
		
	},
	/*
	 * 저장 
	 */
	onReg: function () {
		var me = this;
		
		if(me.onItemWCO101_MAIN() == null && me.onItemWCO101_DETAIL() == null)
		{
			showToast(TITLE_INFO, MESSAGE_CHECK_STORE);
			return;
		}
		
//		me.onItemWCO101_MAIN();
//		me.onItemWCO101_DETAIL();

		me.getView().getEl().mask(replaceLocale('데이터 처리중..'));
		
		Ext.Ajax.request({
			
			method: 'POST',
			url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO_101_01_IUD',
			params: {
				TCO101VO_MAIN: Ext.encode(me.onItemWCO101_MAIN()) , //메인VO
				TCO101VO_DETAIL: Ext.encode(me.onItemWCO101_DETAIL()) //세부VO
			},
			success: function (response) {
				var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
				if (obj && obj.success == 'false') {
					me.getView().getEl().unmask();
					Ext.MessageBox.show({
						title: TITLE_ERROR,
						msg: obj.message,
						icon: Ext.MessageBox.ERROR,
						buttons: Ext.Msg.OK
					});
					return;
				}
				showToast(TITLE_INFO, MESSAGE_REG);
				me.getView().getEl().unmask();
				me.onView();
			},
			failure: function(){
				me.getView().getEl().unmask();
			}
		});

	},
	/*
	 * 세부항목 조회
	 */
    onView_Detail: function(CODE_ID2, UP_LEVEL_CODE) {
		var me = this;
		
		const grid = this.getView().lookup('grid_02');		
		const store = this.getViewModel().getStore('store_02');
		store.load({
			params: {
				CODE_ID1: me.rRecord ? me.rRecord.data.CODE_ID2 : '',
				UP_LEVEL_CODE: me.rRecord ? me.rRecord.data.UP_LEVEL_CODE1 : '',
				LANG_CD: me.getView().down('#cbo_Lang').getValue()
			},
			callback: function(records, operation, success) {
                if (success) {
                    
				}
			}
		});
	},
	/*
	 * 상세조회버튼
	 */
	onSelectCode: function (grid, rowIndex, colIndex) {
		var me = this;

		grid.getSelectionModel().select(rowIndex);	
		
        me.rSelect = rowIndex;
		me.rRecord = grid.getStore().getAt(rowIndex);

		me.onView_Detail(me.rRecord.get('CODE_ID2'), me.rRecord.get('UP_LEVEL_CODE1'));
	},
	
	/*
	 * 콤보박스 선택후 조회
	 */
    onSelect_Combo: function () {
        var me = this;

        me.onView();
    },
    
    /*
     * 행추가 버튼 기능
     */
    onBtnNew: function(btn) {
        var me = this;
        
        if (!me.rRecord) {
            return;
        }
		
		var grid_02 = btn.up('grid');
		var store_02 = grid_02.getStore();
		
		grid_02.getSelectionModel().select(store_02.getCount()-1);
		var sm_02 = grid_02.getSelectionModel().getSelection()[0];
		
		var maxCode = 0;
		for (var i=0; i<store_02.getCount(); i++) {
			var record = store_02.getAt(i);
			
			if (maxCode < Number(record.get('CODE_ID2'))) {
				maxCode = Number(record.get('CODE_ID2')) 
			}
		}
		
		var record = {
			CODE_ID1: me.rRecord.get('CODE_ID2').trim(),
			CODE_ID2: (sm_02) ? (me.rRecord.get('AUTOSEQ_FLAG')) ? pad(maxCode + 1, sm_02.get('CODE_ID2').length) : '' : '001',
			ORGIN_CODE_ID2: (sm_02) ? (me.rRecord.get('AUTOSEQ_FLAG')) ? pad(maxCode + 1, sm_02.get('CODE_ID2').length) : '' : '001',
			CODE_NAME_ABBR: '',
			CODE_NAME_FULL: '',
			UP_LEVEL_CODE2: '',
			UP_LEVEL_NAME2: '', 
			UP_LEVEL_FLAG: '',
			VIEW_SEQ: 0,
			ETC: '',
			IUD: 'IU',
			OPMAN_CODE: gUserId,
			ETC:'',
			DELETE: 0
		}
		
		store_02.add(record);
		onCellEditFocus2(store_02.getCount()-1, 'CODE_ID2', grid_02);
	},
	/*
	 * 행삭제 버튼기능
	 */
	onBtnDelete: function(btn) {
		var me = this;
		
		var grid = btn.up('grid');
		var sm = grid.getSelectionModel().getSelection()[0];
		var store = grid.getStore();
		var emptyStore = me.getViewModel().getStore('store_01'); 
		

		Ext.MessageBox.show({
			title: replaceLocale('알림'),
			msg: replaceLocale('선택하신 코드를 삭제하시겠습니까?'),
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING, 
			buttonText:{ 
				yes: replaceLocale('예'), 
				no: replaceLocale('아니요') 
			},
			fn: function(btn){
				if (btn == 'yes'){
					
					for(var i=0 ; i < store.getCount(); i++){
						
						var rec = store.getAt(i);
						console.log(rec);
						if(rec.get('DELETE')){
							store.remove(rec);
						}
					}

				    store.sync({
				    	success: function() {
				    		showToast(replaceLocale('알림'), replaceLocale('삭제 하였습니다.'));
				    	},
				    	callback: function() {
				    		me.onView();
				    	}
				    });
				}
			}
		});
		
	},
	/*
	 * 도움창 표시
	 */
	onOpenWindow: function(field) {
		var me = this;
		
		var grid = this.getView().lookup('grid_01');
		var sm = grid.getSelectionModel().getSelection()[0];
		
		if (field.dataIndex == 'UP_LEVEL_NAME1') {
			var win;
			if (!win) {
				win = Ext.create('iPlusERP.view.CO.WCO100.WCO101_WIN01');
				win.getController().pCtrl = me;
				win.getController().pLocation = field.up('grid');
				win.getController().pParam1 = '000';
				win.getController().pParam2 = sm.get('CODE_ID2');
			}
			win.show();
		} else if (field.dataIndex == 'UP_LEVEL_NAME2') {
			
			if (sm.get('UP_LEVEL_FLAG') == '0') {
				Ext.Msg.alert('알림', '상위코드를 선택할 수 없는 항목입니다.');
				return;
			}
			
			var win;
			if (!win) {
				win = Ext.create('iPlusERP.view.CO.WCO100.WCO101_WIN01');;
				win.getController().pCtrl = me;
				win.getController().pLocation = field.up('grid');
				win.getController().pParam1 = sm.get('UP_LEVEL_CODE1');
				win.getController().pParam2 = '';
			}
			win.show();
		}
	},
	
	/*
	 * 상위 코드 설정
	 */
	onSetUpLevelCode: function(grid, record) {
		var me = this;
		
		var sm = grid.getSelectionModel().getSelection()[0];
		
		if (grid.reference == 'grid_01') {
			sm.set('UP_LEVEL_CODE1', record.get('CODE_ID2'));
			sm.set('UP_LEVEL_NAME1', record.get('CODE_NAME_FULL'));
		} else if (grid.reference == 'grid_02') {
			sm.set('UP_LEVEL_CODE2', record.get('CODE_ID2'));
			sm.set('UP_LEVEL_NAME2', record.get('CODE_NAME_FULL'));
		}
	},
});
