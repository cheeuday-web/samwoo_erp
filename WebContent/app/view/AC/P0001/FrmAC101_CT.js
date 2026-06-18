Ext.define('iPlusERP.view.AC.P0001.FrmAC101_CT', {
	extend: 'Ext.app.ViewController',
    alias: 'controller.FrmAC101_CT',
    rSelect: 0,
    rDetailSelect: 0,
    isThere: true,
    
    searchIndexArr: [], //계정명 검색에 사용되는 변수. index 배열
	searchStr: '',		//검색한 문자열
    
	init: function() {
		this.control(
			{
				'FrmAC101 ': {
					
				},
				'FrmAC101 #mainGrid': {
					edit : this.onEdit
				},
				'FrmAC101 button': {
					click: this.onClick_Btn
				},
				'FrmAC101 textfield': {
					change: this.onChange,
					keypress: this.onKeyPress_SearchActName
				},
			}
		);
		
		//this.onInit()
	},
	
	onInit: function() {
		var me = this;
		onSetCommonCombo(this, 'storeCombo_Plant', '131'); // 
		me.getView().down('#cboRegPlant').setValue(gFactoryCode);
	},


	onExcel: function() {
		var me = this;
		
		var grid = me.getView().down('#mainGrid');
		var store = grid.getStore();
		
		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: '전기대차대조표 리스트',
				fileName: '전기대차대조표 리스트.xlsx',
				includeSummary: true
			});
		} else {
			Ext.Msg.alert('알림', '데이터가 없습니다.');
		}
	},
	
	onEdit: function(editor, context, eOpts) {
		var me = this;

		if (editor.grid.itemId == 'mainGrid') {
			if (context.field == 'CASH_CR_AMT' ||  context.field == 'TRAN_DR_AMT' 
					||  context.field == 'CASH_DR_AMT'  ||  context.field == 'TRAN_CR_AMT'){

				var transDRAmt = Number(context.record.get('TRAN_DR_AMT')); 
				var transCRAmt = Number(context.record.get('TRAN_CR_AMT'));
				context.record.set('ALL_AMT', transCRAmt + transDRAmt );
				
			}
		}
	},

	onView: function() {
		var me = this;
		var gridMain = me.getView().down('#mainGrid');
		var store = gridMain.getStore();
//		gridMain.store.sorters.clear();
		var YEAR = Ext.util.Format.date(me.getView().down('#serchYear').getValue(), 'Y');
	
		store.load({
			params: {
				FACTORY_CODE : me.getView().down('#cboRegPlant').getValue(),
				YEAR : YEAR,
				OPMAN_CODE : gUserId
				
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
//						me.onNew();
						return;
					}
					gridMain.getView().refresh();	// 조회된 데이터 양이 너무 많을때 선택된 행이 화면에 보이게 하기 위해서 리프레쉬 후 
					gridMain.view.bufferedRenderer.scrollTo(0, false);
//					gridMain.getSelectionModel().select(me.rSelect);
				}
			}
		});
	},
	onReg: function() {
		var me = this;
		
		var store = me.getView().down('#mainGrid').getStore();
		var YEAR = Ext.util.Format.date(me.getView().down('#serchYear').getValue(), 'Y');
		
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		if(modifiedRecords.length == 0){   
			Ext.Msg.alert('알림', '수정된 내역이 없습니다.');
			return ;
		}
		
		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);
			
			if (record.dirty) {
				record.set('FACTORY_CODE',me.getView().down('#cboRegPlant').getValue());
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');
			}

		}		
		
		store.sync({
			params: {
				FACTORY_CODE : me.getView().down('#cboRegPlant').getValue(),
				YEAR : YEAR,
				OPMAN_CODE : gUserId
				
			},
			success: function() {
				Ext.Msg.alert('알림', '작성 내역이 저장되었습니다.');
				store.reload();
			},
			callback: function() {
				
			}
		});
		
			
	},

	onDelete: function() {
	
		
		for (var i=0; i<store.getCount(); i++) {
			var rec = store.getAt(i);
			
			if (rec.get('CHECK_FLAG') == true && rec.get('FIX_SLIP_SET') == true ) {
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'D');
			}

		}		
		store.sync({
			success: function() {
				Ext.Msg.alert('알림', '선택한 내역이 승인해제 되었습니다.');
				store.reload();
			},
			callback: function() {
				
			}
		});
		
		
	},
	
	onClick_Btn: function(btn) {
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
	
	// 검색필드 사업년도 화살표 시작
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
					WORKDT_DATE.setYear(WORKDT_DATE.getFullYear()-1);
				} else if (inr == 'r') {
					WORKDT_DATE.setYear(WORKDT_DATE.getFullYear()+1);
				}
				me.getView().down('#serchYear').setValue(WORKDT_DATE);
				me.getView().down('#df_infoMsg').setValue('<span style="color:red;">* ' 
						+ (Number(Ext.util.Format.date(WORKDT_DATE, 'Y')) + 1) + '년도 기준 전기금액을 입력합니다.</span>');
				
				me.onView();
				break;
			}
		}
	},
	// 검색필드 사업년도 화살표 끝
	
	
	onKeyPress_SearchActName: function(field, event, options) {
		var me = this;
		var grid = me.getView().down('#mainGrid');
		var store = grid.getStore();
		
		if(event.getKey() != event.ENTER){ //Enter일 경우에만 동작
			return;
		}
		
		if (store.length === 0) {
			return;
		}		
		
		if (field.getValue() != me.searchStr) { //검색값이 변경되었다면 배열 초기화 및 검색값 재설정
												//change 이벤트의 반응속도가 느려서 별도의 searchStr 변수를 사용함.
			me.searchStr = field.getValue();
			me.searchIndexArr = [];
			
			grid.getView().bufferedRenderer.refreshView(0); //refresh 및 scroll 초기화
			grid.getView().bufferedRenderer.scrollTo(0);
		}
		
		if (me.searchIndexArr.length == 0) { //검색값이 변경되었을 경우 검색index를 생성한다.
			store.each(function(record) {
				var value = record.get('ACT_NAME');
				var result = me.strMarkRedPlus(field.getValue(), value);
				
				if (value != result) {
					me.searchIndexArr.push(store.indexOf(record));
				}
			});
			
			if (me.searchIndexArr.length == 0) { //그래도 0이라면, 검색값을 찾지 못함. 종료.
				return;
			}
			
		} else { //첫번째 index를 맨 뒤로 보낸다. 그로인해 항상 0번째 인덱스를 이용해서 찾을 수 있음
			var tmp = me.searchIndexArr.shift();
			me.searchIndexArr.push(tmp);
		}

		grid.getView().bufferedRenderer.scrollTo(me.searchIndexArr[0]); //해당 위치로 스크롤 이동
		grid.getSelectionModel().select(me.searchIndexArr[0]); //선택
	},
	
	strMarkRedPlus: function(search, subject) {
		if (regExp_escape(search)) {
			return subject; 
		}		
        return subject.replace(new RegExp('(' + search + ')', "gi"), "<span style='color:red;'><b>$1</b></span>");
    },
    
	onRenderer_Search2: function(value, meta, record) {
		var me = this;
		var grid = me.getView().down('#mainGrid');

		var searchString = me.getView().down('#searchActName').getValue();
		
		if (searchString.length > 0) {
			return me.strMarkRedPlus(searchString, value);;
		}
		return value;
	},
	
	onChange: function(field, value){
		var me = this;
		
		switch (field.itemId) {
			case 'searchActName': {
				if (value == '') {
					field.getTrigger('clear').hide();
				} else  {
					field.getTrigger('clear').show();
		        }
				break;
			}
		}
	},
	
	onClearTriggerClick: function(field) {
    	var me = this;
    	
    	field.setValue('');
    },
});