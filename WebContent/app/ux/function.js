Ext.define('iPlusERP.ux.function', {});

function Login() {
  var me = this;

  var userID = document.getElementById('userID').value;
  var userPW = document.getElementById('userPW').value;
  var LocalSave = document.getElementById('login_save').checked;

  if (userID == '') {
    alert('아이디를 입력해주세요!');
    document.getElementById('userID').focus();
    return;
  }

  if (userPW == '') {
    (alert('비밀번호를 입력해주세요!'),
      document.getElementById('userPW').focus());
    return;
  }

  var ConfigStore = Ext.getStore('Config');
  ConfigStore.load({
    url: Ext.manifest.api_url + '/com/login/jvLogin01',
    params: {
      USERID: userID,
      USERPASS: btoa(userPW),
    },
    callback: function (record, operation, success) {
      if (success) {
        if (ConfigStore.getCount() == 0) {
          alert('아이디 또는 비밀번호를 확인하세요.');
          document.getElementById('userID').focus();
          return;
        }

        Config = ConfigStore.getAt(0);

        gSysId = Config.get('SYS_ID').trim();
        gUserId = Config.get('USER_ID').trim();
        gUserPw = Config.get('USER_PW').trim();
        gUserPwChangeFlag = Config.get('CHAGEPW_FLAG').trim();
        gBaseName = Config.get('CHARGE_NAME').trim();
        gBaseEnName = Config.get('CHARGE_EN_NAME').trim();
        gDeptCode = Config.get('DEPARTMENT_CODE').trim();
        gDeptName = Config.get('DEPARTMENT_NAME').trim();
        gDeptHeadFlag = Config.get('DEPARTMENT_HEAD').trim();
        gLevelCode = Config.get('GROUP_CODE').trim();
        gLevelName = Config.get('CODE_NAME_FULL').trim();
        gPlantCode = Config.get('PLANT_CODE').trim();
        gPlantName = Config.get('PLANT_NAME').trim();
        gHandPhoneNo = Config.get('MOBILE_NO').trim();
        gFactoryCode = Config.get('FACTORY_CODE').trim();
        gUserMail = Config.get('E_MAIL').trim();
        gUserMailPw = Config.get('EMAIL_PW').trim();
        gVdSn = Config.get('VD_SN').trim();
        gVdCd = Config.get('VD_CD').trim();
        gPhoneNo = Config.get('PHONE_NO').trim();
        gFaxNo = Config.get('FAX_NO').trim();
        gUsrCls = Config.get('USR_CLS').trim();
        gMolCls = Config.get('MOL_CLS').trim();
        gCompCd = Config.get('COMP_CD');

        gTree = Ext.create('Ext.data.TreeStore', {
          autoLoad: false,
          autoSync: false,
          root: {
            id: 'ROOT',
            text:
              window.localStorage.getItem('lang') == 'ko_KR'
                ? '즐겨찾기'
                : 'Favorites',
            expanded: true,
          },
          proxy: {
            type: 'ajax',
            api: {
              create:
                Ext.manifest.api_url +
                '/com/common/window/jvFrmSY102_Window_IUD2',
              read:
                Ext.manifest.api_url +
                '/com/navigation/tree2?USERID=' +
                gUserId +
                '&MOCODE=' +
                gMocode +
                '&FACTORY_CODE=' +
                gFactoryCode +
                '&LANG_CD=' +
                window.localStorage.getItem('lang'),
              update:
                Ext.manifest.api_url +
                '/com/common/window/jvFrmSY102_Window_IUD2',
              destroy:
                Ext.manifest.api_url +
                '/com/common/window/jvFrmSY102_Window_IUD2',
            },
            reader: {
              type: 'json',
              rootProperty: 'data',
            },
            writer: {
              type: 'json',
              writeAllFields: true,
              encode: true,
              rootProperty: 'data',
            },
          },
        });

        isSuperUser(); // 슈퍼유저 가져오기
        isAbsolutSuperUser(); // 앱솔루트슈퍼유저 가져오기
        initServerDateSync(); // 서버 시간 동기화 초기화

        // SessionChecker.init(10); //세션 종료시간 설정

        // uLloadMaskSet(); // ajax loadmask 설정

        userID = Config.get('USER_ID');
        //				userPW = Config.get('USER_PW');

        window.sessionStorage.setItem('loginFlagUser', userID);

        if (LocalSave == 1) {
          window.localStorage.setItem('sUserID', userID);
          //					window.localStorage.setItem("sUserPW", userPW);
        } else if (LocalSave == 0) {
          window.localStorage.setItem('sUserID', '');
          window.localStorage.setItem('sUserPW', '');
        }

        Ext.getCmp('LoginView').destroy();

        Ext.create({
          xtype: 'MainView',
        });
      }
    },
  });
}

//그리드 celledit 업데이트버전2
function onCellEditFocus2(row, dataIndex, grid) {
  grid.focus();
  grid.getView().focusRow(row);
  grid.getSelectionModel().select(row);

  var column = grid.columnManager.getHeaderByDataIndex(dataIndex);
  grid.plugins[0].startEditByPosition({
    row: row,
    column: column.locked
      ? column.fullColumnIndex
      : grid.lockedGrid
        ? column.fullColumnIndex + grid.lockedGrid.columns.length
        : column.fullColumnIndex,
  });
}

//그리드 값 유효성 체크 알림
function onCellEditFocusAlert(row, dataIndex, grid) {
  grid.focus();
  grid.getView().focusRow(row);
  grid.getSelectionModel().select(row);

  var column = grid.columnManager.getHeaderByDataIndex(dataIndex);
  Ext.Msg.alert(
    replaceLocale(TITLE_INFO),
    Ext.util.Format.format(MESSAGE_CHECK_GRID, replaceLocale(column.text)),
  );
  grid.plugins[0].startEditByPosition({
    row: row,
    column: column.locked
      ? column.fullColumnIndex
      : grid.lockedGrid
        ? column.fullColumnIndex + grid.lockedGrid.columns.length
        : column.fullColumnIndex,
  });
}

