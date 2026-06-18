Ext.define('iPlusERP.controller.SA.WSA310.WSA314Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA314',

  init: function () {
    this.control({
      WSA314: {
        boxready: this.onBoxReady,
      },
      'WSA314 menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WSA314 button': {
        click: this.onBtn_Click,
      },
      'WSA314 tabpanel': {
        tabchange: this.onTabChange,
      },
    });
  },

  onTabChange: function (tabPanel, newCard) {
    var me = this;
    const weekField = me.getView().down('#WEEK_DELAY');
    const monthField = me.getView().down('#MONTH_DELAY');

    // 현재 탭의 grid 및 store 참조
    const grid = newCard.down('gridpanel');
    const store = grid ? grid.getStore() : null;

    if (store && store.getCount() > 0) {
      // 첫 번째 레코드의 데이터 가져오기
      const firstRecord = store.getAt(0);
      const monthDelay = firstRecord.get('MONTH_DELAY') || 0;
      monthField.setValue(monthDelay);
    } else {
      // 데이터가 없을 경우 0으로 초기화
      monthField.setValue(0);
    }

    // 필요 시 주간 지연율도 같은 방식으로 세팅 가능
    if (store && store.getCount() > 0) {
      const firstRecord = store.getAt(0);
      const weekDelay = firstRecord.get('WEEK_DELAY') || 0;
      weekField.setValue(weekDelay);
    } else {
      weekField.setValue(0);
    }
  },

  onBoxReady: function () {
    var me = this;
    var now = me.getView().down('#df_fieldDate').getValue(); // 현재 (년, 월)
    me.onSetDate(now, me.getView().down('#segBtn_02').getValue()); // 주간
  },

  onView: function () {
    var me = this;
    var now = me.getView().down('#df_fieldDate').getValue();
    var now_date = me.getView().down('#df_FromTo').getValue();
    var SEARCH_MONTH = Ext.util.Format.date(
      new Date(now.getFullYear(), now.getMonth(), 1),
      'Ym'
    );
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

    me.onView_Grid(SDATE, EDATE, SEARCH_MONTH, 'store01', 'SA', 'tabpanel_01');
    me.onView_Grid(SDATE, EDATE, SEARCH_MONTH, 'store02', 'MA', 'tabpanel_02');
    me.onView_Grid(SDATE, EDATE, SEARCH_MONTH, 'store03', 'PR', 'tabpanel_03');
  },

  onView_Grid: function (SDATE, EDATE, SEARCH_MONTH, storeId, type, tabId) {
    var me = this;

    var plant_code = me.getView().down('#cboPlant').getValue()
      ? me.getView().down('#cboPlant').getValue().toString()
      : '';

    var order_gbn = me.getView().down('#cboOrderGbn').getValue()
      ? me.getView().down('#cboOrderGbn').getValue().toString()
      : '';

    const store = this.getViewModel().getStore(storeId);
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode, //회사명
        SDATE: SDATE,
        EDATE: EDATE,
        SEARCH_MONTH: SEARCH_MONTH,
        PLANT_CODE: plant_code,
        ORDER_GUBUN: order_gbn,
        TYPE: type,
      },
      callback: function (records, op, success) {
        const tabPanel = me.getView().down('tabpanel');
        const targetTab = tabPanel.down('#' + tabId);

        if (!success || !records || records.length === 0) {
          if (targetTab) {
            me.getView().down('#WEEK_DELAY').setValue(0);
            me.getView().down('#MONTH_DELAY').setValue(0);
          }
          return;
        }

        const first = records[0].data;
        const weekDelay = first.WEEK_DELAY || 0;
        const monthDelay = first.MONTH_DELAY || 0;

        // ✅ 해당 탭 객체에 저장
        targetTab.weekDelay = weekDelay;
        targetTab.monthDelay = monthDelay;

        // ✅ 활성 탭이면 공통 필드 바로 반영
        const activeTab = tabPanel.getActiveTab();
        if (activeTab && activeTab.getItemId() === tabId) {
          me.getView().down('#WEEK_DELAY').setValue(weekDelay);
          me.getView().down('#MONTH_DELAY').setValue(monthDelay);
        }
      },
    });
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

    // me.getView().down('#grid_01').setValue(Cal_en);
    // me.getView().down('#grid_02').setValue(Cal_en);
    // me.getView().down('#grid_03').setValue(Cal_en);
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
