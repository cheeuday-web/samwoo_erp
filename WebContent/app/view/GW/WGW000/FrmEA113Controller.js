Ext.define('iPlusERP.controller.GW.W0000.FrmEA113Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.FrmEA113',

  rSelectRecord: false,

  init: function () {
    this.control({
      FrmEA113: {
        boxready: 'onBoxReady',
      },
      'FrmEA113 #gridFrmEA113_01': {
        cellclick: 'onCellClick_EA_EXE_ID',
      },
      'FrmEA113 menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
      },
      'FrmEA113 menu textfield': {
        focusenter: this.onFocusEnter,
      },
      'FrmEA113 button': {
        click: this.onBtn_Click,
      },
      'FrmEA113 textfield': {
        keydown: this.onKeyDown,
        change: this.onChange,
      },
    });
  },

  onBoxReady: function () {
    var me = this;
  },

  onView: function () {
    var me = this;

    var url = '';

    var rgValue = me.getView().down('#cbo_OWNER_FLAG').getValue();

    if (rgValue == '1') {
      // 선택사항 > 기안자 조건
      url = Ext.manifest.api_url + '/com/GroupWare/W0081/jvFrmEA113_01_LIST';
    } else if (rgValue == '2') {
      // 선택사항 > 결재자 조건
      url = Ext.manifest.api_url + '/com/GroupWare/W0081/jvFrmEA113_02_LIST';
    } else if (rgValue == '3') {
      // 선택사항 > 모두보기 조건
      url = Ext.manifest.api_url + '/com/GroupWare/W0081/jvFrmEA113_03_LIST';
    }

    var grid = me.getView().down('#gridFrmEA113_01');
    var store = me.getViewModel().getStore('storeFrmEA113_01');
    store.load({
      url: url,
      params: {
        EMPLOYEE_NO: gUserId,
        EA_EXE_ID: me.getView().down('#tf_EA_EXE_ID').getValue(),
        DATE1: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        DATE2: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        REGMANNAME: me.getView().down('#tf_REG_MAN_NAME').getValue(),
        DATE3: me.getView().down('#df_Search02_FromDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_FromDate').getValue(),
              'Ymd'
            )
          : '',
        DATE4: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_ToDate').getValue(),
              'Ymd'
            )
          : '',
        CUSTOMER_NAME: me.getView().down('#tf_CUSTOMER_NAME').getValue(),
        MATERIAL_CODE: me.getView().down('#tf_MATERIAL_CODE').getValue(),
        MATERIAL_NAME: me.getView().down('#tf_MATERIAL_NAME').getValue(),
        EA_TITLE: me.getView().down('#tf_TITLE_NAME').getValue(),
        GBN_CODE1: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        GBN_CODE2: me.getView().down('#cboWorkGbn').getValue()
          ? me.getView().down('#cboWorkGbn').getValue().toString()
          : '',
      },

      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            me.rSelectRecord = false;
          }
          const findRecord = store.findRecord(
            'EA_EXE_ID',
            me.rSelectRecord ? me.rSelectRecord.get('EA_EXE_ID') : '',
            0,
            false,
            false,
            true
          );
          if (findRecord) {
            grid.setSelection(findRecord);
            grid.getView().focusRow(findRecord, true);
          }

          me.onViewFrmEA113_02();
        }
      },
    });
  },

  // 팝업창 조회
  onViewApp: function (view, rowIndex, colIndex, item, e, record, row) {
    var me = this;

    me.rSelectRecord = record;

    view.setSelection(record);

    let win;
    try {
      if (me.rSelectRecord.get('EABUS_NO') == '001') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA101Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '008') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA108Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '004') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA104Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '031') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA131Window');
      } else if (me.rSelectRecord.get('EABUS_NO') == '005') {
        win = Ext.create('iPlusERP.view.GW.WGW000.FrmEA105Window');
      }

      win.on('close', function () {
        me.onView();
      });

      win.show();

      win.getController().onSet_EA_EXE_ID2(record);
    } catch (e) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('서비스 준비중..')
      );
    }
  },

  // 고유번호 클릭
  onCellClick_EA_EXE_ID: function (
    view,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts
  ) {
    var me = this;

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

    if (dataIndex == 'EA_EXE_ID') {
      me.rSelectRecord = record;
      me.onViewFrmEA113_02();
    }
  },

  // 결재이력 조회
  onViewFrmEA113_02: function () {
    var me = this;

    var grid = me.getView().down('#gridFrmEA113_02');
    var store = me.getViewModel().getStore('storeFrmEA113_02');

    store.load({
      params: {
        EA_EXE_ID: me.rSelectRecord ? me.rSelectRecord.get('EA_EXE_ID') : '', //관리번호
        EABUS_NO: me.rSelectRecord ? me.rSelectRecord.get('EABUS_NO') : '', // 결재서식
        EMPLOYEE_NO: me.rSelectRecord
          ? me.rSelectRecord.get('EMPLOYEE_NO')
          : '',
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
        }
      },
    });
  },

  rendererAnswerTime: function (value, meta, rec) {
    var BASE_NAME = rec.get('BASE_NAME').trim();
    var ANSWER_TIME = rec.get('ANSWER_TIME');
    var OPEN_TIME = rec.get('OPEN_TIME');
    var EMPLOYEE_NO = rec.get('EMPLOYEE_NO');
    var ME_VIEW_FLAG = rec.get('ME_VIEW_FLAG');
    var NAME_LABEL = '';
    var TOP_VIEW_REGMAN = '';

    if (rec.get('TOP_VIEW_FLAG')) {
      TOP_VIEW_REGMAN =
        '&nbsp;<i class="fas fa-thumbtack" style="color: #0e4e9c;"></i><span style="font-size:11px;color:#999;"> ' +
        rec.get('TOP_VIEW_REGMAN_NAME').trim() +
        '님이 고정함</span>';
    }

    if (
      rec.get('LEVEL_NAME').trim() == '회장' ||
      rec.get('LEVEL_NAME').trim() == '대표이사' ||
      rec.get('LEVEL_NAME').trim() == 'CEO'
    ) {
      NAME_LABEL =
        ' <div style="padding:0 8px;border:1px solid #FF006C;border-radius:17px;text-align:center;display:inline-block;color:#FF006C;font-weight:700;font-size:11px;">' +
        rec.get('LEVEL_NAME').trim() +
        '</div>';
    } else {
      if (rec.get('OWNER_FLAG') && rec.get('OWNER_FLAG') == '1') {
        NAME_LABEL =
          ' <div style="padding:0 8px;border:1px solid red;border-radius:17px;text-align:center;display:inline-block;color:red;font-weight:700;font-size:11px;">기안자</div>';
      }
    }

    if (rec.get('MAIN_VIEW_FLAG') == '1') {
      BASE_NAME =
        '<i class="far fa-check-square fa-lg"></i> <span style="font-weight:700;font-size:12px;">' +
        BASE_NAME +
        '</span>';
    } else {
      BASE_NAME =
        '<span style="font-weight:700;font-size:12px;">' +
        BASE_NAME +
        '</span>';
    }
    BASE_NAME = BASE_NAME + NAME_LABEL + TOP_VIEW_REGMAN;

    if (
      rec.get('ANSWER_GBN_NAME').trim() == '삭제' ||
      rec.get('ANSWER_GBN_NAME').trim() == '자동결재'
    ) {
      value =
        '<i class="fas fa-info-circle fa-lg" style="color:#C0C0C0;"></i> <span style="color:#C0C0C0;">' +
        value +
        '</span>';
    }

    if (ANSWER_TIME.trim() != '' && EMPLOYEE_NO.trim() != gUserId) {
      // 개선된 시간 포맷팅 함수 사용
      var formattedTime = formatRelativeTime(ANSWER_TIME);

      if (ME_VIEW_FLAG == 0) {
        value =
          BASE_NAME +
          '<div style="margin-top:3px;">' +
          value +
          ' <img src=resources/images/new2.png></div><div style="margin-top:3px;color:#999;font-size:12px;">' +
          formattedTime +
          '</div>';
      } else {
        value =
          BASE_NAME +
          '<div style="margin-top:3px;">' +
          value +
          '</div><div style="margin-top:3px;color:#999;font-size:12px;">' +
          formattedTime +
          '</div>';
      }
    } else {
      if (ANSWER_TIME != '') {
        var formattedTime = formatRelativeTime(ANSWER_TIME);
        value =
          BASE_NAME +
          '<div style="margin-top:3px;">' +
          value +
          '</div><div style="margin-top:3px;color:#999;font-size:12px;">' +
          formattedTime +
          '</div>';
      } else {
        var formattedTime = formatRelativeTime(OPEN_TIME);
        value =
          BASE_NAME +
          '<div style="margin-top:3px;">' +
          value +
          '</div><div style="margin-top:3px;color:#999;font-size:12px;">' +
          formattedTime +
          '</div>';
      }
    }
    return value;
  },

  // 결재이력 > 결재구분 관련
  onRendererAnswerGbn: function (value, meta, rec) {
    meta.tdStyle = 'font-weight:bold;';
    if (
      value == '작성' ||
      value == '수정' ||
      value == '추가' ||
      value == '조치통보'
    ) {
      value =
        '<div style="padding:2px;border:1px solid #000;text-align:center;display:inline-block;color:#000;">' +
        value +
        '</div>';
    } else if (value == '삭제') {
      value =
        '<div style="padding:2px;border:1px solid #C0C0C0;text-align:center;display:inline-block;color:#C0C0C0;">' +
        value +
        '</div>';
    } else if (value == '') {
      if (rec.get('ANSWER_TIME').trim() == '') {
        value =
          '<div style="padding:2px;border:1px solid #C0C0C0;text-align:center;display:inline-block;color:#C0C0C0;">읽음</div>';
      }
    } else {
      if (rec.get('APP_FLAG') == '1' || value == '승인') {
        value =
          '<div style="padding:2px;border:1px solid blue;text-align:center;display:inline-block;color:blue;">' +
          value +
          '</div>';
      } else if (rec.get('APP_FLAG') == '2' || value == '확인') {
        value =
          '<div style="padding:2px;border:1px solid green;text-align:center;display:inline-block;color:green;">' +
          value +
          '</div>';
      } else if (rec.get('APP_FLAG') == '3' || value == '반송') {
        value =
          '<div style="padding:2px;border:1px solid red;text-align:center;display:inline-block;color:red;">' +
          value +
          '</div>';
      } else if (rec.get('APP_FLAG') == '4') {
        value =
          '<div style="padding:2px;border:1px solid deepskyblue;text-align:center;display:inline-block;color:deepskyblue;">' +
          value +
          '</div>';
      }
    }
    return value;
  },

  // 결재상태 관련
  onRendererGbnName: function (value, meta, rec) {
    if (rec.get('STATUS_GBN') == '0') {
      meta.tdStyle = 'background-color:#C0C0C0;color:#fff;';
    } else if (rec.get('STATUS_GBN') == '1') {
      meta.tdStyle = 'background-color:#196EDF;color:#fff;';
    } else if (rec.get('STATUS_GBN') == '2') {
      meta.tdStyle = 'background-color:blue;color:#fff;';
    } else if (rec.get('STATUS_GBN') == '3') {
      meta.tdStyle = 'background-color:red;color:#fff;';
    }
    return value;
  },

  onRenderer_EA_TITLE: function (value, meta, record, rowIndex) {
    var me = this;

    if (record.get('NOT_VIEW_ANSWER_CNT') > 0) {
      value =
        value +
        ' <i class="far fa-comment-dots fa-flip-horizontal"></i> (' +
        record.get('NOT_VIEW_ANSWER_CNT') +
        ')';
    }

    if (record.get('APP_FLAG') == '9') {
      value =
        '<i class="far fa-file-alt fa-lg" style="color: #0e97cd;"></i> ' +
        value;
    } else {
      if (
        record.get('MULDEC_FLAG').trim() == '2' ||
        record.get('MULDEC_FLAG').trim() == '3'
      ) {
        value =
          '<i class="far fa-file-alt fa-lg" style="color: #3ec729;"></i> ' +
          value;
      } else {
        value = '<i class="far fa-file-alt fa-lg"></i> ' + value;
      }
    }

    return value;
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply':
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn); // 작성일,기안일 적용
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
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '작성일', menu);
    }
    if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '기안일', menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      if (btn.itemId == 'btn_SearchDate02') {
        toDate = null;
        fromDate = null;
      }

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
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
        fromDate = me
          .getView()
          .down('#' + btn.dfLink + '_FromDate')
          .getValue();
        toDate = me
          .getView()
          .down('#' + btn.dfLink + '_ToDate')
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);

      fromDate = me
        .getView()
        .down('#' + btn.dfLink + '_FromDate')
        .getValue();
      toDate = me
        .getView()
        .down('#' + btn.dfLink + '_ToDate')
        .getValue();

      settingText =
        defaultText +
        ' ' +
        Ext.util.Format.date(fromDate, 'Y/m/d') +
        '~' +
        Ext.util.Format.date(toDate, 'Y/m/d');
    }

    btn.setText(settingText);

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search2 = me.getView().down('#tf_EA_EXE_ID').getValue(), // 관리번호
      search3 = me.getView().down('#tf_REG_MAN_NAME').getValue(), // 기안자
      search4 = me.getView().down('#tf_TITLE_NAME').getValue(), // 제목
      search5 = me.getView().down('#tf_CUSTOMER_NAME').getValue(), // 거래처
      search6 = me.getView().down('#tf_MATERIAL_CODE').getValue(), // 품목코드
      search7 = me.getView().down('#tf_MATERIAL_NAME').getValue(); // 품목명

    if (search2 || search3 || search4 || search5 || search6 || search7) {
      btn.up('button').setText('검색어 설정됨');
    } else {
      btn.up('button').setText('검색어');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();
    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    btn.up('button').setText('검색어');

    var ownerFlag = me.getView().down('#cbo_OWNER_FLAG').getValue();

    if (ownerFlag == '1') {
      me.getView().down('#tf_REG_MAN_NAME').setValue(gBaseName);
      me.getView().down('#tf_REG_MAN_NAME').setReadOnly(true);
    } else if (ownerFlag == '2') {
      me.getView().down('#tf_REG_MAN_NAME').setValue('');
      me.getView().down('#tf_REG_MAN_NAME').setReadOnly(false);
    }

    me.getView().down('#tf_EA_EXE_ID').setValue('');
    me.getView().down('#tf_TITLE_NAME').setValue('');
    me.getView().down('#tf_CUSTOMER_NAME').setValue('');
    me.getView().down('#tf_MATERIAL_CODE').setValue('');
    me.getView().down('#tf_MATERIAL_NAME').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cbo_OWNER_FLAG').getValue();

    if (opt1) {
      btn.up('button').setText('선택사항 설정됨');
    } else {
      btn.up('button').setText('선택사항');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    btn.up('button').setText('선택사항');

    me.getView().down('#cbo_OWNER_FLAG').setValue('2');
    me.getView().down('#tf_GBN').setValue(null);
  },

  onMenu_Show: function (menu, item) {
    var me = this;
    var btn = menu.up('button');
    if (btn && !btn.ytype) return;
    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;
    var btn = menu.up('button');
    if (btn && !btn.ytype) return;

    if (
      item &&
      item.isXType &&
      (item.isXType('textfield') || item.isXType('datefield'))
    ) {
      me.rClickField = item;
      me.rClickField.focus(true);
    }
  },

  onMenu_Hide: function (menu) {
    var me = this;
    me.rClickField = null;
  },

  onFocusEnter: function (field) {
    var me = this;
    var btn = field.up('button');
    if (btn && !btn.ytype) return;

    // 이미 포커스된 경우 중복 호출 방지
    if (me.rClickField && me.rClickField !== field) {
      me.rClickField.focus();
      return;
    }
  },

  onKeyDown: function (textfield, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down('#btn_Search');
      this.onView_SearchField(btn);
    }
  },

  onChange: function (field, nValue, oValue) {
    var me = this;

    switch (field.itemId) {
      case 'cbfield_01': {
        if (nValue) {
          me.getView().lookup('tfield_05').setDisabled(false);
          me.getView().lookup('tfield_06').setDisabled(false);
        } else {
          me.getView().lookup('tfield_05').setDisabled(true);
          me.getView().lookup('tfield_06').setDisabled(true);
        }
        break;
      }
      case 'cbo_OWNER_FLAG': {
        if (nValue == '1') {
          me.getView().down('#tf_REG_MAN_NAME').setValue(gBaseName);
          me.getView().down('#tf_REG_MAN_NAME').setReadOnly(true);
        } else if (nValue == '2') {
          me.getView().down('#tf_REG_MAN_NAME').setValue('');
          me.getView().down('#tf_REG_MAN_NAME').setReadOnly(false);
        } else {
          me.getView().down('#tf_REG_MAN_NAME').setValue('');
          me.getView().down('#tf_REG_MAN_NAME').setReadOnly(false);
        }
        break;
      }
    }
  },
});