function moduleOpen(btn) {
  //	window.sessionStorage.setItem("sUserID", gUserId);
  //	window.sessionStorage.setItem("sUserPW", gUserPw);

  // btn.up('panel').collapse(); // 버튼 클릭시 패널을 닫는다.
  // if (
  //   btn.itemId == 'btnSA' ||
  //   btn.itemId == 'btnMA' ||
  //   btn.itemId == 'btnPR' ||
  //   btn.itemId == 'btnCO' ||
  //   btn.itemId == 'btnQC' ||
  //   btn.itemId == 'btnHR' ||
  //   btn.itemId == 'btnAC'
  // ) {
  //   Ext.MessageBox.show({
  //     title: replaceLocale(TITLE_INFO),
  //     msg: replaceLocale('기존 VB프로그램을 기동할까요?'),
  //     buttons: Ext.Msg.YESNO,
  //     icon: Ext.MessageBox.INFO,
  //     fn: function (msg) {
  //       if (msg == 'yes') {
  //         if (btn.itemId == 'btnSA') {
  //           // 영업
  //           window.open('iPlusERPSAMWOO://' + gUserId + '/B0000', '_self');
  //         } else if (btn.itemId == 'btnPR') {
  //           window.open('iPlusERPSAMWOO://' + gUserId + '/C0000', '_self');
  //         } else if (btn.itemId == 'btnMA') {
  //           window.open('iPlusERPSAMWOO://' + gUserId + '/D0000', '_self');
  //         } else if (btn.itemId == 'btnCO') {
  //           window.open('iPlusERPSAMWOO://' + gUserId + '/A0000', '_self');
  //         } else if (btn.itemId == 'btnHR') {
  //           window.open('iPlusERPSAMWOO://' + gUserId + '/E0000', '_self');
  //         } else if (btn.itemId == 'btnAC') {
  //           window.open('iPlusERPSAMWOO://' + gUserId + '/P0000', '_self');
  //         } else if (btn.itemId == 'btnQC') {
  //           window.open('iPlusERPSAMWOO://' + gUserId + '/F0000', '_self');
  //         }
  //       } else {
  //         if (btn.itemId == 'btnFav') {
  //           gMocode = 'ROOT';
  //           var store = Ext.create('Ext.data.TreeStore', {
  //             autoLoad: false,
  //             autoSync: false,
  //             root: {
  //               id: gMocode,
  //               text: btn.rootText,
  //               iconCls: btn.iconCls + '_parent',
  //               expanded: true,
  //             },
  //             proxy: {
  //               type: 'ajax',
  //               api: {
  //                 create:
  //                   Ext.manifest.api_url +
  //                   '/com/common/window/jvFrmSY102_Window_IUD2',
  //                 read:
  //                   Ext.manifest.api_url +
  //                   '/com/navigation/tree2?USERID=' +
  //                   gUserId +
  //                   '&MOCODE=' +
  //                   gMocode +
  //                   '&FACTORY_CODE=' +
  //                   gFactoryCode +
  //                   '&LANG_CD=' +
  //                   window.localStorage.getItem('lang'),
  //                 update:
  //                   Ext.manifest.api_url +
  //                   '/com/common/window/jvFrmSY102_Window_IUD2',
  //                 destroy:
  //                   Ext.manifest.api_url +
  //                   '/com/common/window/jvFrmSY102_Window_IUD2',
  //               },
  //               reader: {
  //                 type: 'json',
  //                 rootProperty: 'data',
  //               },
  //               writer: {
  //                 type: 'json',
  //                 writeAllFields: true,
  //                 encode: true,
  //                 rootProperty: 'data',
  //               },
  //             },
  //           });

  //           var tree = Ext.ComponentQuery.query('Tree')[0];
  //           tree.setStore(store);
  //           return;
  //         }

  //         gMocode = btn.MYCODE;

  //         var store = Ext.create('Ext.data.TreeStore', {
  //           autoLoad: false,
  //           autoSync: false,
  //           root: {
  //             id: gMocode,
  //             text: btn.rootText,
  //             iconCls: btn.iconCls + '_parent',
  //             expanded: true,
  //           },
  //           proxy: {
  //             type: 'ajax',
  //             api: {
  //               create:
  //                 Ext.manifest.api_url +
  //                 '/com/common/window/jvFrmSY102_Window_IUD',
  //               read:
  //                 Ext.manifest.api_url +
  //                 '/com/navigation/tree?USERID=' +
  //                 gUserId +
  //                 '&MOCODE=' +
  //                 gMocode +
  //                 '&LANG_CD=' +
  //                 window.localStorage.getItem('lang'),
  //               update:
  //                 Ext.manifest.api_url +
  //                 '/com/common/window/jvFrmSY102_Window_IUD',
  //               destroy:
  //                 Ext.manifest.api_url +
  //                 '/com/common/window/jvFrmSY102_Window_IUD',
  //             },
  //             reader: {
  //               type: 'json',
  //               rootProperty: 'data',
  //             },
  //             writer: {
  //               type: 'json',
  //               writeAllFields: true,
  //               encode: true,
  //               rootProperty: 'data',
  //             },
  //           },
  //         });

  //         var tree = Ext.ComponentQuery.query('Tree')[0];
  //         tree.setStore(store);

  //         /*======================================================
  //          * 유은조 추가
  //          * 2024/04.09
  //          *
  //          * ======================================================*/
  //         if (btn.itemId == 'btnMA') {
  //           var win = Ext.create('Ext.window.Window', {
  //             title: '안전재고 미달품목현황',
  //             width: '80%',
  //             height: '80%',
  //             closeToolText: '닫기',
  //             layout: 'fit',
  //             modal: true,
  //             resizable: false,
  //             scrollable: true,
  //             monitorResize: true,
  //             items: [
  //               {
  //                 xtype: 'WMA126_VW',
  //               },
  //             ],
  //           });
  //           win.show();
  //           win.down('commonToolbar2').setHidden(true);
  //           // win.down("WMA126_VW").down("#cboFactory").setValue(gFactoryCode);
  //           // win.down("WMA126_VW").down("#cboFactory").setReadOnly(true);
  //           win.down('WMA126_VW').down('#btn_Move_WMA103_VW').setHidden(true);
  //           win.down('WMA126_VW').down('#combo_01').setValue('');
  //           win.down('WMA126_VW').getController().onView();

  //           // win.down("#grid_01").on("itemdblclick", function (view, record, item, index, e, eOpts) {
  //           // //   me.rSelectKey = record.get("FACTORY_CODE") + "/" + record.get("FAKE_INPUT_NO");
  //           // //   me.onView_OutMain(record.get("FACTORY_CODE"), record.get("FAKE_INPUT_NO"));
  //           // //   me.onView_OutDetail(record.get("FACTORY_CODE"), record.get("FAKE_INPUT_NO"));
  //           //   win.close();
  //           // });
  //         }
  //       }
  //     },
  //   });
  //   return;
  // }

  if (btn.itemId == 'btnFav') {
    gMocode = 'ROOT';
    var store = Ext.create('Ext.data.TreeStore', {
      autoLoad: false,
      autoSync: false,
      root: {
        id: gMocode,
        text: btn.rootText,
        iconCls: btn.iconCls + '_parent',
        expanded: true,
      },
      proxy: {
        type: 'ajax',
        api: {
          create:
            Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD2',
          read:
            Ext.manifest.api_url +
            '/com/navigation/tree2?USERID=' +
            gUserId +
            '&MOCODE=' +
            gMocode +
            '&FACTORY_CODE=' +
            gFactoryCode +
            '&LANG_CD=' +
            window.localStorage.getItem('lang'),
          update:
            Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD2',
          destroy:
            Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD2',
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
        writer: {
          type: 'json',
          writeAllFields: true,
          encode: true,
          rootProperty: 'data',
        },
      },
    });

    var tree = Ext.ComponentQuery.query('Tree')[0];
    tree.setStore(store);

    return;
  }

  if (btn.itemId == 'btnMA') {
    var PopUp_flag = false;
    var date = Ext.util.Format.date(getServerDateSync(), 'Ymd');
    var popup_date = window.localStorage.getItem('SafeView_Date');

    if (popup_date == date) {
      PopUp_flag = false;
    } else {
      PopUp_flag = true;
    }

    if (PopUp_flag) {
      var win = Ext.create('Ext.window.Window', {
        title: '안전재고 미달품목현황',
        width: '90%',
        height: '80%',
        closeToolText: '닫기',
        layout: 'fit',
        modal: true,
        resizable: false,
        scrollable: true,
        monitorResize: true,
        items: [
          {
            xtype: 'WMA126_VW',
          },
        ],
        bbar: {
          ui: 'footer',
          items: [
            {
              xtype: 'checkboxfield',
              fieldLabel: replaceLocale('오늘 하루만 창 닫기'),
              labelSeparator: ' ',
              labelWidth: 100,
              itemId: 'safe_cbf_01',
              handler: function (field, checked) {
                if (checked) {
                  // 1. 값 저장
                  window.localStorage.setItem(
                    'SafeView_Date',
                    Ext.util.Format.date(getServerDateSync(), 'Ymd'),
                  );
                  // 2. 아주 짧은 시간(100ms) 뒤에 창을 닫음
                  // 이렇게 하면 ExtJS가 체크박스의 상태 변화 처리를 마무리할 시간을 벌 수 있습니다.
                  const winElement = field.up('window');
                  if (winElement) {
                    Ext.defer(function () {
                      if (!winElement.destroyed) {
                        // 이미 닫히지 않았는지 확인
                        winElement.close();
                      }
                    }, 100);
                  }
                }
              },
            },
            '->',
            {
              xtype: 'button',
              text: replaceLocale('닫기'),
              handler: function () {
                const chkbox = win.down('#safe_cbf_01').getValue();
                if (chkbox) {
                  window.localStorage.setItem(
                    'SafeView_Date',
                    Ext.util.Format.date(getServerDateSync(), 'Ymd'),
                  );
                }
                win.close();
              },
            },
          ],
        },
      });
      win.show();
      win.down('commonToolbar2').setHidden(true);
      win.down('WMA126_VW').down('#fs_Search').setHidden(true);
      win.down('WMA126_VW').down('#btn_Move_WMA103_VW').setHidden(true);
      win.down('WMA126_VW').down('#combo_01').setValue('');
      win.down('WMA126_VW').getController().onView();
    }
  }

  gMocode = btn.MYCODE;

  var store = Ext.create('Ext.data.TreeStore', {
    autoLoad: false,
    autoSync: false,
    root: {
      id: gMocode,
      text: btn.rootText,
      iconCls: btn.iconCls + '_parent',
      expanded: true,
    },
    proxy: {
      type: 'ajax',
      api: {
        create:
          Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD',
        read:
          Ext.manifest.api_url +
          '/com/navigation/tree?USERID=' +
          gUserId +
          '&MOCODE=' +
          gMocode +
          '&LANG_CD=' +
          window.localStorage.getItem('lang'),
        update:
          Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD',
        destroy:
          Ext.manifest.api_url + '/com/common/window/jvFrmSY102_Window_IUD',
      },
      reader: {
        type: 'json',
        rootProperty: 'data',
      },
      writer: {
        type: 'json',
        writeAllFields: true,
        encode: true,
        rootProperty: 'data',
      },
    },
  });

  var tree = Ext.ComponentQuery.query('Tree')[0];
  tree.setStore(store);
}

// 서버 시간을 비동기로 가져오기 (콜백 함수)
function getServerDate(callback) {
  Ext.Ajax.request({
    method: 'GET',
    url: Ext.manifest.api_url + '/com/common/jvStoreFunction_GET_NEW_DATE',
    success: function (response) {
      var obj = response.responseText
        ? Ext.JSON.decode(response.responseText)
        : response.responseJson;
      if (obj && obj.success == 'false') {
        console.error('서버 시간 조회 실패:', obj.message);
        if (callback) callback(null);
        return;
      }
      var serverDate = new Date(obj.NEW_DATE);
      if (callback) callback(serverDate);
    },
    failure: function (response) {
      console.error('서버 시간 조회 실패:', response.status);
      if (callback) callback(null);
    },
  });
}

function getServerDateSync() {
  var serverDate = new Date(gServerDate);
  var now = new Date();

  // 서버의 날짜(년/월/일)는 유지하고, 현재 시각의 시분초만 적용
  serverDate.setHours(now.getHours());
  serverDate.setMinutes(now.getMinutes());
  serverDate.setSeconds(now.getSeconds());
  serverDate.setMilliseconds(now.getMilliseconds());

  return serverDate;
}

// 서버 시간 동기화 초기화 및 주기적 갱신
var gServerDateSyncInterval = null;

function initServerDateSync() {
  getServerDate(function (newServerDate) {
    if (newServerDate) {
      gServerDate = newServerDate;

      // 1분마다 서버 시간 동기화
      if (gServerDateSyncInterval) {
        clearInterval(gServerDateSyncInterval);
      }

      gServerDateSyncInterval = setInterval(function () {
        updateServerDate();
      }, 60000); // 60000ms = 1분
    }
  });
}

// 서버 시간 업데이트 (백그라운드에서 비동기로 실행)
function updateServerDate() {
  getServerDate(function (newServerDate) {
    if (newServerDate) {
      gServerDate = newServerDate;
    }
  });
}

// 로그아웃 시 동기화 인터벌 정리
function stopServerDateSync() {
  if (gServerDateSyncInterval) {
    clearInterval(gServerDateSyncInterval);
    gServerDateSyncInterval = null;
  }
}

function isSuperUser() {
  Ext.Ajax.request({
    url: Ext.manifest.api_url + '/com/common/jvStoreFunction_isSuperUser',
    params: {
      EMPLOYEE_NO: gUserId,
    },
    success: function (response) {
      var obj = JSON.parse(response.responseText);

      if (obj.success == 'true') {
        if (Number(obj.data[0].CNT) > 0) {
          gSuperUser = true;
        }
      } else {
        Ext.MessageBox.show({
          title: replaceLocale('에러'),
          msg: obj.resultMessage,
          icon: Ext.MessageBox.ERROR,
          buttons: Ext.Msg.OK,
        });
      }
    },
    failure: function () {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale(
          '슈퍼유저 권한을 가져오는데 실패하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
        ),
      );
    },
  });
}

