/*
 * Application.scss참고, 창고 div 스타일 정의 
 *
 * drawPanel,..drawPanel4: 생성된 창고의 위치를 정의하거나, 보여주는 부모
 * simple-source2,simple-source4: 순서대로 1번,2번탭에서 생성된 창고의 Rack배열의 부모(가로) / span은 위의 RAC_NAME
 * rectangle2 : 생성된 각 열의 div(가로)
 * simple-source3,simple-source5:순서대로 1번,2번탭에서 생성된 창고의 Rack배열의 부모(세로) / span은 위의 RAC_NAME
 * rectangle3 : 생성된 각 열의 div(세로)
 * line01_container: 3번탭에 사용되는  2D Rack 배열안의 품목의 갯수를 보여주는 부모
 * line01 : 3번탭에 사용되는  2D Rack 배열안의 품목의 갯수를 보여주는 자식
 * drawShow,drawShow2 : 생성된 창고를 클릭했을때 2D Rack배열을 보여주는 부모
 * simple-source : 2D의 Rack배열을 묶어주는 부모
 * rectangle : 2D의 Rack배열 (A01,B01...C01)
 * 
 * 컬럼 정의
 * LOT_X : 전체 창고의 행
 * LOT_Y : 전체 창고의 열
 * LOT_START_X : 마우스 좌표값 x
 * LOT_START_Y : 마우스 좌표값 y
 * LOT_INFO : Rack의 세로  / 가로유무, 1이면 세로 0이면 가로
 * FLAG : 신규 저장시, 방금 저장된 창고를 하이라이팅해주기위함
 * LOT_ROW : 각 창고의 선 두께
 * */

Ext.define('iPlusERP.controller.MA.WMA600.WMA621_CT', {
	extend: 'Ext.app.ViewController',
    alias: 'controller.WMA621_CT',
    pFileName: '',
    modifyFlag:false,
    pFileSize: '',
    pFileDocuCode: '',
    MaterialList:[],
    pFileType: '',
    rSelect: 0,
    rRecord: false,
    isThere: true,
    ModFlag: false,
	rSelect2: 0,
	rRecord2: false,
	newFlag: 0,
    DrawFlag: false,
    divId: '',
    translationX: 0,
    translationY: 0,
    target: null,
    rectWidth : 20,
	rectHeight : 5,
	LotImageUrl: Ext.manifest.imageUrl+'Itempicture/',
	init: function() {
		this.control(
			{
				'WMA621_VW': {
					boxready: 'onView'
				},
				'WMA621_VW button': {
					click: this.onBtn_Click
				},
				'WMA621_VW tabpanel': {
					tabchange: this.onTabChange
				},
				'WMA621_VW fieldset textfield': {
					keyup: this.onKeyPress,
					change: this.onChange 
				},
				'WMA621_VW filefield': {
					afterrender : this.uploadAfterrender,
					change: this.onUploadChange
				},
				'WMA621_VW #tf_RackName': {
					keyup: this.onKeyPress
				},				
				'WMA621_VW #tf_LocationName': {
					keyup: this.onKeyPress
				},
				'WMA621_VW #tf_LocationName2': {
					keyup: this.onKeyPress
				},
				'WMA621_VW #tf_materialQuality': {
					keyup: this.onKeyPress
				},				
				'WMA621_VW #tf_Search1': {
					change: this.onChange,
					keyup : this.onKeyPress
				},
				'WMA621_VW #tf_Search_rack': {
					change: this.onChange,
					keyup : this.onKeyPress
				},
				'WMA621_VW #ModFlag': {
					change: this.onChange,
				},
				'WMA621_VW #tf_Search2': {
					keyup : this.onKeyPress
				},				
				'WMA621_VW #cbo_Warehouse': {
					expand: this.onExpand_Combo,
					select: this.onView
				},
				'WMA621_VW #cbo_Warehouse2': {
					select: this.onView
				},
				'WMA621_VW #cbo_Warehouse5': {
					select: this.onView_chooseLocation
				},
				'WMA621_VW combo': {
					change: this.onChange
				},
				'WMA621_VW #grid_02': {
					select: this.onSelect
				},
				'WMA621_VW #grid_01': {
					select: this.onSelect
				},
				'WMA621_VW #grid_warehouseItemLocation': {
					select: this.onSelect
				},
				'WMA621_VW #grid_08': {
					select: this.onSelect
				},
				'WMA621_VW #grid_chooseLocation': {
					select: this.onSelect
				},
				'WMA621_VW #grid_loadingItem': {
					itemdblclick: this.onItemDblClick
				}
			}
		);
		this.onSetCombo01(); // 계정
		this.onSetCombo02(); // 대분류
		this.onSetCombo_Warehouse(); // 창고

		this.onSet_FieldValue();
	},

	onSet_FieldValue: function() {
		var me = this;
		
		me.getView().down('#cbf_PLANT2').setValue(gPlantCode);		
		me.getView().down('#cbf_PLANT3').setValue(gPlantCode);		
		me.getView().down('#cbf_PLANT4').setValue(gPlantCode);
		me.getView().down('#cbo_plantCode').setValue(gPlantCode);		
	},

	onSetComboPlant: function() {
		var me = this;
		var store = this.getViewModel().getStore('cboStore_Plant');
		store.load({
			callback: function(records, op, success) {
				if (success) {
					console.log(records)
					
				}
			}
		});
	},
	
	onSetCombo01: function() {
		var me = this;
		var store = this.getViewModel().getStore('storeCombo_01');
		store.load({
			params: {
				TAC_CODE: 'A0403',
				DR_CR_FLAG: '0'
			},
			callback: function(records, op, success) {
				if (success) {
					
				}
			}
		});
	},
	
	onSetCombo02: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('storeCombo_02');
		store.load({
			callback: function(records, op, success) {
				if (success) {
					
				}
			}
		});
	},
	
	onSetCombo03: function(ITEM_KIND1) {
		var me = this;
		
		var store = this.getViewModel().getStore('storeCombo_03');
		store.load({
			params: {
				ITEM_KIND1: ITEM_KIND1
			},
			callback: function(records, op, success) {
				if (success) {
					
				}
			}
		});
	},
	
	onSetCombo04: function(ITEM_KIND1, ITEM_KIND2) {
		var me = this;
		
		var store = this.getViewModel().getStore('storeCombo_04');
		store.load({
			params: {
				ITEM_KIND1: ITEM_KIND1,
				ITEM_KIND2: ITEM_KIND2
			},
			callback: function(records, op, success) {
				if (success) {
					
				}
			}
		});
	},

	onChange: function(field, record) {
		var me = this;
		
    	var fValue = field.getValue();
		
		switch (field.itemId) {
			case 'cbo_plantCode': {	//창고 보관위치 정의 탭: 사업장
				if(fValue == '002') {
					me.getView().down('#cbo_Warehouse').setValue('001');
				}
				me.onView();
				break;
			}
			case 'cbf_PLANT2': {
				if(fValue == '002') {
					me.getView().down('#cbo_Warehouse').setValue('001');
				}
				me.onView();
				break;
			}
			case 'combo_02': { // 대분류
				me.getView().down('#combo_03').setValue(null);
				me.getView().down('#combo_04').setValue(null);
				me.onSetCombo03(field.getValue());	
				
				break;
			}
			case 'combo_03': { // 중분류
				me.getView().down('#combo_04').setValue(null);
				me.onSetCombo04(me.getView().down('#combo_02').getValue(), field.getValue());
				break;
			}
			case 'cbo_Warehouse4' :{
				me.onLsb_GetDocuInfo(field.getValue());
				me.onView_Draw2(field.getValue());
				break;
			}
			case 'cbo_Warehouse6' :{
				me.onView_warehouseItemLocation();
				field.getTrigger('clear')[(field.getValue()) ? 'show' : 'hide']();
			}
			case 'tf_SearchLoadingItem':
			case 'tf_Search1':
			case 'tf_Search_rack': {// 통합검색
				field.getTrigger('clear')[(fValue && fValue.length > 0) ? 'show' : 'hide']();
				break;
			}
			case 'ModFlag': { 
				var ModFlag = me.getView().down('#ModFlag').getValue();
					me.ModFlag = ModFlag;
					me.AddMouseEvent();
				break;
			}
			case 'RangeSlider': { 
				me.onSlider();
				break;
			}
		}
	},

	onKeyPress: function(textfield, event, options) {
		var me = this;
		switch (textfield.itemId) {
			case 'tf_LocationName': {
					if(event.getKey() == event.ENTER){
			            me.onView_02();
			        }
					break;
				}
			case 'tf_LocationName2': {
				if(event.getKey() == event.ENTER){
					me.onView_chooseLocation();
				}
				break;
			}
			case 'tf_materialQuality': {
				if(event.getKey() == event.ENTER){
					me.onView_02();
				}
				break;
			}
			case 'tf_SearchLoadingItem': {
				if(event.getKey() == event.ENTER){
					this.onView_loadingItem();
				}
				break;
			}
			case 'tf_Search1': {
				if(event.getKey() == event.ENTER){
		            this.onView_warehouseItemLocation();
		        }
				break;
			}
			case 'tf_RackName': {
				if(event.getKey() == event.ENTER){
		            me.onView_03();
		        }
				break;
			}
			case 'tf_Search2': {
				if(event.getKey() == event.ENTER){
		            this.onView_01();
		        }
				break;
			}
			case 'tf_Search_rack': {
				if(event.getKey() == event.ENTER){
					this.onSet_Material_Draw();
				}
				break;
			}
		}
	},

	onExpand_Combo: function (field) {
		var me = this;

		var isThare = false;

		if (me.onCheckGrid('#grid_01')) {
			isThare = true;
		}

		if (isThare) {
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
						// me.onView();
					}
				}
			});
			return;
		}
	},
	
	onCheckGrid: function(gridName) {
		var me = this;
		
		var isThare = false;
		
		var grid = me.getView().down(gridName);
		var store = grid.getStore();
		
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if(modifiedRecords.length > 0 || removedRecords.length > 0){   
			isThare = true;
		}
		
		return isThare;
	},
	
	onSetCombo_Warehouse: function() {
		var me = this;
		
		var store = this.getViewModel().getStore('cboStore_Warehouse');
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					//자재로 고정
//					me.getView().down('#cbo_Warehouse').setValue('003');//제품창고
//					me.getView().down('#cbo_Warehouse2').setValue(records[0]);
//					me.getView().down('#cbo_Warehouse3').setValue(records[0]);
//					me.getView().down('#cbo_Warehouse4').setValue(records[0]);
//					me.getView().down('#cbo_Warehouse5').setValue(records[0]);
//					me.getView().down('#cbo_Warehouse6').setValue(records[0]);
//					me.onView();
//					me.onView_01();
//					me.onView_chooseLocation();
					
				}
			}
		});
	},
	
	/*탭 변경될때 페이지 로드*/
	onTabChange: function(tabs, newTab) {
		var me = this;
		var tabId = newTab.itemId;		

		me.onView();
		
//		if(tabId == 'tabpanel_01'){
//			me.onView_01();
//		} else if(tabId == 'tabpanel_04'){
//			me.onView_04();
//		} else if(tabId == 'tabpanel_warehouseItemLocation') {
//			me.onView_warehouseItemLocation();
//		}
	},
	onBtn_Add01: function(btn) {
		var me = this;
		
		var grid = btn.up('grid');
		var store = grid.getStore();
	
		var record = {
			FACTORY_CODE: gFactoryCode,
			WAREHOUSE_CODE: me.getView().down('#cbo_Warehouse').getValue(),
			WL_CODE: '',
			WL_NAME: '',
			WL_DESC: ''			
		};
		
		store.add(record);
		
	},

	onBtn_Add02: function(btn) {
		var me = this;
		
		var grid = btn.up('grid');
		var store = grid.getStore();
	
		var record = {
			FACTORY_CODE: gFactoryCode,
			WORKORDER_CODE: '',
			WORKORDER_NAME: '',
			IUD: 'IU',
			OPMAN_CODE: gUserId
		};
		
		store.add(record);
		
		onCellEditFocus2(store.getCount()-1, 1, grid);
	},

	onBtn_Add03: function(btn) {
		var me = this;

		var win;		
		if (!win) {
			win = Ext.create('iPlusERP.view.CO.WCO500.WCO501_WIN01');
			win.getController().pCtrl = me;
			win.getController().pLocation = btn.up('grid');
			win.getController().pParam1 = '';
			win.getController().pParam2 = '';
			win.getController().onView();
		}
		win.show();
	},

	onBtn_Add04: function(btn) {
		var me = this;

		var win;		
		if (!win) {
			win = Ext.create('iPlusERP.view.common.window.FrmCO304_Window');
			win.getController().pCtrl = me;
			win.getController().pLocation = btn.up('grid');
			win.getController().pOverapFlag = false;
			win.getController().pParam1 = '';
			win.getController().pParam2 = '';
			win.getController().pParam3 = '';
		}
		win.show();
		win.getController().onView2();
	},
	
	onBtn_Add05: function(btn) {
		var me = this;
		var grid = me.getView().down('#grid_06');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];
		var win;	
		if(!sm){
			Ext.Msg.alert('알림', '층을 선택해주세요.');
			return;
		}
		if (!win) {
			win = Ext.create('iPlusERP.view.MA.WMA600.WMA621_WIN_VW');
			win.getController().pCtrl = me;
			win.getController().pLocation = btn.up('grid');
			win.getController().pParam1 = sm;
			win.getController().pParam2 = '0';
			win.getController().pParam3 = '';
		}
		win.show();
		win.getController().onView_01();
	},
	
	/*===============탭 1번 창고 보관위치 정의 insert(Rack 생성) ===================*/
	onSet_Draw:function (pLocation, record, color){
		var me = this;
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];
		var drawPanel = document.getElementById('drawPanel');
		var Container = document.querySelector('#drawPanel');
		var fourChildNode = Container.querySelector('.simple-source2');
		var fourChildNode2 = Container.querySelector('.simple-source3');
		me.getView().down('#PRackNum').setValue(record.RACK_NUMBER); // Rack_NUMBER,빈값이면 새로생성
		me.getView().down('#row').setValue(record.LOT_ROW); // 행
		me.getView().down('#cell').setValue(record.LOT_COL); // 층
		me.getView().down('#RangeSlider').setValue(record.SILDER);//창고 선 굵기
		me.getView().down('#Width_Flag').setValue(record.GBN);//창고의 가로/세로 유무
		me.getView().down('#RACK_ID').setValue(record.RACK_ID); //빈값이면 새로생성
		me.getView().down('#Rect_X').setValue(record.RACK_X); //마우스 좌표값 X축
		me.getView().down('#Rect_Y').setValue(record.RACK_Y);//마우스 좌푝값 Y축
		const Rack = me.generateRackNumber(record.LOT_ROW,record.LOT_COL, record.UPDOWN_FLAG); // Rack배열생성

