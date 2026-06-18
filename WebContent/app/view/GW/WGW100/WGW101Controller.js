Ext.define('iPlusERP.view.GW.WGW100.WGW101Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WGW101',

  init: function () {
    this.control({
      WGW101: {
        boxready: 'onBoxready',
        show: 'onShow',
      },
    });
  },

  onBoxready: function () {
    var me = this;

    // me.onGetSession(); // 세션설정
    me.onCheckServerDate(); // 서버시간 로컬 시간체크
    me.onSetDashBoard(); // 대쉬보드 세팅
    me.onNotice_Pop(); // 공지사항 조회
    me.onUserInfo(); // 비밀번호초기화시 강제팝업
  },

  onShow: function () {
    var me = this;

    me.getView().down('WGW101_01').getController().onFullReload();
  },

  onCheckServerDate: function () {
    var me = this;
    var localDate = Ext.util.Format.date(new Date(), 'Ymd');
    var serverDate = Ext.util.Format.date(getServerDateSync(), 'Ymd');

    if (localDate != serverDate) {
      var localDateFormat = Ext.util.Format.date(new Date(), 'Y/m/d');
      var serverDateFormat = Ext.util.Format.date(getServerDateSync(), 'Y/m/d');

      Ext.MessageBox.show({
        title: replaceLocale('⚠️ 시간 동기화 필요'),
        msg:
          '<span style="color: #d9534f; font-weight: bold; font-size: 14px;">' +
          replaceLocale(
            '⚠️ 경고: 사용자 PC의 시간이 서버시간과 일치하지 않습니다!'
          ) +
          '</span>' +
          '<br><br>' +
          replaceLocale(
            '데이터 정확성과 업무 처리의 무결성을 위해<br><b style="color: #d9534f;">반드시 PC 시간을 서버 시간과 동일하게 설정</b>해 주시기 바랍니다.'
          ) +
          '<br><br>' +
          '<div style="background-color: #f5f5f5; padding: 10px; border-left: 4px solid #d9534f;">' +
          '<b>🖥️ 사용자 PC 시간:</b> <span style="color: #d9534f; font-weight: bold;">' +
          localDateFormat +
          '</span><br>' +
          '<b>🌐 서버 시간:</b> <span style="color: #5cb85c; font-weight: bold;">' +
          serverDateFormat +
          '</span>' +
          '</div>',
        buttons: Ext.Msg.OK,
        icon: Ext.MessageBox.WARNING,
      });
      return;
    }
  },

  onGetSession: function () {
    var me = this;

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/common/jvStoreFunction_getSession',
      params: {
        CTRL_CODE: 'SY0007',
      },
      success: function (response) {
        var obj = JSON.parse(response.responseText);
        if (gSuperUser) {
          SessionChecker.init(180);
        } else {
          SessionChecker.init(Number(obj[0].GET_SESSION)); //세션 종료시간 설정
        }
        uLloadMaskSet();
      },
      failure: function () {
        Ext.Msg.alert(
          replaceLocale('알림'),
          replaceLocale(
            '세션정보를 가져오는중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
          )
        );
      },
    });
  },

  onSetDashBoard: function () {
    var me = this;

    me.getView().add({ xtype: 'WGW101_01' });
  },

  onNotice_Pop: function () {
    var me = this;

    var store = Ext.create('Ext.data.Store', {
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + '/com/common/jvStoreFunction_Chk_TCO701',
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });
    store.load({
      params: {
        VALID_DATE: Ext.util.Format.date(getServerDateSync(), 'Ymd'),
        USR_CLS: gUsrCls,
        MOL_CLS: gMolCls,
        VD_SN: gVdSn,
      },
      callback: function (records, operation, success) {
        if (records.length == 0) {
          return;
        }

        store.each(function (record) {
          me.onGet_PopUpDate_From_ini(record.get('NUMBER'));
        });

        // var rec = store.getAt(0);
        // me.onGet_PopUpDate_From_ini(rec.get('NUMBER'));
      },
    });
  },

  onGet_PopUpDate_From_ini: function (number) {
    var me = this;

    var chkGonggi = false;

    var date = Ext.util.Format.date(getServerDateSync(), 'Ymd');

    var tGoziNo = window.localStorage.getItem('tGoziNo' + number);
    var tGoziDate = window.localStorage.getItem('tGoziDate' + number);

    if (tGoziNo == number && tGoziDate == date) {
      chkGonggi = false;
    } else {
      chkGonggi = true;
    }

    if (chkGonggi) {
      me.onLfn_TCO701_03_Insert(number);

      var store = Ext.create('Ext.data.Store', {
        proxy: {
          type: 'ajax',
          url: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_00_LIST',
          reader: {
            type: 'json',
            rootProperty: 'data',
          },
        },
      });

      store.load({
        url: Ext.manifest.api_url + '/com/GroupWare/W0014/jvFrmBP115_00_LIST',
        params: {
          NUMBER: number,
        },
        callback: function (records, operation, success) {
          if (success) {
            if (records.length == 0) {
              return;
            }

            me.onPop_Notiche(records[0]);
          }
        },
      });
    }
  },

  onLfn_TCO701_03_Insert: function (number) {
    var me = this;

    var myObj = {
      NUMBER: number,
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

  onPop_Notiche: function (record) {
    var me = this;

    const win = Ext.create('Ext.window.Window', {
      title: replaceLocale('공지사항'),
      width: '60%',
      height: '80%',
      layout: {
        type: 'vbox',
        align: 'stretch',
      },
      bodyPadding: 5,
      items: [
        {
          xtype: 'container',
          collapsible: true,
          layout: {
            type: 'hbox',
            align: 'stretch',
          },
          defaults: {
            anchor: '100%',
            flex: 1,
            fieldDefaults: {
              labelSeparator: '',
            },
          },
          items: [
            {
              items: [
                {
                  xtype: 'textfield',
                  name: '',
                  fieldLabel: replaceLocale('관리번호'),
                  labelSeparator: '',
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                  listeners: {
                    render: function (field) {
                      field.setValue(record.data.NUMBER);
                    },
                  },
                },
                {
                  xtype: 'textfield',
                  fieldLabel: replaceLocale('작성일'),
                  labelSeparator: '',
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                  listeners: {
                    render: function (field) {
                      field.setValue(
                        record.data.WRITE_DATE.substring(0, 4) +
                          '/' +
                          record.data.WRITE_DATE.substring(4, 6) +
                          '/' +
                          record.data.WRITE_DATE.substring(6, 8)
                      );
                    },
                  },
                },
                {
                  xtype: 'textfield',
                  fieldLabel: replaceLocale('제목'),
                  labelSeparator: '',
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                  width: '95%',
                  listeners: {
                    render: function (field) {
                      field.setValue(record.data.TITLE);
                    },
                  },
                },
              ],
            },
            {
              items: [
                {
                  xtype: 'textfield',
                  fieldLabel: replaceLocale('분류명'),
                  labelSeparator: '',
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                  listeners: {
                    render: function (field) {
                      field.setValue(record.data.CODE_NAME);
                    },
                  },
                },
                {
                  xtype: 'textfield',
                  fieldLabel: replaceLocale('게시종료일'),
                  labelSeparator: '',
                  readOnly: true,
                  readOnlyCls: 'fieldReadOnlyCls',
                  listeners: {
                    render: function (field) {
                      field.setValue(
                        record.data.VALID_DATE.substring(0, 4) +
                          '/' +
                          record.data.VALID_DATE.substring(4, 6) +
                          '/' +
                          record.data.VALID_DATE.substring(6, 8)
                      );
                    },
                  },
                },
              ],
            },
          ],
        },
        {
          xtype: 'panel',
          title: replaceLocale('내용'),
          flex: 1,
          bodyCls: 'editorCls',
          bodyPadding: 5,
          scrollable: true,
          items: [
            {
              xtype: 'component',
              listeners: {
                render: function (panel) {
                  panel.setHtml(record.data.COMMENT);
                },
              },
            },
          ],
        },
      ],
      bbar: {
        ui: 'footer',
        items: [
          {
            xtype: 'checkboxfield',
            fieldLabel: replaceLocale('오늘 하루만 창 닫기'),
            labelSeparator: ' ',
            labelWidth: 120,
          },
          '->',
          {
            xtype: 'button',
            text: replaceLocale('닫기'),
            handler: function () {
              const chkbox = win.down('checkboxfield').value;
              if (chkbox) {
                window.localStorage.setItem(
                  'tGoziNo' + record.data.NUMBER,
                  record.data.NUMBER
                );
                window.localStorage.setItem(
                  'tGoziDate' + record.data.NUMBER,
                  Ext.util.Format.date(getServerDateSync(), 'Ymd')
                );
              }
              win.close();
            },
          },
        ],
      },
    }).show();
  },

  onUserInfo: function () {
    // 비밀번호초기화시 강제로 비밀번호를 변경하도록 유도
    if (gUserPw == '1') {
      var win = Ext.create('iPlusERP.view.common.window.InfoUser');
      win.setClosable(false);
      win.down('#onClose').setHidden(true);
      win.show();
    }
  },
});