function isAbsolutSuperUser() {
  Ext.Ajax.request({
    url:
      Ext.manifest.api_url + '/com/common/jvStoreFunction_isAbsolutSuperUser',
    params: {
      EMPLOYEE_NO: gUserId,
    },
    success: function (response) {
      var obj = JSON.parse(response.responseText);

      if (obj.success == 'true') {
        if (Number(obj.data[0].CNT) > 0) {
          gAbsolutSuperUser = true;
          gSenderPhone = gHandPhoneNo;
        }
      } else {
        Ext.MessageBox.show({
          title: replaceLocale('에러'),
          msg: obj.resultMessage,
          icon: Ext.MessageBox.ERROR,
          buttons: Ext.Msg.OK,
        });
      }
    },
    failure: function () {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale(
          '앱솔루트슈퍼유저 권한을 가져오는데 실패하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
        ),
      );
    },
  });
}

function isBonsaUser() {
  Ext.Ajax.request({
    url: Ext.manifest.api_url + '/com/common/jvStoreFunction_isBonsaUser',
    params: {
      EMPLOYEE_NO: gUserId,
    },
    success: function (response) {
      var obj = JSON.parse(response.responseText);

      if (obj.length == 0) {
        return;
      }

      gBonsaFlag = obj[0].BONSA_FLAG == 'Y' ? true : false;
      gSuriCd = obj[0].RC_CODE;
    },
    failure: function () {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale(
          '본사 수리업체 정보를 가져오는데 실패하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
        ),
      );
    },
  });
}

