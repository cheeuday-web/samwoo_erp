/***************************************************************************
 * 프로그램명 : 일정관리 > 일정 목록
 * 파  일  명 : FrmBP111_02_WindowController
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.17
 * 테  이  블 : TCO741 , TIN114
 * 참조 테이블:
 *
 * 설      명 :  일정 목록 view
 ***************************************************************************/
Ext.define('iPlusERP.controller.GW.WGW100.FrmBP111_02_WindowController', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.FrmBP111_02_Window',

  viewCnt: 0,

  init: function () {
    this.control({
      FrmBP111_02_Window: {
        // show: this.onShow,
        boxready: 'onBoxReady',
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    var now = me.getView().down('#df_fieldDate').getValue(); // 현재 (년, 월)

    me.getView().down('#segBtn_02').setValue(0);

    me.onSetDate(now, me.getView().down('#segBtn_02').getValue()); // 주간
    // 조회
    me.onView();
  },

  onShow: function () {
    var me = this;

    var now = me.getView().down('#df_fieldDate').getValue(); // 현재 (년, 월)

    me.onSetDate(now, me.getView().down('#segBtn_02').getValue());

    // 조회
    me.onView();
  },

  onSetDate: function (now, gubun) {
    var me = this;

    if (gubun == '0') {
      // 주간
      var vn_day1 = now;
      var i = vn_day1.getDay(); //기준일의 요일을 구한다.( 0:일요일, 1:월요일, 2:화요일, 3:수요일, 4:목요일, 5:금요일, 6:토요일 )
      if (i > 0 && i < 7) {
        //기준일이 월~토 일때
        intDayCnt1 = 1 - i;
        intDayCnt2 = 6 - i;
      } else if (i == 0) {
        //기준일이 일요일일때
        intDayCnt1 = -6;
        intDayCnt2 = 0;
      }
      //기준일의 주의 월요일의 날짜와 토요일의 날짜
      var Cal_st = Ext.Date.add(vn_day1, Ext.Date.DAY, intDayCnt1 - 1);
      var Cal_en = Ext.Date.add(vn_day1, Ext.Date.DAY, intDayCnt2);

      var SDATE = Ext.util.Format.date(Cal_st, 'm/d');
      var EDATE = Ext.util.Format.date(Cal_en, 'm/d');
    } else if (gubun == '1') {
      //월간
      var SDATE = Ext.util.Format.date(
        new Date(now.getFullYear(), now.getMonth(), 1),
        'm/d'
      );
      var EDATE = Ext.util.Format.date(
        new Date(now.getFullYear(), now.getMonth() + 1, 0),
        'm/d'
      );
    }

    me.getView()
      .down('#df_FromTo')
      .setValue(SDATE + ' ~ ' + EDATE);
  },

  // 조회 기능
  onView: function () {
    var me = this;
    var now = me.getView().down('#df_fieldDate').getValue();
    var now_date = me.getView().down('#df_FromTo').getValue();
    var SDATE = Ext.util.Format.date(
      new Date(now.getFullYear(), now.getMonth(), 1),
      'Ymd'
    );
    var EDATE = Ext.util.Format.date(
      new Date(now.getFullYear(), now.getMonth() + 1, 0),
      'Ymd'
    );

    var chkToggle = me.getView().down('#segBtn_02').getValue();
    if (chkToggle == '0') {
      SDATE = Ext.util.Format.date(
        new Date(
          now.getFullYear(),
          now_date.substring(0, 2) - 1,
          now_date.substring(3, 5)
        ),
        'Ymd'
      );
      EDATE = Ext.util.Format.date(
        new Date(
          now.getFullYear(),
          now_date.substring(8, 10) - 1,
          now_date.substring(11, 13)
        ),
        'Ymd'
      );
    } else if (chkToggle == '1') {
      SDATE = Ext.util.Format.date(
        new Date(now.getFullYear(), now.getMonth(), 1),
        'Ymd'
      );
      EDATE = Ext.util.Format.date(
        new Date(now.getFullYear(), now.getMonth() + 1, 0),
        'Ymd'
      );
    }

    var grid = me.getView().down('#gridFrmBP111_02_window');
    var store = me.getViewModel().getStore('storeFrmBP111_02_Win');

    store.load({
      params: {
        SDATE: SDATE,
        EDATE: EDATE,
        EMPLOYEE_NO: gUserId,
      },
      callback: function (records, operation, success) {
        if (success) {
          if (me.viewCnt == 0) {
            // 최초만 포커스를 이동
            var date = getServerDateSync();

            if (
              Ext.util.Format.date(getServerDateSync(), 'Ymd') ==
              Ext.util.Format.date(now, 'Ymd')
            ) {
              if (Number(date.getDate() + 10) > store.getCount() - 5) {
                grid.getView().focusRow(store.getCount() - 1);
              } else {
                grid.getView().focusRow(date.getDate() + 10);
              }
            }
          }
          me.viewCnt = me.viewCnt + 1;
        }
      },
    });
  },

  // 선택건 저장 (btn)   => 저장 내용 변경하기
  onSelectReg: function (btn) {
    var me = this;

    // 일정목록 grid 유효성검사
    if (!me.onCheckTCO741()) {
      return;
    }

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    // 선택건 저장 기능
    me.onSyncFrmBP111_02_window();
  },

  // 일정목록 grid 유효성검사
  onCheckTCO741: function () {
    var me = this;

    let isThere = false;

    const grid = me.getView().down('gridFrmBP111_02_window');
    const store = me.getViewModel().getStore('storeFrmBP111_02_Win');

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get('SELECT')) {
        isThere = true;

        if (!record.get('TITLE')) {
          // 제목 빈 값일 경우
          Ext.Msg.alert('알림', '제목을 입력해 주세요.'); // 공통(JS) =>  그리드 값 유효성 체크 알림
          return;
        }
      }
    }

    if (!isThere) {
      Ext.Msg.alert('알림', '선택한 일정이 없습니다.');
      return;
    }

    return isThere;
  },

  // 일정목록 grid 선택건 저장 기능
  onSyncFrmBP111_02_window: function () {
    var me = this;
    var isThere = false;

    const grid = me.getView().down('gridFrmBP111_02_window');
    const store = me.getViewModel().getStore('storeFrmBP111_02_Win');

    Ext.Ajax.request({
      method: 'POST',
      url:
        Ext.manifest.api_url + '/com/GroupWare/W0012/jvFrmBP111_02_Window_IUD',
      params: {
        items: Ext.encode(me.onItemsTCO741()),
      },
      success: function (response, record) {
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

        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },
  // 선택건 저장 [params]
  onItemsTCO741: function () {
    var me = this;

    let items = [];
    const store = me.getViewModel().getStore('storeFrmBP111_02_Win');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('SELECT')) {
        if (record.dirty) {
          // 수정된 상태
          var myObj = {
            REG_DATE:
              record.get('REG_DATE').trim() == ''
                ? Ext.util.Format.date(getServerDateSync(), 'Ymd')
                : record.get('REG_DATE'),
            COL_SEQ: record.get('COL_SEQ'),
            EMP_CODE: gUserId,
            DEPT_CODE: gDeptCode,
            START_DATE: Ext.util.Format.date(record.get('START_DATE'), 'Y-m-d'),
            START_TIME: record.get('START_TIME'),
            END_DATE: Ext.util.Format.date(record.get('END_DATE'), 'Y-m-d'),
            END_TIME: record.get('END_TIME'),
            TITLE: record.get('TITLE'),
            BIGO: record.get('BIGO'),
            IUD: 'IU',
            EMPLOYEE_NO: gUserId,
          };

          items.push(myObj);
        }
      }
    }
    return items;
  },

  // 추가 (column)
  onCalCopy: function (grid, rowIndex, colIndex) {
    var me = this;

    var id = 0;

    grid.getSelectionModel().select(rowIndex);

    var data = grid.getSelectionModel().getSelection()[0].data;
    data.id = Number(data.id) + (id + 1);

    var store = grid.getStore();

    var rec = {
      REG_DATE: '',
      COL_SEQ: 0,
      EMP_CODE: gUserId,
      DEPT_CODE: gDeptCode,
      START_DATE: data.START_DATE,
      START_DAY: data.START_DAY,
      START_TIME:
        data.END_TIME == '1930' || data.END_TIME == '2000'
          ? data.START_TIME
          : data.END_TIME,
      END_DATE: data.END_DATE,
      END_DAY: data.END_DAY,
      END_TIME:
        data.END_TIME == '1930' || data.END_TIME == '2000'
          ? data.END_TIME
          : Number(data.END_TIME.substring(0, 2)) +
            1 +
            data.END_TIME.substring(2, 4),
      TITLE: '',
      BIGO: '',
      CALENDAR_ID: '0',
      CALENDAR_NAME: '개인일정',
      CATEGORY_CODE: '0',
      CATEGORY_NAME: '일반',
    };
    store.insert(rowIndex + 1, rec);
  },

  // 삭제 기능  => 삭제기능 변경하기
  onSelectDel: function (btn) {
    var me = this;

    var isThere = false;

    var store = me.getViewModel().getStore('storeFrmBP111_02_Win');

    let delItems = [];
    let items = [];

    store.each(function (record) {
      if (record.get('SELECT')) {
        isThere = true;

        record.set('OPMAN_CODE', gUserId);
        record.set('REGMAN_CODE', gUserId);
        record.set('EMP_CODE', gUserId);
        record.set('EMPLOYEE_NO', gUserId);
        record.set('DEPT_CODE', gDeptCode);

        record.set('IUD', 'D');

        delItems.push(record);
        items.push(record.data);
      }
    });

    if (!isThere) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID); // 공통JS => 대상 선택 알림
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(MESSAGE_DELETE_GRID),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          store.sync({
            success: function (response, response2) {
              me.getView().getEl().unmask();
              showToast(TITLE_INFO, MESSAGE_DELETE);
              me.onView();
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  onchange: function (field, nValue, oValue) {
    var me = this;

    var grid = field.ownerCt.grid;
    var sm = grid.getSelectionModel().getSelection()[0];
    var store = me.getViewModel().getStore('storeFrmBP111_02_Win');

    if (field.itemId == 'datefield') {
      sm.set('START_DATE', nValue);
      sm.set('END_DATE', nValue);
      //			sm.set('END_DAY', getInputDayLabel(Ext.util.Format.date(nValue, 'Y-m-d')));
    } else if (field.itemId == 'combo') {
      sm.set(
        'END_TIME',
        pad(Number(nValue.substring(0, 2)) + 1, 2) + nValue.substring(2, 4)
      );
    } else if (field.itemId == 'textfield') {
      if (nValue.length > 0) {
        sm.set('SELECT', true);
      } else {
        sm.set('SELECT', false);
      }
    }

    // 시작일자, 종료일자, 시간 변경시 checkcolumn (checked)
    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.dirty) {
        record.set('SELECT', true);
      } else {
        record.set('SELECT', false);
      }
    }
  },

  // 시간 column => 시작 시간
  onrenderer_START_TIME: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('cboTime');

    var record = store.findRecord('CODE_SEQ', value);
    if (record) {
      value = record.get('CODE_NAME');
    }

    if (value == null || value == 'null') {
      value = '';
    }
    return value;
  },

  // 시간 column =>  종료 시간
  onrenderer_END_TIME: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore('cboTime2');

    var record = store.findRecord('CODE_SEQ', value);
    if (record) {
      value = record.get('CODE_NAME');
    }

    if (value == null || value == 'null') {
      value = '';
    }

    return value;
  },

  // 오늘
  onToday: function () {
    var me = this;

    var store = me.getViewModel().getStore('storeFrmBP111_02_Win');
    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    if (modifiedRecords.length > 0) {
      Ext.Msg.alert('알림', '수정된 내역이 있습니다.');
      return;
    }

    var date = me.getView().down('#df_fieldDate').getValue();
    me.getView().down('#df_fieldDate').setValue(getServerDateSync());

    me.onSetDate(
      getServerDateSync(),
      me.getView().down('#segBtn_02').getValue()
    );
    me.onView();
  },

  // < 이전 달
  onPreMonth: function (btn) {
    var me = this;

    var store = me.getViewModel().getStore('storeFrmBP111_02_Win');
    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    if (modifiedRecords.length > 0) {
      Ext.Msg.alert('알림', '수정된 내역이 있습니다.');
      return;
    }

    var date = me.getView().down('#df_fieldDate').getValue();
    var chkToggle = me.getView().down('#segBtn_02').getValue();

    if (chkToggle == '0') {
      date.setDate(date.getDate() - 7);
    } else if (chkToggle == '1') {
      date.setMonth(date.getMonth() - 1);
    }

    me.getView().down('#df_fieldDate').setValue(date);

    me.onSetDate(date, me.getView().down('#segBtn_02').getValue());
    me.onView();
  },

  //  > 다음 달
  onNextMonth: function (btn) {
    var me = this;

    var store = me.getViewModel().getStore('storeFrmBP111_02_Win');
    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    if (modifiedRecords.length > 0) {
      Ext.Msg.alert('알림', '수정된 내역이 있습니다.');
      return;
    }

    var date = me.getView().down('#df_fieldDate').getValue();
    var chkToggle = me.getView().down('#segBtn_02').getValue();

    if (chkToggle == '0') {
      date.setDate(date.getDate() + 7);
    } else if (chkToggle == '1') {
      date.setMonth(date.getMonth() + 1);
    }

    me.getView().down('#df_fieldDate').setValue(date);

    me.onSetDate(date, me.getView().down('#segBtn_02').getValue());
    me.onView();
  },
});
