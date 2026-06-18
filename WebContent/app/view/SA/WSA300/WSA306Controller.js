/***************************************************************************
 * 프로그램명 : 영업관리 > 견적관리 > 견적현황
 * 파  일  명 : WSA306Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.10.17
 * 테  이  블 : TSA301 
 * 참조 테이블: TSA302, TIN114
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 견적현황 Controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA300.WSA306Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA306',

  rSelectRecord: false,

  init: function () {
    this.control({
      WSA306: {
        boxready: 'onBoxReady',
      },
      'WSA306 #gridEstimateItem': {
        select: this.onSelect,
        //cellclick: 'onCellClick_CNT'
      },
      'WSA306 menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WSA306 textfield': {
        specialkey: this.onKeyPress,
      },
      'WSA306 #tf_Search': {
        change: this.onChange,
      },
      'WSA306 button': {
        click: this.onBtn_Click,
      },
      'WSA306 #btn_Move_WSA305': {
        click: this.onBtn_Move_WSA305,
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    me.getView().down('#searchSaleCharge').setValue(gBaseName);
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down('#btn_Search');
      this.onView_SearchField(btn);
    }
  },

  onChange: function (field, value) {
    var me = this;

    field.getTrigger('clear')[value && value.length > 0 ? 'show' : 'hide']();
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelectRecord = record;
  },

  // 조회
  onView: function () {
    var me = this;
    const grid = me.getView().down('#gridEstimateItem'); // 견적현황
    const store = me.getViewModel().getStore('storeEstimateItem');

    store.load({
      params: {
        ESTIMATE_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        ESTIMATE_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        EST_APP_DATE_FROM: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_ToDate').getValue(),
              'Ymd'
            )
          : '', // 등록일
        EST_APP_DATE_TO: me.getView().down('#df_Search02_FromDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_FromDate').getValue(),
              'Ymd'
            )
          : '', // 등록일
        CUSTOMER_NAME: me.getView().down('#searchCustomer').getValue(),
        ITEM_CODE: me.getView().down('#searchItemCode').getValue(),
        ITEM_NAME: me.getView().down('#serchMaterialName').getValue(),
        ITEM_SPEC: me.getView().down('#serchMaterialSpec').getValue(),
        SALE_CHARGE: me.getView().down('#searchSaleCharge').getValue(),
        FOR_FLAG: me.getView().down('#cboForFlag').getValue()
          ? me.getView().down('#cboForFlag').getValue()
          : '999',
        ENG_VERSION: me.getView().down('#cboEngVersion').getValue()
          ? me.getView().down('#cboEngVersion').getValue()
          : '999',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          // 강제로 레이아웃 재조정
          grid.lockedGrid.getView().refresh();
          grid.normalGrid.getView().refresh();
        }
      },
    });
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 견적작성일 적용
        break;
      }
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn); // 견적제출일 적용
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
      case 'btn_OptionAllReset': {
        me.onReset_OptionAllField(btn); // 옵션 초기화
        break;
      }
    }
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

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '견적작성일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '견적제출일', menu);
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

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#searchCustomer').getValue(), //거래처
      search2 = me.getView().down('#searchSaleCharge').getValue(), //견적담당자
      search3 = me.getView().down('#searchItemCode').getValue(), //품목코드
      search4 = me.getView().down('#serchMaterialName').getValue(), //품목명
      search5 = me.getView().down('#serchMaterialSpec').getValue(); //규격

    if (search1 || search2 || search3 || search4 || search5) {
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

    me.getView().down('#searchCustomer').setValue('');
    me.getView().down('#searchSaleCharge').setValue(gBaseName); // 견적담당자
    me.getView().down('#searchItemCode').setValue('');
    me.getView().down('#serchMaterialName').setValue('');
    me.getView().down('#serchMaterialSpec').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboForFlag').getValue();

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

    me.getView().down('#cboForFlag').setValue(999);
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
  onRendererForFlag: function (value, meta, record) {
    var me = this;

    const store = this.getViewModel().getStore('cboForFlag');
    if (value) {
      var findRecord = store.findRecord('CODE_ID', value);
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },

  /////
  // 선택사항 > 영업담당 win
  onOpenWindow: function (field) {
    var me = this;

    if (field.itemId == 'tfSaleManName') {
      // 선택사항 > 영업담당
      const win = Ext.create('iPlusERP.view.common.window.AddUsers');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = true; // 단일여부
      win.getController().pOverapFlag = false; // 중복여부

      win.show();
      win.setTitle('영업 담당 추가');
    }
  },
  // 선택사항 > 영업담당 win(2)
  onSetSingleUser: function (field, record) {
    var me = this;

    me.getView()
      .down('#tfSaleManName')
      .setValue(record.get('BASE_NAME').trim());
    me.getView()
      .down('#tfSaleManCode')
      .setValue(record.get('EMPLOYEE_NO').trim());
  },

  onBtn_Move_WSA305: function () {
    var me = this;

    if (!me.rSelectRecord) {
      Ext.Msg.alert('알림', '견적을을 선택하세요.');
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WSA305');
    if (!childNode) {
      var xtype = onCreateTap('WSA305', '견적서작성');
      tabPanel
        .getActiveTab()
        .getController()
        .onView2(
          me.rSelectRecord.get('ESTIMATE_NO'),
          me.rSelectRecord.get('ESTIMATE_DATE'),
          me.rSelectRecord.get('EST_APP_DATE')
        );
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      tabPanel
        .getActiveTab()
        .getController()
        .onView2(
          me.rSelectRecord.get('ESTIMATE_NO'),
          me.rSelectRecord.get('ESTIMATE_DATE'),
          me.rSelectRecord.get('EST_APP_DATE')
        );
    });
  },
});
