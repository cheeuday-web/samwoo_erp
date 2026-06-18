Ext.define('iPlusERP.controller.SA.WSA310.WSA313Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA313',

  init: function () {
    this.control({
      WSA313: {
        boxready: this.onBoxReady,
      },
      'WSA313 menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WSA313 button': {
        click: this.onBtn_Click,
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    var now = me.getView().down('#df_fieldDate').getValue(); // 현재 (년, 월)
    me.onSetDate(now, me.getView().down('#segBtn_02').getValue()); // 주간

    me.onView();
  },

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

    me.onView_Cal(SDATE, EDATE, 'calStore', 'SA');
    me.onView_Cal(SDATE, EDATE, 'calStore2', 'MA');
    me.onView_Cal(SDATE, EDATE, 'calStore3', 'PR');
  },

  onView_Cal: function (SDATE, EDATE, storeId, type) {
    var me = this;

    const calStore = this.getViewModel().getStore(storeId);
    calStore.setEventStoreDefaults({
      type: 'calendar-events',
      autoSync: true,
      proxy: {
        type: 'ajax',
        url: Ext.manifest.api_url + `/com/SA/WSA310/jvWSA313_01_LIST`,
        extraParams: {
          FACTORY_CODE: gFactoryCode,
          SDATE: SDATE,
          EDATE: EDATE,
          PLANT_CODE: me.getView().down('#cboPlant').getValue()
            ? me.getView().down('#cboPlant').getValue().toString()
            : '',
          ORDER_GUBUN: me.getView().down('#cboOrderGbn2').getValue()
            ? me.getView().down('#cboOrderGbn2').getValue().toString()
            : '',
          TYPE: type,
        },
        reader: {
          type: 'json',
          rootProperty: 'data',
        },
      },
    });
    calStore.load();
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

    me.getView().down('#cal_01').setValue(Cal_en);
    me.getView().down('#cal_02').setValue(Cal_en);
    me.getView().down('#cal_03').setValue(Cal_en);
  },

  // 오늘
  onToday: function () {
    var me = this;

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

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 접수일 적용
        break;
      }
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn); // 반출일 적용
        break;
      }
      case 'btn_Apply3': {
        me.onBtn_Menu_Click(btn); // 반입일 적용
        break;
      }
      case 'btn_Apply4': {
        me.onBtn_Menu_Click(btn); // 반입일 적용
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
      case 'btn_Move_WSA311': {
        me.onBtn_Move_Order(btn); // 수주등록으로 이동
        break;
      }
      case 'btn_Move_WCS503': {
        me.onBtn_Move_WCS503(btn); // Repair 조치로 이동
        break;
      }
      case 'btn_OptionAllReset': {
        me.onReset_OptionAllField(btn); // 옵션 초기화
        break;
      }
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01' || btn.itemId == 'btn_SearchDate04') {
      me.onSet_BtnText(btn, '수주일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '납기일', menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      toDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      toDate.setMonth(toDate.getMonth() - 1);

      if (
        btn.itemId == 'btn_SearchDate02' ||
        btn.itemId == 'btn_SearchDate03'
      ) {
        toDate = null;
        fromDate = null;
      }
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
    } else {
      if (gubun == '01') {
        toDate.setDate(toDate.getDate());
      } else if (gubun == '02') {
        toDate.setDate(toDate.getDate() - 7);
      } else if (gubun == '03') {
        toDate.setMonth(toDate.getMonth() - 1);
      } else if (gubun == '04') {
        toDate.setFullYear(toDate.getFullYear() - 1);
      } else if (gubun == '05') {
        toDate = me
          .getView()
          .down('#' + btn.dfLink + '_ToDate')
          .getValue();
        fromDate = me
          .getView()
          .down('#' + btn.dfLink + '_FromDate')
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);

      toDate = me
        .getView()
        .down('#' + btn.dfLink + '_ToDate')
        .getValue();
      fromDate = me
        .getView()
        .down('#' + btn.dfLink + '_FromDate')
        .getValue();

      settingText =
        defaultText +
        ' ' +
        Ext.util.Format.date(toDate, 'Y/m/d') +
        '~' +
        Ext.util.Format.date(fromDate, 'Y/m/d');
    }

    btn.setText(settingText);

    if (btn.itemId == 'btn_SearchDate04') {
      if (me.rSelectRecord) {
        me.onView_TCS2();
      }
      return;
    }

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#SearchItem').getValue(),
      search2 = me.getView().down('#SearchItemName').getValue(),
      search3 = me.getView().down('#SearchItemSpec').getValue(),
      search4 = me.getView().down('#serchDept').getValue(),
      search5 = me.getView().down('#serchCustOrderNo').getValue(),
      search6 = me.getView().down('#serchOrderNo').getValue(),
      search7 = me.getView().down('#serchProdDept').getValue();

    if (
      search1 ||
      search2 ||
      search3 ||
      search4 ||
      search5 ||
      search6 ||
      search7
    ) {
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

    me.getView().down('#SearchItem').setValue('');
    me.getView().down('#SearchItemName').setValue('');
    me.getView().down('#SearchItemSpec').setValue('');
    me.getView().down('#serchDept').setValue('');
    me.getView().down('#serchCustOrderNo').setValue('');
    me.getView().down('#serchOrderNo').setValue('');
    me.getView().down('#serchProdDept').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (field.isFormField) {
        if (field.getValue()) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('선택사항 설정됨') : replaceLocale('선택사항')
      );

    menu.hide();
    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (field.isFormField) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('선택사항'));
  },

  onReset_OptionAllField: function (btn) {
    var me = this;

    const toolbar = btn.up('toolbar');
    const menus = [];

    toolbar.query('button').forEach(function (button) {
      if (button.menu) {
        // 1. 날짜 메뉴라면 gubun을 '00'으로 세팅하고 onSet_BtnText 호출
        if (button.dfLink) {
          me.onSet_BtnText(
            button,
            replaceLocale(button.text.split(' ')[0]),
            button.menu.items.items[0],
            true
          );
        } else {
          menus.push(button.menu);
        }
      }
    });

    menus.forEach(function (menu) {
      menu.items.each(function (item) {
        if (item.isFormField) {
          item.setValue(item.originalValue);
        }
      });
    });

    toolbar.query('button').forEach(function (button) {
      if (button.ytype) {
        button.setText(replaceLocale(button.text.replace('설정됨', '')));
      }
    });
  },

  onView_OptionField2: function (btn) {
    var me = this;

    me.rDeptRecords = '';

    var tree = me.getView().down('treepanel');
    var records = tree.getView().getChecked();

    var isThere = false;
    names = [];
    Ext.Array.each(records, function (rec) {
      names.push(rec.get('id'));
      isThere = true;
    });

    if (isThere) {
      btn.up('button').setText('영업부서 설정됨');
      me.rDeptRecords = names.join(',');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_OptionField2: function (btn) {
    var me = this;

    btn.up('button').setText('영업부서');

    var tree = me.getView().down('treepanel');
    var records = tree.getView().getChecked();

    Ext.Array.each(records, function (rec) {
      rec.set('checked', false);
    });

    me.rDeptRecords = '';
  },

  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn || !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn || !btn.ytype) {
      return;
    }

    if (item) {
      me.rClickField = item;
    }
  },

  onMenu_MouseOver: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn || !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },
});