function isCheckAuthView(pFormName) {
  let isThere = false;

  Ext.Ajax.request({
    url: Ext.manifest.api_url + '/com/common/jvStoreFunction_isCheckAuthView',
    params: {
      EMPLOYEE_NO: gUserId,
      FORMNAME: pFormName,
    },
    async: false,
    success: function (response) {
      if (!response.responseText) {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale(
            '화면 권한을 체크하는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
          ),
        );
        return;
      }
      var obj = JSON.parse(response.responseText);
      if (Number(obj[0].CNT) > 0) {
        isThere = true;
      }
    },
    failure: function () {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale(
          '화면 권한을 체크하는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
        ),
      );
    },
  });

  return isThere;
}

function moveFocus(next) {
  if (event.keyCode == 13) {
    document.getElementById(next).focus();
  }
}

function caps_lock(e) {
  var keyCode = 0;
  var shiftKey = false;
  keyCode = e.keyCode;
  shiftKey = e.shiftKey;
  if (
    (keyCode >= 65 && keyCode <= 90 && !shiftKey) ||
    (keyCode >= 97 && keyCode <= 122 && shiftKey)
  ) {
    show_caps_lock();
    setTimeout('hide_caps_lock()', 3500);
  } else {
    hide_caps_lock();
  }
}

function show_caps_lock() {
  document.getElementById('capslock').style.display = 'block';
}

function hide_caps_lock() {
  document.getElementById('capslock').style.display = 'none';
}

// 파일 사이즈 구하기
function number_to_human_size(x) {
  var s = ['bytes', 'KB', 'MB', 'GB', 'TB', 'PB'];
  var e = Math.floor(Math.log(x) / Math.log(1024));
  return (x / Math.pow(1024, e)).toFixed(2) + ' ' + s[e];
}

// 자리수 채우기
function pad(n, width) {
  n = n + '';
  return n.length >= width ? n : new Array(width - n.length + 1).join('0') + n;
}

// 배열 값 체크
function include(arr, obj) {
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] == obj) return true;
  }
}