//		me.RackNameCheck(record.RACK_NAME);
		var myObj = {
			WAREHOUSE_CODE: sm.get('WAREHOUSE_CODE'),
			FACTORY_CODE: gFactoryCode,
			RACK_ID:   record.RACK_ID ? record.RACK_ID : '',
			LOT_START_X: record.RACK_X,
			LOT_START_Y: record.RACK_Y,
			LOT_X: record.LOT_ROW,
			LOT_Y: record.LOT_COL,
			RACK_NAME: record.RACK_NAME,
			RACK_NUMBER: record.RACK_NUMBER ? record.RACK_NUMBER : '',
			LOT_ROW: record.SILDER,
			LOT_INFO: record.GBN,
			LAYER: '',
			COLOR: color,
			WIDTH: record.WIDTH,
			HEIGHT: record.HEIGHT,
			UPDOWN_FLAG: record.UPDOWN_FLAG,
			OPMAN_CODE: gUserId  ,
			IRU: 'IU'
		}
		
		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/MA/WMA600/jvFrmLOT_DRAW_IUD',
			method: 'POST',
			params: { 
				data: Ext.util.JSON.encode(myObj)
			},
			success : function(response) {
				me.onReg_locationInfo(Rack,record.RACK_NAME);
				
			},
			failure : function(){
				Ext.Msg.alert('알림', '등록하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
			}
		});
	},

	//TCO102L INSERT
	onReg_locationInfo:function(Rack,Name, record){
		var me = this;
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];
		if(me.modifyFlag) {//수정
			me.onReg_addedLocation(Rack, record);
		} else {//신규
			me.onReg_newLocationInfo(Rack);
		}
	
	},
	/* RACK_NAME중복 여부 체크 */
	RackNameCheck:function(Name){
		var me = this;
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];
		
		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/MA/WMA600/jvLOT_DRAW_NAMECHECK',
			params: {
				WAREHOUSE_CODE: sm.get('WAREHOUSE_CODE'),
				RACK_NAME: Name,
			},
			async: false,
			success : function(response) {
				var obj = JSON.parse(response.responseText);
				if(obj.length != 0){
					Ext.Msg.alert('알림', '이미등록된 Rack명칭입니다.');
					return false;
				}else{
				}
			},
			failure : function(){
				
			}
		});
	},
	
	/*수정시(창고 더블클릭) 기존의 정보로 update*/
	onSet_DrawModf: function (pLocation, record, color){
		var me = this;
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];
		var drawPanel = document.getElementById('drawPanel');
		var Container = document.querySelector('#drawPanel');
		var fourChildNode = Container.querySelector('.simple-source2');
		var fourChildNode2 = Container.querySelector('.simple-source3');
		me.getView().down('#PRackNum').setValue(record.RACK_NUMBER);
		me.getView().down('#row').setValue(record.LOT_ROW);
		me.getView().down('#cell').setValue(record.LOT_COL);
		me.getView().down('#RangeSlider').setValue(record.SILDER);
		me.getView().down('#Width_Flag').setValue(record.GBN);
		me.getView().down('#PRackNum').setValue(record.RACK_NUMBER);
		me.getView().down('#RACK_ID').setValue(record.RACK_ID);
		me.getView().down('#Rect_X').setValue(record.RACK_X);
		me.getView().down('#Rect_Y').setValue(record.RACK_Y);
		const Rack = me.generateRackNumber(record.LOT_ROW,record.LOT_COL, record.UPDOWN_FLAG);
		
		var myObj = {
				WAREHOUSE_CODE: sm.get('WAREHOUSE_CODE'),
				FACTORY_CODE: gFactoryCode,
				RACK_ID:   record.RACK_ID ? record.RACK_ID : '',
				RACK_NAME: record.RACK_NAME ? record.RACK_NAME : '',
				LOT_START_X: record.RACK_X,
				LOT_START_Y: record.RACK_Y,
				LOT_X: record.LOT_ROW,
				LOT_Y: record.LOT_COL,
				LOT_NAME: record.RACK_NAME,
				RACK_NUMBER: record.RACK_NUMBER,
				LOT_ROW: record.SILDER,
				LOT_INFO: record.GBN,
				LAYER: '',
				COLOR: color,
				WIDTH: record.WIDTH,
				HEIGHT: record.HEIGHT,
				UPDOWN_FLAG: record.UPDOWN_FLAG,
				OPMAN_CODE: gUserId  ,
				IRU: 'IU'
		}
		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/MA/WMA600/jvFrmLOT_DRAW_IUD',
			method: 'POST',
			params: { 
				data: Ext.util.JSON.encode(myObj)
			},
			success : function(response) {
				me.modifyFlag = true;
				me.onReg_locationInfo(Rack,record.RACK_NAME, record);
			},
			failure : function(){
				Ext.Msg.alert('알림', '등록하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
			}
		});
	},
	
	onDelete_savedRackInfo: function(record, warehouseCode) {
		var me = this;
		var colUnicode = record.LOT_COL-1+65 //유니코드 변환
		,	rowCnt = record.LOT_ROW;
		var colChar = String.fromCharCode(colUnicode);
		
		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/MA/WMA620/jvWMA621_01_D',
			method: 'POST',
			params: { 
				FACTORY_CODE: gFactoryCode,
				PLANT_CODE: gPlantCode,
				WAREHOUSE_CODE: warehouseCode,
				RACK_ID: record.RACK_ID,
				COL_CHAR: colChar,
				RACK_CNT: rowCnt,//rackNumber 이상인 것 삭제
				OPMAN_CODE: gUserId
			},
			success : function(response) {
				me.onView();
			},
			failure : function(){
				Ext.Msg.alert('알림', '등록하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
			}
		});
	},
	
	/*javascript mouseup event ,창고 모형을 드래그한 후 마우스를 떼는순간 실행. 창고 위치조정*/
	onSet_Draw2:function (id){
		var me = this;
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];
		var drawPanel = document.getElementById('drawPanel');
		var Container = document.querySelector('#drawPanel');
		var fourChildNode = Container.querySelector('.simple-source2');
		var fourChildNode2 = Container.querySelector('.simple-source3');
		
		let RACK_ID = me.divId.split('/')[0];
		let rack = me.divId.split('/')[1];
		let rowCnt = me.divId.split('/')[2];
		let cellCnt = me.divId.split('/')[3];
		let widflag = me.divId.split('/')[4];
		let silder = me.divId.split('/')[8];
		let color = me.divId.split('/')[9];
		let width = me.divId.split('/')[10];
		let height = me.divId.split('/')[11];
		let name = me.divId.split('/')[12];
		let updownFlag = me.divId.split('/')[14];

		var x =  me.getView().down('#Rect_X').getValue();
		var y =  me.getView().down('#Rect_Y').getValue();
		Ext.MessageBox.show({
			title:'알림',
		 	msg: ' 수정하시겠습니까? ',
		 	buttons: Ext.Msg.YESNO,
		 	icon: Ext.MessageBox.INFO,
		 	buttonText:{ 
		 		yes: '예(Y)', 
		 		no: '아니요(N)' 
		 	},
		 	fn: function(btn){
		 		if (btn == 'yes'){
					var myObj = {
							WAREHOUSE_CODE: sm.get('WAREHOUSE_CODE'),
							FACTORY_CODE: gFactoryCode,
							RACK_ID:   RACK_ID,
							RACK_NAME:   name,
							LOT_START_X: x ? x : me.translationX  ,
							LOT_START_Y: y ? y : me.translationY  ,
							LOT_X: rowCnt,
							LOT_Y: cellCnt,
							LOT_NAME: name ,
							RACK_NUMBER: rack,
							LOT_ROW: silder,
							LOT_INFO: widflag,
							LAYER: '',
							COLOR: color,
							WIDTH: width,
							HEIGHT: height,
							UPDOWN_FLAG: updownFlag,
							OPMAN_CODE: gUserId  ,
							IRU: 'IU'
					}
					Ext.Ajax.request({
						url: Ext.manifest.api_url + '/com/MA/WMA600/jvFrmLOT_DRAW_IUD',
						method: 'POST',
						params: { 
							data: Ext.util.JSON.encode(myObj)
						},
						success : function(response) {
							Ext.Msg.alert('알림','수정되었습니다.');
							me.onView();
//							me.onReg_newLocationInfo(Rack,record.RACK_NUMBER);
						},
						failure : function(){
							Ext.Msg.alert('알림', '등록하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
						}
					});
			 	} else {
					me.onView();
			 	}
		 	}
		});
	},
	
	/*3번탭의 각 Rack별 창고에 있는 품목의 갯수를 표현해주는 함수*/
	onSet_Material_Draw: function() {
		var me = this;
		var Search = me.getView().down('#tf_Search_rack').getValue();
		var Warecode = me.getView().down('#cbo_Warehouse3').getValue();
		const drawShow = document.getElementById('drawShow4');
		me.getView().down('#ModFlag').setValue(false);
		var row = [];
		var col = [] ;
		var rack ;
		var Container = document.querySelector('#drawPanel4');
		var store = this.getViewModel().getStore('MaterialStore2');
		store.load({
			params: {
				WAREHOUSE_CODE: Warecode,
				ITEM_CODE: Search
			},
			callback: function(records, op, success) {
				if (success) {
					if(records.length == 0) {
						/*기존에 그려진 div가있으면 초기화*/
						while (Container.firstChild) {
							Container.removeChild(Container.firstChild);
						}
						while (drawShow.firstChild) {
							drawShow.removeChild(drawShow.firstChild);
						}
						return;
					}else{
						while (Container.firstChild) {
							 Container.removeChild(Container.firstChild);
						}
						while (drawShow.firstChild) {
							 drawShow.removeChild(drawShow.firstChild);
						}
						
						for (var i = 0; i < records.length; i++) {
							var record = records[i];
							row.push(record.get('LOT_X'));
							col.push(record.get('LOT_Y'));
							var RackRow = '';
							RackRow = me.getRackRow(record.get('LOT_X'), record.get('LOT_Y'),Warecode);
							x_pos = record.get('LOT_START_X'); 
							y_pos = record.get('LOT_START_Y');
							rect = Container.getBoundingClientRect();
							const divZone = document.createElement('div');
							if(record.get('LOT_INFO')=='0'){
								if(record.get('FLAG')=='1'){
									divZone.className = 'simple-source2';
									divZone.style.height = 'auto';
									divZone.style.float = 'left';
									divZone.style.backgroundColor = 'red';
									divZone.id = 'parentNode_' + record.get('RACK_ID');
									divZone.style.left =  x_pos + 'px';
									divZone.style.top = y_pos + 'px';
									divZone.style.position = 'absolute';
									
									var Rectangle2 = '';
									for (var j = 0; j < RackRow[0].length; j++) {
									  if (RackRow[0][j+2]) {
									  	/*각 Rack의 id에 데이터를 담음*/
									  	var id = record.get('RACK_ID') + '/' + record.get('RACK_NUMBER') + '/' + record.get('LOT_X') + '/' + record.get('LOT_Y')  
									  				+ '/' + record.get('LOT_INFO')  + '/' + + record.get('LOT_START_X')  + '/' + + record.get('LOT_START_Y')  + '/' + RackRow[0][j+2]
									  	+ '/' + record.get('LOT_ROW')+ '/' + record.get('COLOR') +'/' + record.get('WIDTH') + '/' + record.get('HEIGHT') +'/' + record.get('RACK_NAME')+'/' + record.get('WAREHOUSE_CODE')+'/' + record.get('UPDOWN_FLAG');
									    Rectangle2 += '<div class="rectangle2" id="'+id+' " style="height:'+record.get('HEIGHT')+'px; width:'+record.get('WIDTH')+'px; border-width: '+record.get('LOT_ROW')+'px; border-color: '+record.get('COLOR')+'"></div>';
									  }
									}
									//   +  '<span class="text">'+  record.get('RACK_NUMBER') +'</span>' + 
									divZone.innerHTML = Rectangle2;
									Container.append(divZone);
									//네모 도형 위에 Rack 정보 표시
//									  var el = document.createElement('span');  //text
//									  el.textContent = record.get('RACK_NAME') + '(' +record.get('RACK_NUMBER') + ')';
//									  divZone.appendChild(el);
									}else{
										divZone.className = 'simple-source2';
										divZone.style.width = record.get('WIDTH') + 'px';
										divZone.style.height = 'auto';
										divZone.style.float = 'left';
										divZone.id = 'parentNode_' + record.get('RACK_ID');
										divZone.style.left =  x_pos + 'px';
										divZone.style.top = y_pos + 'px';
										divZone.style.position = 'absolute';
										var Rectangle2 = '';
										for (var j = 0; j < RackRow[0].length; j++) {
									    if (RackRow[0][j+2]) {
											/*각 Rack의 id에 데이터를 담음*/
											var id = record.get('RACK_ID') + '/' + record.get('RACK_NUMBER') + '/' + record.get('LOT_X') + '/' + record.get('LOT_Y') 
														+ '/' + record.get('LOT_INFO')  + '/' + + record.get('LOT_START_X')  + '/' + + record.get('LOT_START_Y')  + '/' + RackRow[0][j+2]
											+ '/' + record.get('LOT_ROW')+ '/' + record.get('COLOR') +'/' + record.get('WIDTH') + '/' + record.get('HEIGHT')+'/' + record.get('RACK_NAME') +'/' + record.get('WAREHOUSE_CODE');
											Rectangle2 += '<div class="rectangle2" id="'+id+' " style="height:'+record.get('HEIGHT')+'px; width:'+record.get('WIDTH')+'px; border-width: '+record.get('LOT_ROW')+'px; border-color: '+record.get('COLOR')+'  !important"></div>';
									    }
									}
									//   +  '<span class="text">'+  record.get('RACK_NUMBER') +'</span>' + 
									divZone.innerHTML = Rectangle2;
									Container.append(divZone);
//									  var el = document.createElement('span');  //text
//									  el.textContent = record.get('RACK_NAME') + '(' +record.get('RACK_NUMBER') + ')';
//									  divZone.appendChild(el);
									}
							}else{
								if(record.get('FLAG')=='1'){
									divZone.className = 'simple-source3';
									divZone.style.width = record.get('WIDTH')  + 'px';
									divZone.style.height = 'auto';
									divZone.style.float = 'left';
									divZone.style.backgroundColor = 'red';
									divZone.style.left =  x_pos + 'px';
									divZone.style.top = y_pos + 'px';
									divZone.style.position = 'absolute';
									var Rectangle2 = '';
									for (var j = 0; j < RackRow[0].length; j++) {
									  if (RackRow[0][j+2]) {
									  	/*각 Rack의 id에 데이터를 담음*/
									  	var id = record.get('RACK_ID') + '/' + record.get('RACK_NUMBER') + '/' + record.get('LOT_X') + '/' + record.get('LOT_Y') + '/' 
									  	+ record.get('LOT_INFO')  + '/' + + record.get('LOT_START_X')  + '/' + + record.get('LOT_START_Y')  + '/' + RackRow[0][j+2]
									  	+ '/' + record.get('LOT_ROW')+ '/' + record.get('COLOR') +'/' + record.get('WIDTH') + '/' + record.get('HEIGHT')+'/' + record.get('RACK_NAME') +'/' + record.get('WAREHOUSE_CODE');
									      Rectangle2 += '<div class="rectangle3" id="'+id+' " style="height:'+record.get('HEIGHT')+'px; width:'+record.get('WIDTH')+'px; border-width: '+record.get('LOT_ROW')+'px; border-color: '+record.get('COLOR')+'  !important"></div>';
											
									  }
									}
									divZone.innerHTML = Rectangle2;
									Container.append(divZone);
//									  var el = document.createElement('span');  //text
//									  el.textContent = record.get('RACK_NAME') + '(' +record.get('RACK_NUMBER') + ')';
//									  divZone.appendChild(el);
								}else{
									divZone.className = 'simple-source3';
									divZone.style.width = record.get('WIDTH') + 'px';
									divZone.style.height = 'auto';
									divZone.style.float = 'left';
									divZone.style.left =  x_pos + 'px';
									divZone.style.top = y_pos + 'px';
									divZone.style.position = 'absolute';
									var Rectangle2 = '';
									for (var j = 0; j < RackRow[0].length; j++) {
										if (RackRow[0][j+2]) {
											/*각 Rack의 id에 데이터를 담음*/
											var id = record.get('RACK_ID') + '/' + record.get('RACK_NUMBER') + '/' + record.get('LOT_X') + '/' + record.get('LOT_Y') + '/' 
											+ record.get('LOT_INFO')  + '/' + + record.get('LOT_START_X')  + '/' + + record.get('LOT_START_Y')  + '/' + RackRow[0][j+2]
											+ '/' + record.get('LOT_ROW')+ '/' + record.get('COLOR') +'/' + record.get('WIDTH') + '/' + record.get('HEIGHT')+'/' + record.get('RACK_NAME') +'/' + record.get('WAREHOUSE_CODE');
											Rectangle2 += '<div class="rectangle3" id="'+id+' " style="height:'+record.get('HEIGHT')+'px; width:'+record.get('WIDTH')+'px; border-width: '+record.get('LOT_ROW')+'px; border-color: '+record.get('COLOR')+'  !important"></div>';
										}
									}
									divZone.innerHTML = Rectangle2;
									Container.append(divZone);
//									  var el = document.createElement('span');  //text
//									  el.textContent = record.get('RACK_NAME') + '(' +record.get('RACK_NUMBER') + ')';
//									  divZone.appendChild(el);
								}
							}
						}			
					}
				}
			}
		});
	},

	onSet_WORK: function (grid, pStore) {
		var me = this;

		var store = grid.getStore();
		var records = [];
		pStore.each(function (record, index) {
			record.set('WORKORDER_CODE', me.rRecord.get('WORKORDER_CODE'));
			record.set('WORKORDER_SEQ', 0);
			record.set('WORK_SEQ', 0);
			record.set('LAST_FLAG', false);
			record.set('OUTORDER_FLAG', false);
			record.set('INSPECT_FLAG', false);
			records.push(record);
		});
		store.add(records);
	},

	/*마우스 줌인/아웃 이벤트*/
	onMouseWheel:function(e){
		var me = this;
		var draw = document.querySelector('.drawPanel');
		let zoom = 1;
		var ZOOM_SPEED = 0.0;
		if (e.deltaY < 0) {
			ZOOM_SPEED = 0.1;
			draw.style.transform = `scale(${(zoom += ZOOM_SPEED)})`;
		} else {
			ZOOM_SPEED = 0.1;
		    draw.style.transform = `scale(${(zoom -= ZOOM_SPEED)})`;
		}
	},
	/*열,층을 입력받아 Rack배열을 생성하는 함수*/
	generateRackNumber: function(rowCnt, cellCnt, updownGbn) {
		var me = this;
		var grid = me.getView().down('#grid_01');
		var sm = grid.getSelectionModel().getSelection()[0];
		var Warehouse = sm.get('WAREHOUSE_CODE');
		
		var PRackNum = me.getView().down('#PRackNum').getValue();
		const values = [];
		let currLetter = 'a';
		/* 상하좌우 반전 플래그 추가
		 * 상좌: ABCD4321
		 * 하우: DCBA1234
		*/
		if(updownGbn == '0') {
			//87654321
			for (let i=cellCnt-1; i>=0; i--) {
				 //열 알파벳 추가
				 //ABCDE
				 const row = [];
				 for (let j=0; j<rowCnt; j++) {
					 //행번호
					 const number = (i + 1).toString().padStart(2, '0');
					 //열 알파벳
					 let letter = currLetter;
					 if (j >= 26) { // if a-z -> aa....az, 26 = A-Z
						 const firstLetter = String.fromCharCode(Math.floor(j / 26) + 96);
						 const secondLetter = String.fromCharCode((j % 26) + 97);
						 letter = firstLetter + secondLetter;
					 } else {
						 letter = String.fromCharCode(currLetter.charCodeAt(0) + j);
					 }
					 row.push(letter + number);
				 }
				 values.push(row);
			}
		} else {
			//12345678
			for (let i=cellCnt-1; i>=0; i--) {
				const row = [];
				//EDCBA
				for (let j=rowCnt-1; j>=0; j--) {
					//행번호
					const number = (i + 1).toString().padStart(2, '0');
					//열 알파벳
					let letter = currLetter;
					if (j >= 26) { // if a-z -> aa....az, 26 = A-Z
						 const firstLetter = String.fromCharCode(Math.floor(j / 26) + 96);
						 const secondLetter = String.fromCharCode((j % 26) + 97);
						 letter = firstLetter + secondLetter;
					} else {
						 letter = String.fromCharCode(currLetter.charCodeAt(0) + j);
					}
					row.push(letter + number);
				}
				values.push(row);
			}
		}
//		 console.log(values)
		return values.map(function(row, i) {
			 return [Warehouse].concat(PRackNum, row);
		});
	},
	/*열을 입력받아 Rack배열(알파벳)을 생성하는 함수*/
	getRackRow: function(rowCnt, cellCnt, warehouseCode) {
		var me = this;
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		var sm = me.rRecord;
		
		var Warehouse = warehouseCode;
		var PRackNum = me.getView().down('#PRackNum').getValue()
//        	var Warehouse =  me.getView().down('#cbo_Warehouse2').getValue()
//        	var PRackNum =  me.getView().down('#PRackNum').getValue()
		const values = [];
		let currLetter = 'a'; //알파벳 a부터 시작
			const row = [];
			for (let j = 0; j < rowCnt; j++) {
				let letter = currLetter; //currLetter에 더해준 문자
				if (j >= 26) { // if a-z -> aa....az, 26 = A-Z
					//아스키코드번호를 받아 문자열을 구성, j가26을 넘으면 다시 a(96)으로 시작,두번째부터는 b(97)
					const firstLetter = String.fromCharCode(Math.floor(j / 26) + 96);
					const secondLetter = String.fromCharCode((j % 26) + 97);
					letter = firstLetter + secondLetter;
				} else {
					letter = String.fromCharCode(currLetter.charCodeAt(0) + j); // UTF-16에 j를 더함
				}
				row.push(letter);
			}
			values.push(row);
			
		return values.map(function(row, i) {
//              const number = (rowCnt - i).toString().padStart(3, '0'); // 001,002
			return  [Warehouse].concat(PRackNum,row);  // concat = 순서대로 값을 붙여 새로운 배열 생성
		});
	},
	
	onSelect: function(rowModel, record, index, eOpts) {
		var me = this;

		var grid = rowModel.view.grid;
		var warcode = record.get('WAREHOUSE_CODE');
		if (grid.itemId == 'grid_01') {
			me.rSelect = index;
			me.rRecord = record;
			me.onLsb_GetDocuInfo(warcode);
			var Container = document.querySelector('#drawPanel');
			var RackChildNode = Container.querySelectorAll('.simple-source2'); 
			var RackChildNode2 = Container.querySelectorAll('.simple-source3'); 
			var DrawShow = document.querySelector('#drawShow');
			var RackChildNode3 = DrawShow.querySelector('.simple-source'); 
			var divId = [];
			var RectdivId = '';
			var divId_main = [];
			var RectdivId_main = '';
			var selectId_main = '';
		} else if (grid.itemId == 'grid_02') {
			me.rRecord = record;
			me.rSelect = index;
		} else if (grid.itemId == 'grid_08') {
			me.rRecord = record;
			me.rSelect = index;
		    me.onView_02();
		} else if(grid.itemId == 'grid_chooseLocation') {
			me.rRecord = record;
			me.rSelect = index;
		
			me.onViewDetail_loadedItem();
		} else if(grid.itemId == 'grid_warehouseItemLocation') {
			me.rRecord = record;
			me.showSelectedLayer(record);
			//deffered
		}
	},
	
	/*렉 저장버튼, 현재 비활성화*/
	onRegRack:function(btn){
		var me = this;
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];
		var Warehouse = sm.get('WAREHOUSE_CODE');
		var PRackNum = me.getView().down('#PRackNum').getValue();
		var Width_Flag = me.getView().down('#Width_Flag').getValue();
		var drawPanel = document.getElementById('drawPanel');
		var Container = document.querySelector('#drawPanel');
		var x =  me.getView().down('#Rect_X').getValue();
		var y =  me.getView().down('#Rect_Y').getValue();
		var fourChildNode = Container.querySelector('.simple-source2');
		var fourChildNode2 = Container.querySelector('.simple-source3');
		var RACK_ID = me.getView().down('#RACK_ID').getValue() ?  me.getView().down('#RACK_ID').getValue() : '';
		if(!fourChildNode && !fourChildNode2){
			Ext.Msg.alert('알림', '생성된 창고장보가 없습니다.');
			return;
		}
		var iu = me.getView().down('#ModFlag').getValue() ? 'IU' : 'DD';
		var div = document.getElementById("simple-source2") ? document.getElementById("simple-source2") : document.getElementById("simple-source3");
		var row = me.getView().down('#row').getValue();
		var line = me.getView().down('#RangeSlider').getValue();
		var cell = me.getView().down('#cell').getValue();
		let id = me.divId.split('/')[0];
		let rack = me.divId.split('/')[1];
		let regRow = me.divId.split('/')[2];
		let regCol = me.divId.split('/')[3];
		let updownFlag = me.divId.split('/')[14];
		const Rack = me.generateRackNumber(row ? row :regRow, cell ? cell : regCol);
		var items = [];
		Ext.MessageBox.show({
			title:'알림',
			msg: ' 저장하시겠습니까? 생성된 창고 1개씩만 저장됩니다.',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.INFO,
			buttonText:{ 
				yes: '예(Y)', 
				no: '아니요(N)' 
			      
			},
			fn: function(btn){
				if (btn == 'yes'){
					var myObj = {
							WAREHOUSE_CODE: Warehouse,
							FACTORY_CODE: gFactoryCode,
							RACK_ID: '임시',
							RACK_ID:  me.divId ? id : RACK_ID,
							LOT_START_X: x ? x : me.translationX ,
							LOT_START_Y: y ? y : me.translationY,
							LOT_X: row ? row : regRow,
							LOT_Y: cell ? cell : regCol,
							LOT_NAME: PRackNum ? PRackNum : rack,
							RACK_NUMBER: PRackNum ? PRackNum : '',
							LOT_ROW: line,
							LOT_INFO: Width_Flag ? 1 : 0,
							LAYER: 'NewRectTest',
							COLOR: 'black',
							UPDOWN_FLAG: updownFlag,
							OPMAN_CODE: gUserId  ,
							IRU: iu
					}
					Ext.Ajax.request({
						url: Ext.manifest.api_url + '/com/MA/WMA600/jvFrmLOT_DRAW_IUD',
						method: 'POST',
						params: { 
							data: Ext.util.JSON.encode(myObj)
						},
						success : function(response) {
							me.onReg_newLocationInfo(Rack,PRackNum);
						},
						failure : function(){
						Ext.Msg.alert('알림', '등록하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
						}
					});
				}
			}
    	});
	},
	
	onView: function() {
		var me = this;
		
		var draw = document.getElementById('drawPanel');
		var rect = document.getElementsByClassName('rectangle');
		var scene = me.getView().down('#drawShow');
		var tabpanel = me.getView().down('#tabpanel_Main');
		var warcode = me.getView().down('#cbo_Warehouse').getValue();
		if (tabpanel.getActiveTab().getItemId() == 'tabpanel_01') {
			me.getView().down('#row').setValue(0);
			me.getView().down('#cell').setValue(0);
			me.getView().down('#PRackNum').setValue('');
			me.getView().down('#RACK_ID').setValue('');
			me.getView().down('#RangeSlider').setValue(1);
			me.getView().down('#Rect_X').setValue(0);
			me.getView().down('#Rect_Y').setValue(0);
			me.getView().down('#Width_Flag').setValue(false);
			me.onView_01();
		} else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_02') {
		} else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_03') {
			me.onView_02();
		} else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_04') {
			me.onView_04();
			
		} else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_SetLocationByItem') {
			me.onView_chooseLocation();
		} else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_warehouseItemLocation') {
			me.onView_warehouseItemLocation();
		}
	},
	onView_04:function(){
		var me = this;
		var warcode = me.getView().down('#cbo_Warehouse4').getValue()
		me.onLsb_GetDocuInfo(warcode);
		
	},
	
	onView_01: function () {
		var me = this;
		if (!me.getView().down('#cbo_Warehouse').getValue()) {
			Ext.Msg.alert('알림', '창고를 선택하세요.');
			return;
		}
		
		var grid = me.getView().down('#grid_01');
		var store = me.getViewModel().getStore('gridStore_01');
		
		store.load({
			params: {
				WAREHOUSE_CODE: me.getView().down('#cbo_Warehouse').getValue(),
				LOCATION_NAME : '',
				MATERIAL_QUALITY :'',
				
			},
			callback: function(records, op, success) {
				if (success) {
					grid.getView().refresh();
					grid.getSelectionModel().select(me.rSelect);
				} else {
				}
			}
		});
	},
	
	/* 품목 Rack 일괄매칭 탭의  우측 그리드 */
	onView_02: function () {
		var me = this;
		var grid2 = me.getView().down('#grid_08');
		var sm2 = grid2.getSelectionModel().getSelection()[0];
		
		var grid = me.getView().down('#grid_02');
		var store = me.getViewModel().getStore('gridStore_02');
		if (!me.getView().down('#cbo_Warehouse2').getValue()) {
			Ext.Msg.alert('알림', '창고를 선택하세요.');
			return;
		}
		if (!sm2) {
			Ext.Msg.alert('알림', '위치식별 코드를 선택하세요.');
			return;
		}
		
		
		store.load({
			params: {
				WAREHOUSE_CODE: me.getView().down('#cbo_Warehouse2').getValue(),
				RACK_ID : sm2.get('RACK_ID'),
				MATERIAL_QUALITY: me.getView().down('#tf_materialQuality').getValue(),
				WL_NAME: sm2.get('WL_NAME'),
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						me.getViewModel().getStore('gridStore_03').removeAll();
						me.getViewModel().getStore('gridStore_04').removeAll();
						return;
					}

					var record = store.findRecord('WL_CODE', (me.rRecord) ? me.rRecord.get('WL_CODE') : '');
					if (record) {						
						me.rSelect = store.indexOf(record);
					} else {
						me.rSelect = 0;
					}
					
					grid.getView().refresh();
//					grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
					// grid.getView().focusRow(me.rSelect);
					grid.getSelectionModel().select(me.rSelect);
					me.onView_03();
				}
			}
		});
	},
	/*품목 Rack 일괄매칭 탭의 RACK_NAME 엔터키 이벤트, 키가 눌리는 순간 해당 창고와 품목을 조회*/
	onView_03: function () {
		var me = this;

		var warcode = me.getView().down('#cbo_Warehouse2').getValue();
		var store = me.getViewModel().getStore('store3');
		if(me.getView().down('#tf_RackName').getValue()===''){
			Ext.Msg.alert('알림', '보관 Rack을 입력해주세요.');
			return ;
		}
	    const drawShow = document.getElementById('drawShow3');
		  
		store.load({
			params: {
				WAREHOUSE_CODE: warcode,
				RACK_NAME:  me.getView().down('#tf_RackName').getValue(),
				
			},
			callback: function(records, op, success) {
				if (success) {
				    if (records.length == 0) {
				    	 while (drawShow.firstChild) {
						        drawShow.removeChild(drawShow.firstChild);
						    }
				    	 
				        return;
				    }
				    var rec = records[0];
				    var MaterialList = [];
				    store.each(function(record) {
						if (record.get('FLAG')=='1') {
							MaterialList.push(record);
						}
					});
				    const RectalngeZone = document.createElement('div');
				    var Rectangle = '';
				    var Rack_id = rec.get('RACK_ID');
				    var rowCnt = rec.get('LOT_X');
				    var cellCnt = rec.get('LOT_Y');
			    	//재조회
				    const Rack = me.generateRackNumber(rowCnt,cellCnt)
				    while (drawShow.firstChild) {
				        drawShow.removeChild(drawShow.firstChild);
				    }
				    for (var i=0; i<  cellCnt ; i++){
				        for(var j=0; j < rowCnt; j++){
				        	var rectId = rec.get('ID').split('/');
				        	rectId.pop();
				        	const updatedRectId = rectId.join('/');
				            Rectangle += '<div class="rectangle" id="' + updatedRectId + '/' +  rec.get('RACK_NUMBER') +'-' + Rack[i][j+2].toUpperCase() + '">' + Rack[i][j+2].toUpperCase() + '</div>';
				        }
				        Rectangle += '<br>'
				    }	
				    RectalngeZone.className = 'simple-source';
				    RectalngeZone.style.width = (rowCnt * 40) + 10 + 'px';
				    RectalngeZone.style.height = '40px';
				    RectalngeZone.style.lineHeight = '50%';
				    RectalngeZone.style.margin = 'auto';
				    RectalngeZone.style.textAlign = 'center';
				    RectalngeZone.style.top = '30%';
				    RectalngeZone.style.left = '30%';
				    RectalngeZone.innerHTML = Rectangle;
				    drawShow.append(RectalngeZone);
				   
					
				    me.onView_DrawGrid(warcode,Rack_id)
				    me.onView_DrawMaterial(MaterialList);
				}
			}
		});
	},
	onView_chooseLocation: function() {

		var me = this;

		if (!me.getView().down('#cbo_Warehouse5').getValue()) {
			Ext.Msg.alert('알림', '창고를 선택하세요.');
			return;
		}

		var grid = me.getView().down('#grid_chooseLocation');
		var store = me.getViewModel().getStore('gridStore_chooseLocation');
		
		store.load({
			params: {
				WAREHOUSE_CODE: me.getView().down('#cbo_Warehouse5').getValue(),
				LOCATION_NAME : me.getView().down('#tf_LocationName2').getValue()
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						me.getViewModel().getStore('gridStore_loadingItem').removeAll();//
						me.getViewModel().getStore('gridStore_loadedItem').removeAll();//
						return;
					}

					var record = store.findRecord('WL_CODE', (me.rRecord) ? me.rRecord.get('WL_CODE') : '');
					if (record) {						
						me.rSelect = store.indexOf(record);
					} else {
						me.rSelect = 0;
					}
					
					grid.getView().refresh();
					grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
					// grid.getView().focusRow(me.rSelect);
					grid.getSelectionModel().select(me.rSelect);
				}
			}
		});
	
	},
	
	onView_loadingItem: function() {
		var me = this;
		
		var grid = this.getView().down('#grid_loadingItem');		
		var store = this.getViewModel().getStore('gridStore_loadingItem');
		
		store.load({
			params: {
				MATERIAL_FLAG: (me.getView().down('#combo_01').getValue()) ? me.getView().down('#combo_01').getValue() : '',
				MATERIAL_CODE: '',
				MATERIAL_NAME: me.getView().down('#tf_SearchLoadingItem').getValue(),
				MATERIAL_SPEC: '',
				ITEM_KIND1: (me.getView().down('#combo_02').getValue()) ? me.getView().down('#combo_02').getValue() : '',
				ITEM_KIND2: (me.getView().down('#combo_03').getValue()) ? me.getView().down('#combo_03').getValue() : '',
				ITEM_KIND3: (me.getView().down('#combo_04').getValue()) ? me.getView().down('#combo_04').getValue() : '',
				USE_FLAG: (me.getView().down('#combo_05').getValue()) ? me.getView().down('#combo_05').getValue() : '',
				PLANT_CODE: (me.getView().down('#cbf_PLANT4').getValue()) ? me.getView().down('#cbf_PLANT4').getValue() : '',
				WAREHOUSE_CODE: me.rRecord.get('WAREHOUSE_CODE'),
				WL_CODE: me.rRecord.get('WL_CODE')
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}

					grid.getView().refresh();
				}
			}
		});
	},
	
	onView_warehouseItemLocation: function() {
		var me = this;
		
		var warehouseCode = me.getView().down('#cbo_Warehouse6').getValue();
		if (!warehouseCode) {
			Ext.Msg.alert('알림', '창고를 선택하세요.');
			return;
		}

		var grid = me.getView().down('#grid_warehouseItemLocation');
		var store = me.getViewModel().getStore('gridStore_warehouseItemLocation');
		grid.store.sorters.clear();

		store.load({
			params: {
				WAREHOUSE_CODE: warehouseCode,
				SEARCH_ITEM_NAME : me.getView().down('#tf_Search1').getValue()
			},
			callback: function(records, op, success) {
				if (success) {
					me.onLsb_GetDocuInfo_drawPanel3(warehouseCode);
					if (records.length == 0) {
						return;
					}

					grid.getView().refresh();
				}
			}
		});
	},
	
	/*품목위치 그려주는 함수*/
	onView_DrawMaterial:function(MaterialList){
		var me = this;
	    const drawShow = document.getElementById('drawShow3');
	    var RackChildNode = drawShow.querySelectorAll('.simple-source'); 
		var store = me.getViewModel().getStore('MaterialStore');
		var warcode = me.getView().down('#cbo_Warehouse2').getValue();
		var grid = me.getView().down('#grid_08');
		var sm = grid.getSelectionModel().getSelection()[0];
		store.load({
			params: {
				WAREHOUSE_CODE: warcode,
				RACK_NAME:  me.getView().down('#tf_RackName').getValue(),
				
			},
			callback: function (records, op, success) {
				  if (success) {
				    if (records.length == 0) {
				      return;
				    }
				    for(var i =0; i < records.length; i++){
				    	var rec = records[i];

				    	  var matchingIndex = MaterialList.findIndex(record => record.data.WL_NAME === rec.data.WL_NAME);
				    	  if (matchingIndex !== -1) {
				    	    MaterialList[matchingIndex].data.COUNT_MATERIAL = parseInt(rec.data.COUNT_MATERIAL, 10);
				    	  }
				    	}

				    	if (RackChildNode) {
					      RackChildNode.forEach(function (rackNode) {
					          rackNode.childNodes.forEach(function (childNode) {
					          RectdivId_main = childNode.id;
					          if (RectdivId_main !== '') {
					            const matchingRecord = MaterialList.find(record => record.data.ID === RectdivId_main);
					            if (matchingRecord) {
					            	const targetElement = drawShow.querySelector('.rectangle[id="' + matchingRecord.data.ID + '"]');
					            	const record = records.find(r => r.data.WL_NAME === matchingRecord.data.WL_NAME);
					            	const count = record ? record.data.COUNT_MATERIAL : 0;

					            	const itemsPerRow = 5;
					            	const numRows = Math.ceil(count / itemsPerRow);

					            	for (let row = 0; row < numRows; row++) {
					            	  var el = document.createElement('div');
					            	  el.className = 'line01_container';

					            	  let span = '';
					            	  for (let col = 0; col < itemsPerRow && (row * itemsPerRow) + col < count; col++) {
					            	    span += '<div class="line01" style="float: left;"></div>';
					            	  }

					            	  if (targetElement) {
					            	    el.innerHTML = span;
					            	    targetElement.insertAdjacentElement('afterbegin', el);
					            	  }
					            	}

					            }
					          }
					          });
					      });
						    }
				    }
				    
				  }

		});
		
	},
	/*3번탭 그리드 조회*/
	onView_DrawGrid:function(warcode,Rack_id){
		var me = this;
		var grid = me.getView().down('#grid_08');
		var store = me.getViewModel().getStore('store4');
		store.load({
			params: {
				WAREHOUSE_CODE: warcode,
				RACK_NUMBER :Rack_id,
				
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
				}
					grid.getView().refresh();
				}
		});
	},

	onViewDetail_loadedItem: function(sm) {
		var me = this;
		var grid = this.getView().down('#grid_loadedItem');		
		var store = this.getViewModel().getStore('gridStore_loadedItem');

		store.load({
			params: {
				WAREHOUSE_CODE: me.rRecord.get('WAREHOUSE_CODE').trim(),
				WL_CODE: me.rRecord.get('WL_CODE')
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
	
	onViewDetail_chooseLocation: function() {
		var me = this;
		
		//04
		var grid = this.getView().down('grid_loadedItem');		
		var store = this.getViewModel().getStore('gridStore_loadedItem');

		store.load({
			params: {
				WAREHOUSE_CODE: me.rRecord.get('WAREHOUSE_CODE').trim(),
				WL_CODE: me.rRecord.get('WL_CODE')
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
	
	onReg: function(e) {
		var me = this;
		
		var tabpanel = me.getView().down('#tabpanel_Main');
		
		if (tabpanel.getActiveTab().getItemId() == 'tabpanel_01') {
//			me.onReg2(e);
//			me.onReg_delete();
			
		} else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_02') {
		} else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_03') {
			me.onReg_02();
		} else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_SetLocationByItem'){
			me.onReg_loadedItem();
		} else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_warehouseItemLocation'){
			me.onReg_warehouseItemLocation();
		}
	},

	onReg_delete: function (btn) {
		var me = this;
		var grid = me.getView().down('#grid_01');
		var Warehouse = me.getView().down('#cbo_Warehouse2').getValue()
		var PRackNum = me.getView().down('#PRackNum').getValue();
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if(modifiedRecords.length == 0 && removedRecords.length == 0
				&& LocationRectModified){
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return ;
		}
		
		var oWlName = '';
		var items = [];
		for (var i=0; i<store.getCount(); i++) {
			var rec = store.getAt(i);

			var isThere = false;
			store.each(function (record, index) {
				if (i != index) {
					if (rec.get('WL_NAME').trim() == record.get('WL_NAME').trim()) {
						isThere = index;
						return;
					}
				}
			});

			if (isThere) {
				Ext.Msg.alert('알림', 'Location명이 중복됩니다.');
				onCellEditFocus2(isThere, 'WL_NAME', grid);
				return;
			}

			if (rec.get('WL_NAME').trim() == '') {
				onCellEditFocus2(i, 'WL_NAME', grid);
				return;
			}

			if (rec.dirty) {
				rec.set('FACTORY_CODE', gFactoryCode);
				rec.set('RACK_ID', sm.get('RACK_ID') ? sm.get('RACK_ID') : '');
				rec.set('OPMAN_CODE', gUserId);
				rec.set('IUD', 'IU');
			}
		}
		
		store.sync({
			success: function() {
				showToast('알림', '저장 하였습니다.');
				me.onView();
			},
			callback: function() {
			}
		});
	},
	
	/*TCO102L에 그려준 창고 데이터를 저장*/
	onReg_newLocationInfo: function (rack) {
		var me = this;
		var grid = me.getView().down('#grid_01');
		var PRackNum = me.getView().down('#PRackNum').getValue();
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];
		var Warehouse = sm.get('WAREHOUSE_CODE');
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		var oWlName = '';
		var items = [];
		var RACK_ID = '';
		var RACK_NUMBER = '';
		
		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/MA/WMA600/jvLOT_DRAW_02_LIST',
			params: {
				WAREHOUSE_CODE: Warehouse,
				LOT_NAME: '',
			},
			async: false,
			success : function(response) {
				var obj = JSON.parse(response.responseText);
				me.newFlag = '1';
				RACK_ID = obj[0].RACK_ID;//max(RACK_ID) from LOT_DRAW
				RACK_NUMBER = obj[0].RACK_NUMBER;
				for(let i=0; i<rack.length; i++){
					for(let j=0; j<rack[i].length; j++){
						if(rack[i][j+2]){
							myObj = {
									FACTORY_CODE: gFactoryCode,
									PLANT_CODE: gPlantCode,
									WAREHOUSE_CODE: Warehouse,
									RACK_ID:  RACK_ID,
									WL_CODE: '',
									WL_NAME: RACK_NUMBER + '-' + rack[i][j+2].toUpperCase(),
									WL_DESC: '',
									OPMAN_CODE: gUserId  ,
									IUD: 'IU'  
									}
							items.push(myObj)
						}
					}
				}
				Ext.Ajax.request({
		             url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_01_IUD',
		             method: 'POST',
		             async: false,
		             params: {
		                 data: Ext.util.JSON.encode(items)
		             },
		             success: function(response) {
						 me.divId = '';
						 me.newRackId = RACK_ID;
						 me.onView();
					},
					failure : function(){
						Ext.Msg.alert('알림', '등록하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
		             }
				 });
			},
		});
	},
	
	onReg_addedLocation: function (rack, record) {
		var me = this;
		var grid = me.getView().down('#grid_01');
		var PRackNum = me.getView().down('#PRackNum').getValue();
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];
		var Warehouse = sm.get('WAREHOUSE_CODE');
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		var oWlName = '';
		var items = [];
		var RACK_ID = '';
		var RACK_NUMBER = '';

		me.newFlag = '0';
		RACK_ID = record.RACK_ID;
		RACK_NUMBER = record.RACK_NUMBER;
		
		
		//기존에 저장된 데이터의 max값 조회
		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/MA/WMA620/jvWMA621_05_LIST',
			method: 'GET',
			params: { 
				FACTORY_CODE: gFactoryCode,
				PLANT_CODE: gPlantCode,
				WAREHOUSE_CODE: Warehouse,
				RACK_ID: RACK_ID
			},
			success : function(response) {
				var result = JSON.parse(response.responseText)[0];
				//기존 데이터를 제외한 데이터만 저장
				for(let i=0; i<rack.length; i++){
					for(let j=0; j<rack[i].length; j++){
						if(rack[i][j+2]){
							var rowUnicode = record.LOT_ROW-1+65 //유니코드 변환
							,	colCnt = record.LOT_COL;
							var rowChar = String.fromCharCode(rowUnicode);
							var rowUnicode = rack[i][j+2].toUpperCase().charCodeAt(0);
							var maxRowUnicode = result.ROW_CHAR.charCodeAt(0)
							,	maxColCnt = result.RACK_CNT;
							
							if(rowUnicode > maxRowUnicode || parseInt(rack[i][j+2].slice(-2), 10) > maxColCnt) {
								myObj = {
										FACTORY_CODE: gFactoryCode,
										PLANT_CODE: gPlantCode,
										WAREHOUSE_CODE: Warehouse,
										RACK_ID:  RACK_ID,
										WL_CODE: '',
										WL_NAME: RACK_NUMBER + '-' + rack[i][j+2].toUpperCase(),
										WL_DESC: '',
										OPMAN_CODE: gUserId  ,
										IUD: 'IU'  
										}
								items.push(myObj)
							}
						}
					}
				}
				 Ext.Ajax.request({
			         url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_01_IUD',
			         method: 'POST',
			         async: false,
			         params: {
			             data: Ext.util.JSON.encode(items)
			         },
			         success: function(response) {
						 me.divId = '';
						 if(me.modifyFlag) {
							 me.onDelete_savedRackInfo(record, Warehouse);
							 me.modifyFlag = false;
						 } else {
							 me.onView();
						 }
					},
					failure : function(){
						Ext.Msg.alert('알림', '등록하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
			         }
				 });
				
			},
			failure : function(){
				Ext.Msg.alert('알림', '등록하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
			}
		});
		
	},
	
	onReg_02: function () {
		var me = this;

		var grid = me.getView().down('#grid_02');
		var store = grid.getStore();

		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if(modifiedRecords.length == 0 && removedRecords.length == 0){
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return ;
		}

		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);

			if (record.dirty) {	
				record.set('FACTORY_CODE', gFactoryCode);
				record.set('OPMAN_CODE', gUserId);
				record.set('IUD', 'IU');
			}
			
		}
		
		store.sync({
			success: function() {
				showToast('알림', '저장 하였습니다.');
				me.onView();
			},
			callback: function() {
			}
		});
	},
	
	
	onReg_loadedItem: function () {
		var me = this;

		var grid = me.getView().down('#grid_loadedItem');
		var store = me.getViewModel().getStore('gridStore_loadedItem');
		
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
		var removedRecords = store.getRemovedRecords(); //삭제여부 확인    
		if(modifiedRecords.length == 0 && removedRecords.length == 0){
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return ;
		}

		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);

			record.set('FACTORY_CODE', gFactoryCode);
			record.set('OPMAN_CODE', gUserId);
			record.set('IUD', 'IU');
		}
		
		store.sync({
			success: function() {
				showToast('알림', '저장 하였습니다.');
				me.onView();
			},
			callback: function() {
			}
		});
	},

	onDelete: function(btn) {
		var me = this;
		
		var tabpanel = me.getView().down('#tabpanel_Main');
		
		if (tabpanel.getActiveTab().getItemId() == 'tabpanel_01') {
			me.onDelete_01();
		} else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_02') {

		} else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_03') {
			
		}
	},

	onDelete_01: function (grid) {
		var me = this;

		var isThare = false;
		
		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();
		store.each(function(record) {
			if (record.get('DELETE')) {
				isThare = true;
			}
		});
		
		if (!isThare) {
			Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
			return;
		}
		
		Ext.MessageBox.show({
			title:'알림',
			msg: '선택하신 공정을 삭제하시겠습니까?',
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING, 
			buttonText:{ 
				yes: '예(Y)', 
				no: '아니요(N)' 
			},
			fn: function(btn){
				if (btn == 'yes'){
					store.each(function (record) {
						if (record.dirty) {
							record.set('EMPLOYEE_NO', gUserId);
							record.set('IUD', record.get('DELETE') ? 'D' : 'IU');
						}
					});
				    
				    store.sync({
				    	success: function() {
				    		showToast('알림', '미사용으로 변경 하였습니다.');
				    		me.onView();
				    	},
				    	callback: function() {
				    	}
				    });
				}
			}
		});
	},
	
	onRenderer_QUALITY: function(value, meta, record) {
		var me = this,
		rec,
		store = this.getViewModel().getStore('storeCombo_06');
	
		if (value) {
			rec = store.findRecord('CODE_ID2', value);
			
			if (rec) {
				return rec.get('CODE_NAME_FULL');
			}
		}
	},	
	onRenderer_01: function(value, meta, record) {
		var me = this;
		
		var store = this.getViewModel().getStore('storeCombo_01');		
		if (value) {
			var record = store.findRecord('CODE_ID', value);
			if (record) {
				return record.get('CODE_NAME');
			}
		}
	},	

	oncheckchange: function(checkcolumn, rowIndex, checked, eOpts) {
		var me = this;

		var grid = checkcolumn.view;
		var store = grid.getStore();

		if (checkcolumn.dataIndex == 'LAST_FLAG') {
			for (var i=0; i<store.getCount(); i++) {
				var record = store.getAt(i);
				if (i != rowIndex){
					record.set('LAST_FLAG', false);
				}
			}
		}
	},
	onBtn_Click: function(btn) {
		var me = this;
		
		switch (btn.itemId) {	
			case 'btn_AddRow': {
				me.onAddRow(btn);
				break;
			}
			case 'btn_AddMaterial': {
				me.onBtn_AddMaterial(btn); // 품목 추가
				break;
			}
			
			case 'btn_Apply': 	
			case 'btn_Apply2': 	
			case 'btn_Apply3': 	
			case 'btn_Apply4': {	
				me.onBtn_Menu_Click(btn); // 날짜 적용
				break;
			}
			case 'btn_Search': {	
				me.onView_SearchField(btn); // 검색어로 조회
				break;
			}
			case 'btn_SearchReset': {	
				me.onReset_SearchField(btn); // 검색어 초기화
				break;
			}
			case 'btn_OptionApply': {	
				me.onView_OptionField(btn); // 선택사항 적용
				break;
			}
			case 'btn_OptionReset': {	
				me.onReset_OptionField(btn); // 선택사항 초기화
				break;
			}
			case 'btn_OptionApply2': {	
				me.onView_OptionField2(btn); // 선택사항 적용
				break;
			}
			case 'btn_OptionReset2': {	
				me.onReset_OptionField2(btn); // 선택사항 초기화
				break;
			}
			case 'btn_Add01': {
				me.onBtn_Add01(btn);
				break;
			}
			case 'btn_Add02': {
				me.onBtn_Add02(btn);
				break;
			}
			case 'btn_Add03': {
				me.onBtn_Add03(btn);
				break;
			}
			case 'btn_Add04': {
				me.onBtn_Add04(btn);
				break;
			}
			case 'btn_Add05': {
				me.onBtn_Add05(btn);
				break;
			}
			case 'btn_Refresh': {
				me.onView_loadingItem();
				break;
			}
			case 'btn_onRegRack': {	
				me.onRegRack(btn); 
				break;
			}	
			case 'onPrintLabel': {	
				me.onPrintLabel(btn); // 프린
				break;
			}
		}
	},
	
	onBtn_AddMaterial: function(btn) {
		var me = this;
		var win;		
		if (!win) {
			win = Ext.create('iPlusERP.view.common.window.FrmCO304_Window');
			win.getController().pCtrl = me;
			win.getController().pLocation = me.getView().down('#panel_Draw4');
			win.getController().pParam1 = '';
			win.getController().pParam2 = '';
			win.getController().pParam7 = '1';
		}
		win.show();

	},
	
	onAddRow:function(btn){
		var me = this;
		var me = this;
		var grid = btn.up('grid');
		var store = grid.getStore();
		var sm = grid.getSelectionModel().getSelection()[0];
		var recIndex = store.indexOf(sm);

		var grid2 = me.getView().down('#grid_08');
		var sm2 = grid2.getSelectionModel().getSelection()[0];
		
		store.insert(recIndex+1, {
			RACK_ID : sm2.get('RACK_ID'),
			WAREHOUSE_CODE : sm2.get('WAREHOUSE_CODE'),
			WAREHOUSE_NAME : sm2.get('WAREHOUSE_NAME'),
			RACK_NAME : '',
			WL_CODE : sm2.get('WL_CODE'),
			WL_NAME : sm2.get('WL_NAME'),
			MATERIAL_QUALITY : '',
			THICKNESS_S : 0,
			THICKNESS_E : 0,
			SPEC_X_S : 0,
			SPEC_X_E : 0,
			OPMAN_NAME : '',
			OPTIME : '',
			
		});
	},
	
	onrendererPictuerColumn: function(value, meta, rec) {
    	var me = this;

		var date = getServerDateSync();
		var dateMsec = date.getTime();
		
		var workImage = imageUrl + 'workImage/';		
		value = '<img src="'+ workImage + value + '?' + dateMsec + '"  width="60" height="60" style="cursor:pointer;" onError=this.src="resources/images/default_workImage.jpg" />';
		
		return value;
    },
    
    oncelldblclick: function(view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
		var me = this;
		
		var dataIndex = view.getGridColumns()[cellIndex].dataIndex;
		if (dataIndex == 'WORK_CODE') {
			var uploadField = me.getView().down('filefield');
		    uploadField.fileInputEl.dom.click();
		}
	},
	
	onImageChange: function(field) {
		var me = this;

		var grid = field.up('grid');		
		var sm = grid.getSelectionModel().getSelection()[0];
		
		var WORK_CODE = sm.get('WORK_CODE').trim(); 
		if (WORK_CODE == '') {
			Ext.Msg.alert('알림', '공정을 등록한 후 아이콘을 등록하세요.');
			return;
		}

		upload = field.fileInputEl.dom,
		
		files = upload.files;

		fileType = getFileType(files[0].name).toLowerCase();
		
		if (fileType == 'jpg' || fileType == 'jpeg' || fileType == 'png' || fileType == 'gif' || fileType == 'bmp') {
			var valueElement = field.getEl().down('input[type=file]').dom.files[0];
			var reader = new FileReader();
	    	reader.onload = function(e) {
	    		var res = e.target.result.split(",");
	    		
	    		me.onUpload_Image(grid, res[1], field);	
	    	};        
	        reader.onerror = function(e) {
	        	Ext.Msg.alert('알림', '지원하지 않는 브라우져입니다.');
	        };
	        reader.readAsDataURL(valueElement);
		} else {
			Ext.Msg.alert('알림', '이미지 파일이 아닙니다.');
		}
		
		this.duringFileSelect = true;
	},
	
	onUpload_Image: function(grid, image, field) {
		var me = this;
		
		var myMask1 = new Ext.LoadMask({
			msg: '아이콘 등록중...',
			target: me.getView()
		});	

		myMask1.show();
		
		var sm = grid.getSelectionModel().getSelection()[0];
		var myObj = {
			WORK_CODE: sm.get('WAREHOUSE_CODE').trim(),
			IMAGE: image,
			OPMAN_CODE: gUserId,
			IUD: 'IU'
		}
		
		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/PR/WPR100/jvWPR101_02_IUD',
			method: 'POST',
			params: { 
				data: Ext.util.JSON.encode(myObj)
			},
			success : function(response) {
				showToast('알림', '아이콘이 등록되었습니다.');
				myMask1.hide();
				field.fileInputEl.dom.value = '';
				field.inputEl.dom.value = '';
				grid.getView().refresh();
			},
			failure : function(){
				Ext.Msg.alert('알림', '아이콘을 등록하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
			}
		});
	},
	
	onRenderer_WorkCenter: function(value, meta, record) {
		var me = this;

		var store = this.getViewModel().getStore('cboStore_WorkCenter');		
		if (value) {
			var record = store.findRecord('WORKCENTER_CODE', value);
			if (record) {
				return record.get('WORKCENTER_NAME');
			}
		}
	},

	onDrop: function(node, data, overModel, dropPosition) {
		var me = this;
		
		var grid = data.view;
		var store = grid.getStore();
	
		store.each(function(record, index){
			record.set('WORK_SEQ', index+1);
			record.set('OPMAN_CODE', gUserId);
			record.set('IUD', 'IU');
		});
	},

	onRemove_Item01: function (grid, rowIndex, colIndex) {
		var me = this;

		grid.getSelectionModel().select(rowIndex);
		
		var sm = grid.getSelectionModel().getSelection()[0];

		var store = grid.getStore();
		
		sm.set('FACTORY_CODE', gFactoryCode);
		sm.set('EMPLOYEE_NO', gUserId);
		sm.set('IUD', 'D');
		store.remove(sm);
		
		// Ext.MessageBox.show({
		// 	title:'알림',
		// 	msg: '이 Location을 삭제하시겠습니까? <br><i class="fa fa-hand-o-right" aria-hidden="true" style="padding:10px 0 0 0;"></i>&nbsp;' + sm.get('WL_NAME').trim(),
		// 	buttons: Ext.Msg.YESNO,
		// 	icon: Ext.MessageBox.WARNING, 
		// 	buttonText:{ 
		// 		yes: '예(Y)', 
		// 		no: '아니요(N)' 
		// 	},
		// 	fn: function(btn){
		// 		if (btn == 'yes') {		
					

		// 			Ext.Ajax.request({
		// 				url: Ext.manifest.api_url + '/com/CO/WCO100/jvWCO104_01_IUD',
		// 				method: 'POST',
		// 				params: { 
		// 					data: Ext.util.JSON.encode(sm.data)
		// 				},
		// 				success : function(response) {
		// 					Ext.Msg.alert('알림', '삭제 하였습니다.');
		// 				},
		// 				failure : function(){
		// 					Ext.Msg.alert('알림', 'Location을 삭제하는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
		// 				}
		// 			});
		// 		}
		// 	}
		// });
	},

	onRemove_Item02: function (grid, rowIndex, colIndex) {
		var me = this;

		grid.getSelectionModel().select(rowIndex);
		
		var store = grid.getStore(); 
		
		var sm = grid.getSelectionModel().getSelection()[0];

		Ext.MessageBox.show({
			title:'알림',
			msg: '이 품목을 삭제하시겠습니까? <br><i class="fa fa-hand-o-right" aria-hidden="true" style="padding:10px 0 0 0;"></i>&nbsp;' + sm.get('MATERIAL_NAME').trim(),
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING, 
			buttonText:{ 
				yes: '예(Y)', 
				no: '아니요(N)' 
			},
			fn: function(btn){
				if (btn == 'yes'){		
					sm.set('FACTORY_CODE', gFactoryCode);
					sm.set('OPMAN_CODE', gUserId);
					sm.set('IUD', 'D');
					
					store.each(function (record, index) {
						record.set('FACTORY_CODE', gFactoryCode);
						record.set('OPMAN_CODE', gUserId);
						record.set('IUD', index == rowIndex ? 'D' : 'IU');
					});
					
					store.sync({
						success: function() {
							Ext.Msg.alert('알림', '삭제 하였습니다.');
							me.onView();
						},
						callback: function() {
						}
					});
				}
			}
		});
	},

	onRemove_Item03: function (grid, rowIndex, colIndex) {
		var me = this;

		grid.getSelectionModel().select(rowIndex);
		
		var sm = grid.getSelectionModel().getSelection()[0];

		var store = grid.getStore();
		
		Ext.MessageBox.show({
			title:'알림',
			msg: '이 공정을 삭제하시겠습니까? <br><i class="fa fa-hand-o-right" aria-hidden="true" style="padding:10px 0 0 0;"></i>&nbsp;' + sm.get('WORK_NAME').trim(),
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING, 
			buttonText:{ 
				yes: '예(Y)', 
				no: '아니요(N)' 
			},
			fn: function(btn){
				if (btn == 'yes') {		
					sm.set('OPMAN_CODE', gUserId)
					sm.set('IUD', 'D');

					if (sm.get('LAST_FLAG') && rowIndex > 0) {
						store.getAt(rowIndex - 1).set('LAST_FLAG', true);
					}

					store.each(function (record, index) {
						record.set('WORK_SEQ', index);
						record.set('OPMAN_CODE', gUserId)
						record.set('IUD', index == rowIndex ? 'D' : 'IU');
					});

					store.sync({
						success: function() {
							Ext.Msg.alert('알림', '삭제 하였습니다.');							
							me.onView();
						},
						callback: function() {
							
						}
					});
				}
			}
		});
	},

	onRemove_Item04: function (grid, rowIndex, colIndex) {
		var me = this;

		grid.getSelectionModel().select(rowIndex);
		
		var sm = grid.getSelectionModel().getSelection()[0];

		var store = grid.getStore();
		
		Ext.MessageBox.show({
			title:'알림',
			msg: '이 품목을 삭제하시겠습니까? <br><i class="fa fa-hand-o-right" aria-hidden="true" style="padding:10px 0 0 0;"></i>&nbsp;' + sm.get('MATERIAL_NAME').trim(),
			buttons: Ext.Msg.YESNO,
			icon: Ext.MessageBox.WARNING, 
			buttonText:{ 
				yes: '예(Y)', 
				no: '아니요(N)' 
			},
			fn: function(btn){
				if (btn == 'yes') {		
					sm.set('OPMAN_CODE', gUserId)
					sm.set('IUD', 'D');

					store.each(function (record, index) {
						if (record.dirty) {
							record.set('OPMAN_CODE', gUserId)
							record.set('IUD', index == rowIndex ? 'D' : 'IU');
						}
					});

					store.sync({
						success: function() {
							Ext.Msg.alert('알림', '삭제 하였습니다.');							
							me.onView();
						},
						callback: function() {
							
						}
					});
				}
			}
		});
	},

	onBtn_Menu_Click: function(menu) {
		var me = this;

		var btn = menu.up('button');
		
		if (btn.itemId == 'btn_SearchDate01' || btn.itemId == 'btn_SearchDate04') { // 접수일 검색
			me.onSet_BtnText(btn, '접수일', menu); 
		} else if (btn.itemId == 'btn_SearchDate02') { // 반출일 검색
			me.onSet_BtnText(btn, '반출일', menu); 
		} else if (btn.itemId == 'btn_SearchDate03') { // 반입일 검색
			me.onSet_BtnText(btn, '반입일', menu); 
		}
	},
	
	onSet_BtnText: function(btn, defaultText, menu) {
		var me = this;
		
		var settingDate = getServerDateSync()
		,	fromDate = getServerDateSync()
		,	toDate = getServerDateSync()
		,	gubun = menu.gubun; 
			
		if (gubun == '00') {
			settingText = defaultText;
			fromDate.setMonth(fromDate.getMonth() - 1);
			
			if (btn.itemId == 'btn_SearchDate02' || btn.itemId == 'btn_SearchDate03') {
				fromDate = null;
				toDate = null;
			}		
			me.getView().down('#' + btn.dfLink + '_FromDate').setValue(fromDate);
			me.getView().down('#' + btn.dfLink + '_ToDate').setValue(toDate);
		} else {
			if (gubun == '01') {
				fromDate.setDate(fromDate.getDate() - 1);
			} else if (gubun == '02') { 
				fromDate.setDate(fromDate.getDate() - 7);
			} else if (gubun == '03') {
				fromDate.setMonth(fromDate.getMonth() - 1);
			} else if (gubun == '04') {
				fromDate.setFullYear(fromDate.getFullYear() - 1);
			} else if (gubun == '05') {
				fromDate = me.getView().down('#' + btn.dfLink + '_FromDate').getValue();
				toDate = me.getView().down('#' + btn.dfLink + '_ToDate').getValue();
				menu.ownerCt.hide();
			}
			
			me.getView().down('#' + btn.dfLink + '_FromDate').setValue(fromDate);
			me.getView().down('#' + btn.dfLink + '_ToDate').setValue(toDate);

			fromDate = me.getView().down('#' + btn.dfLink + '_FromDate').getValue();
			toDate = me.getView().down('#' + btn.dfLink + '_ToDate').getValue();

			settingText = defaultText + ' ' + Ext.util.Format.date(fromDate, 'Y/m/d') + '~' + Ext.util.Format.date(toDate, 'Y/m/d');
		} 
		
		btn.setText(settingText);

		if (btn.itemId == 'btn_SearchDate04') {
			if (me.rRecord) {
				me.onView_TCS2();
			}
			return;
		}	
		
		me.onView();
	},
	
	onView_SearchField: function(btn) {
		var me = this;

		var search1 = me.getView().down('#tf_Search2').getValue()
		,	search2 = me.getView().down('#tf_SERIAL_NO').getValue()
		,	search3 = me.getView().down('#tf_PRODUCT_SERIAL_NO').getValue()
		,	search4 = me.getView().down('#tf_CUSTOMER_NAME').getValue()
		,	search6 = me.getView().down('#tf_MATERIAL_CODE').getValue()
		,	search7 = me.getView().down('#tf_MATERIAL_NAME').getValue()
		,	search8 = me.getView().down('#tf_MATERIAL_SPEC').getValue();
		
		if (search2 || search3 || search4 ||  search6 || search7 || search8) {			
			btn.up('button').setText('검색어 설정됨');
		} else {
			btn.up('button').setText('검색어');
		}
		
		var menu = btn.up('toolbar').ownerCt;
		menu.hide();
		
		me.getView().down('#tf_SearchLoadingItem').setValue(me.getView().down('#tf_Search2').getValue());
		me.onView();
	},
	
	onReset_SearchField: function(btn) {
		var me = this;

		btn.up('button').setText('검색어');

		me.getView().down('#tf_Search2').setValue('');
		me.getView().down('#tf_SERIAL_NO').setValue('');
		me.getView().down('#tf_PRODUCT_SERIAL_NO').setValue('');
		me.getView().down('#tf_CUSTOMER_NAME').setValue('');
//		me.getView().down('#tf_ORDER_NO').setValue('');
		me.getView().down('#tf_MATERIAL_CODE').setValue('');
		me.getView().down('#tf_MATERIAL_NAME').setValue('');
		me.getView().down('#tf_MATERIAL_SPEC').setValue('');
	},
	
	onView_OptionField: function(btn) {
		var me = this;
		
		var opt1 = me.getView().down('#combo_01').getValue()
		,	opt2 = me.getView().down('#combo_02').getValue()
		,	opt3 = me.getView().down('#combo_03').getValue()
		,	opt4 = me.getView().down('#combo_04').getValue()
		,	opt5 = me.getView().down('#combo_05').getValue()
		,	opt6 = me.getView().down('#cbf_PLANT4').getValue();
		
		if (opt1 || opt2 || opt3 || opt4 || opt5 || opt6) {			
			btn.up('button').setText('선택사항 설정됨');
		} else {
			btn.up('button').setText('선택사항');
		}
		
		var menu = btn.up('toolbar').ownerCt;
		menu.hide();
		
		me.onView_loadingItem();
	},
	
	onReset_OptionField: function (btn) {
		var me = this;

		btn.up('button').setText('선택사항');
		
		me.getView().down('#combo_01').setValue('1120808');
		me.getView().down('#combo_02').setValue(null);
		me.getView().down('#combo_03').setValue(null);
		me.getView().down('#combo_04').setValue(null);
		me.getView().down('#combo_05').setValue('0');
		me.getView().down('#cbf_PLANT4').setValue(gPlantCode);
	},

	onItemDblClick: function(view, record, item, index, e, eOpts) {
		var me = this;

		if (view.grid.itemId == 'grid_loadingItem') {
			if (!me.rRecord) {
				Ext.Msg.alert('알림', '창고Location을 선택하세요.');
				return;
			}
			
			var store_loadedItem = me.getViewModel().getStore('gridStore_loadedItem');			
			var searchRecord = store_loadedItem.findRecord('MATERIAL_CODE', record.get('MATERIAL_CODE'));			
			if (searchRecord) {
				Ext.Msg.alert('알림', '이미 적재품목으로 등록되었습니다.');
				return;
			}
			
			var record = {
				WAREHOUSE_CODE: me.rRecord.get('WAREHOUSE_CODE'),
				WL_CODE: me.rRecord.get('WL_CODE'),
				MATERIAL_FLAG_NAME: record.get('MATERIAL_FLAG_NAME'),
				MATERIAL_CODE: record.get('MATERIAL_CODE'),
				ITEM_CODE: record.get('MATERIAL_CODE'),
				MATERIAL_NAME: record.get('MATERIAL_NAME'),
				MATERIAL_SPEC: record.get('MATERIAL_SPEC'),
				PART_NO: record.get('PART_NO'),
				MANUFACTORY: record.get('MANUFACTORY')
			}			
			store_loadedItem.add(record);			
		} 
	},

	onClearTriggerClick: function(field) {
    	var me = this;
    	
    	field.setValue('');
	},
	
	onExcel: function () {
		var me = this;

		var tabpanel = me.getView().down('#tabpanel_Main');
		
		if (tabpanel.getActiveTab().getItemId() == 'tabpanel_01') {
			me.onExcel_01();
		}else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_02') {
			me.onExcel_02();
		}else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_03') {
			me.onExcel_03();
		}
	},

	onExcel_03: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_05');
		var store = grid.getStore();
		
		if (store.getCount() > 0) {
			grid.saveDocumentAs({
				type: 'xlsx',
				title: '창고별 저장위치 리스트',
				fileName: '창고별 저장위치.xlsx',
				includeSummary: true
			});
		} else {
			Ext.Msg.alert('알림', '데이터가 없습니다.');
		}
	},
	
	onExcel_01: function () {
		var me = this;

		var grid = me.getView().down('#grid_01');
		var store = grid.getStore();

		if (store.getCount() == 0) {
			Ext.Msg.alert('알림', '데이터가 없습니다.');
			return;
		}
		
		grid.saveDocumentAs({
			type: 'xlsx',
			title: '창고별 Location내역',
			fileName: '창고별 Location내역.xlsx',
			includeSummary: true
		});
	},

	onExcel_02: function () {
		var me = this;

		var grid_02 = me.getView().down('#grid_02');
		var grid_04 = me.getView().down('#grid_04');
		var store = grid_02.getStore();

		if (store.getCount() == 0) {
			Ext.Msg.alert('알림', '데이터가 없습니다.');
			return;
		}
		
		grid_02.saveDocumentAs({
			type: 'xlsx',
			title: '창고별 Location내역',
			fileName: '창고별 Location내역.xlsx',
			includeSummary: true
		});

		grid_04.saveDocumentAs({
			type: 'xlsx',
			title: 'Location별 적재품목내역',
			fileName: 'Location별 적재품목내역.xlsx',
			includeSummary: true
		});
	},
	onRectAngleClick:function(){
		var me = this;
	},
	generateLabels :function (numRows,numCols) {
		const values = [];
		for (let i = 0; i < numRows; i++) {
		  values.push(new Array(numCols));
		}
		
		let currLetter = 'a';
		for (let i = numRows - 1; i >= 0; i--) {
		  for (let j = 0; j < numCols; j++) {
		    values[i][j] = currLetter + (numRows - i).toString().padStart(2, '0');
		    currLetter = String.fromCharCode(currLetter.charCodeAt(0) + 1);
		  }
		  currLetter = 'a';
		}
		
		for (let i = 0; i < numRows; i++) {
		}
	},
	
	/*창고 선 두께 변경이벤트*/	
	onSlider: function(slider, newValue, thumb, eOpts) {
		  var RACK_ID = this.getView().down('#RACK_ID').getValue();
		  if (RACK_ID != '') {
		    var rectangle2Elements = this.getView().el.query('.rectangle2');
		    if(rectangle2Elements){
		    	 Ext.each(rectangle2Elements, function(rectangle2Element) {
				      var id = rectangle2Element.id.split('/')[0];
				      if (id == RACK_ID) {
				        Ext.fly(rectangle2Element).setStyle('border-width', newValue + 'px');
				      }
			    });
		    }
		    var rectangle3Elements = this.getView().el.query('.rectangle3');
		    if(rectangle3Elements){
		    	Ext.each(rectangle3Elements, function(rectangle3Element) {
		    		var id = rectangle3Element.id.split('/')[0];
		    		if (id == RACK_ID) {
		    			Ext.fly(rectangle3Element).setStyle('border-width', newValue + 'px');
		    		}
		    	});
		    }
		  }
		},

  /*그려준 요소들에 마우스 이벤트를 추가함*/
	AddMouseEvent:function(){
		var me = this;
		var draw = document.getElementById('drawPanel');
		var grid = me.getView().down('#grid_01');
	    var sm = grid.getSelectionModel().getSelection()[0];
		var Warehouse = sm.get('WAREHOUSE_CODE');
		var WarehouseName = sm.get('WAREHOUSE_NAME');
		var row = me.getView().down('#row').getValue();
		var cell = me.getView().down('#cell').getValue();
		var PRackNum = me.getView().down('#PRackNum').getValue();
		var Width_Flag = me.getView().down('#Width_Flag').getValue();
//		draw.addEventListener('wheel', me.onMouseWheel);
		var Container = document.querySelector('#drawPanel');
		var fourChildNode = Container.querySelector('.simple-source2'); //가로 Rack
		var fourChildNode2 = Container.querySelector('.simple-source3');//세로 Rack
		var fourChildNode3 = Container.querySelector('.simple-source');//2번탭 Rack배열
		var mouseIsDown = false;
		var win;
		var tabpanel = me.getView().down('#tabpanel_Main');
		if (tabpanel.getActiveTab().getItemId() == 'tabpanel_01') {
		
		if(fourChildNode) {
			
			  var rectangle2Elements = document.querySelectorAll('.rectangle2');
			  rectangle2Elements.forEach(function(rectangle2Element) {
			    rectangle2Element.addEventListener('dblclick', dbclick);
			  });
			
			
			if (me.ModFlag === true) {  //삭제가 체크되었을때 remove이벤트 add
				  var rectangle2Elements = document.querySelectorAll('.rectangle2');
				    rectangle2Elements.forEach(function(rectangle2Element) {
				    rectangle2Element.addEventListener('click', remove);
				  });
				 
			} else {
			  var rectangle2Elements = document.querySelectorAll('.rectangle2');
			  document.removeEventListener('click', remove);
			    rectangle2Elements.forEach(function(rectangle2Element) {
			    rectangle2Element.removeEventListener('click', remove);
			  });
			 
			}
		}
		if(fourChildNode2) {
			var rectangle3Elements = document.querySelectorAll('.rectangle3');
			rectangle3Elements.forEach(function(rectangle2Element) {
				rectangle2Element.addEventListener('dblclick', dbclick);
			});
			
			if (me.ModFlag === true) {
				var rectangle3Elements = document.querySelectorAll('.rectangle3');
				rectangle3Elements.forEach(function(rectangle2Element) {
					rectangle2Element.addEventListener('click', remove);
				});
				
			} else {
				var rectangle3Elements = document.querySelectorAll('.rectangle3');
				document.removeEventListener('click', remove);
				rectangle3Elements.forEach(function(rectangle2Element) {
					rectangle2Element.removeEventListener('click', remove);
				});
				
			}
		}
		
		/*그려진 창고를 더블클릭 후 수정할때 발생하는 이벤트*/
		function dbclick(){
			var grid = me.getView().down('#grid_06');
			var store = grid.getStore();
			var sm = grid.getSelectionModel().getSelection()[0];
			
			if (!win) {
				var win = iPlusERP.view.MA.WMA600.WMA621_WIN_VW.getInstance(); //이유는 모르겠으나 팝업창이 2번생성되어 싱글톤 패턴을 사용
			    win.getController().pCtrl = me;
			    win.getController().pLocation = grid;
			    win.getController().pParam1 = this.id;
			    win.getController().pParam2 = '1';
			    win.getController().pParam3 = sm;

			    win.show();
			    win.getController().onView_01();
			}
		}
		/*삭제에 체크되어있으면 삭제기능 수행*/
		function remove(){
			let id = this.id.split('/')[0];
			let rack = this.id.split('/')[1];
			let regRow = this.id.split('/')[2];
			let regCol = this.id.split('/')[3];
			let Warehouse2 = this.id.split('/')[13];
			
			if(me.ModFlag===false){
				return;
			}
			var Container = document.querySelector('#drawPanel');
			var RackChildNode = Container.querySelector('.simple-source2');//가로
			var RackChildNode2 = Container.querySelector('.simple-source3');//세로
			if (RackChildNode) {
				const rectangle2Elements = document.querySelectorAll('.rectangle2');
				const clickedId = this.id.split('/')[0];
				const div2Elements = document.querySelectorAll('.simple-source2 .rectangle2');
				div2Elements.forEach(div2 => {
					const div2Id = div2.id.split('/')[0];
					if (div2Id === clickedId) {
						//보관 Rack바코드 출력 좌측 Rack 클릭시
						div2.style.backgroundColor = 'red';
					} else {
						div2.style.backgroundColor = '';
					}
				});
			}
			if (RackChildNode2) {
				const rectangle2Elements = document.querySelectorAll('.rectangle3');
				const clickedId = this.id.split('/')[0];
				const div2Elements = document.querySelectorAll('.simple-source3 .rectangle3');
				div2Elements.forEach(div2 => {
					const div2Id = div2.id.split('/')[0];
					if (div2Id === clickedId) {
						//보관 Rack바코드 출력 좌측 Rack 클릭시
						div2.style.backgroundColor = 'red';
					} else {
						div2.style.backgroundColor = '';
					}
				});
			}
			Ext.MessageBox.show({
				title:'알림',
				msg: ' 삭제 하시겠습니까?',
				buttons: Ext.Msg.YESNO,
				icon: Ext.MessageBox.INFO,
				buttonText:{ 
					yes: '예(Y)', 
					no: '아니요(N)' 
				},
				fn: function(btn){
					if (btn == 'yes'){
						var myObj = {
								FACTORY_CODE:  gFactoryCode,
								WAREHOUSE_CODE: Warehouse2,
								RACK_ID: id,
								RACK_NAME: '',
								LOT_START_X: 0,
								LOT_START_Y:  0,
								LOT_X: 0,
								LOT_Y: 0,
								LOT_NAME: rack,
								RACK_NUMBER:  rack,
								LOT_ROW: '',
								LOT_INFO: '',
								LAYER: '',
								COLOR: '',
								WIDTH: '',
								HEIGHT: '',
								UPDOWN_FLAG: '',
								OPMAN_CODE: gUserId,
								IRU: 'D'
							}
							Ext.Ajax.request({
								url: Ext.manifest.api_url + '/com/MA/WMA600/jvFrmLOT_DRAW_IUD',
								method: 'POST',
								params: { 
									data: Ext.util.JSON.encode(myObj)
								},
								success : function(response) {
									showToast('알림', '삭제 했습니다.');
									me.onView();
									me.divId = '';
								},
								failure : function(){
									Ext.Msg.alert('알림', '삭제하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
								}
							});
						
						} else {
							me.onView();
						}
					}
				});
		   }
		}
	},
	/* 두번째탭에 그려진 div에 마우스이벤트 추가*/
	AddMouseEvent2:function(){
		var me = this;
		var tabpanel = me.getView().down('#tabpanel_Main');
		if (tabpanel.getActiveTab().getItemId() == 'tabpanel_04') {
		var draw = document.getElementById('drawPanel2');
		var Warehouse = me.getView().down('#cbo_Warehouse4').getValue();
		var WarehouseName = me.getView().down('#cbo_Warehouse4').getRawValue();
		var Container = document.querySelector('#drawPanel2');
		var fourChildNode = Container.querySelector('.simple-source4');
		var fourChildNode2 = Container.querySelector('.simple-source5');
		var fourChildNode3 = Container.querySelector('.simple-source4');
		var fourChildNode4 = Container.querySelector('.simple-source');
		var grid = me.getView().down('#grid_07');
		var store = me.getViewModel().getStore('store2');
		var warcode = me.getView().down('#cbo_Warehouse4').getValue();
		
		if(fourChildNode) {
			var rectangle2Elements = document.querySelectorAll('.rectangle2');
			rectangle2Elements.forEach(function(rectangle2Element) {
				rectangle2Element.addEventListener('click', onClickRack);
			});
		}
		if(fourChildNode2) {
			var rectangle3Elements = document.querySelectorAll('.rectangle3');
			rectangle3Elements.forEach(function(rectangle3Element) {
				rectangle3Element.addEventListener('click', onClickRack);
			});
		}

		/*보관 Rack바코드 출력 탭
		 * 좌측 Rack 클릭 시 
		 * 우측 상단의 Rack 배열을 그려줌*/
		function onClickRack(){
			const drawShow = document.getElementById('drawShow2');
			const RectalngeZone = document.createElement('div');
			var Rectangle = '';
			let RACK_ID = this.id.split('/')[0];
			let rack = this.id.split('/')[1];
			let rowCnt = Number(this.id.split('/')[2]);
			let cellCnt = Number(this.id.split('/')[3]);
			let widflag = this.id.split('/')[4];
			let x = this.id.split('/')[5];
			let y = this.id.split('/')[6];
			let line = this.id.split('/')[8];
			const id = this.id;
			//재조회
			//플래그 구분
			store.load({
				params: {
					WAREHOUSE_CODE: warcode,
					RACK_NUMBER :RACK_ID,
				},
				callback: function(records, op, success) {
					if (success) {
						if (records.length == 0) {
							return;
						} else {
							const Rack = records;
							while (drawShow.firstChild) {
								drawShow.removeChild(drawShow.firstChild);
							}
							for (var i=0; i<cellCnt ; i++){
							    for(var j=i; j<records.length; j+=cellCnt) {//5번만돌아야됨
									const subWlName = Rack[j].data.WL_NAME.split('-')[1];
									Rectangle += '<div class="rectangle" id="' + id + '/' + subWlName + '">' + subWlName + '</div>';
							    }
								Rectangle += '<br>'
							}	
							//보관 Rack 바코드 출력 Rack Array
							RectalngeZone.className = 'simple-source';
					   	      RectalngeZone.style.transform = 'translate(-50%, -50%)';
					   	      if(cellCnt>10) RectalngeZone.style.top = '100%';
					   	      else RectalngeZone.style.top = '50%';
					     	  RectalngeZone.style.width = 'max-content';
					     	  RectalngeZone.innerHTML = Rectangle;
					     	  drawShow.append(RectalngeZone);
					     	  var divId = [];
					 		  var RectdivId = '';

					 		  var DrawShow = document.querySelector('#drawShow2');
					 		  var Container = document.querySelector('#drawPanel2');
					 		  var RackChildNode = DrawShow.querySelector('.simple-source');
					 		  var RackChildNode2 = Container.querySelectorAll('.simple-source4');
						 		if (RackChildNode) {
						 			 
						 			 const rectangle2Elements = document.querySelectorAll('.rectangle2');
						 			 const clickedId = id.split('/')[0];
						 			 const div2Elements = document.querySelectorAll('.simple-source4 .rectangle2');
						 			  div2Elements.forEach(div2 => {
						 			    const div2Id = div2.id.split('/')[0];
						 			    if (div2Id === clickedId) {
						 			    	//보관 Rack바코드 출력 좌측 Rack 클릭시
						 			      div2.style.backgroundColor = 'red';
						 			    } else {
						 			      div2.style.backgroundColor = '';
						 			    }
						 			  });
						 			  
						 			  
						 			 const rectangle3Elements = document.querySelectorAll('.rectangle3');
						 			 const clickedId2 = id.split('/')[0];
						 			 const div3Elements = document.querySelectorAll('.simple-source5 .rectangle3');
						 			 div3Elements.forEach(div3 => {
						 			    const div3Id = div3.id.split('/')[0];
						 			    if (div3Id === clickedId2) {
							 			 div3.style.backgroundColor = 'red';
						 			    } else {
						 			    	div3.style.backgroundColor = '';
						 			    }
						 			  });
						 			  
								  //그려진 Rack배열을 더블클릭시 3DViwer생성 
									var rectangleElements = document.querySelectorAll('.rectangle');
									rectangleElements.forEach(function(rectangleElement) {
										rectangleElement.addEventListener('dblclick', view3D );
									});
									
								
								}
						}
					}
					grid.getView().refresh();
				}
			});
			
			}
		//jsp로 3D Rack배열을 보여줌
		function view3D(){
			let prack = this.id.split('/')[1];
			let row = this.id.split('/')[2];
			let col = this.id.split('/')[3];
			const RackName = this.id.split('/')[15];
			//재조회
//			const Rack = me.generateRackNumber(row,col);
			var url = Ext.manifest.reportUrl + 'MA/WMA600/Rack3DViewer.jsp?';
			var w = window.open("", 'viewer');  
			//재조회
//			const Rack_Num = me.generateRackNumber(5,5);
		    var form = document.getElementById('printForm_WMA621_3D');
			    form.action = url;
    		    form.target = "viewer";
    		    form.method = "get";
    		    form.row.value = row;			
    		    form.col.value = col;			
    		    form.rackName.value = RackName;
    		    form.Warehouse.value = WarehouseName;
    		    form.PRackNum.value = prack;
    		    
			    form.submit();
		
		
			}
		}
	},
	/*	1번탭의 창고위치를 그려줌
	*	Rack 정보 var id에 세팅
	*/
	onView_Draw: function(Warehouse){
		var me = this;
		var PRackNum = me.getView().down('#PRackNum').getValue();
		var ModFlag = me.getView().down('#ModFlag').getValue();
		var line = me.getView().down('#RangeSlider').getValue();
		const drawShow = document.getElementById('drawShow');
		me.ModFlag = false;
		 me.getView().down('#ModFlag').setValue(false);
		var drawpanel = me.getView().down('#drawpanel');
		var row = [];
		var col = [] ;
		var rack ;
		var Container = document.querySelector('#drawPanel');
		var fourChildNode = Container.querySelector('.simple-source2');
	    var store = this.getViewModel().getStore('store');
	 	store.load({
	 		params: {
	 			WAREHOUSE_CODE: Warehouse,
	 			LOT_NAME: '',
	 			RACK_NUMBER:'',
	 			FLAG: me.newFlag
			},
			callback: function(records, op, success) {
				if (success) {
					me.target = null;
					if(records.length == 0) {
						while (Container.firstChild) {
							Container.removeChild(Container.firstChild);
						}
						while (drawShow.firstChild) {
							drawShow.removeChild(drawShow.firstChild);
						}
						return;
					} else {
						while (Container.firstChild) {
							Container.removeChild(Container.firstChild);
						}
						while (drawShow.firstChild) {
							drawShow.removeChild(drawShow.firstChild);
						}
						
						for (var i = 0; i < records.length; i++) {
							var record = records[i];
							row.push(record.get('LOT_X'));
							col.push(record.get('LOT_Y'));
							var RackRow = '';
							RackRow = me.getRackRow(record.get('LOT_X'), record.get('LOT_Y'),Warehouse);
							x_pos = record.get('LOT_START_X');
							y_pos = record.get('LOT_START_Y');
							rect = Container.getBoundingClientRect();
							const divZone = document.createElement('div');
							if(record.get('LOT_INFO')=='0'){//가로 세로 구분
								//가로
								divZone.className = 'simple-source2';
//								divZone.style.width = record.get('WIDTH') + 'px';
								divZone.style.height = 'auto';
								divZone.style.float = 'left';
								divZone.id = 'parentNode_' + record.get('RACK_ID');
								divZone.style.left =  x_pos + 'px';
								divZone.style.top = y_pos + 'px';
								divZone.style.position = 'absolute';
//onReg_newLocationInfo 104_01 iud 저장 후 키값 비교해서 같으면 신규 하이라이트 적용
								if(record.get('FLAG')=='1'){
									var Rectangle2 = '';
									for (var j = 0; j < RackRow[0].length; j++) {
										if (RackRow[0][j+2]) {
											var id = record.get('RACK_ID') + '/' + record.get('RACK_NUMBER') + '/' + record.get('LOT_X') + '/' + record.get('LOT_Y')
											+ '/' + record.get('LOT_INFO')  + '/' + + record.get('LOT_START_X')  + '/' + + record.get('LOT_START_Y')  + '/' + RackRow[0][j+2]
									    	+ '/' + record.get('LOT_ROW')+ '/' + record.get('COLOR') +'/' + record.get('WIDTH') + '/' + record.get('HEIGHT') +'/' + record.get('RACK_NAME')+'/' + record.get('WAREHOUSE_CODE')+'/' + record.get('UPDOWN_FLAG');
									    	Rectangle2 += '<div class="rectangle2" id="'+id+' " style="height:'+record.get('HEIGHT')+'px; width:'+record.get('WIDTH')+'px; border-width: '+record.get('LOT_ROW')+'px; border-color: '+record.get('COLOR')+'"></div>';
									    }
									}
									//   +  '<span class="text">'+  record.get('RACK_NUMBER') +'</span>' + 
									divZone.innerHTML = Rectangle2;
									divZone.style.backgroundColor = 'red';
									//가로 신규 red
									Container.append(divZone);
//									var el = document.createElement('span');  //text
//									el.textContent = record.get('RACK_NAME') + '(' +record.get('RACK_NUMBER') + ')';
//									divZone.appendChild(el);
								}else{
									var Rectangle2 = '';
									for (var j = 0; j < RackRow[0].length; j++) {
										if (RackRow[0][j+2]) {
											var id = record.get('RACK_ID') + '/' + record.get('RACK_NUMBER') + '/' + record.get('LOT_X') + '/' + record.get('LOT_Y') 
											+ '/' + record.get('LOT_INFO')  + '/' + + record.get('LOT_START_X')  + '/' + + record.get('LOT_START_Y')  + '/' + RackRow[0][j+2]
											+ '/' + record.get('LOT_ROW')+ '/' + record.get('COLOR') +'/' + record.get('WIDTH') + '/' + record.get('HEIGHT')+'/' + record.get('RACK_NAME') +'/' + record.get('WAREHOUSE_CODE')+'/' + record.get('UPDOWN_FLAG');
											Rectangle2 += '<div class="rectangle2" id="'+id+' " style="height:'+record.get('HEIGHT')+'px; width:'+record.get('WIDTH')+'px; border-width: '+record.get('LOT_ROW')+'px; border-color: '+record.get('COLOR')+'  !important"></div>';
									    }
									}
									//   +  '<span class="text">'+  record.get('RACK_NUMBER') +'</span>' + 
									divZone.innerHTML = Rectangle2;
									Container.append(divZone);
									var el = document.createElement('span');  //text
//									el.textContent = record.get('RACK_NAME') + '(' +record.get('RACK_NUMBER') + ')';
									divZone.appendChild(el);
								}
							}else{
								if(record.get('FLAG')=='1'){
									divZone.className = 'simple-source3';
									divZone.style.width = record.get('WIDTH')  + 'px';
									divZone.style.height = 'auto';
									divZone.style.float = 'left';
									divZone.style.backgroundColor = 'red';
									divZone.style.left =  x_pos + 'px';
									divZone.style.top = y_pos + 'px';
									divZone.style.position = 'absolute';
									var Rectangle2 = '';
									for (var j = 0; j < RackRow[0].length; j++) {
										if (RackRow[0][j+2]) {
											var id = record.get('RACK_ID') + '/' + record.get('RACK_NUMBER') + '/' + record.get('LOT_X') + '/' + record.get('LOT_Y') + '/' 
											+ record.get('LOT_INFO')  + '/' + + record.get('LOT_START_X')  + '/' + + record.get('LOT_START_Y')  + '/' + RackRow[0][j+2]
											+ '/' + record.get('LOT_ROW')+ '/' + record.get('COLOR') +'/' + record.get('WIDTH') + '/' + record.get('HEIGHT')+'/' + record.get('RACK_NAME') +'/' + record.get('WAREHOUSE_CODE')+'/' + record.get('UPDOWN_FLAG');
											Rectangle2 += '<div class="rectangle3" id="'+id+' " style="height:'+record.get('HEIGHT')+'px; width:'+record.get('WIDTH')+'px; border-width: '+record.get('LOT_ROW')+'px; border-color: '+record.get('COLOR')+'  !important"></div>';
									    }
									}
									divZone.innerHTML = Rectangle2;
									Container.append(divZone);
//									var el = document.createElement('span');  //text
//									el.textContent = record.get('RACK_NAME') + '(' +record.get('RACK_NUMBER') + ')';
//									divZone.appendChild(el);
								}else{
									divZone.className = 'simple-source3';
									divZone.style.width = record.get('WIDTH') + 'px';
									divZone.style.height = 'auto';
									divZone.style.float = 'left';
									divZone.style.left =  x_pos + 'px';
									divZone.style.top = y_pos + 'px';
									divZone.style.position = 'absolute';
									var Rectangle2 = '';
									for (var j = 0; j < RackRow[0].length; j++) {
										if (RackRow[0][j+2]) {
									    	var id = record.get('RACK_ID') + '/' + record.get('RACK_NUMBER') + '/' + record.get('LOT_X') + '/' + record.get('LOT_Y') + '/' 
									    	+ record.get('LOT_INFO')  + '/' + + record.get('LOT_START_X')  + '/' + + record.get('LOT_START_Y')  + '/' + RackRow[0][j+2]
									    	+ '/' + record.get('LOT_ROW')+ '/' + record.get('COLOR') +'/' + record.get('WIDTH') + '/' + record.get('HEIGHT')+'/' + record.get('RACK_NAME') +'/' + record.get('WAREHOUSE_CODE')+'/' + record.get('UPDOWN_FLAG');
									        Rectangle2 += '<div class="rectangle3" id="'+id+' " style="height:'+record.get('HEIGHT')+'px; width:'+record.get('WIDTH')+'px; border-width: '+record.get('LOT_ROW')+'px; border-color: '+record.get('COLOR')+'  !important"></div>';
												
									    }
									}
									divZone.innerHTML = Rectangle2;
									Container.append(divZone);
//									var el = document.createElement('span');  //text
//									el.textContent = record.get('RACK_NAME') + '(' +record.get('RACK_NUMBER') + ')';
//									divZone.appendChild(el);
								}
							}
	//							  me.translationX = 0;
	//							  me.translationy = 0;
							me.AddMouseEvent();
							  
							// 센차에서 제공하는 마우스 드래그 함수
							this.source = new Ext.drag.Source({
								element: divZone,
								constrain: drawpanel.body,
								listeners: {
									dragmove: function(source, info) {
										var pos = info.element.current,
										    html;
										html = Ext.String.format(
										    'X: {0}<br>Y: {1}',
										    Ext.Number.roundToPrecision(pos.x, 2),
										    Ext.Number.roundToPrecision(pos.y, 2)
										);
										var rectangle2Elements = document.querySelectorAll('.rectangle2');
										var rectangle2Ids = [];
										for (var i = 0; i < rectangle2Elements.length; i++) {
											rectangle2Ids.push(rectangle2Elements[i].id);
										}
										me.target = info.eventTarget;
										me.divId = info.eventTarget.id;
										me.getView().down('#Width_Flag').setValue(me.divId.split('/')[4]);
										me.getView().down('#RangeSlider').setValue(me.divId.split('/')[8]);
										if(me.divId !=''){
											me.translationX = divZone.style.left.substring(0, divZone.style.left.length - 2) ;
											me.translationY = divZone.style.top.substring(0, divZone.style.top.length - 2) ;
											me.getView().down('#Rect_Y').setValue(me.translationY);
											me.getView().down('#Rect_X').setValue(me.translationX);
										}
									},
									dragend: function(source) {
										var tabpanel = me.getView().down('#tabpanel_Main');
										if (tabpanel.getActiveTab().getItemId() == 'tabpanel_01') {
											//드래그 종료시 위치수정 함수 실행
											me.onSet_Draw2(me.divId, me.divId.split('/')[9]);
										}
									}
								}
							});
							me.newFlag = '0';
						}			
					}
				}
			}
 		});
    },
	/*2번째탭 창고위치 그려줌*/
	onView_Draw2 : function(Warehouse){
		var me = this;
		var PRackNum = me.getView().down('#PRackNum').getValue();
		var ModFlag = me.getView().down('#ModFlag').getValue();
		var line = me.getView().down('#RangeSlider').getValue();
		const drawShow = document.getElementById('drawShow');
		me.ModFlag = false;
		 me.getView().down('#ModFlag').setValue(false);
		var drawpanel = me.getView().down('#drawpanel2');
		var row = [];
		var col = [] ;
		var rack ;
		var Container = document.querySelector('#drawPanel2');
		var fourChildNode = Container.querySelector('.simple-source4');
	    var store = this.getViewModel().getStore('store');
	    me.newFlag = '0';
	 	store.load({
	 		params: {
	 			WAREHOUSE_CODE: Warehouse,
	 			LOT_NAME: '',
	 			RACK_NUMBER:'',
	 			FLAG: '0'
			},
			callback: function(records, op, success) {
				if (success) {
					me.target = null;
					if(records.length == 0) {
						while (Container.firstChild) {
							Container.removeChild(Container.firstChild);
							}
						 
						while (drawShow.firstChild) {
							      drawShow.removeChild(drawShow.firstChild);
						}
						  
						return;
					}else{
						while (Container.firstChild) {
							 Container.removeChild(Container.firstChild);
						}
						while (drawShow.firstChild) {
						      drawShow.removeChild(drawShow.firstChild);
						}
						
						for (var i = 0; i < records.length; i++) {
							var record = records[i];
							row.push(record.get('LOT_X'));
							col.push(record.get('LOT_Y'));
							var RackRow = '';
							RackRow = me.getRackRow(record.get('LOT_X'), record.get('LOT_Y'), Warehouse);
							x_pos = record.get('LOT_START_X');
							y_pos = record.get('LOT_START_Y');
							rect = Container.getBoundingClientRect();
							const divZone = document.createElement('div');
							if(record.get('LOT_INFO')=='0'){
								if(record.get('FLAG')=='1'){
									divZone.className = 'simple-source4';
//									divZone.style.width = (row * record.get('WIDTH')) + 'px';
									divZone.style.height = 'auto';
									divZone.style.float = 'left';
									divZone.style.backgroundColor = 'red';
									divZone.id = 'parentNode_' + record.get('RACK_ID');
									divZone.style.left =  x_pos + 'px';
									divZone.style.top = y_pos + 'px';
									divZone.style.position = 'absolute';
									var Rectangle2 = '';
									for (var j = 0; j < RackRow[0].length; j++) {
									    if (RackRow[0][j+2]) {
									    	var id = record.get('RACK_ID') + '/' + record.get('RACK_NUMBER') + '/' + record.get('LOT_X') + '/' + record.get('LOT_Y') + '/' 
									    	+ record.get('LOT_INFO')  + '/' + + record.get('LOT_START_X')  + '/' + + record.get('LOT_START_Y')  + '/' + RackRow[0][j+2]
									    	+ '/' + record.get('LOT_ROW')+ '/' + record.get('COLOR') +'/' + record.get('WIDTH') + '/' + record.get('HEIGHT')+'/' + record.get('RACK_NAME') +'/' + record.get('WAREHOUSE_CODE')+'/' + record.get('UPDOWN_FLAG');
									           Rectangle2 += '<div class="rectangle2" id="'+id+' " style="height:'+record.get('HEIGHT')+'px; width:'+record.get('WIDTH')+'px; border-width: '+record.get('LOT_ROW')+'px; border-color: '+record.get('COLOR')+'"></div>';
									    }
									}
									//   +  '<span class="text">'+  record.get('RACK_NUMBER') +'</span>' + 
									divZone.innerHTML = Rectangle2;
									Container.append(divZone);
//									var el = document.createElement('span');  //text
//									el.textContent = record.get('RACK_NAME') + '(' +record.get('RACK_NUMBER') + ')';
//									divZone.appendChild(el);
								}else{
									divZone.className = 'simple-source4';
//									divZone.style.width = (row * record.get('WIDTH')) + 'px';
									divZone.style.height = 'auto';
									divZone.style.float = 'left';
									divZone.id = 'parentNode_' + record.get('RACK_ID');
									divZone.style.left =  x_pos + 'px';
									divZone.style.top = y_pos + 'px';
									divZone.style.position = 'absolute';
									var Rectangle2 = '';
									for (var j = 0; j < RackRow[0].length; j++) {
										if (RackRow[0][j+2]) {
									    	var id = record.get('RACK_ID') + '/' + record.get('RACK_NUMBER') + '/' + record.get('LOT_X') + '/' + record.get('LOT_Y') + '/' 
									    	+ record.get('LOT_INFO')  + '/' + + record.get('LOT_START_X')  + '/' + + record.get('LOT_START_Y')  + '/' + RackRow[0][j+2]
									    	+ '/' + record.get('LOT_ROW')+ '/' + record.get('COLOR') +'/' + record.get('WIDTH') + '/' + record.get('HEIGHT')+'/' + record.get('RACK_NAME') +'/' + record.get('WAREHOUSE_CODE')+'/' + record.get('UPDOWN_FLAG');
									        Rectangle2 += '<div class="rectangle2" id="'+id+' " style="height:'+record.get('HEIGHT')+'px; width:'+record.get('WIDTH')+'px; border-width: '+record.get('LOT_ROW')+'px; border-color: '+record.get('COLOR')+'  !important"></div>';
									    }
									}
									//   +  '<span class="text">'+  record.get('RACK_NUMBER') +'</span>' + 
									divZone.innerHTML = Rectangle2;
									Container.append(divZone);
//									var el = document.createElement('span');  //text
//									el.textContent = record.get('RACK_NAME') + '(' +record.get('RACK_NUMBER') + ')';
//									divZone.appendChild(el);
								}
							}else{
								if(record.get('FLAG')=='1'){
									divZone.className = 'simple-source5';
									divZone.style.width = record.get('WIDTH')  + 'px';
									divZone.style.height = 'auto';
									divZone.style.float = 'left';
									divZone.style.backgroundColor = 'red';
									divZone.style.left =  x_pos + 'px';
									divZone.style.top = y_pos + 'px';
									divZone.style.position = 'absolute';
									var Rectangle2 = '';
									for (var j = 0; j < RackRow[0].length; j++) {
										if (RackRow[0][j+2]) {
											var id = record.get('RACK_ID') + '/' + record.get('RACK_NUMBER') + '/' + record.get('LOT_X') + '/' + record.get('LOT_Y') + '/' 
											+ record.get('LOT_INFO')  + '/' + + record.get('LOT_START_X')  + '/' + + record.get('LOT_START_Y')  + '/' + RackRow[0][j+2]
											+ '/' + record.get('LOT_ROW')+ '/' + record.get('COLOR') +'/' + record.get('WIDTH') + '/' + record.get('HEIGHT')+'/' + record.get('RACK_NAME') +'/' + record.get('WAREHOUSE_CODE')+'/' + record.get('UPDOWN_FLAG');
										    Rectangle2 += '<div class="rectangle3" id="'+id+' " style="height:'+record.get('HEIGHT')+'px; width:'+record.get('WIDTH')+'px; border-width: '+record.get('LOT_ROW')+'px; border-color: '+record.get('COLOR')+'  !important"></div>';
												
										}
									}
									divZone.innerHTML = Rectangle2;
									Container.append(divZone);
//									var el = document.createElement('span');  //text
//									el.textContent = record.get('RACK_NAME') + '(' +record.get('RACK_NUMBER') + ')';
//									divZone.appendChild(el);
								}else{
									divZone.className = 'simple-source5';
									divZone.style.width = record.get('WIDTH') + 'px';
									divZone.style.height = 'auto';
									divZone.style.float = 'left';
									divZone.style.left =  x_pos + 'px';
									divZone.style.top = y_pos + 'px';
									divZone.style.position = 'absolute';
									var Rectangle2 = '';
									for (var j = 0; j < RackRow[0].length; j++) {
									    if (RackRow[0][j+2]) {
									    	var id = record.get('RACK_ID') + '/' + record.get('RACK_NUMBER') + '/' + record.get('LOT_X') + '/' + record.get('LOT_Y') + '/' 
									    	+ record.get('LOT_INFO')  + '/' + + record.get('LOT_START_X')  + '/' + + record.get('LOT_START_Y')  + '/' + RackRow[0][j+2]
									    	+ '/' + record.get('LOT_ROW')+ '/' + record.get('COLOR') +'/' + record.get('WIDTH') + '/' + record.get('HEIGHT')+'/' + record.get('RACK_NAME') +'/' + record.get('WAREHOUSE_CODE')+'/' + record.get('UPDOWN_FLAG');
									        Rectangle2 += '<div class="rectangle3" id="'+id+' " style="height:'+record.get('HEIGHT')+'px; width:'+record.get('WIDTH')+'px; border-width: '+record.get('LOT_ROW')+'px; border-color: '+record.get('COLOR')+'  !important"></div>';
												
									    }
									}
									divZone.innerHTML = Rectangle2;
									Container.append(divZone);
//									var el = document.createElement('span');  //text
//									el.textContent = record.get('RACK_NAME') + '(' +record.get('RACK_NUMBER') + ')';
//									divZone.appendChild(el);
								}
							}
	//								  me.translationX = 0;
	//								  me.translationy = 0;
							me.AddMouseEvent2();
							  
						}			
					}
				}
			}
		});
	},
	//창고별 location별 품목현황 rack draw
	onView_Draw3: function(Warehouse){
		var me = this;
//		tabpanel_warehouseItemLocation
//		grid_warehouseItemLocation
//		tf_Search1
//		drawpanel3
//		drawPanel3
		var PRackNum = me.getView().down('#PRackNum').getValue();
		var ModFlag = me.getView().down('#ModFlag').getValue();
		var line = me.getView().down('#RangeSlider').getValue();
//		const drawShow = document.getElementById('drawShow');
//		me.ModFlag = false;
//		me.getView().down('#ModFlag').setValue(false);
		var drawpanel = me.getView().down('#drawpanel3');
		var row = [];
		var col = [] ;
		var rack ;
		var Container = document.querySelector('#drawPanel3');
		var fourChildNode = Container.querySelector('.simple-source6');//가로 Rack
		var store = this.getViewModel().getStore('store');
		me.newFlag = '0';
		store.load({
			params: {
				WAREHOUSE_CODE: Warehouse,
				LOT_NAME: '',
				RACK_NUMBER:'',
				FLAG: '0'
			},
			callback: function(records, op, success) {
				if (success) {
					me.target = null;
					if(records.length == 0) {
						while (Container.firstChild) {
							Container.removeChild(Container.firstChild);
						}
						
//						while (drawShow.firstChild) {
//							drawShow.removeChild(drawShow.firstChild);
//						}
						
						return;
					}else{
						while (Container.firstChild) {
							Container.removeChild(Container.firstChild);
						}
//						while (drawShow.firstChild) {
//							drawShow.removeChild(drawShow.firstChild);
//						}
						
						for (var i = 0; i < records.length; i++) {
							var record = records[i];
							row.push(record.get('LOT_X'));
							col.push(record.get('LOT_Y'));
							var RackRow = '';
							RackRow = me.getRackRow(record.get('LOT_X'), record.get('LOT_Y'),Warehouse);
							x_pos = record.get('LOT_START_X');
							y_pos = record.get('LOT_START_Y');
							rect = Container.getBoundingClientRect();
							const divZone = document.createElement('div');
							
							var Rectangle = '';
							
							if(record.get('LOT_INFO')=='0'){//가로세로 구분
								divZone.className = 'simple-source6';
								divZone.style.height = 'auto';
								divZone.style.float = 'left';
								divZone.style.left =  x_pos + 'px';
								divZone.style.top = y_pos + 'px';
								divZone.style.position = 'absolute';
								
								for (var j = 0; j < RackRow[0].length; j++) {
									if (RackRow[0][j+2]) {
										var id = record.get('RACK_ID') + '/' + record.get('RACK_NUMBER') + '/' + record.get('LOT_X') + '/' + record.get('LOT_Y') + '/' 
										+ record.get('LOT_INFO')  + '/' + + record.get('LOT_START_X')  + '/' + + record.get('LOT_START_Y')  + '/' + RackRow[0][j+2]
										+ '/' + record.get('LOT_ROW')+ '/' + record.get('COLOR') +'/' + record.get('WIDTH') + '/' + record.get('HEIGHT')+'/' + record.get('RACK_NAME') +'/' + record.get('WAREHOUSE_CODE')+'/' + record.get('UPDOWN_FLAG');
										Rectangle += '<div class="rectangle4" id="'+id+' " style="height:'+record.get('HEIGHT')+'px; width:'+record.get('WIDTH')+'px; border-width: '+record.get('LOT_ROW')+'px; border-color: '+record.get('COLOR')+'"></div>';
									}
								}
								//   +  '<span class="text">'+  record.get('RACK_NUMBER') +'</span>' + 
								
							} else {
								divZone.className = 'simple-source6';

								  divZone.style.width = record.get('WIDTH')  + 'px';
								  divZone.style.height = 'auto';
								  divZone.style.float = 'left';
								  divZone.style.left =  x_pos + 'px';
								  divZone.style.top = y_pos + 'px';
								  divZone.style.position = 'absolute';
								for (var j = 0; j < RackRow[0].length; j++) {
									if (RackRow[0][j+2]) {
										var id = record.get('RACK_ID') + '/' + record.get('RACK_NUMBER') + '/' + record.get('LOT_X') + '/' + record.get('LOT_Y') + '/' 
										+ record.get('LOT_INFO')  + '/' + + record.get('LOT_START_X')  + '/' + + record.get('LOT_START_Y')  + '/' + RackRow[0][j+2]
										+ '/' + record.get('LOT_ROW')+ '/' + record.get('COLOR') +'/' + record.get('WIDTH') + '/' + record.get('HEIGHT')+'/' + record.get('RACK_NAME') +'/' + record.get('WAREHOUSE_CODE')+'/' + record.get('UPDOWN_FLAG');
										Rectangle += '<div class="rectangle5" id="'+id+' " style="height:'+record.get('HEIGHT')+'px; width:'+record.get('WIDTH')+'px; border-width: '+record.get('LOT_ROW')+'px; border-color: '+record.get('COLOR')+'"></div>';
									}
								}
								//   +  '<span class="text">'+  record.get('RACK_NUMBER') +'</span>' + 
							}
							
							divZone.innerHTML = Rectangle;
							Container.append(divZone);

//							me.AddMouseEvent2();
							
						}
					}
				}
			}
		});
	},
	
	showSelectedLayer: function(record) {
		var me = this;
		var selectedRackId = record.get('RACK_ID');
		var selectedLayer = record.get('WL_NAME').split('-')[1].substring(0, 1);
		if(selectedLayer != '') {
			//품목이 저장돼있는 해당 랙 하이라이트
			var verticalElements = this.getView().el.query('.rectangle4');
			var horizontalElements = this.getView().el.query('.rectangle5');
			if(verticalElements){
				Ext.each(verticalElements, function(element) {
					var rackId = element.id.split('/')[0];
					var layer = element.id.split('/')[7].toUpperCase();
					if (selectedRackId == rackId && selectedLayer == layer) {//rackId, Layer두다 같으면
						Ext.fly(element).addCls('highlight');
					} else {
						Ext.fly(element).removeCls('highlight');
					}
				});
			}
			if(horizontalElements){
				Ext.each(horizontalElements, function(element) {
					var rackId = element.id.split('/')[0];
					var layer = element.id.split('/')[7].toUpperCase();
					if (selectedRackId == rackId && selectedLayer == layer) {//rackId, Layer두다 같으면
						Ext.fly(element).addCls('highlight');
					} else {
						Ext.fly(element).removeCls('highlight');
					}
				});
			}
		
		}
	},
	
    //배경도면
    onLsb_GetDocuInfo: function(warcode) {
		var me = this;
		var ware = me.getView().down('#cbo_Warehouse4').getValue();
		var store = this.getViewModel().getStore('gridStore_Docu');
		var tabpanel = me.getView().down('#tabpanel_Main');
		
		store.load({
			params: {
				WAREHOUSE_CODE: warcode 
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {		
						if (tabpanel.getActiveTab().getItemId() == 'tabpanel_01') {
							//background-image
							document.getElementById('drawPanel').style.backgroundImage =  `url('resources/images/default_item_image1.png')`;
							me.onView_Draw(warcode,0);
								
						}
						if (tabpanel.getActiveTab().getItemId() == 'tabpanel_04') {
								document.getElementById('drawPanel2').style.backgroundImage =  `url('resources/images/default_item_image1.png')`;
							me.onView_Draw2(ware);
						}
					}
					if (records.length != 0) {
						if (tabpanel.getActiveTab().getItemId() == 'tabpanel_01') {
							document.getElementById('drawPanel').style.backgroundImage = `url(${me.LotImageUrl}${records[0].get('DOCU_CODE')}?${getServerDateSync().getTime()})`;
							document.getElementById('drawPanel').style.backgroundRepeat =  "no-repeat";
							document.getElementById('drawPanel').style.backgroundSize =  "contain";
							document.getElementById('drawPanel').style.backgroundPosition =  "center";
							me.onView_Draw(warcode,0);	
							
						}
						if (tabpanel.getActiveTab().getItemId() == 'tabpanel_04') {
							document.getElementById('drawPanel2').style.backgroundImage = `url(${me.LotImageUrl}${records[0].get('DOCU_CODE')}?${getServerDateSync().getTime()})`;
							document.getElementById('drawPanel2').style.backgroundRepeat =  "no-repeat";
							document.getElementById('drawPanel2').style.backgroundSize =  "contain";
							document.getElementById('drawPanel2').style.backgroundPosition =  "center";
							me.onView_Draw2(ware);
						}
					} 
				}
			}
		});
	},
	//창고별 location별 품목현황 배경도면
    onLsb_GetDocuInfo_drawPanel3: function(warcode) {
		var me = this;
		var ware = me.getView().down('#cbo_Warehouse6').getValue();
		var store = this.getViewModel().getStore('gridStore_Docu');
		var tabpanel = me.getView().down('#tabpanel_Main');

//		tabpanel_warehouseItemLocation
//		grid_warehouseItemLocation
//		tf_Search1
//		drawpanel3
//		drawPanel3
		store.load({
			params: {
				WAREHOUSE_CODE: warcode 
			},
			callback: function(records, op, success) {
				if (success) {
					if (records.length == 0) {		
						if (tabpanel.getActiveTab().getItemId() == 'tabpanel_warehouseItemLocation') {
							//background-image
							document.getElementById('drawPanel3').style.backgroundImage =  `url('resources/images/default_item_image1.png')`;
							me.onView_Draw3(warcode);
								
						}
					} else {
						if (tabpanel.getActiveTab().getItemId() == 'tabpanel_warehouseItemLocation') {
							document.getElementById('drawPanel3').style.backgroundImage = `url(${me.LotImageUrl}${records[0].get('DOCU_CODE')}?${getServerDateSync().getTime()})`;
							document.getElementById('drawPanel3').style.backgroundRepeat =  "no-repeat";
							document.getElementById('drawPanel3').style.backgroundSize =  "contain";
							document.getElementById('drawPanel3').style.backgroundPosition =  "center";
							me.onView_Draw3(warcode);	
							
						}
					} 
				}
			}
		});
	},
	uploadAfterrender: function(fileObj) {
		fileObj.fileInputEl.set({multiple: 'multiple'})
	},

	onUploadChange: function(field, e, value) {
		var me = this;
		
		var store = this.getViewModel().getStore('gridStore_Docu');
		
		var isThare = false;
		
		this.duringFileSelect = true;
		
		var upload = field.fileInputEl.dom,
			files = upload.files
			fileType = '';
		
		if (files) {
		    for (var i=0; i<files.length; i++) {
		    	fileType = getFileType(files[i].name).toLowerCase();
		    	
		    	if (fileType != 'jpg' && fileType != 'jpeg' && fileType != 'png' && fileType != 'gif' && fileType != 'bmp') {
		    		Ext.Msg.alert('알림', '이미지 파일만 등록할 수 있습니다. <br>ex)jpg, jpeg, png, gif, bmp');
		        	field.fileInputEl.dom.value = '';
		        	field.inputEl.dom.value = '';
		        	return;
		    	}
			}
		    
		    for (var i=0; i<files.length; i++) {
		    	me.resizeAndUpload(files[i]); 
		    }
		    
		    Ext.defer(function() {
		    	showToast('알림', '이미지를 저장 하였습니다.');
				field.fileInputEl.dom.value = '';
		    	field.inputEl.dom.value = '';
		        me.onView();
		    }, 1000);
		}
		
		field.fileInputEl = field.button.fileInputEl;
		
		delete this.duringFileSelect;
	},
		
	resizeAndUpload: function(file) {
		var me = this;
		var reader = new FileReader();		
    	reader.onloadend = function(e) {
    		var res = e.target.result.split(",");
    		
    		var tempImg = new Image(); 
    		tempImg.src = reader.result; 
    		
    		tempImg.onload = function() { 

    			max_size = 1048,
    		    width = tempImg.width,
    		    height = tempImg.height;
//	    			width = 1000;
//	    			height = 900;
    			if (width > height) {
    				// 가로가 길 경우
    				if (width > max_size) {
    					height *= max_size / width;
    					width = max_size;
    		    }
    			} else {
    				// 세로가 길 경우
    				if (height > max_size) {
    					width *= max_size / height;
    					height = max_size;
    				}
    			}
    			var canvas = document.createElement('canvas'); 
    			canvas.width = width; 
    			canvas.height = height; 
    			var ctx = canvas.getContext("2d"); 
    			ctx.drawImage(this, 0, 0, width, height); 
    			var dataURL = canvas.toDataURL("image/jpeg"); 
    			Ext.Ajax.request({
	    			url: Ext.manifest.api_url + '/com/common/jvStoreMax_23',
	    			params: {
	    				WAREHOUSE_CODE:  me.rRecord.get('WAREHOUSE_CODE')
	    			},
	    			async: false,
	    			success : function(response) {
	    				var obj = JSON.parse(response.responseText);
	    				
	    				var record = {
    						WAREHOUSE_CODE: me.rRecord.get('WAREHOUSE_CODE'),
    						DOCU_CODE:me.rRecord.get('WAREHOUSE_CODE') + '_' +  Number(obj[0].IMAGE_SEQ),
    						DOCU_NAME: dataURL.split(',')[1],
    						FILE_SIZE: 0,
    						FILE_EXT: 'jpg',
    						IMAGE_SEQ: Number(obj[0].IMAGE_SEQ),
    						DELETE_FLAG: '0',
    						OPMAN_CODE: gUserId,
    						IUD: 'IU'	
	    				}
	    				Ext.Ajax.request({
	    					url: Ext.manifest.api_url + '/com/MA/WMA600/jvFrmLOT_DRAW_IMAGE_IUD',
							method: 'POST',
	    					async: false,
	    					params: { 
	    						data: Ext.util.JSON.encode(record)
	    					},
	    					success : function(response) {
	    					},
	    					failure : function(){
	    						Ext.Msg.alert('알림', '이미지를 등록하는데 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
	    		            	field.fileInputEl.dom.value = '';
	    		            	field.inputEl.dom.value = '';
	    						return;
	    					}
	    				});
	    			},
	    			failure : function(){
	    				Ext.Msg.alert('알림', '이미지 순번을 가져오는데 실패하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.');
	                	field.fileInputEl.dom.value = '';
	                	field.inputEl.dom.value = '';
	    				return;
	    			}
	    		});
    		}
    	};     
        reader.onerror = function(e) {
            alert('지원하지 않는 브라우져입니다.');
        	field.fileInputEl.dom.value = '';
        	field.inputEl.dom.value = '';
            return;
        };
        reader.readAsDataURL(file);
	},
        
    onSetSelection : function () {
    	var me = this;
    	var grid = me.getView().down('#grid_01');
	    var sm = grid.getSelectionModel().getSelection()[0];
	    return sm ? sm: '미적용';
    },

    onPrintLabel: function() {
		var me = this;
		
		var grid = me.getView().down('#grid_07')
		var Warehouse = me.getView().down('#cbo_Warehouse4').getValue();
		var store = grid.getStore();
		var WlcodeList = '';
		var warHouseCodeList = '';
		store.each(function(record) {
			if (record.get('PRINT_FLAG')) {
				WlcodeList += record.get('WL_CODE') + ',';
				warHouseCodeList += record.get('WAREHOUSE_CODE') + ',';
			}
		});
		
		if (WlcodeList == '') {
			showToast('알림','출력대상이 없습니다.');
			return;
		}
		
		
		var url = Ext.manifest.reportUrl + 'MA/WMA600/RackBarcodeReport.jsp?';	
		
		var w = window.open("", 'viewer');  
		var form = document.getElementById('printForm_Label_WMA621');		
	    form.action = url;
	    form.target = "viewer";
	    form.method = "post";
	    
	    form.FACTORY_CODE.value = gFactoryCode;
		form.WL_CODE.value = WlcodeList.slice(0,-1);
		form.WAREHOUSE_CODE.value = Warehouse;
		form.submit();
	},	
	   

    onPrint: function(btn) {
		var me = this;
		var grid = me.getView().down('#grid_05')
		var store = grid.getStore();
		var rotNoList = '';
		var wareCode = me.getView().down('#cbo_Warehouse').getValue();
		store.each(function(record) {
			if (record.get('PRINT_GBN')) {
				rotNoList += record.get('WL_CODE') + ',';
			}
		});
		const dupArr = rotNoList.split(',');
		const set = new Set(dupArr);

		const uniqueArr = [...set];

		var list = uniqueArr.slice(0,-1).toString();
		if (rotNoList == '') {
			showToast('알림','출력대상이 없습니다.');
			return;
		}
			
		
		var url = Ext.manifest.reportUrl + 'MA/WMA600/WMA621_REPORT.jsp?';
		var w = window.open("", 'viewer');  

	    var form = document.getElementById('printForm_WMA621');
	    form.action = url;
	    form.target = "viewer";
	    form.method = "post";
	    form.WAREHOUSE_CODE.value = wareCode;			// 회사코드
	    form.ROT_NO_LIST.value = list;
	    
	    form.submit();
	}
	
});