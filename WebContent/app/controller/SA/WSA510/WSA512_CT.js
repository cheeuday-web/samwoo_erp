/***************************************************************************
 * 프로그램명 : 영업관리>매출관리>미발행 세금계산서 현황
 * 파  일  명 : WSA512_CT.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.26
 * 수정이력 
 *    1. 2019.04.26
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 미발행 세금계산서 현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA510.WSA512_CT', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA512_CT',

  rSelectRecord: false,

  init: function () {
    this.control({
      WSA512_VW: {},
      'WSA512_VW #grid_01': {
        select: this.onSelect,
      },
      'WSA512_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WSA512_VW fieldset textfield': {
        specialkey: this.onKeyPress,
      },
      'WSA512_VW #tf_Search': {
        change: this.onChange,
      },
      'WSA512_VW button': {
        click: this.onBtn_Click,
      },
    });
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.getView().down('#btn_Search').click();
    }
  },

  onChange: function (field, value) {
    var me = this;

    //field.getTrigger('clear')[(value && value.length > 0) ? 'show' : 'hide']();
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 접수일 적용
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
      case 'moveIssue': {
        me.onBtn_Move_WSA501(btn);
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

  onSelect: function (rowModel, record, index, eOpts) {
    var me = this;
    me.rSelectRecord = record;
  },

  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = me.getViewModel().getStore('store_01');

    store.load({
      params: {
        SHIPPING_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        SHIPPING_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        LEAVE_DATE_FROM: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_ToDate').getValue(),
              'Ymd'
            )
          : '', // 등록일
        LEAVE_DATE_TO: me.getView().down('#df_Search02_FromDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_FromDate').getValue(),
              'Ymd'
            )
          : '', // 등록일
        CUSTOEMR_NAME: me.getView().down('#serchCustName').getValue(),
        SEARCH_NAME: me.getView().down('#tf_Search').getValue(),
        ORDER_NO: me.getView().down('#searchOrderNo').getValue(),
        ITEM_CODE: me.getView().down('#SearchItem').getValue(),
        MATERIAL_NAME: me.getView().down('#SearchItemName').getValue(),
        MATERIAL_SPEC: me.getView().down('#SearchItemSpec').getValue(),
        SHIPPING_NO: me.getView().down('#searchShippingNo').getValue(),
        SALE_MAN_CODE: me.getView().down('#tfSaleManCode').getValue(),
        DEPARTMENT_NAME: me.getView().down('#searchDept').getValue(),
        PLANT_CODE: me.getView().down('#cboPlantCode').getValue()
          ? me.getView().down('#cboPlantCode').getValue().toString()
          : '',
        ORDER_GBN: me.getView().down('#cboOrderGbn2').getValue()
          ? me.getView().down('#cboOrderGbn2').getValue().toString()
          : '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          // 강제로 레이아웃 재조정
          grid.lockedGrid.getView().refresh();
          grid.normalGrid.getView().refresh();

          const findRecord = store.findRecord(
            'ORDER_NO',
            me.rSelectRecord ? me.rSelectRecord.get('ORDER_NO') : '',
            0,
            false,
            false,
            true
          );

          me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

          grid.setSelection(me.rSelectRecord);
          grid.getView().focusRow(me.rSelectRecord, true);
        }
      },
    });
  },

  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '미발행 세금계산서현황 리스트',
        fileName: '미발행 세금계산서현황 리스트.xlsx',
        includeSummary: true,
      });
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01' || btn.itemId == 'btn_SearchDate04') {
      me.onSet_BtnText(btn, '기준일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '납기일', menu);
    }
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
        btn.itemId == 'btn_SearchDate02' ||
        btn.itemId == 'btn_SearchDate03'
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

    if (btn.itemId == 'btn_SearchDate04') {
      if (me.rSelectRecord) {
        me.onView_TCS2();
      }
      return;
    }

    // 옵션 초기화 중이면 조회 안 함
    if (skipSearch === true) {
      return;
    }

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#serchCustName').getValue(),
      search2 = me.getView().down('#SearchItem').getValue(),
      search3 = me.getView().down('#SearchItemName').getValue(),
      search4 = me.getView().down('#SearchItemSpec').getValue(),
      search5 = me.getView().down('#searchDept').getValue(),
      search6 = me.getView().down('#searchOrderNo').getValue(),
      search7 = me.getView().down('#searchShippingNo').getValue();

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

    me.getView().down('#serchCustName').setValue('');
    me.getView().down('#SearchItem').setValue('');
    me.getView().down('#SearchItemName').setValue('');
    me.getView().down('#SearchItemSpec').setValue('');
    me.getView().down('#searchDept').setValue('');
    me.getView().down('#searchOrderNo').setValue('');
    me.getView().down('#searchShippingNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#tfSaleManName').getValue();
    var opt2 = me.getView().down('#cboPlantCode').getValue();
    var opt3 = me.getView().down('#cboOrderGbn2').getValue();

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

    me.getView().down('#tfSaleManName').setValue(null);
    me.getView().down('#tfSaleManCode').setValue(null);
    me.getView().down('#cboPlantCode').setValue(null);
    me.getView().down('#cboOrderGbn2').setValue(null);
  },

  onBtn_Move_WSA501: function (btn) {
    var me = this;

    if (!me.rSelectRecord) {
      Ext.Msg.alert('알림', '미발행 세금계산서 내역을 선택하세요.');
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    //console.log(me.rSelectRecord);

    var childNode = store.findRecord('viewType', 'WSA501_VW');
    if (!childNode) {
      onCreateTap('WSA501_VW', '세금계산서발행');
      // tabPanel.getActiveTab().getController().rSelectRecord = me.rSelectRecord;
      tabPanel.getActiveTab().getController().rSelectRecord = '';
      tabPanel
        .getActiveTab()
        .getController()
        .getView()
        .down('#form_Main')
        .reset();
      tabPanel
        .getActiveTab()
        .getController()
        .onDetailView2(me.rSelectRecord.get('CUSTOMER_CODE'), me.rSelectRecord);
      tabPanel
        .getActiveTab()
        .getController()
        .getView()
        .down('#CUSTOMER_CODE')
        .setValue(me.rSelectRecord.get('CUSTOMER_CODE'));
      tabPanel
        .getActiveTab()
        .getController()
        .getView()
        .down('#CUSTOMER_CODE')
        .setValue(me.rSelectRecord.get('CUSTOMER_CODE'));
      tabPanel
        .getActiveTab()
        .getController()
        .getView()
        .down('#TAXBILL_NO')
        .setValue('');

      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      // tabPanel.getActiveTab().getController().rSelectRecord = me.rSelectRecord;
      tabPanel.getActiveTab().getController().rSelectRecord = '';
      tabPanel
        .getActiveTab()
        .getController()
        .getView()
        .down('#form_Main')
        .reset();
      tabPanel
        .getActiveTab()
        .getController()
        .onDetailView2(me.rSelectRecord.get('CUSTOMER_CODE'), me.rSelectRecord);
      tabPanel
        .getActiveTab()
        .getController()
        .getView()
        .down('#CUSTOMER_NAME')
        .setValue(me.rSelectRecord.get('CUSTOMER_NAME'));
      tabPanel
        .getActiveTab()
        .getController()
        .getView()
        .down('#CUSTOMER_CODE')
        .setValue(me.rSelectRecord.get('CUSTOMER_CODE'));
      tabPanel
        .getActiveTab()
        .getController()
        .getView()
        .down('#TAXBILL_NO')
        .setValue('');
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

    if (item && item.xtype == 'textfield') {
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

  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue();

    me.onView();
  },

  onChangeSearchFlag: function (field, nValue, oValue) {
    var me = this;

    var PLAN_YEAR = Ext.getCmp('fieldValueFrmBP212_01').getValue();
    var BUDGET_CODE = me.rSelectRecord1.get('BUDGET_CODE');
    var EXIST_BUDGET = me.rSelectRecord1.get('EXIST_BUDGET');

    me.onView();
  },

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
    var btn = me.getView().down('#btn_OptionApply');

    me.getView()
      .down('#tfSaleManName')
      .setValue(record.get('BASE_NAME').trim());
    me.getView()
      .down('#tfSaleManCode')
      .setValue(record.get('EMPLOYEE_NO').trim());

    me.onView_OptionField(btn);
  },

  // grid => 구분 (renderer)
  onRenderer_ORDER_GBN: function (value, meta, record) {
    var me = this;

    const store = me.getViewModel().getStore('cboStoreOrderGbn');
    if (value) {
      var findRecord = store.findRecord('CODE_ID', value);
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },
});
