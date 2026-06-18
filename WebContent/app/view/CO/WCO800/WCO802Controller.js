Ext.define('iPlusERP.controller.CO.WCO800.WCO802Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WCO802',
  init: function () {
    this.control({
      WCO802: {
        boxready: 'onBoxReady',
      },

      'WCO802 button': {
        click: this.onButtonClick,
      },
    });
  },
  /*초기화면기능셋업*/
  onBoxReady: function () {
    var me = this;

    //		me.onView();
  },
  /*버튼기능권한 부여*/
  onBoxReady_ToolBar: function (toolbar) {
    var me = this;

    var store = Ext.create('Ext.data.Store', {
      proxy: {
        type: 'ajax',
        url:
          Ext.manifest.api_url +
          '/com/common/jvStoreFunction_Get_CommonToolbar_Auth',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });

    store.load({
      params: {
        USERID: gUserId,
        MODULE_ID: me.getViewModel().get('MODULE_ID')
          ? me.getViewModel().get('MODULE_ID')
          : '',
        FORM_ID: me.getViewModel().get('FORM_ID')
          ? me.getViewModel().get('FORM_ID')
          : '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          // 신규 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK01_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK01') == '1'
          ) {
            me.getView().down('#onNew').setHidden(false);
          }

          // 조회 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK02_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK02') == '1'
          ) {
            me.getView().down('#onView').setHidden(false);
            me.onView();
          }

          // 저장 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK03_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK03') == '1'
          ) {
            me.getView().down('#onReg').setHidden(false);
          }

          // 삭제 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK04_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK04') == '1'
          ) {
          }

          // 인쇄 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK05_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK05') == '1'
          ) {
          }

          // 엑셀 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK06_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK06') == '1'
          ) {
          }
        }
      },
    });
  },
  /*조회*/
  onView: function () {
    var me = this;
    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();

    var SLIDE_NO = me.getView().down('#tfMngNo').getValue();
    var SLIDE_TITLE = me.getView().down('#tfTitle').getValue();
    var TVSEQ = me.getView().down('#cboTV').getValue();
    var radioFlag = me.getView().down('#rgSlideTypeFlag').getValue();
    var SLIDE_TYPE_GBN = radioFlag.rb_01;

    if (TVSEQ == null) {
      Ext.Msg.alert('알림', '슬라이드를 등록할 TV명을 선택하세요.');
      me.getView().down('#cboTV').focus();
      return;
    }

    store.load({
      params: {
        TV_SEQ2: '',
        TV_SEQ: TVSEQ,
        SLIDE_TITLE: SLIDE_TITLE,
        SLIDE_NO: SLIDE_NO,
        SLIDE_TYPE_GBN: SLIDE_TYPE_GBN,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
        }
      },
    });

    var store02 = this.getViewModel().getStore('store_02');
    store02.load({
      params: {
        TV_SEQ: TVSEQ,
        SLIDE_TITLE: SLIDE_TITLE,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
        }
      },
    });
  },

  onReg: function () {
    var me = this;

    // 그리드 유효성 체크!
    if (!me.onCheckValidation()) {
      return;
    }

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/CO/WCO800/jvWCO802_02_IUD',
      params: {
        data: Ext.encode(me.onItemsDID301()),
      },
      success: function (response) {
        me.getView().getEl().unmask();

        var obj = response.responseText
          ? Ext.JSON.decode(response.responseText)
          : response.responseJson;
        if (obj && obj.success == 'false') {
          Ext.MessageBox.show({
            title: TITLE_ERROR,
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }

        showToast(TITLE_INFO, MESSAGE_REG);
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onCheckValidation: function () {
    var me = this;

    let isThere = true;

    var grid = me.getView().down('#grid_02');
    var store = grid.getStore();
    /*		
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        if (modifiedRecords.length == 0 && removedRecords.length == 0) {
            Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(MESSAGE_CHECK_STORE));
            return false;
        }
	*/
    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get('SLIDE_TIME').trim() == 0) {
        onCellEditFocus2(i, 1, grid);
        return false;
      }

      if (record.get('OPEN_START_TIME').trim() == undefined) {
        Ext.Msg.alert('알림', '화면사용시작시간을 정해주세요.');
        return false;
      }

      if (record.get('OPEN_END_TIME').trim() == undefined) {
        Ext.Msg.alert('알림', '화면사용종료시간을 정해주세요.');
        return false;
      }

      if (record.get('OPEN_START_DATE') == undefined) {
        Ext.Msg.alert('알림', '화면사용시작일자를 정해주세요.');
        return false;
      }

      if (record.get('OPEN_END_DATE') == undefined) {
        Ext.Msg.alert('알림', '화면사용종료일자를 정해주세요.');
        return false;
      }
    }
    return isThere;
  },

  onItemsDID301: function () {
    var me = this;
    var grid = me.getView().down('#grid_02');
    var store = grid.getStore();
    let items = [];

    for (var i = 0; i < store.getCount(); i++) {
      rec = store.getAt(i);

      console.log(rec.get('OPEN_START_DATE'));
      console.log(Ext.util.Format.date(rec.get('OPEN_START_DATE'), 'Ymd'));

      rec.set('VIEW_SEQ', i);
      rec.set('EMPLOYEE_NO', gUserId);
      rec.set('IUD', 'IU');

      rec.data.OPEN_START_DATE = Ext.util.Format.date(
        rec.get('OPEN_START_DATE'),
        'Ymd'
      );
      rec.data.OPEN_END_DATE = Ext.util.Format.date(
        rec.get('OPEN_END_DATE'),
        'Ymd'
      );

      items.push(rec.data);
    }
    console.log(items);
    return items;
  },
  /*저장*/
  /*		
	onReg: function() {
		var me = this;
		var grid = me.getView().down('#grid_02');
		var store = grid.getStore(); 
		var modifiedRecords = store.getModifiedRecords(); //수정여부 확인       
		if(modifiedRecords.length == 0){   
		   Ext.Msg.alert('알림', '변경된 내역이 없습니다.');      
		   return ;
		}
		
		for (var i=0; i<store.getCount(); i++) {
			var record = store.getAt(i);
			
			if (record.get('SLIDE_TIME').trim() == 0) {
				onCellEditFocus2(i, 1, grid);
				return;
			}
			
			if (record.get('OPEN_START_TIME').trim() == undefined) {
				Ext.Msg.alert('알림', '화면사용시작시간을 정해주세요.');
				return;
			}	
			
			if (record.get('OPEN_END_TIME').trim() == undefined) {
				Ext.Msg.alert('알림', '화면사용종료시간을 정해주세요.');
				return;
			}	
			
			if (record.get('OPEN_START_DATE') == undefined) {
				Ext.Msg.alert('알림', '화면사용시작일자를 정해주세요.');
				return;
			}	
			
			if (record.get('OPEN_END_DATE') == undefined) {
				Ext.Msg.alert('알림', '화면사용종료일자를 정해주세요.');
				return;
			}	

			record.set('VIEW_SEQ', i);
			record.set('EMPLOYEE_NO', gUserId);
			record.set('IUD', 'IU');
		
		}
		
		store.sync({
			success: function() {
				
			},
			callback: function() {
				showToast('알림', '저장 하였습니다.');
				me.onView();
			}
		});
	},
	
*/
  /*신규버튼기능*/
  onNew: function () {
    var me = this;

    me.getView().reset(); // 전체 초기화
    editorWCO801.html.set('');

    me.onView();
  },
  /*저장내용준비*/
  onItemsWCO801: function () {
    var me = this;

    let items = {
      SLIDE_NO: '',
      SLIDE_TITLE: me.getView().down('#tfSlideTitle').getValue(),
      SLIDE_CNT: editorWCO801.html.get(true),
      EMPLOYEE_NO: gUserId,
      IUD: 'IU',
    };

    return items;
  },
  /*버튼기능 활성화*/
  onButtonClick: function (button) {
    var me = this;
    switch (button.itemId) {
      case 'itemInsert': {
        //행추가
        //스토어 가져오기
        var grid01 = me.getView().down('#grid_01');
        var store01 = grid01.getStore();

        var grid02 = me.getView().down('#grid_02');
        var store02 = grid02.getStore();
        var settingDate = getServerDateSync();
        settingDate = settingDate.setMonth(settingDate.getMonth() + 1);

        console.log(getServerDateSync());
        console.log(settingDate);
        console.log(Ext.util.Format.date(settingDate, 'Ymd'));

        var modifiedRecords = store01.getModifiedRecords(); //수정여부 확인
        if (modifiedRecords.length == 0) {
          Ext.Msg.alert('알림', '추가할 내역이 없습니다.');
          return;
        }
        console.log('**store01.getCount()**');
        console.log(store01.getCount());
        var array = [];
        for (var i = 0; i < store01.getCount(); i++) {
          var record = store01.getAt(i);

          if (record.get('CHECK_FLAG')) {
            //대상스토어 호풀
            array.push(record);
            var record2 = {
              SLIDE_NO: record.get('SLIDE_NO'),
              SLIDE_TITLE: record.get('SLIDE_TITLE'),
              SLIDE_CNT: record.get('SLIDE_CNT'),
              SLIDE_TYPE_GBN: record.get('SLIDE_TYPE_GBN'),
              SLIDE_TYPE_NAME: record.get('SLIDE_TYPE_NAME'),
              SLIDE_FILE_NAME: '',
              SLIDE_TIME: '30',
              OPEN_START_DATE: getServerDateSync(),
              OPEN_START_TIME: '0900',
              OPEN_END_DATE: Ext.Date.add(
                getServerDateSync(),
                Ext.Date.MONTH,
                -1
              ),
              OPEN_END_TIME: '2000',
              OPTIME: '',
              TV_SEQ: record.get('TV_SEQ'),
            };

            store02.add(record2);
          }
        }

        //				me.onReg();

        break;
      }
      case 'itemDelete': {
        // 행삭제
        this.viewDelete();
        break;
      }
    }
  },
  /*목록제거 버튼기능*/
  viewDelete: function () {
    var me = this;

    var isThare = false;

    var grid = me.getView().down('#grid_02');
    var store = grid.getStore();

    store.each(function (record) {
      if (record.get('CHECK_FLAG')) {
        isThare = true;
        return;
      }
    });

    if (!isThare) {
      Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
      return;
    }

    store.each(function (record) {
      if (record.get('CHECK_FLAG')) {
        record.set('VIEW_SEQ', 2);
        record.set('EMPLOYEE_NO', gUserId);
        record.set('IUD', 'D');
        store.remove(record);
      }
    });

    store.sync({
      success: function () {
        showToast('알림', '삭제 하였습니다.');
      },
      callback: function () {
        me.onView();
      },
    });
  },
  onRenderer_02: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_02');

    var record = store.findRecord('CODE_SEQ', value);

    if (record) {
      value = record.get('CODE_NAME');
    }

    if (value == null || value == 'null') {
      value = '';
    }
    return value;
  },
});