// 화면 접근 및 버튼 로그
function openFormLog(data, openFlag, viewFlag) {
  // openFlag 01: 화면접근, 02: 신규, 03: 조회, 04: 저장, 05: 삭제, 06: 인쇄, 07: 엑셀, 08: 도움말

  var myObj = {
    REG_SEQ: 0,
    MOCODE: data.parentNode.id.trim(),
    MONAME: data.parentNode.get('text').trim(),
    MYCODE: data.id,
    PNAME: data.get('text').trim(),
    FORMNAME: data.get('viewType').trim(),
    OPEN_FLAG: openFlag,
    VIEW_FLAG: viewFlag, // 그룹웨어에서 접근
    OPMAN_CODE: gUserId,
    IUD: 'IU',
  };

  Ext.Ajax.request({
    url: Ext.manifest.api_url + '/com/common/jvStoreFunction_OpenFormLog_IUD',
    method: 'POST',
    params: {
      data: Ext.util.JSON.encode(myObj),
    },
    success: function (response) {
      if (response.status == 0) {
        return;
      }

      if (response.status == 999) {
        // 세션만료
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale(
            '세션이 만료되었습니다.<br>로그인 페이지로 이동됩니다.',
          ),
          function () {
            window.sessionStorage.removeItem('loginFlagUser');
            window.location.replace('./login');
          },
        );
        return;
      }

      var obj = response.responseText
        ? Ext.JSON.decode(response.responseText)
        : response.responseJson;
      if (obj) {
        if (!obj.success || obj.success == 'false') {
          Ext.MessageBox.show({
            title: replaceLocale('에러'),
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }
      } else {
        Ext.MessageBox.show({
          title: replaceLocale('에러'),
          msg:
            replaceLocale('화면 접근 로그를 기록하지 못했습니다.') +
            '<br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'),
          icon: Ext.MessageBox.ERROR,
          buttons: Ext.Msg.OK,
        });
      }
    },
    failure: function (response) {
      if (response.status == 999) {
        // 세션만료
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale(
            '세션이 만료되었습니다.<br>로그인 페이지로 이동됩니다.',
          ),
          function () {
            window.sessionStorage.removeItem('loginFlagUser');
            window.location.replace('./login');
          },
        );
        return;
      }

      Ext.Msg.alert(
        '알림',
        '화면 접근 로그를 기록하지 못했습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
      );
    },
  });
}

// 링크 로그 (화면 접근, 버튼 클릭 등) - 화면 접근 로그와 동일하게 관리하지만, 화면 접근 로그는 화면이 열릴 때 한번만 기록되고, 링크 로그는 버튼 클릭 등 링크를 타고 들어갈 때마다 기록됨
function openLinkLog(data) {
  // openFlag 01: 화면접근, 02: 신규, 03: 조회, 04: 저장, 05: 삭제, 06: 인쇄, 07: 엑셀, 08: 도움말

  var myObj = {
    REG_SEQ: 0,
    MOCODE: data.ID.trim(),
    MONAME: data.TEXT.trim(),
    MYCODE: data.ID.trim(),
    PNAME: data.TEXT.trim(),
    FORMNAME: data.TEXT.trim(),
    OPEN_FLAG: '01',
    VIEW_FLAG: '1',
    OPMAN_CODE: gUserId,
    IUD: 'IU',
  };

  Ext.Ajax.request({
    url: Ext.manifest.api_url + '/com/common/jvStoreFunction_OpenFormLog_IUD',
    method: 'POST',
    params: {
      data: Ext.util.JSON.encode(myObj),
    },
    success: function (response) {
      if (response.status == 0) {
        return;
      }

      if (response.status == 999) {
        // 세션만료
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale(
            '세션이 만료되었습니다.<br>로그인 페이지로 이동됩니다.',
          ),
          function () {
            window.sessionStorage.removeItem('loginFlagUser');
            window.location.replace('./login');
          },
        );
        return;
      }

      var obj = response.responseText
        ? Ext.JSON.decode(response.responseText)
        : response.responseJson;
      if (obj) {
        if (!obj.success || obj.success == 'false') {
          Ext.MessageBox.show({
            title: replaceLocale('에러'),
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }
      } else {
        Ext.MessageBox.show({
          title: replaceLocale('에러'),
          msg:
            replaceLocale('화면 접근 로그를 기록하지 못했습니다.') +
            '<br>' +
            replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요.'),
          icon: Ext.MessageBox.ERROR,
          buttons: Ext.Msg.OK,
        });
      }
    },
    failure: function (response) {
      if (response.status == 999) {
        // 세션만료
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale(
            '세션이 만료되었습니다.<br>로그인 페이지로 이동됩니다.',
          ),
          function () {
            window.sessionStorage.removeItem('loginFlagUser');
            window.location.replace('./login');
          },
        );
        return;
      }

      Ext.Msg.alert(
        '알림',
        '화면 접근 로그를 기록하지 못했습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
      );
    },
  });
}

// AES 암호화
function calAES(pw) {
  var aesUtil = new AesUtil(keySize, iterationCount);
  return aesUtil.encrypt(salt, iv, passPhrase, pw);
}

function onCreateTapMove(formId, title, moCode, myCode) {
  var tabPanel = Ext.ComponentQuery.query('ContentPanel')[0];

  if (!tabPanel) {
    // 그럴일은 없지만 contentPanel에 없을 경우 에러방지를 위해
    return;
  }

  // 이전에 띄운 화면이면 이전화면 활성화
  tabPanel.items.each(function (c) {
    if (c.MOCODE == moCode && c.MYCODE == myCode) {
      tabPanel.getTabBar().closeTab(c.tab);
    }
  });

  let xType = Ext.create({
    xtype: formId,
    title: title,
    FORM_ID: formId,
    MOCODE: moCode,
    MYCODE: myCode,
  });

  Ext.suspendLayouts(false);
  tabPanel.add(xType).show(); // 호출한 view를 tabPanel에 추가
  tabPanel.setActiveTab(xType); // 추가된 panel의 활성화처리 ==> 하지않으면 tab만 추가되고 이전 tab 앞으로 나오지 않음
  Ext.resumeLayouts(true);

  return xType;
}

