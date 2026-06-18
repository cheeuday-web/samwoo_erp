Ext.define('iPlusERP.controller.MA.WMA600.WMA621_WIN_CT', {
	extend: 'Ext.app.ViewController',
    alias: 'controller.WMA621_WIN_CT',
    numRows: 0,
    numCols: 0,
    Rack :  [],
    pParam1 : '',
    pParam2 : '',
    pParam3 : '',
    colorValue:'',
    pCtrl: false, // 호출한 부모 컨트롤
    pLocation: false, // 호출한 부모에서 뿌려줄 곳
	init: function() {
		this.control(
			{
				'WMA621_WIN_VW': {
					show : this.onSetValue,
				},
				'WMA621_WIN_VW button': {
					click: this.onBtn_Click
				},
				'WMA621_WIN_VW radiogroup': {
					change: this.onChange 
				},
			}
		);
	},
	
	onSetValue : function () {
		var me = this;
		me.onView_01();
	},
	onChange2: function(picker) {
        if (window.console && window.console.log) {
            console.log(picker.getId() + '.color: ' + picker.getValue());
        }
    },

    onShowMoreLess: function(button) {
        this.getViewModel().set('full', button.value);
    },
    // me.getView().close();
    onBtn_Click: function(btn) {
		var me = this;
		
		switch (btn.itemId) {	
			case 'regbtn': {
				var form = me.getView().down('#form_Main');
				var values = form.getValues();
				var color = document.getElementById('colorpicker').value;
				var validationChk = false;
//				validateDuplicateRackNum = false;
				validationChk= me.validateRequiredValue(values, me.pParam2);
				
				var msg = '<p>등록하시겠습니까?<p>';
				if(me.pParam2 == '1'){
					msg += '<p style="font-size: 12px; color: red;">※기존에 등록된 location이 축소되는 경우,</br>삭제되는 Rack 정보가 존재합니다.</p>';
				}
				console.log(values)
				if(validationChk) {
					Ext.MessageBox.show({
						title:'알림',
						msg: msg,
						buttons: Ext.Msg.YESNO,
						icon: Ext.MessageBox.INFO,
						buttonText:{ 
							yes: '예(Y)', 
							no: '아니요(N)' 
						},
						
						fn: function(btn){
							if (btn == 'yes'){
								if(me.pParam2 == '1'){
									me.pCtrl.onSet_DrawModf(me.pLocation, values, color);
								}else{
									me.pCtrl.onSet_Draw(me.pLocation, values, color);
								}
								me.getView().close();
							}
						}
					});
				}
				break;
			}
			case 'close': {	
		    	var me = this;
				me.getView().close();
				break;
			}
		}
	},
	
	validateRequiredValue: function(record, modfFlag) {
		var me = this;
		
		if(record.LOT_ROW == 0){
			Ext.Msg.alert('알림', '열 개수는 0이될수 없습니다.');
			return false;
		}
		if(record.LOT_COL == 0){
			Ext.Msg.alert('알림', '층 개수는 0이될수 없습니다.');
			return false;
			
		}
		if(modfFlag == '1'){
			if(record.RACK_NUMBER == 0){
				Ext.Msg.alert('알림', 'RACK_NUMBER는 필수값입니다.');
				return false;
			}
		} else {
			if(record.RACK_NAME == ''){
				Ext.Msg.alert('알림', '렉 명칭은 필수값입니다.');
				return false;
			}
		}
		
		
		if(record.RACK_ID != ''){
			me.flag = '0';
		}
		return true;
	},
	
	validateDuplicateRackNum: function(number, warehouseCode, modifyFlag) {
		var me = this;
		var deferred = new Ext.Deferred();
		
		Ext.Ajax.request({
			url: Ext.manifest.api_url + '/com/MA/WMA620/jvLOT_DRAW_08_LIST',
			params: {
				WAREHOUSE_CODE: warehouseCode,
				RACK_NUMBER: number
			},
			async: false,
			success : function(response) {
				var obj = JSON.parse(response.responseText)[0];
				var cnt = parseInt(obj.CNT);
				if(modifyFlag) {
					if(cnt>1) {
						Ext.Msg.alert('알림', '이미 등록된 Rack 명칭입니다.');
			            deferred.reject(false);
					} else {
			            deferred.resolve(true);      
					}
				} else {
					if(cnt>0) {
						Ext.Msg.alert('알림', '이미 등록된 Rack 명칭입니다.');
			            deferred.reject(false);
					} else {
						console.log(true)
			            deferred.resolve(true);   
					}
				}
			},
			failure : function(){
	            deferred.reject(false);
			}
		}); 
		
		return deferred.promise;
	},
	
	onChange: function(field, record) {
		var me = this;
		
    	var fValue = field.getValue();
    	var radio = me.getView().down('#radio_StateGbn').getValue();
		switch (field.itemId) {
			case 'radio_StateGbn': {
//				if(radio.GBN=='1'){
				//TODO: 사업장 구분 추가
				if(gPlantCode == '001') {
					me.getView().down('#regWidth').setValue(6);
					me.getView().down('#regHeight').setValue(6);
				} else {
					me.getView().down('#regWidth').setValue(6);
					me.getView().down('#regHeight').setValue(6);
				}
				
				break;
			}
		}
	},
	onView_01: function () {
		var me = this;
		var grid = me.getView().down('#grid_01');
		var store = me.getViewModel().getStore('gridStore_01');
		var form = me.getView().down('#form_Main');
		var radio = me.getView().down('#radio_StateGbn').getValue();
		var values = form.getValues();
		if(me.pParam2 == '1'){ //신규: 0, 기존: 1
			  let RACK_ID = me.pParam1.split('/')[0];
			  let rack = me.pParam1.split('/')[1];
			  let rowCnt = me.pParam1.split('/')[2];
			  let cellCnt = me.pParam1.split('/')[3];
			  let widflag = me.pParam1.split('/')[4];
			  let x = me.pParam1.split('/')[5];
			  let y = me.pParam1.split('/')[6];
			  let slider = me.pParam1.split('/')[8];
			  let color = me.pParam1.split('/')[9];
			  let width = me.pParam1.split('/')[10];
			  let height = me.pParam1.split('/')[11];
			  let name = me.pParam1.split('/')[12];
//			  let rackName = me.pParam1.split('/')[13];
			  let updownFlag = me.pParam1.split('/')[14].trim();
			  me.getView().down('#regRackID').setValue(RACK_ID);
			  me.getView().down('#regRackNum').setValue(rack);
			  me.getView().down('#regRackName').setValue(name);
			  me.getView().down('#regRackName').setDisabled(true);
			  me.getView().down('#regRowcnt').setValue(Math.floor(rowCnt));
			  me.getView().down('#regColcnt').setValue(Math.floor(cellCnt));
			  radioGroup = me.getView().down('#radio_StateGbn');
			  radioUpdown = me.getView().down('#radio_upDownGbn');

			  if(widflag == '1'){
				  radioGroup.setValue({
					    'GBN': '1' 
					});
			  }else{
				  radioGroup.setValue({
					    'GBN': '0'
					});
			  }
			  
			  me.getView().down('#Rect_Y').setValue(Math.floor(y));
			  me.getView().down('#Rect_X').setValue(Math.floor(x));
			  me.getView().down('#RangeSlider').setValue(slider);
			  me.getView().down('#regWidth').setValue(Math.floor(width));
			  me.getView().down('#regHeight').setValue(Math.floor(height));
			  radioUpdown.setValue(String(updownFlag));
			  console.log(updownFlag)
			  if(me.pParam2 == '1') {
				  me.getView().down('#radio_upDownGbn').setReadOnly(true);
				  
			  }
			  var colorPickerElement = Ext.get('colorpicker');
			  if (colorPickerElement) {
				  var trimmedColor = color.trim();
				  colorPickerElement.dom.value = trimmedColor;
				} else {
				  console.error('Color picker element not found');
				}
			  
		}else{
			var regex = /[^0-9]/g;				
			var result = me.pParam1.get('RACK_NAME').replace(regex, "");
			  me.getView().down('#regRackName').setValue('');
			  me.getView().down('#regRowcnt').setValue(result);
			  me.getView().down('#Rect_Y').setValue(100);
			  me.getView().down('#Rect_X').setValue(100);
			  
			  //??
			  if(radio.GBN=='1'){
					me.getView().down('#regWidth').setValue(6);
					me.getView().down('#regHeight').setValue(6);
					
				}else{
					me.getView().down('#regWidth').setValue(6);
					me.getView().down('#regHeight').setValue(6);
				}
		}
		
	},
});