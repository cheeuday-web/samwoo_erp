var strMainNo;
var strWdate;
var NAMES, SIZES, TYPES;
Ext.define('iPlusERP.controller.GW.WGW400.FrmBP115_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.FrmBP115_CT',

  rNumber: 0,
  rViewMode: false,
  chkAuth: false,
  tvConnectedFlag: '0',
  tvSlideNo: '',

  init: function () {
    this.control({
      FrmBP115: {
        boxready: this.onBoxReady,
      },
      'FrmBP115 checkboxfield': {
        change: this.onChange,
      },
      'FrmBP115 #ATTACH_GRID': {
        cellclick: this.onCellClick,
      },
      '#onInit': {
        click: this.onInit,
        render: function (btn) {
          btn.setDisabled(true);
        },
      },
    });
  },

  onBoxReady: function () {
    var me = this;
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
          }

          // 저장 관련 버튼 권한을 부여
          if (
            records[0].get('DEFAULT_CHECK03_FLAG') == '1' &&
            records[0].get('DEFAULT_CHECK03') == '1'
          ) {
            me.getView().down('#onReg').setHidden(false);
            me.getView().down('#onOtherSave').setHidden(false);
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

  onGbs_DID102_Lv: function () {
    var me = this;

    var store = me.getViewModel().getStore('onDID102_Lv');

    store.load({
      params: {
        SLIDE_NO: me.tvSlideNo,
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  onNew: function () {
    var me = this;

    me.getView().reset();

    // me.getView().down('#onPrint').setDisabled(true);
    // me.getView().down('#onAuthChk').setValue(me.chkAuth);

    editorFrmBP115.html.set('');
    // CKEDITOR.instances.editorFrmBP115.setData('');
    // CKEDITOR.instances.editorFrmBP115.setReadOnly(false);

    Ext.getCmp('fieldValueFrmBP115_06').setValue(gBaseName);
    Ext.getCmp('fieldValueFrmBP115_07').setValue(gDeptName);

    Ext.getCmp('fieldValueFrmBP115_09').setHidden(true);

    Ext.getCmp('gridFrmBP115_04').getStore().removeAll();

    me.onReset_ViewMode();
  },

  onReset_ViewMode: function () {
    var me = this;

    me.rViewMode = false;
    me.getView().down('#btn_Mode').setPressed(false);
    me.getView().down('#btn_Mode').setText('뷰모드전환');
    me.getView().down('#panel_Content').setHidden(true);
    me.getView().down('#panel_Content2').setHidden(false);
    me.getView().down('#panel_Content').setHtml('');
  },

  onInit: function () {
    var me = this;

    me.onLfn_TCO701_03_Insert();
    me.onView();
  },

  onLfn_TCO701_03_Insert: function () {
    var me = this;

    var NUMBER = Ext.getCmp('fieldValueFrmBP115_01').getValue();

    var myObj = {
      NUMBER: NUMBER,
      EMPLOYEE_NO: gUserId,
      VIEW_TIME: Ext.util.Format.date(getServerDateSync(), 'YmdHi'),
      JIKWI: gLevelName,
    };

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/common/jvStoreFunction_TCO701_03_IUD',
      method: 'POST',
      params: {
        data: Ext.util.JSON.encode(myObj),
      },
      success: function (response) {},
      failure: function () {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') +
            '<br><br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
      },
    });
  },

  onView: function () {
    var me = this;

    var NUMBER = Ext.getCmp('fieldValueFrmBP115_01').getValue();

    var storeFrmBP115_00 = this.getViewModel().getStore('store_01');
    storeFrmBP115_00.load({
      params: {
        NUMBER: NUMBER,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            Ext.Msg.alert(
              replaceLocale('알림'),
              replaceLocale('공지사항 메인 정보 취득에 실패했습니다.')
            );
            return;
          }

          var rec = storeFrmBP115_00.getAt(0);

          Ext.getCmp('fieldValueFrmBP115_01').setValue(rec.get('NUMBER'));

          strMainNo = rec.get('NUMBER');

          me.tvConnectedFalg = rec.get('TV_CONNECTED_FLAG');
          me.tvSlideNo = rec.get('TV_SLIDE_NO');

          me.getView().down('#cbf_TV').setValue(me.tvConnectedFalg);

          var WRITE_DATE = Ext.util.Format.trim(rec.get('WRITE_DATE'));
          if (WRITE_DATE != '') {
            WRITE_DATE =
              rec.get('WRITE_DATE').substring(0, 4) +
              '-' +
              rec.get('WRITE_DATE').substring(4, 6) +
              '-' +
              rec.get('WRITE_DATE').substring(6, 8);
            strWdate =
              rec.get('WRITE_DATE').substring(0, 4) +
              '-' +
              rec.get('WRITE_DATE').substring(4, 6) +
              '-' +
              rec.get('WRITE_DATE').substring(6, 8);
          }
          Ext.getCmp('fieldValueFrmBP115_03').setValue(WRITE_DATE);

          var VALID_DATE = rec.get('VALID_DATE');
          var year = VALID_DATE.substring(0, 4);
          var month = VALID_DATE.substring(4, 6);
          var day = VALID_DATE.substring(6, 8);
          Ext.getCmp('fieldValueFrmBP115_04').setValue(
            new Date(year, month - 1, day)
          );

          Ext.getCmp('fieldValueFrmBP115_05').setValue(
            rec.get('COL_SEQ').trim()
          );
          Ext.getCmp('fieldValueFrmBP115_06').setValue(rec.get('BASE_NAME'));
          Ext.getCmp('fieldValueFrmBP115_07').setValue(
            rec.get('DEPARTMENT_NAME')
          );
          Ext.getCmp('fieldValueFrmBP115_08').setValue(rec.get('TITLE'));
          Ext.getCmp('fieldValueFrmBP115_09').setValue(
            rec.get('AUTH_VD_NAMES')
          );
          if (rec.get('AUTH_VD_NAMES') == '') {
            me.getViewModel().getStore('gridStore_AuthVd').removeAll();
          }

          var POPUP_VIEW = rec.get('POPUP_VIEW');
          if (POPUP_VIEW == '1') {
            var WDATE = Ext.getCmp('fieldValueFrmBP115_04').getValue();
            if (
              Ext.util.Format.date(WDATE, 'Ymd') >=
              Ext.util.Format.date(getServerDateSync(), 'Ymd')
            ) {
              Ext.getCmp('checkboxfieldFrmBP115_02').setValue(true);
            } else {
              Ext.getCmp('checkboxfieldFrmBP115_02').setValue(false);
            }
          } else {
            Ext.getCmp('checkboxfieldFrmBP115_02').setValue(false);
          }

          // me.getView().down('#onPrint').setDisabled(false);

          // me.chkAuth = me.getView().down('#onAuthChk').getValue();

          // if (!me.chkAuth) {
          // 	Ext.getCmp('btn_CmdReSave_FrmBP115').setDisabled(true);

          // 	me.getView().down('#onNew').setDisabled(true);
          // 	// me.getView().down('#onView').setDisabled(true);
          // 	me.getView().down('#onReg').setDisabled(true);
          // 	me.getView().down('#onDelete').setDisabled(true);
          // 	// me.getView().down('#onPrint').setDisabled(true);
          // }

          me.getView().down('#panel_Content').setHtml(rec.get('COMMENT'));
          editorFrmBP115.html.set(rec.get('COMMENT'));
          // Ext.defer(function () {
          // 	CKEDITOR.instances.editorFrmBP115.setData(rec.get('COMMENT'));
          // 	if (WRITE_DATE != '') {
          // 		if (Ext.util.Format.trim(rec.get('EMPLOYEE_NO')) == gUserId) {
          // 			CKEDITOR.instances.editorFrmBP115.setReadOnly(false);
          // 		} else {
          // 			// CKEDITOR.instances.editorFrmBP115.setReadOnly(true);
          // 		}
          // 	} else {
          // 		CKEDITOR.instances.editorFrmBP115.setReadOnly(false);
          // 	}
          // }, 1000);

          me.onLsb_GetDocuInfo(NUMBER);
          // me.onGbs_DID102_Lv(); // TV 리스트
        }
      },
    });
  },

  onReg: function () {
    var me = this;

    var EA_EXE_ID = Ext.getCmp('fieldValueFrmBP115_01').getValue();
    if (EA_EXE_ID != '') {
      if (!gSuperUser) {
        var EMP_NAME = Ext.getCmp('fieldValueFrmBP115_06').getValue();
        if (EMP_NAME.trim() != gBaseName) {
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale('해당건의 작성자가 아니므로 수정할 수 없습니다.') +
              '<br>' +
              replaceLocale('작성자, 메뉴통제관리자만이 수정할 수 있습니다.')
          );
          return;
        }
      }
    }

    var WDATE = Ext.getCmp('fieldValueFrmBP115_04').getValue();
    if (
      Ext.util.Format.date(WDATE, 'Ymd') <
      Ext.util.Format.date(getServerDateSync(), 'Ymd')
    ) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('게시종료일자가 현재일자보다 늦습니다.')
      );
      Ext.getCmp('fieldValueFrmBP115_04').focus();
      return;
    }

    var COMBO = Ext.getCmp('fieldValueFrmBP115_05');
    if (!COMBO.getValue()) {
      var COUNT = COMBO.getStore().getCount();
      if (COUNT == 0) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('공지사항의 분류명 정보가 없습니다.') +
            '<br>' +
            replaceLocale('기준정보에서 공지사항 분류등록을 하여 주십시요.')
        );
        Ext.getCmp('fieldValueFrmBP115_05').focus();
        return;
      } else {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('공지사항의 분류명을 선택하십시요.')
        );
        Ext.getCmp('fieldValueFrmBP115_05').focus();
        return;
      }
      /*	} else {
			if (COMBO.getValue() == 2) {
				if (!Ext.getCmp('fieldValueFrmBP115_09').validate()) { // 권한설정
					Ext.getCmp('fieldValueFrmBP115_09').focus();
					return;
				}
			}*/
    }

    var TITLE_NAME = Ext.getCmp('fieldValueFrmBP115_08').getValue().trim();
    if (TITLE_NAME == '') {
      Ext.Msg.alert(replaceLocale('알림'), replaceLocale('제목을 입력하세요.'));
      Ext.getCmp('fieldValueFrmBP115_08').focus();
      return;
    }

    // if (me.getView().down('#cbf_TV').getValue()) {
    // 	if (editorFrmBP115.html.get(true) == '') {
    // 		Ext.Msg.alert(replaceLocale('알림'), replaceLocale('TV현황판에 보여줄 내용을 입력하세요.'));
    // 		return;
    // 	}

    // 	var isThare = false;
    // 	var store = this.getViewModel().getStore('onDID102_Lv');
    // 	store.each(function(record) {
    // 		if (record.get('SELECT_TV_FLAG')) {
    // 			isThare = true;
    // 		}
    // 	});

    // 	if (!isThare) {
    // 		Ext.Msg.alert(replaceLocale('알림'), replaceLocale('TV를 선택해주세요.'));
    // 		return;
    // 	}
    // }

    var CHECKBOX = Ext.getCmp('checkboxfieldFrmBP115_02').getValue();
    if (CHECKBOX) {
      Ext.MessageBox.show({
        title: replaceLocale('알림'),
        msg:
          replaceLocale('[로그인시 팝업으로도 보이기]를 체크하면') +
          '<br>' +
          replaceLocale(
            '메인화면이 기동시 게시종료일까지 팝업으로 보이게 됩니다.'
          ) +
          '<br>' +
          replaceLocale(
            '다른 공지가 이미 팝업으로 보이고 있다면 중단하고 해당건이 팝업을 시작합니다.'
          ) +
          '<br>' +
          replaceLocale('그렇게 하시겠습니까?'),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        fn: function (btn) {
          if (btn == 'yes') {
            if (EA_EXE_ID != '') {
              me.onLfn_TCO701_UPDATE(EA_EXE_ID, 'I');
            } else {
              me.onLfn_TCO701_INSERT('I');
            }
          } else {
            Ext.getCmp('fieldValueFrmBP115_01').setValue(strMainNo);
            Ext.getCmp('fieldValueFrmBP115_03').setValue(strWdate);
          }
        },
      });
      return;
    }

    if (EA_EXE_ID != '') {
      Ext.MessageBox.show({
        title: replaceLocale('알림'),
        msg: replaceLocale('공지사항을 수정하시겠습니까?'),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        fn: function (btn) {
          if (btn == 'yes') {
            me.onLfn_TCO701_UPDATE(EA_EXE_ID, 'I');
          }
        },
      });
    } else {
      Ext.MessageBox.show({
        title: replaceLocale(TITLE_INFO),
        msg: replaceLocale(MESSAGE_REG_QUESTION),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        fn: function (msg) {
          if (msg == 'yes') {
            me.onLfn_TCO701_INSERT('I');
          }
        },
      });
    }
  },

  onDelete: function () {
    var me = this;

    var EA_EXE_ID = Ext.getCmp('fieldValueFrmBP115_01').getValue();

    if (EA_EXE_ID == '') {
      return;
    }

    if (EA_EXE_ID != '') {
      if (!gSuperUser) {
        var EMP_NAME = Ext.getCmp('fieldValueFrmBP115_06').getValue();
        if (EMP_NAME.trim() != gBaseName) {
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale('해당건의 작성자가 아니므로 삭제할 수 없습니다.') +
              '<br>' +
              replaceLocale('작성자, 메뉴통제관리자만이 삭제할 수 있습니다.')
          );
          return;
        }
      }
    }

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg: replaceLocale('해당 공지사항을 삭제하시겠습니까?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          me.onLfn_TCO701_UPDATE(EA_EXE_ID, 'D');
        }
      },
    });
  },

  onLfn_TCO701_INSERT: function (IUD) {
    var me = this;

    var POPUP_VIEW = '0';

    var VALID_DATE = Ext.getCmp('fieldValueFrmBP115_04').getValue();
    var CHECKBOX = Ext.getCmp('checkboxfieldFrmBP115_02').getValue();
    if (CHECKBOX) {
      var WDATE = Ext.getCmp('fieldValueFrmBP115_04').getValue();
      if (
        Ext.util.Format.date(WDATE, 'Ymd') >=
        Ext.util.Format.date(getServerDateSync(), 'Ymd')
      ) {
        POPUP_VIEW = '1';
      } else {
        POPUP_VIEW = '0';
      }
    } else {
      POPUP_VIEW = '0';
    }

    var storeMax = Ext.create('Ext.data.Store', {
      autoLoad: false,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreMax_06',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });
    storeMax.load({
      callback: function (records, operation, success) {
        var NUMBER = storeMax.getAt(0).get('NUMBER');
        var SLIDE_NO = storeMax.getAt(0).get('SLIDE_NO');

        Ext.getCmp('fieldValueFrmBP115_01').setValue(NUMBER);

        var myObj = {
          NUMBER: NUMBER,
          TITLE: Ext.getCmp('fieldValueFrmBP115_08').getValue(),
          COL_SEQ: Ext.getCmp('fieldValueFrmBP115_05').getValue(),
          EMPNM: gBaseName,
          EMPLOYEE_NO: gUserId,
          WRITE_DATE: Ext.util.Format.date(getServerDateSync(), 'YmdHi'),
          VALID_DATE: Ext.util.Format.date(VALID_DATE, 'Ymd'),
          DELETE_FLAG: '0',
          COMMENT: editorFrmBP115.html.get(true),
          SLIDE_COMMENT: '',
          JIKWI: gLevelName,
          DEPT_CODE: gDeptCode,
          SHEET_NO: '',
          POPUP_VIEW: POPUP_VIEW,
          TV_CONNECTED_FLAG: me.getView().down('#cbf_TV').getValue()
            ? '1'
            : '0',
          TV_SLIDE_NO: SLIDE_NO,
          IUD: IUD,
        };

        Ext.Ajax.request({
          url: Ext.manifest.api_url + '/com/common/jvStoreFunction_TCO701_IUD',
          method: 'POST',
          params: {
            data: Ext.util.JSON.encode(myObj),
          },
          success: function (response) {
            me.onLsb_TCO701_05_Insert(NUMBER, '1');
          },
          failure: function () {
            Ext.Msg.alert(
              replaceLocale('알림'),
              replaceLocale('공지사항 등록중에 문제가 발생하였습니다.') +
                '<br>' +
                replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
            );
          },
        });
      },
    });
  },

  onLfn_TCO701_UPDATE: function (NUMBER, IUD) {
    var me = this;

    var POPUP_VIEW = '0';

    var VALID_DATE = Ext.getCmp('fieldValueFrmBP115_04').getValue();
    var CHECKBOX = Ext.getCmp('checkboxfieldFrmBP115_02').getValue();
    if (CHECKBOX) {
      var WDATE = Ext.getCmp('fieldValueFrmBP115_04').getValue();
      if (
        Ext.util.Format.date(WDATE, 'Ymd') >=
        Ext.util.Format.date(getServerDateSync(), 'Ymd')
      ) {
        POPUP_VIEW = '1';
      } else {
        POPUP_VIEW = '0';
      }
    } else {
      POPUP_VIEW = '0';
    }

    if (me.tvSlideNo == '') {
      var storeMax = Ext.create('Ext.data.Store', {
        autoLoad: false,
        proxy: {
          type: 'ajax',
          url: Ext.manifest.api_url + '/com/common/jvStoreMax_06',
          reader: {
            type: 'json',
            rootProperty: 'data',
          },
        },
      });
      storeMax.load({
        callback: function (records, operation, success) {
          var myObj = {
            NUMBER: NUMBER,
            TITLE: Ext.getCmp('fieldValueFrmBP115_08').getValue(),
            COL_SEQ: Ext.getCmp('fieldValueFrmBP115_05').getValue(),
            EMPNM: gBaseName,
            EMPLOYEE_NO: gUserId,
            WRITE_DATE: Ext.util.Format.date(getServerDateSync(), 'YmdHi'),
            VALID_DATE: Ext.util.Format.date(VALID_DATE, 'Ymd'),
            DELETE_FLAG: '0',
            COMMENT: editorFrmBP115.html.get(true),
            SLIDE_COMMENT: '',
            JIKWI: gLevelName,
            DEPT_CODE: gDeptCode,
            SHEET_NO: '',
            POPUP_VIEW: POPUP_VIEW,
            TV_CONNECTED_FLAG: me.getView().down('#cbf_TV').getValue()
              ? '1'
              : '0',
            TV_SLIDE_NO: storeMax.getAt(0).get('SLIDE_NO'),
            IUD: IUD,
          };

          Ext.Ajax.request({
            url:
              Ext.manifest.api_url + '/com/common/jvStoreFunction_TCO701_IUD',
            method: 'POST',
            params: {
              data: Ext.util.JSON.encode(myObj),
            },
            success: function (response) {
              if (IUD == 'I') {
                me.onLsb_TCO701_05_Insert(NUMBER, '1');
              } else if (IUD == 'D') {
                showToast(
                  replaceLocale('알림'),
                  replaceLocale('삭제하였습니다.')
                );
                me.onNew();
              }
            },
            failure: function () {
              Ext.Msg.alert(
                replaceLocale('알림'),
                replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') +
                  '<br><br>' +
                  replaceLocale(
                    '계속 문제가 발생할 경우 관리자에게 문의하세요.'
                  )
              );
            },
          });
        },
      });
    } else {
      var myObj = {
        NUMBER: NUMBER,
        TITLE: Ext.getCmp('fieldValueFrmBP115_08').getValue(),
        COL_SEQ: Ext.getCmp('fieldValueFrmBP115_05').getValue(),
        EMPNM: gBaseName,
        EMPLOYEE_NO: gUserId,
        WRITE_DATE: Ext.util.Format.date(getServerDateSync(), 'YmdHi'),
        VALID_DATE: Ext.util.Format.date(VALID_DATE, 'Ymd'),
        DELETE_FLAG: '0',
        COMMENT: editorFrmBP115.html.get(true),
        SLIDE_COMMENT: '',
        JIKWI: gLevelName,
        DEPT_CODE: gDeptCode,
        SHEET_NO: '',
        POPUP_VIEW: POPUP_VIEW,
        TV_CONNECTED_FLAG: me.getView().down('#cbf_TV').getValue() ? '1' : '0',
        TV_SLIDE_NO: me.tvSlideNo,
        IUD: IUD,
      };

      Ext.Ajax.request({
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_TCO701_IUD',
        method: 'POST',
        params: {
          data: Ext.util.JSON.encode(myObj),
        },
        success: function (response) {
          if (IUD == 'I') {
            me.onLsb_TCO701_05_Insert(NUMBER, '1');
          } else if (IUD == 'D') {
            showToast(replaceLocale('알림'), replaceLocale('삭제하였습니다.'));
            me.onNew();
          }
        },
        failure: function () {
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') +
              '<br><br>' +
              replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
          );
        },
      });
    }
  },

  onLsb_TCO701_05_Insert: function (NUMBER, GUBUN) {
    var me = this;

    const store = me.getViewModel().getStore('gridStore_AuthVd');
    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      showToast(replaceLocale('알림'), replaceLocale('저장하였습니다.'));
      me.onView();
      return;
    }

    store.each(function (record) {
      record.set('NUMBER', NUMBER);
      record.set('OPMAN_CODE', gUserId);
      record.set(
        'IUD',
        Ext.getCmp('fieldValueFrmBP115_05').getValue() == 2 ? 'IU' : 'D'
      );
    });

    store.sync({
      success: function () {
        showToast(replaceLocale('알림'), replaceLocale('저장하였습니다.'));
        me.onView();
      },
    });
  },

  onReg_SlideInTv: function (slideNo) {
    var me = this;

    var grid = me.getView().down('#grid_TV');
    var store = grid.getStore();

    var settingDate = getServerDateSync();
    settingDate = settingDate.setMonth(settingDate.getMonth() + 1);

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.dirty) {
        record.set('SLIDE_NO', slideNo);
        record.set('SLIDE_TIME', '30');
        record.set(
          'OPEN_START_DATE',
          Ext.util.Format.date(getServerDateSync(), 'Ymd')
        );
        record.set('OPEN_END_DATE', Ext.util.Format.date(settingDate, 'Ymd'));
        record.set('OPEN_START_TIME', '0900');
        record.set('OPEN_END_TIME', '2000');
        record.set('EMPLOYEE_NO', gUserId);
        record.set('IUD', record.get('SELECT_TV_FLAG') ? 'IU' : 'D');
      }
    }

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      showToast(replaceLocale('알림'), replaceLocale('저장하였습니다.'));
      me.onView();
      return;
    }

    store.sync({
      success: function () {
        showToast(replaceLocale('알림'), replaceLocale('저장하였습니다.'));
      },
      callback: function () {
        me.onView();
      },
    });
  },

  onCmdReSave: function () {
    var me = this;

    var EA_EXE_ID = Ext.getCmp('fieldValueFrmBP115_01').getValue();
    if (EA_EXE_ID == '') {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('해당 내역은 저장되지 않은 상태입니다.')
      );
      return;
    }

    var WDATE = Ext.getCmp('fieldValueFrmBP115_04').getValue();
    if (
      Ext.util.Format.date(WDATE, 'Ymd') <
      Ext.util.Format.date(getServerDateSync(), 'Ymd')
    ) {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('게시종료일자가 현재일자보다 늦습니다.')
      );
      Ext.getCmp('fieldValueFrmBP115_04').focus();
      return;
    }

    var COMBO = Ext.getCmp('fieldValueFrmBP115_05');
    if (COMBO.getValue() == '' || COMBO.getValue() == null) {
      var COUNT = COMBO.getStore().getCount();
      if (COUNT == 0) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('공지사항의 분류명 정보가 없습니다.') +
            '<br>' +
            replaceLocale('기준정보에서 공지사항 분류등록을 하여 주십시요.')
        );
        Ext.getCmp('fieldValueFrmBP115_05').focus();
        return;
      } else {
        Ext.Msg.alert(
          replaceLocale('알림'),
          '공지사항의 분류명을 선택하십시요.'
        );
        Ext.getCmp('fieldValueFrmBP115_05').focus();
        return;
      }
    }

    var TITLE_NAME = Ext.getCmp('fieldValueFrmBP115_08').getValue();
    if (TITLE_NAME == '') {
      Ext.Msg.alert(replaceLocale('알림'), replaceLocale('제목을 입력하세요.'));
      Ext.getCmp('fieldValueFrmBP115_08').focus();
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg:
        replaceLocale('해당 공지사항 [') +
        EA_EXE_ID +
        replaceLocale(']를 다른 공지사항으로 저장하시겠습니까?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn == 'yes') {
          Ext.getCmp('fieldValueFrmBP115_01').setValue('');
          Ext.getCmp('fieldValueFrmBP115_03').setValue('');
          me.getView().down('#cbf_TV').setValue(false);

          me.onReset_ViewMode();
          me.onReg();
        }
      },
    });
  },

  uploadAfterrender: function (fileObj) {
    fileObj.fileInputEl.set({ multiple: 'multiple' });
  },

  uploadChange: function (btn, e, value) {
    var me = this;

    this.duringFileSelect = true;

    (upload = Ext.getCmp('filefieldFrmBP115_01').fileInputEl.dom),
      (files = upload.files);

    Ext.getCmp('hiddenValueFrmBP115_06').setValue('');

    NAMES = [];
    SIZES = [];
    TYPES = [];
    value = '';

    if (files) {
      for (var i = 0; i < files.length; i++) {
        NAMES.push(files[i].name);
        SIZES.push(files[i].size);
        TYPES.push(getFileType(files[i].name));
        value = NAMES.join(',');
      }
    }

    Ext.getCmp('filefieldFrmBP115_01').fileInputEl = Ext.getCmp(
      'filefieldFrmBP115_01'
    ).button.fileInputEl;
    Ext.getCmp('filefieldFrmBP115_01').inputEl.dom.value = value;

    delete this.duringFileSelect;

    var EA_EXE_ID = Ext.getCmp('fieldValueFrmBP115_01').getValue();
    if (EA_EXE_ID == '') {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale(
          '상단의 내용이 저장된 후 첨부문서 등록/조회가 가능합니다.'
        )
      );
      Ext.getCmp('filefieldFrmBP115_01').fileInputEl.dom.value = '';
      Ext.getCmp('filefieldFrmBP115_01').inputEl.dom.value = '';
      return;
    }

    me.onLfn_TDO704_TCO701_02_IUD(EA_EXE_ID);
    me.ftpSubmit(EA_EXE_ID);
  },

  onLfn_TDO704_TCO701_02_IUD: function (EA_EXE_ID) {
    var me = this;

    var vDocCode = '';

    for (var i = 0; i < NAMES.length; i++) {
      var DOCU_NAME = NAMES[i];
      var FILE_SIZE = SIZES[i];
      var FILE_EXT = TYPES[i].toLowerCase();

      var date = getServerDateSync();
      var formats = ['Ymd'];
      var OPTIME;

      Ext.each(formats, function (format) {
        var formated = Ext.Date.format(date, format);
        OPTIME = formated;
      });

      Ext.Ajax.request({
        url: Ext.manifest.api_url + '/com/common/jvStoreMax_05',
        method: 'GET',
        async: false,
        params: {
          DOCU_CODE: '',
        },
        success: function (response) {
          var obj = JSON.parse(response.responseText);

          var DOCU_CODE = obj[0].DOCU_CODE;

          var myObj = {
            DOCU_CODE: DOCU_CODE,
            DOCU_NAME: DOCU_NAME,
            FILE_SIZE: FILE_SIZE,
            FILE_EXT: FILE_EXT,
            REG_CODE: gUserId,
            REG_DATE: OPTIME,
            OWNER_DATE: OPTIME,
            DELETE_FLAG: '0',
            EA_EXE_ID: EA_EXE_ID,
            OPMAN_CODE: gUserId,
            OPTIME: OPTIME,
            IUD: 'I',
          };

          Ext.Ajax.request({
            url:
              Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_04_IUD',
            method: 'POST',
            async: false,
            params: {
              data: Ext.util.JSON.encode(myObj),
            },
            success: function (response) {
              if (i == 0) {
                vDocCode = DOCU_CODE;
              } else {
                vDocCode += ',' + DOCU_CODE;
              }

              Ext.getCmp('hiddenValueFrmBP115_06').setValue(vDocCode);
            },
            failure: function () {
              Ext.Msg.alert(
                replaceLocale('알림'),
                replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') +
                  '<br><br>' +
                  replaceLocale(
                    '계속 문제가 발생할 경우 관리자에게 문의하세요.'
                  )
              );
            },
          });
        },
      });
    }
  },

  ftpSubmit: function (EA_EXE_ID) {
    var me = this;

    var DOCU_CODE = Ext.getCmp('hiddenValueFrmBP115_06').getValue();

    const form = me.getView().down('#formFile').getForm();
    form.submit({
      url:
        Ext.manifest.api_url + '/com/etc/jvFileUpload?DOCU_CODE=' + DOCU_CODE,
      waitMsg: '파일 업로드중..',
      success: function (fp, response) {
        var obj = response.response.responseText
          ? Ext.JSON.decode(response.response.responseText)
          : response.result;
        if (!obj.success || obj.success == 'false') {
          Ext.MessageBox.show({
            title: replaceLocale('에러'),
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });

          var vStr = DOCU_CODE.split(',');
          for (var i = 0; i < vStr.length; i++) {
            var myObj = {
              DOCU_CODE: vStr[i],
              DOCU_NAME: '',
              FILE_SIZE: 0,
              FILE_EXT: '',
              REG_CODE: gUserId,
              REG_DATE: '',
              OWNER_DATE: '',
              DELETE_FLAG: '0',
              EA_EXE_ID: '',
              OPMAN_CODE: gUserId,
              OPTIME: '',
              IUD: 'D',
            };

            Ext.Ajax.request({
              url:
                Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_04_IUD',
              method: 'POST',
              params: {
                data: Ext.util.JSON.encode(myObj),
              },
              success: function (response) {},
              failure: function () {
                Ext.Msg.alert(
                  replaceLocale('알림'),
                  replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') +
                    '<br><br>' +
                    replaceLocale(
                      '계속 문제가 발생할 경우 관리자에게 문의하세요.'
                    )
                );
              },
            });
          }

          Ext.getCmp('hiddenValueFrmBP115_06').setValue('');
          me.onLsb_GetDocuInfo(EA_EXE_ID);

          return;
        }
        Ext.Msg.alert('알림', '파일을 업로드 하였습니다.');
        me.getView()
          .down('filefield')
          .fileInputEl.set({ multiple: 'multiple' });
        me.onLsb_GetDocuInfo(EA_EXE_ID);
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') +
            '<br><br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.')
        );
        me.getView()
          .down('filefield')
          .fileInputEl.set({ multiple: 'multiple' });

        var vStr = DOCU_CODE.split(',');
        for (var i = 0; i < vStr.length; i++) {
          var myObj = {
            DOCU_CODE: vStr[i],
            DOCU_NAME: '',
            FILE_SIZE: 0,
            FILE_EXT: '',
            REG_CODE: gUserId,
            REG_DATE: '',
            OWNER_DATE: '',
            DELETE_FLAG: '0',
            EA_EXE_ID: '',
            OPMAN_CODE: gUserId,
            OPTIME: '',
            IUD: 'D',
          };

          Ext.Ajax.request({
            url:
              Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_04_IUD',
            method: 'POST',
            async: false,
            params: {
              data: Ext.util.JSON.encode(myObj),
            },
            success: function (response) {},
            failure: function () {
              Ext.Msg.alert(
                replaceLocale('알림'),
                replaceLocale('잠시 네트워크에 장애가 발생하고 있습니다.') +
                  '<br><br>' +
                  replaceLocale(
                    '계속 문제가 발생할 경우 관리자에게 문의하세요.'
                  )
              );
            },
          });
        }

        Ext.getCmp('hiddenValueFrmBP115_06').setValue('');
        me.onLsb_GetDocuInfo(EA_EXE_ID);
      },
    });
  },

  // 첨부파일
  onLsb_GetDocuInfo: function (EA_EXE_ID) {
    var me = this;

    var store = this.getViewModel().getStore('store_02');
    store.load({
      params: {
        EA_EXE_ID: EA_EXE_ID,
        EMP_CODE: gUserId,
      },
      callback: function (records, operation, success) {
        if (success) {
          Ext.getCmp('gridFrmBP115_04').setStore(store);
        }
      },
    });
  },

  onClick_filefield: function (btn) {
    var me = this;

    var filefield = me.getView().down('filefield');
    filefield.el.query('input[type=file]')[0].click();
  },

  gridFrmBP115_04_RMenu: function (dataview, record, item, index, e, eOpts) {
    var me = this;

    e.stopEvent();

    this.menu = '';

    if (!this.menu) {
      this.menu = Ext.create(
        'iPlusERP.view.common.ContextMenu.gridCommon_ContextMenu_06'
      );
      this.menu.fireEvent(
        'onSetView',
        this,
        record.get('NUMBER').trim(),
        '',
        '01'
      );
    }
    this.menu.showAt(e.getXY());
  },

  onPrint: function () {
    var me = this;

    if (Ext.getCmp('fieldValueFrmBP115_01').getValue().trim() == '') {
      return;
    }

    var pUrl, url, htmlReport;

    var EA_EXE_ID, param1, param2, param3;

    EA_EXE_ID = Ext.getCmp('fieldValueFrmBP115_01').getValue();
    htmlReport = 'notice.jsp?';
    param1 = '';
    param2 = gUserId;
    param3 = '';

    pUrl =
      'EA_EXE_ID=' +
      EA_EXE_ID +
      '&EA_BUS_NO=' +
      param1 +
      '&EMPLOYEE_NO=' +
      param2 +
      '&GBN_CODE=' +
      param3;

    url = reportUrl + htmlReport;

    var w = window.open('', 'viewer');

    var form = document.getElementById('viewerForm');
    form.action = url;
    form.target = 'viewer';
    form.method = 'post';
    form.EA_EXE_ID.value = EA_EXE_ID;
    form.EA_BUS_NO.value = param1;
    form.EMPLOYEE_NO.value = param2;
    form.GBN_CODE.value = param3;
    form.submit();
  },

  onManual: function () {
    var me = this;

    var url = manualUrl + 'manualFrmBP115.pdf';

    window.open(url, '_blank');
  },

  onChange: function (field, value) {
    var me = this;

    if (field.itemId == 'cbf_TV') {
      me.getView().down('#panel_TV').setHidden(!value);
    }
  },

  onchange_Mode: function (btn) {
    var me = this;

    var EA_EXE_ID = Ext.getCmp('fieldValueFrmBP115_01').getValue();
    if (EA_EXE_ID != '') {
      if (!gSuperUser) {
        var EMP_NAME = Ext.getCmp('fieldValueFrmBP115_06').getValue();
        if (EMP_NAME.trim() != gBaseName) {
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale(
              '해당건의 작성자가 아니므로 수정할 수 없습니다. <br>작성자, 메뉴통제관리자만이 수정할 수 있습니다.'
            )
          );
          return;
        }
      }
    }

    me.rViewMode = btn.pressed;

    if (!me.rViewMode) {
      btn.setText(replaceLocale('뷰모드전환'));
      me.getView().down('#panel_Content').setHidden(true);
      me.getView().down('#panel_Content2').setHidden(false);
    } else {
      btn.setText(replaceLocale('에디터모드전환'));
      me.getView().down('#panel_Content').setHidden(false);
      me.getView().down('#panel_Content2').setHidden(true);
    }
  },

  onCellClick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    var dataIndex = view.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'DOCU_NAME') {
      var DOCU_CODE = record.get('DOCU_CODE').trim();
      var DOCU_NAME = record.get('DOCU_NAME').trim();

      var url =
        Ext.manifest.api_url +
        '/com/etc/jvFileDownload2?FileCode=' +
        DOCU_CODE +
        '&FileName=' +
        encodeURIComponent(DOCU_NAME) +
        '&GubunCode=01';

      // me.onInsertTCO403H_02(view, record, url); // 열람이력
      window.open(url, '_self');
    }
  },

  onSearch_Vd: function (field) {
    var me = this;

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('공급업체 추가'),
      width: '35%',
      height: '50%',
      layout: 'fit',
      bodyPadding: 5,
      items: [
        {
          xtype: 'grid',
          store: me.getViewModel().getStore('gridStore_AuthVd'),
          viewConfig: {
            deferEmptyText: false,
          },
          hideHeaders: true,
          tbar: [
            {
              iconCls: 'x-fas fa-plus',
              text: replaceLocale('공급업체 추가'),
              ui: 'default-small',
              listeners: {
                click: function () {
                  const winUser = Ext.create('Ext.window.Window', {
                    title: replaceLocale('공급업체 선택'),
                    width: '30%',
                    height: '40%',
                    layout: 'fit',
                    bodyPadding: 5,
                    header: false,
                    items: [
                      {
                        xtype: 'multiselector',
                        title: replaceLocale('공급업체 선택'),
                        iconCls: 'x-fas fa-grip-lines-vertical',
                        ui: 'light',
                        viewConfig: {
                          deferEmptyText: false,
                        },
                        search: {
                          field: 'name',
                          store: me.getViewModel().getStore('gridStore_Vd'),
                          width: 300,
                          height: '35%',
                          search: function (text) {
                            var me = this,
                              filter = me.searchFilter,
                              filters = me.getSearchStore().getFilters();

                            if (text) {
                              filters.beginUpdate();

                              if (filter) {
                                filter.setValue(text);
                              } else {
                                me.searchFilter = filter = new Ext.util.Filter({
                                  id: 'search',
                                  property: me.field,
                                  value: text,
                                  anyMatch: true,
                                });
                              }

                              filters.add(filter);

                              filters.endUpdate();
                            } else if (filter) {
                              filters.remove(filter);
                            }
                          },
                        },
                      },
                    ],
                    buttons: [
                      {
                        text: replaceLocale('추가'),
                        listeners: {
                          click: function (btn) {
                            const multiselector = winUser.down('multiselector');
                            const store = multiselector.getStore();

                            const authStore = me
                              .getViewModel()
                              .getStore('gridStore_AuthVd');

                            let records = [];
                            store.each(function (record) {
                              const findRecord = authStore.findRecord(
                                'VD_SN',
                                record.get('VD_NO')
                              );
                              if (!findRecord) {
                                record.set('NUMBER', me.rNumber);
                                record.set('OPMAN_CODE', gUserId);
                                record.set('IUD', 'IU');
                                records.push(record);
                              }
                            });

                            authStore.add(records);

                            winUser.close();
                          },
                        },
                      },
                      {
                        text: replaceLocale('닫기'),
                        ui: 'btnCls_other5',
                        listeners: {
                          click: function (btn) {
                            winUser.close();
                          },
                        },
                      },
                    ],
                  });

                  winUser.show();
                },
              },
            },
          ],
          listeners: {
            render: function (grid) {
              const store = grid.getStore();

              if (store.getCount() > 0) {
                grid.setStore(store);
                return;
              }

              store.load({
                params: {
                  NUMBER: me.rNumber,
                  OPMAN_CODE: gUserId,
                },
                callback: function (records, op, success) {
                  if (success) {
                  }
                },
              });
            },
          },
          columns: [
            {
              xtype: 'rownumberer',
            },
            {
              text: replaceLocale('공급업체명'),
              flex: 1,
              dataIndex: 'name',
            },
            {
              xtype: 'actioncolumn',
              text: replaceLocale('삭제'),
              width: 40,
              items: [
                {
                  iconCls: 'x-fas fa-minus-square',
                  handler: function (grid, rowIndex, colIndex) {
                    const store = grid.getStore();
                    const record = store.getAt(rowIndex);

                    record.set('NUMBER', me.rNumber);
                    record.set('OPMAN_CODE', gUserId);
                    record.set('IUD', 'D');
                    store.remove(record);
                  },
                },
              ],
            },
          ],
        },
      ],
      buttons: [
        {
          text: replaceLocale('저장'),
          listeners: {
            click: function (btn) {
              const store = me.getViewModel().getStore('gridStore_AuthVd');

              var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
              var removedRecords = store.getRemovedRecords(); //삭제여부 확인
              if (modifiedRecords.length == 0 && removedRecords.length == 0) {
                Ext.Msg.alert(
                  replaceLocale('알림'),
                  replaceLocale('변경된 내역이 없습니다.')
                );
                return;
              }

              let textArray = [];
              for (var i = 0; i < store.getCount(); i++) {
                var record = store.getAt(i);

                record.set('NUMBER', me.rNumber);
                record.set('OPMAN_CODE', gUserId);
                record.set('IUD', 'IU');

                textArray.push(record.get('VD_NM_LOC'));
              }

              if (textArray.length > 1) {
                Ext.getCmp('fieldValueFrmBP115_09').setValue(
                  textArray[0] + ' 외 ' + (textArray.length - 1) + '건'
                );
              } else {
                Ext.getCmp('fieldValueFrmBP115_09').setValue(textArray[0]);
              }
              win.close();
            },
          },
        },
        {
          text: replaceLocale('닫기'),
          ui: 'btnCls_other5',
          listeners: {
            click: function (btn) {
              win.close();
            },
          },
        },
      ],
    });

    win.show();
  },
});
