Ext.define('iPlusERP.view.common.window.AddConnEAController', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.AddConnEA',

  pCtrl: false, // 호출한 부모 컨트롤
  pLocation: false, // 호출한 부모에서 세틸할곳 메인
  pLocationSub: false, // 호출한 부모에서 세팅할곳 서브

  init: function () {
    this.control({
      AddConnEA: {},
      'AddConnEA #gridMain': {
        cellclick: 'onCellClickConnEA',
      },
      'AddConnEA menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
      },
      'AddConnEA menu textfield': {
        focusenter: this.onFocusEnter,
      },
      'AddConnEA button': {
        click: this.onBtn_Click,
      },
      'AddConnEA textfield': {
        keyup: this.onKeyDown,
      },
      'AddConnEA combo': {
        change: this.onChange,
      },
    });
  },

  onView: function () {
    var me = this;

    var rgValue = me.getView().down('#cbo_OWNER_FLAG').getValue();
    let url = Ext.manifest.api_url + '/com/GroupWare/W0001/jvFrmEA125_01_LIST';
    if (rgValue == '1') {
      // 기안자
      url = Ext.manifest.api_url + '/com/GroupWare/W0001/jvFrmEA125_01_LIST';
    } else if (rgValue == '2') {
      // 결재자
      url = Ext.manifest.api_url + '/com/GroupWare/W0001/jvFrmEA125_01_LIST2';
    }

    var grid = me.getView().down('#gridMain');
    var store = me.getViewModel().getStore('gridStoreMain');
    store.load({
      url: url,
      params: {
        USER_ID: gUserId,
        EA_EXE_ID: me.getView().down('#tf_EA_EXE_ID').getValue(), // 관리번호
        FROMDATE1: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd',
        ),
        TODATE1: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd',
        ),
        REG_NAME: me.getView().down('#tf_REG_MAN_NAME').getValue(), //기안자
        CUSTOMER_NAME: me.getView().down('#tf_CUSTOMER_NAME').getValue(), //거래처
        MATERIAL_CODE: me.getView().down('#tf_MATERIAL_CODE').getValue(), //품목코드
        MATERIAL_NAME: me.getView().down('#tf_MATERIAL_NAME').getValue(), //품목명
        EA_TITLE: me.getView().down('#tf_TITLE_NAME').getValue(), //제목
        EABUS_NO: me.getView().down('#tf_EABUS_NO').getValue().toString(), //결재서식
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
            true,
          );
          if (findRecord) {
            grid.setSelection(findRecord);
            grid.getView().focusRow(findRecord, true);
          }
        }
      },
    });
  },

  onCellClickConnEA: function (
    view,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts,
  ) {
    var me = this;

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'EA_EXE_ID') {
      Ext.MessageBox.show({
        title: replaceLocale(TITLE_INFO),
        msg: replaceLocale('해당 문서를 등록할까요?'),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        fn: function (btn) {
          if (btn == 'yes') {
            me.pCtrl.onSetSingConnEA(record);
            me.getView().close();
          }
        },
      });
    }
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
        replaceLocale('서비스 준비중..'),
      );
    }
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 기안일 적용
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
        field.xtype == 'combobox' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue()) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('검색어 설정됨') : replaceLocale('검색어'),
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
        field.xtype == 'combobox' ||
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
        field.xtype == 'combobox' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue()) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('선택사항 설정됨') : replaceLocale('선택사항'),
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
        field.xtype == 'combobox' ||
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
    if (!btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (!btn.ytype) {
      return;
    }

    if (item && (item.xtype == 'textfield' || item.xtype == 'datefield')) {
      me.rClickField = item;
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

  onKeyDown: function (textfield, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down('#btn_Search');
      this.onView_SearchField(btn);
    }
  },

  // 선택사항 콤보박스 관련
  onChange: function (field, value) {
    var me = this;

    if (value == '1') {
      me.getView().down('#tf_REG_MAN_NAME').setValue(gBaseName);
      me.getView().down('#tf_REG_MAN_NAME2').setValue('');
    } else if (value == '2') {
      me.getView().down('#tf_REG_MAN_NAME').setValue('');
      me.getView().down('#tf_REG_MAN_NAME2').setValue(gBaseName);
    }
  },

  onClose: function () {
    var me = this;

    me.getView().close();
  },
});