function onCreateTap(xtype, title, view) {
  var tabPanel = Ext.ComponentQuery.query('ContentPanel')[0];

  if (!tabPanel) {
    // 그럴일은 없지만 contentPanel에 없을 경우 에러방지를 위해
    return;
  }

  var nViewExist = false,
    xType = xtype,
    tTitle = title;

  // 이전에 띄운 화면이면 이전화면 활성화
  tabPanel.items.each(function (c) {
    if (c.FORM_ID == xType) {
      tabPanel.getTabBar().closeTab(c.tab);
    }
  });

  if (nViewExist == true) {
    // 이전에 실행view이면 빠져나감
    document.title = document.title.split(' - ')[0] + ' - ' + tTitle;
    return;
  }

  xType = Ext.create({
    title: tTitle,
    xtype: xType,
    FORM_ID: xType,
    // listeners: {
    // 	close: function (tab) {
    // 		if (tab.down(('#cp_Depth'))) { // 상세보기 화면은 제외
    // 			return;
    // 		}

    // 		const localTabsV1 = window.localStorage.getItem(gUserId + 'localTabsV1');

    // 		let arrays2;
    // 		if (localTabsV1) {	//로컬스토리지
    // 			arrays2 = JSON.parse(localTabsV1);
    // 		}

    // 		arrays2.splice(arrays2.findIndex(x => x === tab.FORM_ID + '/' + tab.title), 1);
    // 		window.localStorage.setItem(gUserId + 'localTabsV1', JSON.stringify(arrays2));

    // 		// gJumpFlag = false; // 상세보기 플래그 초기화
    // 	},
    // 	render: function (tab) {
    // 		console.log(tab);
    // 		if (tab.down(('#cp_Depth'))) { // 상세보기 화면은 제외
    // 			return;
    // 		}

    // 		let arrays;
    // 		const localTabsV1 = window.localStorage.getItem(gUserId + 'localTabsV1');

    // 		if (localTabsV1) {	//로컬스토리지
    // 			arrays = JSON.parse(localTabsV1);
    // 			if (arrays.indexOf(xType.FORM_ID + '/' + xType.title) == -1) {
    // 				arrays.push(xType.FORM_ID + '/' + xType.title);
    // 			}
    // 		} else {
    // 			arrays = [];
    // 			arrays.push(xType.FORM_ID + '/' + xType.title);
    // 		}

    // 		window.localStorage.setItem(gUserId + 'localTabsV1', JSON.stringify(arrays));
    // 	}
    // }
  });

  Ext.suspendLayouts(false);
  tabPanel.add(xType).show(); // 호출한 view를 tabPanel에 추가
  tabPanel.setActiveTab(xType); // 추가된 panel의 활성화처리 ==> 하지않으면 tab만 추가되고 이전 tab 앞으로 나오지 않음
  Ext.resumeLayouts(true);
  document.title = document.title.split(' - ')[0] + ' - ' + tTitle; // 브라우져 상단에 프로그램명을 보여줌
  return xType;
}

function onCreateTap2(xtype, title, view) {
  var tabPanel = Ext.ComponentQuery.query('ContentPanel')[0];

  if (!tabPanel) {
    // 그럴일은 없지만 contentPanel에 없을 경우 에러방지를 위해
    return;
  }

  var nViewExist = false,
    xType = xtype,
    tTitle = title;

  // 이전에 띄운 화면이면 이전화면 활성화
  tabPanel.items.each(function (c) {
    if (c.id == xType) {
      Ext.suspendLayouts(false);
      tabPanel.setActiveTab(c.id);
      nViewExist = true;
      Ext.resumeLayouts(true);
    }
  });

  if (nViewExist == true) {
    // 이전에 실행view이면 빠져나감
    document.title = document.title.split(' - ')[0] + ' - ' + tTitle;
    return;
  }

  xType = Ext.create({
    title: tTitle,
    xtype: xType,
    FORM_ID: xType,
    // listeners: {
    // 	close: function (tab) {
    // 		if (tab.down(('#cp_Depth'))) { // 상세보기 화면은 제외
    // 			return;
    // 		}

    // 		const localTabsV1 = window.localStorage.getItem(gUserId + 'localTabsV1');

    // 		let arrays2;
    // 		if (localTabsV1) {	//로컬스토리지
    // 			arrays2 = JSON.parse(localTabsV1);
    // 		}

    // 		arrays2.splice(arrays2.findIndex(x => x === tab.FORM_ID + '/' + tab.title), 1);
    // 		window.localStorage.setItem(gUserId + 'localTabsV1', JSON.stringify(arrays2));

    // 		// gJumpFlag = false; // 상세보기 플래그 초기화
    // 	},
    // 	render: function (tab) {
    // 		if (tab.down(('#cp_Depth'))) { // 상세보기 화면은 제외
    // 			return;
    // 		}

    // 		let arrays;
    // 		const localTabsV1 = window.localStorage.getItem(gUserId + 'localTabsV1');

    // 		if (localTabsV1) {	//로컬스토리지
    // 			arrays = JSON.parse(localTabsV1);
    // 			if (arrays.indexOf(xType.FORM_ID + '/' + xType.title) == -1) {
    // 				arrays.push(xType.FORM_ID + '/' + xType.title);
    // 			}
    // 		} else {
    // 			arrays = [];
    // 			arrays.push(xType.FORM_ID + '/' + xType.title);
    // 		}

    // 		window.localStorage.setItem(gUserId + 'localTabsV1', JSON.stringify(arrays));
    // 	}
    // }
  });

  Ext.suspendLayouts(false);
  tabPanel.add(xType).show(); // 호출한 view를 tabPanel에 추가
  tabPanel.setActiveTab(xType); // 추가된 panel의 활성화처리 ==> 하지않으면 tab만 추가되고 이전 tab 앞으로 나오지 않음
  Ext.resumeLayouts(true);
  document.title = document.title.split(' - ')[0] + ' - ' + tTitle; // 브라우져 상단에 프로그램명을 보여줌
  return xType;
}

