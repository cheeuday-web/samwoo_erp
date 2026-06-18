/***************************************************************************
 * 프로그램명 : 생산관리>기초정보>불량항목등록 
 * 파  일  명 : WPR107_WIN01_CT.js
 * 작  성  자 : 김창영
 * 작  성  일 : 2019.09.10
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 불량항목을 등록하는 Window Controller
 ***************************************************************************/
var iExeSeq
,	lastFilterValue = "";

Ext.define('iPlusERP.controller.PR.WPR100.WPR107_WIN01_CT', {
	extend: 'Ext.app.ViewController',

    alias: 'controller.WPR107_WIN01_CT',
    
    pCtrl: false,
    pLocation: false,
    pParam1: false,
    pParam2: false,
    
	init: function() {
		this.control(
			{
				
				'WPR107_WIN01 grid': {
					itemdblclick: this.onItemdblclick	// 더블클릭 이벤트
				},
				'#textfieldWPR107_WIN01': {
//					specialkey: this.onKeyPress		// 마우스 눌렀을시 이벤트
				},
				'#onView': {
					click: this.onView,				// 클릭 후 onview 실행
				},
				'WPR107_WIN01 #tf_Search': {
					focus: this.onChange,
					change: this.onChange,
					keydown: this.onKeyDown
				}
			}
		);
	},

	onView: function() {
		var me = this;
		
		var grid = me.getView().down('grid');
		var store = me.getViewModel().getStore('store_01');
		
		store.load({
			params: {
				FACTORY_CODE: gFactoryCode
			},
			callback: function(records, op, success) {
				if (success) {
					
//					grid.getSelectionModel().select(me.rSelect);
				}
			}
		});
	},
	
	onItemdblclick: function(view, record, item, index, e, eOpts) {  // 더블클릭했을시 함수실행
		var me = this;

		me.pCtrl.onSet_GubunText(me.pLocation, record); 	// 메인컨트롤단 onSet_GubunText에 파라미터 pLocation, record 보낸다.
		me.getView().close();								// 팝업창 close
	},

	/*onKeyPress: function(textfield, event, options) {		//마우스 눌렀을시 팝업창 data 뿌림
		
		if(event.getKey() == event.ENTER){					// event Key ENTER 같다
            this.onView();									// onView 실행
        }
	},*/
	
	onRenderer_GubunText: function(value, meta, record) {
		var me = this;
		
		var searchString = me.getView().down('#tf_Search').getValue();	//textfield itemId tf_Search의 Value값 얻는다

        if (searchString.length > 0) {							// searchString 객수가 0보다 크면
            return me.strMarkRedPlus(searchString, value);     // strMarkRedPlus(searchString, value) 반환
        }
        return value;			//value 값 반환
	},
	
	strMarkRedPlus: function(search, subject) {
		if (regExp_escape(search)) {
			return subject;
		}
        return subject.replace(new RegExp('(' + search + ')', "gi"), "<span style='color:#35BAF6;'><b>$1</b></span>");
    },
	
	onChange: function(field, value) {
    	var me = this;
    	
    	var grid = field.up('grid');
    	var store = grid.getStore();
    	
    	grid.getSelectionModel().deselect(me.rSelect);
    	me.rSelect = 0;
    	
    	value = field.getValue();
    	
        if (value == '') {
            field.getTrigger('clear').hide();
            me.filterStore(field, value, store);
            lastFilterValue = value;
        } else if (value && value !== lastFilterValue) {
            field.getTrigger('clear')[(value.length > 0) ? 'show' : 'hide']();
            me.filterStore(field, value, store);
            lastFilterValue = value;
        }
    },
    
	onKeyDown: function(field, event, options) {
		var me = this;

    	var grid = field.up('grid');
    	var sm = grid.getSelectionModel().getSelection()[0];
    	var store = grid.getStore();
    	
    	if (event.getKey() == 38 || event.getKey() == 40) {
    		grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
        	grid.getView().focusRow(me.rSelect); 
        	grid.getSelectionModel().select(me.rSelect);
        } else if (event.getKey() == event.ENTER) {
        	me.onView();
        }
	},
	
	filterStore: function(field, value, store) {
		var me = this;

		store.clearFilter();
	    if (!!value) {
	        var filters = [
	             new Ext.util.Filter({
	                 filterFn: function (item) {
	                     return item.get('QC_NAME').toLowerCase().indexOf(value.toLowerCase()) > -1;
	                 }
	             })
	        ];
	        store.filter(filters);
	    }
	},
	
	onClearTriggerClick: function(field) {
    	var me = this;
    	
    	field.setValue('');
    }
});