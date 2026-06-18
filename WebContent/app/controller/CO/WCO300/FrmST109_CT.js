/***************************************************************************
 * 프로그램명 : 기준정보>시스템관리>사용자등록 
 * 파  일  명 : FrmST109_CT.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2018.11.21
 * 수정이력 
 *    1. 2018.11.21
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 사용자를 등혹하는 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.CO.WCO300.FrmST109_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.FrmST109_CT',

  init: function () {
    this.control({
      FrmST109_VW: {},
      'FrmST109_VW textfield': {
        keyup: 'onKeyPress',
      },
    });

    this.onInit();
  },

  onInit: function () {
    var me = this;

    me.onView();
  },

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

          if (Number(records[0].get('AUTH_CNT')) > 0) {
            me.getView().down('#onAuthChk').setValue(true);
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
            me.getView().down('#onDelete').setHidden(false);
          }

          // 인쇄 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK05_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK05') == '1'
          ) {
            me.getView().down('#onPrint').setHidden(false);
          }

          // 엑셀 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK06_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK06') == '1'
          ) {
            me.getView().down('#onExcel').setHidden(false);
          }
        }
      },
    });
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onView();
    }
  },

  onNew: function () {
    var me = this;

    var grid = me.getView().down('grid');
    var store = grid.getStore();

    var rec = {
      LOGIN_ID: '',
      PASSWORD: '',
    };

    store.add(rec);

    onCellEditFocus2(store.getCount(), 6, grid);
  },

  onView: function () {
    var me = this;
    var grid = me.getView().down('#grid_01');
    var store = me.getViewModel().getStore('store_01');

    var CHECK_01 = me.getView().down('#cbfF_IN_101_01').getValue(); // 재직자

    if (CHECK_01) {
      CHECK_01 = '1';
    } else {
      CHECK_01 = '0';
    }
    var CHECK_02 = me.getView().down('#cbfF_IN_101_02').getValue(); //퇴사자

    if (CHECK_02) {
      CHECK_02 = '1';
    } else {
      CHECK_02 = '0';
    }

    store.load({
      params: {
        SEARCHKEY: me.getView().down('#searchField').getValue(),
        CHECK_01: CHECK_01,
        CHECK_02: CHECK_02,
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

    var grid = me.getView().down('grid');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    if (modifiedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.dirty) {
        record.set('PWCHANGE_DATE', '');
        record.set('OPMAN_CODE', gUserId);
        record.set('IRU', 'IU');
      }
    }

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
      },
      callback: function () {
        store.reload();
      },
    });
  },

  /*onDelete: function() {
		var me = this;
		
		var isThare = false;
		
		var grid = me.getView().down('grid');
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
		
		store.each(function(record) {
			if (record.get('DELETE')) {
				record.set('EMPLOYEE_NO', gUserId);
				record.set('IUD', 'D');
				store.remove(record);
			}
		});
		
		store.sync({
			success: function() {
				showToast('알림', '삭제 하였습니다.');
			},
			callback: function() {
				store.reload();
			}
		});
	},*/

  onResetPWD: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);

    var sm = grid.getSelectionModel().getSelection()[0];

    var store = grid.getStore();

    if (sm.get('USERMAN') != '1') {
      Ext.Msg.alert('알림', '사용자을 먼저 등록하세요.');
      return;
    }

    if (sm) {
      sm.set('PASSWORD', sm.get('EMPLOYEE_NO'));
      sm.set('OPMAN_CODE', gUserId);
      sm.set('IRU', 'IU2');
    }

    Ext.MessageBox.show({
      title: '알림',
      msg: '이 비밀번호를 초기화하시겠습니까?',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          store.sync({
            success: function () {
              showToast('알림', '초기화 하였습니다.');
            },
            callback: function () {
              store.reload();

              // grid.getView().refresh();	// 조회된 데이터 양이 너무 많을때 선택된 행이 화면에 보이게 하기 위해서 리프레쉬 후
              // grid.view.bufferedRenderer.scrollTo(rowIndex, false);
              grid.getSelectionModel().select(rowIndex); // 다시 선택
            },
          });
        }
      },
    });
  },

  onrendererPictuerColumn: function (value, meta, rec) {
    var me = this;

    var imageGubun = rec.get('EMP_IMAGE_GUBUN');
    var empNo = Ext.util.Format.trim(rec.get('EMPLOYEE_NO'));

    var date = getServerDateSync();
    var dateMsec = date.getTime();

    if (imageGubun == '0') {
      value =
        '<img src="resources/images/user.png" width="60" height="60" style="cursor:pointer;"/>';
    } else {
      value =
        '<img class="setUserImage" src="' +
        Ext.manifest.imageUrl +
        'userImage/' +
        empNo +
        '?' +
        dateMsec +
        '"  width="60" height="60" style="cursor:pointer;" onError=this.src="resources/images/user.png" />';
    }
    return value;
  },

  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '사용자 검색',
        fileName: '사용자 검색.xlsx',
        includeSummary: true,
      });
    }
  },
});
