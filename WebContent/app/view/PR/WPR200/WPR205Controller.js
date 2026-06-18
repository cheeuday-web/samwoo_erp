Ext.define('iPlusERP.view.PR.WPR200.WPR205Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WPR205',

  rRecord: false,
  rRowKey: false,

  rOutRecord: false,

  init: function () {
    this.control({
      WPR205: {},
      'WPR205 #gridOutOrder': {
        cellclick: 'onCellClick',
      },
      'WPR205 button': {
        click: this.onBtn_Click,
      },
      'WPR205 textfield': {
        keyup: this.onKeyUp,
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

  onView: function () {
    var me = this;

    const grid = me.getView().down('#gridOutOrder');
    const store = me.getViewModel().getStore('gridStoreOutOrder');

    store.removeAll();

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        FROM_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        TO_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue()
          : '',
        MAT_FLAG: me.getView().down('#cbo_MaterialFlag').getValue()
          ? me.getView().down('#cbo_MaterialFlag').getValue().toString()
          : '',
        SEARCH_NAME: me.getView().down('#txtSearch1').getValue(),
        CUSTOMER_NAME: me.getView().down('#txtSearch2').getValue(),
        ORDER_NO: me.getView().down('#txtSearch4').getValue(),
        USR_ID: gUserId,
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

  onBtn_Move_WSA311: function (btn) {
    var me = this;

    if (!me.rSelectRecord) {
      Ext.Msg.alert('알림', '외주발주내역을 선택하세요.');
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');

    onCreateTap('WPR205', replaceLocale('외주발주등록'));
    tabPanel
      .getActiveTab()
      .getController()
      .onView2(me.rSelectRecord.get('M_ORDER_NO'));
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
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

  onKeyUp: function (field, event, options) {
    var me = this;

    switch (field.itemId) {
      case 'txtSearch1':
      case 'txtSearch2':
      case 'txtSearch3':
      case 'txtSearch4': {
        if (event.getKey() == event.ENTER) {
          var btn = me.getView().down('#btn_Search');
          this.onView_SearchField(btn);
        }
      }
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '발주일', menu);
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

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue() && field.getValue().length > 0) {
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
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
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
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue() && field.getValue().length > 0) {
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
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('선택사항'));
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

  onCellClick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'OUTORDER_NO') {
      var tabPanel = Ext.getCmp('ContentPanel');
      onCreateTapMove(
        'WPR204',
        replaceLocale('외주발주등록'),
        'C0286',
        'C0291'
      );
      tabPanel.getActiveTab().getController().onViewOne(record);
    }
  },
});
