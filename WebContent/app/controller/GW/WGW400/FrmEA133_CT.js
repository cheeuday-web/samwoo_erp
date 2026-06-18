Ext.define('iPlusERP.controller.WGW400.FrmEA133_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.FrmEA133',

  rClickField: false,

  init: function () {
    this.control({
      FrmEA133: {},
      'FrmEA133 button': {
        click: this.onBtn_Click,
      },
      'FrmEA133 textfield': {
        keydown: this.onKeyDown,
      },
      menu: {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
      },
      'menu datefield': {
        focusenter: this.onFocusEnter,
      },
      'menu textfield': {
        focusenter: this.onFocusEnter,
      },
    });
  },

  onKeyDown: function (textfield, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down('#btn_Search');
      this.onView_SearchField(btn);
    }
  },

  onView: function () {
    var me = this;

    var store = this.getViewModel().getStore('store_01');
    store.load({
      params: {
        EA_EXE_ID: me.getView().down('#tf_EA_EXE_ID').getValue(),
        TODATE1: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        FROMDATE1: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        TODATE2: Ext.util.Format.date(
          me.getView().down('#df_Search02_ToDate').getValue(),
          'Ymd'
        ),
        FROMDATE2: Ext.util.Format.date(
          me.getView().down('#df_Search02_FromDate').getValue(),
          'Ymd'
        ),
        EMPLOYEE_NO: '',
        EMP_NAME: me.getView().down('#tf_REG_MAN_NAME').getValue(),
        TITLE_NAME: me.getView().down('#tf_TITLE_NAME').getValue(),
        GBN_CODE: '',
        STATUS_GBN: me.getView().down('#cbo_STATUS_GBN1').getValue().toString(),
        OPTION: me.getView().down('#cbo_STATUS_GBN2').getValue(),
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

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

      win.getController().onSet_EA_EXE_ID3(record);
    } catch (e) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('서비스 준비중..')
      );
    }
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

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply':
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn); // 도착일 적용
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
      me.onSet_BtnText(btn, '기안일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '작성일', menu);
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

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
    } else {
      if (gubun == '01') {
        fromDate.setDate(fromDate.getDate());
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
        isThere ? replaceLocale('검색어 설정됨') : replaceLocale('검색어')
      );

    menu.hide();
    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (field.isFormField) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('검색어'));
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
        menus.push(button.menu);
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
    if (btn && !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    if (item && (item.xtype == 'textfield' || item.xtype == 'datefield')) {
      me.rClickField = item;
      me.rClickField.focus(true);
    }
  },

  onFocusEnter: function (field) {
    var me = this;

    var btn = field.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },
});