function onCreateTap3(record, title) {
  var tabPanel = Ext.ComponentQuery.query('ContentPanel')[0];

  if (!tabPanel) {
    // 그럴일은 없지만 contentPanel에 없을 경우 에러방지를 위해
    return;
  }

  var nViewExist = false,
    xType = record.get('viewType') + '/' + record.get('id');
  tTitle = record.get('text');

  // 이전에 띄운 화면이면 이전화면 활성화
  tabPanel.items.each(function (c) {
    if (c.id == xType.replace('/', '')) {
      // tabPanel.getTabBar().closeTab(c.tab);
      tabPanel.setActiveTab(c.id);
      nViewExist = true;
    }
  });

  if (nViewExist == true) {
    // 이전에 실행view이면 빠져나감
    document.title = document.title.split(' - ')[0] + ' - ' + tTitle;
    return;
  }

  xType = Ext.create({
    title: tTitle,
    xtype: xType.split('/')[0],
    id: xType.replace('/', ''),
    MOCODE: record.get('MOCODE'),
    // listeners: {
    // 	close: function (tab) {
    // 		if (tab.down(('#cp_Depth'))) { // 상세보기 화면은 제외
    // 			return;
    // 		}

    // 		const localTabsV1 = window.localStorage.getItem(gUserId + 'localTabsV1');

    // 		let arrays2;
    // 		if (localTabsV1) {	//로컬스토리지
    // 			arrays2 = JSON.parse(localTabsV1);
    // 		}

    // 		arrays2.splice(arrays2.findIndex(x => x === tab.FORM_ID + '/' + tab.title), 1);
    // 		window.localStorage.setItem(gUserId + 'localTabsV1', JSON.stringify(arrays2));

    // 		// gJumpFlag = false; // 상세보기 플래그 초기화
    // 	},
    // 	render: function (tab) {
    // 		if (tab.down(('#cp_Depth'))) { // 상세보기 화면은 제외
    // 			return;
    // 		}

    // 		let arrays;
    // 		const localTabsV1 = window.localStorage.getItem(gUserId + 'localTabsV1');

    // 		if (localTabsV1) {	//로컬스토리지
    // 			arrays = JSON.parse(localTabsV1);
    // 			if (arrays.indexOf(xType.FORM_ID + '/' + xType.title) == -1) {
    // 				arrays.push(xType.FORM_ID + '/' + xType.title);
    // 			}
    // 		} else {
    // 			arrays = [];
    // 			arrays.push(xType.FORM_ID + '/' + xType.title);
    // 		}

    // 		window.localStorage.setItem(gUserId + 'localTabsV1', JSON.stringify(arrays));
    // 	}
    // }
  });

  Ext.suspendLayouts(false);
  tabPanel.add(xType).show(); // 호출한 view를 tabPanel에 추가
  tabPanel.setActiveTab(xType); // 추가된 panel의 활성화처리 ==> 하지않으면 tab만 추가되고 이전 tab 앞으로 나오지 않음
  Ext.resumeLayouts(true);
  document.title = document.title.split(' - ')[0] + ' - ' + tTitle; // 브라우져 상단에 프로그램명을 보여줌
  return xType;
}

function showToast(title, content) {
  Ext.toast({
    title: title,
    html: content,
    closable: true,
    align: 't',
    // iconCls: 'x-fa fa-info-circle',
    slideInDuration: 500,
    autoCloseDelay: 1000,
    minWidth: 200,
    maxWidth: 500,
  });
}

// 특수문자 있는지 검색
function regExp_escape(s) {
  // return s.match(/[\/\\^$*+?.()|[\]{}]/g) ? true : false;
  return s.match(/[-\/\\^$*+?()|[\]{}]/g) ? true : false;
}

// 이미지 체크
function checkingExists(str) {
  var reg = /img/;
  var checking = reg.test(str);
  return checking;
}

// 천단위로 쉼표 넣기
function number_with_delimiter(x) {
  return String(x).replace(/\B(?=(?:\d{3})+(?!\d))/g, ',');
}

function getFileType(value) {
  var index = -1;
  index = value.lastIndexOf('.');

  var type = '';
  if (index != -1) {
    type = value.substring(index + 1, value.len);
  } else {
    type = '';
  }
  return type;
}

// 메일 보내기 공통
function sendMail(
  pfromAddress,
  pfromName,
  ptoAddress,
  ptoName,
  pjobCls,
  pjobFile,
  preplaceText1,
  preplaceText2,
  preplaceText3,
  preplaceText4,
  preplaceText5,
  preplaceText6,
) {
  // 예시)
  // pfromAddress: 'socr123123123a710@f1soft.co.kr', // 보내는사람 주소
  // pfromName: 디폴트 '(주)엘엔에프 SRM시스템',
  // ptoAddress: 'socra710@f1soft.co.kr', // 받는사람 주소
  // ptoName: 받는사람이름
  // pjobCls: '업무별 코드' ESASMTP 테이블에서 확인가능
  // pjobFile: 디폴트 mail.vm
  // replaceText: 변환용 텍스트

  Ext.Ajax.request({
    url: Ext.manifest.api_url + '/com/etc/Mail_TRAN',
    method: 'POST',
    params: {
      sysId: gSysId,
      compCd: gCompCd,
      langCd: window.localStorage.getItem('lang'),
      fromAddress: pfromAddress ? pfromAddress : 'notice@landf.co.kr',
      fromName: pfromName ? pfromName : '(주)엘엔에프',
      toAddress: ptoAddress ? ptoAddress : 'notice@landf.co.kr',
      toName: ptoName ? ptoName : '알수없음',
      jobCls: pjobCls,
      jobFile: pjobFile ? pjobFile : 'mail.vm',
      replaceText1: preplaceText1 ? preplaceText1 : '',
      replaceText2: preplaceText2 ? preplaceText2 : '',
      replaceText3: preplaceText3 ? preplaceText3 : '',
      replaceText4: preplaceText4 ? preplaceText4 : '',
      replaceText5: preplaceText5 ? preplaceText5 : '',
      replaceText6: preplaceText6 ? preplaceText6 : '',
      usrId: gUserId,
    },
    success: function (response) {
      var obj = response.responseText
        ? Ext.JSON.decode(response.response.responseText)
        : response.result;
      if (!obj.success || obj.success == 'false') {
        Ext.MessageBox.show({
          title: replaceLocale('에러'),
          msg: obj.message,
          icon: Ext.MessageBox.ERROR,
          buttons: Ext.Msg.OK,
        });
        return;
      }
    },
    failure: function () {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale('메일을 저장하는중 문제가 발생했습니다.') +
          '<br>' +
          replaceLocale('계속 문제가 발생할 경우 관리자에 문의하세요.'),
      );
      return;
    },
  });
}

function uLloadMaskSet() {
  Ext.Ajax.on('requestcomplete', function (conn, response, options) {
    SessionChecker.start(options.url); // 세션시작
  });

  //Ajax request 에러시
  Ext.Ajax.on('requestexception', function (conn, response, options, eOpts) {
    if (response.status == 0) {
      Ext.MessageBox.show({
        title: '에러',
        msg:
          response.statusText == ''
            ? replaceLocale('서버에 연결할 수 없거나 알수없는 오류입니다.') +
              '<br>' +
              replaceLocale('계속 문제가 발생할 경우 관리자에게 문의하세요')
            : response.statusText,
        icon: Ext.MessageBox.ERROR,
        buttons: Ext.Msg.OK,
        // fn: function() {
        // 	window.location.replace('login');
        // }
      });
      return;
    }
  });
}

