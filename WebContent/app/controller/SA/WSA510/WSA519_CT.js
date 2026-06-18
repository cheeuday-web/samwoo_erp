/***************************************************************************
 * 프로그램명 : 영업관리>매출관리> 품목별 매출원장
 * 파  일  명 : WSA514_CT.js
 * 작  성  자 : 오정연
 * 작  성  일 : 2025.04.07
 * 수정이력
 *    1. 2025.04.07
 *       - 수정자   : 오정연
 *       - 수정내역 :
 * 설      명 : 품목별 매출원장 조회 및 변경하는 controller
 ***************************************************************************/

/*=========================================================================
 * 주요 이벤트
 *-------------------------------------------------------------------------
 *
 *
 *
 *=========================================================================*/

Ext.define('iPlusERP.controller.SA.WSA510.WSA519_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WSA519_CT',

  rSelect: 0,

  init: function () {
    this.control({
      'WSA519_VW textfield': {
        change: this.onChange,
      },
      'WSA519_VW button': {
        click: this.onBtn_Click,
      },
      WSA519_VW: {
        boxready: 'onBoxReady',
      },
    });
  },

  onBoxReady: function () {
    var me = this;
    me.getView().down('#combo_01').setValue(gFactoryCode);
  },

  onSet_BtnText: function (btn, defaultText, menu, skipSearch) {
    var me = this;

    var settingDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      if (
        btn.itemId == 'df_Search01_FromDate' ||
        btn.itemId == 'df_Search01_ToDate'
      ) {
        fromDate = null;
        toDate = null;
      }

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

    // 옵션 초기화 중이면 조회 안 함
    if (skipSearch === true) {
      return;
    }

    me.onView();
  },

  onOpenWindow: function (field) {
    var me = this;
    switch (field.itemId) {
      case 'tfCustName': {
        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.common.window.AddCustomer');
          win.getController().pCtrl = me;
          win.getController().pLocation = field; // field(=textfield전체) 위치를 win창에 보내기
          win.getController().pParam1 = '';
          win.getController().pParam2 = '';
          win.getController().onView();
        }
        win.show();
      }
    }
  },
  onChange: function (field, value) {
    var me = this;

    switch (field.itemId) {
      case 'tfCustName': {
        if (value.length > 0) {
          field.getTrigger('search').hide();
          //					field.getTrigger('clear').show();
        } else {
          field.getTrigger('search').show();
          //					field.getTrigger('clear').hide();

          me.onRemove_FieldValue(field);
        }
        break;
      }
    }
  },
  onSetSingleCustomer: function (location, record) {
    var me = this;

    if (location.xtype == 'textfield') {
      if (location.itemId == 'tfCustName') {
        me.getView()
          .down('#tfCustCode')
          .setValue(record.get('CUSTOMER_CODE').trim());
        me.getView()
          .down('#tfCustName')
          .setValue(record.get('CUSTOMER_NAME').trim());
      }
    }
  },

  onRemove_FieldValue: function (field) {
    var me = this;

    if (field.itemId == 'tfCustName') {
      me.getView().down('#tfCustCode').setValue('');
      me.getView().down('#tfCustName').setValue('');
    }
    field.setValue('');
  },
  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '조회일', menu);
    }
  },
  onPrint: function () {
    var me = this;

    var url = Ext.manifest.reportUrl + '/SA/WSA510/WSA519_REPORT.jsp';
    var FROM_DATE = Ext.Date.format(
      me.getView().down('#df_Search01_FromDate').getValue(),
      'Ymd'
    );
    var TO_DATE = Ext.Date.format(
      me.getView().down('#df_Search01_ToDate').getValue(),
      'Ymd'
    );
    var CUSTOMER_CODE = me.getView().down('#tfCustCode').getValue(); //거래처
    var PLANT_CODE = me.getView().down('#combo_01').getValue(); //사업장

    var form = document.getElementById('printForm_WSA519_01');
    form.FROM_DATE.value = FROM_DATE;
    form.TO_DATE.value = TO_DATE;
    form.CUSTOMER_CODE.value = CUSTOMER_CODE;
    form.PLANT_CODE.value = PLANT_CODE;
    form.action = url;
    form.target = 'printForm_WSA519_01';
    form.method = 'post';
    form.submit();
  },
  onView: function () {
    var me = this;
    var grid = me.getView().down('#grid_01');
    var store = me.getViewModel().getStore('store_01');

    var custCode = me.getView().down('#tfCustCode').getValue();

    if (!custCode) {
      Ext.Msg.alert('알림', '거래처를 선택해주세요.');
      return;
    }

    store.load({
      params: {
        FROM_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        TO_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        CUSTOMER_CODE: custCode,
        PLANT_CODE: me.getView().down('#combo_01').getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },

  zeroToBlankRenderer: function (value) {
    if (value === 0 || value === '0') {
      return '';
    }
    return Ext.util.Format.number(value, '0,000');
  },

  onKeyDown: function (field, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      switch (field.itemId) {
        case 'tf_SalesMan': {
          var win;
          if (!win) {
            win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
            win.getController().onSetView(me, field, '');
            win.lookup('tf_02').setValue(field.getValue());
            win.getController().onView();
          }
          win.show();
          break;
        }
        case 'tf_Search': {
          window.localStorage.setItem('WSA514_VW', field.getValue());
          me.onView();
          break;
        }
        case 'cboPlant': {
          window.localStorage.setItem('WSA514_VW', field.getValue());
          me.onView();
          break;
        }
      }
    }
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_OptionApply': {
        me.onView_OptionField(btn); // 선택사항 적용
        break;
      }
      case 'btn_OptionReset': {
        me.onReset_OptionField(btn); // 선택사항 초기화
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
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 조회일 적용
        break;
      }
      case 'btn_OptionAllReset': {
        me.onReset_OptionAllField(btn); // 옵션 초기화
        break;
      }
    }
  },

  // 옵션 초기화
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
              true,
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

    me.onView();
  },

  onView_SearchField: function (btn) {
    //검색어로 조회
    var me = this;

    var search1 = me.getView().down('#tfCustName').getValue();

    if (search1) {
      btn.up('button').setText('검색어 설정됨');
    } else {
      btn.up('button').setText('검색어');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },
  onReset_SearchField: function (btn) {
    //검색어 초기화
    var me = this;

    btn.up('button').setText('검색어');

    me.getView().down('#tfCustName').setValue('');
  },
  onReset_OptionField: function (btn) {
    //선택사항 초기화
    var me = this;

    btn.up('button').setText('선택사항');
    me.getView().down('#combo_01').setValue(gPlantCode);
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#combo_01').getValue();

    if (opt1) {
      btn.up('button').setText('선택사항 설정됨');
    } else {
      btn.up('button').setText('선택사항');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },
});
