/***************************************************************************
 * 프로그램명 : 영업관리 > 수주관리 > Order 현황
 * 파  일  명 : WSA327
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.05
 * 테  이  블 : TSA308, TSA307, TCO403, TCO601, TSA111, TIN114
 * 참조 테이블: TCO102, TSA307D, TSA308A, TSA307C, TPR113, TPR115
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : Order 현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA320.WSA327Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA327',

  rSelect: 0,
  rSelectRecord: false,

  init: function () {
    this.control({
      WSA327_VW: {
        boxready: 'onBoxReady',
      },
      'WSA327_VW #gridOrderItem': {
        select: this.onSelect,
        cellclick: 'onCellClick_CNT',
      },
      'WSA327_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WSA327_VW menu textfield': {
        focusenter: this.onFocusEnter,
      },
      'WSA327_VW textfield': {
        specialkey: this.onKeyPress,
      },
      'WSA327_VW #tf_Search': {
        change: this.onChange,
      },
      'WSA327_VW button': {
        click: this.onBtn_Click,
      },
    });
  },

  onBoxReady: function () {
    var me = this;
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

    //field.getTrigger('clear')[(value && value.length > 0) ? 'show' : 'hide']();
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rSelectRecord = record;
  },

  onCellClick_CNT: function (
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

    me.rSelectRecord = record;

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex; // 다시 열었을 경우 상태 유지 관련...???

    if (dataIndex == 'CNT') {
      me.onOpenWindowCNT(); // K/D 정보 win창 열기
    }
  },

  // Order현황 grid => K/D 정보 (win)
  onOpenWindowCNT: function (btn) {
    var me = this;

    if (
      me.rSelectRecord.get('CNT') == '설정됨' ||
      me.rSelectRecord.get('DIVIDED') == '1'
    ) {
      var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW');
      win.getController().rSelectRecord = me.rSelectRecord;
      win.getController().rClickRecord = me.rSelectRecord;
      win.getController().rRegFlag = true;
      win.getController().rSearchFlag = true;
      win.show();
      win.on('close', function () {
        me.onView();
      });
    }
  },

  // 선택사항 > 영업담당 win
  onOpenWindow: function (field) {
    var me = this;

    if (field.itemId == 'tfSaleManName') {
      // 선택사항 > 영업담당
      const win = Ext.create('iPlusERP.view.common.window.AddUsers');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = false; // 단일여부
      win.getController().pOverapFlag = false; // 중복여부

      win.show();
      win.setTitle('영업 담당 추가');
    }

    if (field.itemId == 'serchBuyer') {
      const win = Ext.create('iPlusERP.view.common.window.AddCustomer');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().onSetSearchName(field.getValue());
      win.getController().pSingleFlag = false; //체크박스 추가
      win.show();
      win.setTitle('Buyer');
    }

    if (field.itemId == 'SearchConsignee') {
      const win = Ext.create('iPlusERP.view.common.window.AddCustomer');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().onSetSearchName(field.getValue());
      win.getController().pSingleFlag = false; //체크박스 추가
      win.show();
      win.setTitle('Consignee');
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

  // 선택사항 > 영업담당 win(2) (single)
  onSetMultiUser: function (field, pStore) {
    var me = this;
    var btn = me.getView().down('#btn_OptionApply');

    var saleManCode = '';
    var saleManName = '';

    pStore.each(function (record, index) {
      saleManCode += record.get('EMPLOYEE_NO') + ',';
      saleManName += record.get('BASE_NAME') + ',';
    });

    var sManNm = saleManName.substring(0, saleManName.length - 1); // 마지막 , 지우기 위해 사용

    me.getView().down('#tfSaleManName').setValue(sManNm); //거래처 코드
    me.getView().down('#tfSaleManCode').setValue(saleManCode); //거래처명
    me.onView_OptionField(btn);
  },

  // 상세조건 > 검색어 > 거래처
  onSetMultiCustomer: function (field, pStore) {
    var me = this;
    var i = 0;
    var customerCode = '';
    var customerName = '';

    pStore.each(function (record, index) {
      customerCode += record.get('CUSTOMER_CODE') + ',';
      customerName += record.get('CUSTOMER_NAME') + ',';
    });

    var custNm = customerName.substring(0, customerName.length - 1); // 마지막 , 지우기 위해 사용

    if (field.itemId == 'serchBuyer') {
      // Buyer

      me.getView().down('#serchBuyerCode').setValue(customerCode); //거래처 코드
      me.getView().down('#serchBuyer').setValue(custNm); //거래처명
    } else if (field.itemId == 'SearchConsignee') {
      //Consignee

      me.getView().down('#SearchConsigneeCode').setValue(customerCode); //거래처 코드
      me.getView().down('#SearchConsignee').setValue(custNm); //거래처명
    }

    me.onView_OptionField(me.getView().down('#btn_OptionApply'));
  },
  // 조회
  onView: function () {
    var me = this;

    const grid = me.getView().down('#gridOrderItem');
    const store = me.getViewModel().getStore('storeOrderItem');

    store.removeAll();
    store.clearData();

    store.load({
      params: {
        // 날짜 값 확인하기
        ORDER_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        ORDER_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        DELIVERY_DATE_FROM: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_ToDate').getValue(),
              'Ymd'
            )
          : '', // 등록일
        DELIVERY_DATE_TO: me.getView().down('#df_Search02_FromDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_FromDate').getValue(),
              'Ymd'
            )
          : '', // 등록일
        BUYER: me.getView().down('#serchBuyerCode').getValue()
          ? me.getView().down('#serchBuyerCode').getValue().toString()
          : '',
        CONSIGNEE: me.getView().down('#SearchConsigneeCode').getValue()
          ? me.getView().down('#SearchConsigneeCode').getValue().toString()
          : '',
        MATERIAL_CODE: me.getView().down('#SearchMaterialCode').getValue(),
        MATERIAL_NAME: me.getView().down('#serchMaterialName').getValue(),
        MATERIAL_SPEC: me.getView().down('#serchMaterialSpec').getValue(),
        SALE_DEPT_NAME: me.getView().down('#serchSaleDeptName').getValue(),
        SALE_MAN_CODE: me.getView().down('#tfSaleManCode').getValue()
          ? me.getView().down('#tfSaleManCode').getValue().toString()
          : '',
        CUST_ORDER_NO: me.getView().down('#serchCustOrderNo').getValue(),
        ORDER_NO: me.getView().down('#serchOrderNo').getValue(),
        STATUS_GBN: me.getView().down('#cboStatusGbn').getValue()
            ? me.getView().down('#cboStatusGbn').getValue().toString()
            : '',
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        ORDER_GBN: me.getView().down('#cboOrderGbn2').getValue().toString(),
        SEARCH_NAME: me.getView().down('#tf_Search').getValue()
          ? me.getView().down('#tf_Search').getValue()
          : '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          // 강제로 레이아웃 재조정
          store.on('filterchange', function () {
            grid.suspendLayouts();
            if (grid.lockedGrid) {
              grid.lockedGrid.getView().refresh();
              grid.normalGrid.getView().refresh();
            }
            grid.resumeLayouts(true);
          });

          // grid.suspendLayouts();
          // if (grid.lockedGrid) {
          //   grid.lockedGrid.getView().refresh();
          //   grid.normalGrid.getView().refresh();
          // }
          // grid.resumeLayouts(true);
        }
      },
    });
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 수주일 적용
        break;
      }
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn); // 납기일 적용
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
      case 'btn_Move_WSA312': {
        me.onBtn_Move_WSA312(btn); // Order 등록으로 이동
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

  // oRDER 등록으로 이동
  onBtn_Move_WSA312: function (btn) {
    var me = this;

    if (!me.rSelectRecord) {
      Ext.Msg.alert('알림', '수주내역을 선택하세요.');
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');
    // onCreateTap('WSA312_VW', ' Order 등록');
    // tabPanel.getActiveTab().getController().onView2(me.rSelectRecord.get('ORDER_NO'));
    // var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WSA312_VW');
    if (!childNode) {
      var xtype = onCreateTap('WSA312_VW', ' Order 등록');
      tabPanel
        .getActiveTab()
        .getController()
        .onView2(me.rSelectRecord.get('ORDER_NO'));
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
        .onView2(me.rSelectRecord.get('ORDER_NO'));
    });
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

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    // var search1 = me.getView().down('#serchBuyer').getValue(),
    //     search2 = me.getView().down('#SearchConsignee').getValue(),
    var search3 = me.getView().down('#SearchMaterialCode').getValue(),
      search4 = me.getView().down('#serchMaterialName').getValue(),
      search5 = me.getView().down('#serchMaterialSpec').getValue(),
      search6 = me.getView().down('#serchSaleDeptName').getValue(),
      search7 = me.getView().down('#serchCustOrderNo').getValue(),
      search8 = me.getView().down('#serchOrderNo').getValue();

    if (search3 || search4 || search5 || search6 || search7 || search8) {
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

    // me.getView().down('#serchBuyer').setValue('');
    // me.getView().down('#SearchConsignee').setValue('');
    me.getView().down('#SearchMaterialCode').setValue('');
    me.getView().down('#serchMaterialName').setValue('');
    me.getView().down('#serchMaterialSpec').setValue('');
    me.getView().down('#serchSaleDeptName').setValue('');
    me.getView().down('#serchCustOrderNo').setValue('');
    me.getView().down('#serchOrderNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#cboStatusGbn').getValue(),
      opt3 = me.getView().down('#cboOrderGbn2').getValue(),
      opt4 = me.getView().down('#tfSaleManName').getValue(),
      opt5 = me.getView().down('#serchBuyer').getValue(),
      opt6 = me.getView().down('#SearchConsignee').getValue();

    if (opt1 || opt2 || opt3 || opt4 || opt5 || opt6) {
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

    me.getView().down('#cboPlant').setValue(null); // gPlantCode
    me.getView().down('#cboOrderGbn2').setValue('3');
    me.getView().down('#cboStatusGbn').setValue('0,1,2');
    me.getView().down('#serchBuyer').setValue('');
    me.getView().down('#serchBuyerCode').setValue('');
    me.getView().down('#SearchConsignee').setValue('');
    me.getView().down('#SearchConsigneeCode').setValue('');
    me.getView().down('#tfSaleManName').setValue(null);
    me.getView().down('#tfSaleManCode').setValue(null);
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

  // grid => 상태 (renderer)
  onRenderer_STATUS_GBN: function (value, meta, record) {
    var me = this;

    const store = me.getViewModel().getStore('cboStoreOrderStatus');
    if (value) {
      var findRecord = store.findRecord('CODE_ID', value);
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },

  // grid => 사업장 (renderer)
  onRenderer_PLANT_CODE: function (value, meta, record) {
    var me = this;

    const store = me.getViewModel().getStore('cboStorePlantCode');
    if (value) {
      var findRecord = store.findRecord('CODE_ID', value);
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },
});