function getSession() {
  Ext.Ajax.request({
    url: Ext.manifest.api_url + '/com/common/jvStoreFunction_getSession',
    params: {
      CTRL_CODE: 'SY0003',
    },
    success: function (response) {
      var obj = JSON.parse(response.responseText);
      if (obj[0].GET_SESSION == 'true') {
        window.sessionStorage.removeItem('loginFlagUser');
        if (gMolCls == 'AS') {
          window.location.replace('aslogin');
        } else {
          window.location.replace('splogin');
        }
      }
    },
    failure: function () {
      Ext.Msg.alert(
        replaceLocale('알림'),
        replaceLocale(
          '세션정보를 가져오는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
        ),
      );
    },
  });
}

function openCity(evt, cityName) {
  var i, x, tablinks;
  x = document.getElementsByClassName('city');
  for (i = 0; i < x.length; i++) {
    x[i].style.display = 'none';
  }
  tablinks = document.getElementsByClassName('tablink');
  for (i = 0; i < x.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(' w3-blue', '');
  }
  document.getElementById(cityName).style.display = 'block';
  evt.currentTarget.className += ' w3-blue';
}

function moveMain() {
  var tabPanel = Ext.ComponentQuery.query('ContentPanel')[0];
  tabPanel.setActiveTab(0);
}

// 시간 변환
function getRes(ANSWER_TIME) {
  var time =
    Ext.util.Format.substr(ANSWER_TIME, 8, 2) +
    ':' +
    Ext.util.Format.substr(ANSWER_TIME, 10, 2); // 'hh:mm' 형태로 값이 들어온다
  var getTime = Ext.util.Format.substr(time, 0, 2); // 시간(hh)부분만 저장
  var intTime = parseInt(getTime); // int형으로 변환

  if (intTime < 12) {
    // intTime이 12보다 작으면
    var str = '오전 '; // '오전' 출력
  } else {
    // 12보다 크면
    var str = '오후 '; // '오후 출력'
  }

  // intTime이 12면 변환 후 그대로 12
  if (intTime == 12) {
    var cvHour = intTime;
  }
  // 나머지경우엔 intTime을 12로 나눈 나머지값이 변환 후 시간이 된다
  else {
    var cvHour = intTime % 12;
  }

  // 'hh:mm'형태로 만들기
  var res = str + ('0' + cvHour).slice(-2) + time.slice(-3);

  return res;
}

// 시간 포맷팅 함수 개선
function formatRelativeTime(timeString) {
  if (!timeString || timeString.trim() === '') return '';

  var normalizedTime = timeString.trim();
  if (normalizedTime.length < 12) return '';

  // YYYYMMDDHHMMSS 형태의 문자열을 Date 객체로 변환
  var year = parseInt(normalizedTime.substr(0, 4), 10);
  var month = parseInt(normalizedTime.substr(4, 2), 10) - 1; // 월은 0부터 시작
  var day = parseInt(normalizedTime.substr(6, 2), 10);
  var hour = parseInt(normalizedTime.substr(8, 2), 10);
  var minute = parseInt(normalizedTime.substr(10, 2), 10);
  var second =
    normalizedTime.length >= 14
      ? parseInt(normalizedTime.substr(12, 2), 10)
      : 0;

  var targetDate = new Date(year, month, day, hour, minute, second);
  var now = getServerDateSync();

  if (isNaN(targetDate.getTime()) || isNaN(now.getTime())) return '';

  // 달력 날짜 기준 일수 차이 계산 (자정 기준)
  var startOfNow = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var startOfTarget = new Date(
    targetDate.getFullYear(),
    targetDate.getMonth(),
    targetDate.getDate(),
  );
  var diffDays = Math.floor(
    (startOfNow.getTime() - startOfTarget.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (diffDays < 0) {
    diffDays = 0;
  }

  if (diffDays === 0) {
    // 오늘인 경우 - 시간, 분, 초 단위로 표시
    var diffMs = now.getTime() - targetDate.getTime();
    if (diffMs < 0) {
      diffMs = 0;
    }
    var diffSeconds = Math.floor(diffMs / 1000);
    var diffMinutes = Math.floor(diffMs / (1000 * 60));
    var diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    if (diffHours > 0) {
      return diffHours + '시간전';
    } else if (diffMinutes > 0) {
      return diffMinutes + '분전';
    } else if (diffSeconds > 0) {
      return diffSeconds + '초전';
    } else {
      return '방금전';
    }
  } else {
    // 오늘이 아닌 경우 - 기존 로직 유지
    // 오전/오후 판별
    var period = hour < 12 ? '오전' : '오후';
    var displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    var timeStr = period + ' ' + displayHour + '시';
    if (minute > 0) {
      timeStr += ' ' + minute + '분';
    }

    if (diffDays === 1) {
      // 하루 전
      return '하루전 ' + timeStr;
    } else if (diffDays === 2) {
      // 이틀 전
      return '이틀전 ' + timeStr;
    } else if (diffDays <= 7) {
      // 일주일 이내
      return diffDays + '일전 ' + timeStr;
    } else {
      // 일주일 넘어가면 날짜 표시
      return (
        Ext.util.Format.substr(normalizedTime, 0, 4) +
        '-' +
        Ext.util.Format.substr(normalizedTime, 4, 2) +
        '-' +
        Ext.util.Format.substr(normalizedTime, 6, 2) +
        ' ' +
        timeStr
      );
    }
  }
}

function dateDiff(_date1, _date2) {
  var diffDate_1 = _date1 instanceof Date ? _date1 : new Date(_date1);
  var diffDate_2 = _date2 instanceof Date ? _date2 : new Date(_date2);

  diffDate_1 = new Date(
    diffDate_1.getFullYear(),
    diffDate_1.getMonth() + 1,
    diffDate_1.getDate(),
  );
  diffDate_2 = new Date(
    diffDate_2.getFullYear(),
    diffDate_2.getMonth() + 1,
    diffDate_2.getDate(),
  );

  var diff = Math.abs(diffDate_2.getTime() - diffDate_1.getTime());
  diff = Math.ceil(diff / (1000 * 3600 * 24));

  return diff + 1;
}
