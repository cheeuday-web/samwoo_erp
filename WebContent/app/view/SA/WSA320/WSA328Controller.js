/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 수주 출고 진행 현황
 * 파  일  명 : WSA328Controller.js
 * 작  성  자 : 
 * 작  성  일 : 
 * 수정이력 
 *    1. 2023.09.22
 *       - 수정자   : 김유진
 *       - 수정내역 : k/d 정보 win창 추가

 * 설      명 : 수주 출고 진행 현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA320.WSA328Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA328',

  rSelect: 0,
  rSelectRecord: false,
  rDeptRecords: '',

  init: function () {
    this.control({
      WSA328: {
        boxready: 'onBoxReady',
      },
      'WSA328 grid': {
        select: this.onSelect,
        cellclick: 'onCellClick_CNT',
      },
      'WSA328 menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WSA328 textfield': {
        specialkey: this.onKeyPress,
      },
      'WSA328 #tf_Search': {
        change: this.onChange,
      },
      'WSA328 button': {
        click: this.onBtn_Click,
      },
    });
    /*		this.onSet_Factory();
				this.onSet_Dept();*/
  },

  onBoxReady: function () {
    var me = this;
  },

  onSet_Factory: function () {
    var me = this;
  },

  onSet_Dept: function () {
    var me = this;

    var treepanel = me.getView().down('treepanel');

    var store = Ext.getStore('common.store_GetDepartment2');
    treepanel.setStore(store);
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

  onSet_cboStore_Factory: function () {
    //사업장
    var me = this;

    var store = me.getViewModel().getStore('storeCombo_01');
    store.load({
      params: {
        EMPLOYEE_NO: gUserId,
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

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rSelectRecord = record;
  },

  // grid_01  cellclick_CNT
  onCellClick_CNT: function (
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

    me.rSelectRecord = record;
    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

    if (dataIndex == 'DIVIDED') {
      me.onOpenWindowCNT(); // K/D 정보 win창 열기
    }
  },

  // 수주출고진행현황 grid => K/D 정보 (win)
  onOpenWindowCNT: function (btn) {
    var me = this;

    if (me.rSelectRecord.get('CNT') > 0) {
      // '설정됨'
      var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW');
      win.getController().rSelectRecord = me.rSelectRecord;
      win.getController().rClickRecord = me.rSelectRecord;
      win.getController().rRegFlag = false;
      win.getController().rSearchFlag = false;
      win.show();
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
      win.getController().pSingleFlag = true; // 단일여부
      win.getController().pOverapFlag = false; // 중복여부

      win.show();
      win.setTitle('영업 담당 추가');
    }

    if (field.itemId == 'serchCustName') {
      const win = Ext.create('iPlusERP.view.common.window.AddCustomer');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().onSetSearchName(field.getValue());
      win.getController().pSingleFlag = false; //체크박스 추가
      win.show();
      win.setTitle('거래처');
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

  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = me.getViewModel().getStore('store_01');

    store.removeAll();
    store.load({
      params: {
        ORDER_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd',
        ),
        ORDER_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd',
        ),
        DELIVERY_DATE_FROM: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_ToDate').getValue(),
              'Ymd',
            )
          : '',
        DELIVERY_DATE_TO: me.getView().down('#df_Search02_FromDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_FromDate').getValue(),
              'Ymd',
            )
          : '',
        ORDER_NO: me.getView().down('#serchOrderNo').getValue(),
        //DEPT_NAME: me.getView().down('#serchDept').getValue(),
        ITEM_NAME: me.getView().down('#SearchItemName').getValue()
          ? me.getView().down('#SearchItemName').getValue()
          : '',
        ITEM_SPEC: me.getView().down('#SearchItemSpec').getValue()
          ? me.getView().down('#SearchItemSpec').getValue()
          : '',
        // SEARCH_CUST_NAME: me.getView().down('#serchCustName').getValue() ? me.getView().down('#serchCustName').getValue() : '',
        SEARCH_CUST_NAME: me.getView().down('#serchCustCode').getValue()
          ? me.getView().down('#serchCustCode').getValue().toString()
          : '',
        SEARCH_ITEM_NAME: me.getView().down('#SearchItem').getValue()
          ? me.getView().down('#SearchItem').getValue()
          : '',
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        ORDER_GUBUN: me.getView().down('#cboOrderGbn2').getValue()
          ? me.getView().down('#cboOrderGbn2').getValue().toString()
          : '',
        DEPT_CODES: me.rDeptRecords,
        SEARCH_NAME: me.getView().down('#tf_Search').getValue()
          ? me.getView().down('#tf_Search').getValue()
          : '',
        OPMAN_CODE: gUserId,
        SHIP_GBN_FLAG: me.getView().down('#cboShipGbn').getValue(),
        SALE_MAN_CODE: me.getView().down('#tfSaleManCode').getValue()
          ? me.getView().down('#tfSaleManCode').getValue()
          : '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          // 강제로 레이아웃 재조정
          // grid.lockedGrid.getView().refresh();
          // grid.normalGrid.getView().refresh();

          grid.suspendLayouts();

          if (grid.lockedGrid) {
            grid.lockedGrid.getView().refresh();
            grid.normalGrid.getView().refresh();
          }

          var record = store.findRecord(
            'M_ORDER_NO',
            me.rSelectRecord ? me.rSelectRecord.get('M_ORDER_NO') : '',
          );
          if (record) {
            me.rSelect = store.indexOf(record);
          } else {
            me.rSelect = 0;
          }

          grid.getSelectionModel().select(me.rSelect);

          grid.resumeLayouts(true);

          me.updateSummaryTotals();
        }
      },
    });
  },

  // Store load/datachanged 이벤트 핸들러
  onStoreLoad: function (store, records, successful, eOpts) {
    var me = this;
    me.updateSummaryTotals();
  },

  // 합계 계산
  updateSummaryTotals: function () {
    var me = this;
    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();

    var totalOrderQty = 0;
    var totalShipOrderQty = 0;
    var totalUnShipOrderQty = 0;
    var totalShippingQty = 0;
    var totalUnShippingQty = 0;
    var totalAcShippingQty = 0;
    var totalUnShipOrderAmount = 0;
    var totalAcShippingAmount = 0;

    if (store && store.getCount() > 0) {
      store.each(function (record) {
        totalOrderQty += record.get('ORDER_UNIT_QTY') || 0;
        totalShipOrderQty += record.get('SHIP_ORDER_QTY') || 0;
        totalUnShipOrderQty += record.get('UN_SHIP_ORDER_QTY') || 0;
        totalShippingQty += record.get('SHIPPING_QTY') || 0;
        totalUnShippingQty += record.get('UN_SHIPPING_QTY') || 0;
        totalAcShippingQty += record.get('AC_SHIPPING_QTY') || 0;
        totalUnShipOrderAmount += record.get('UN_SHIP_ORDER_AMOUNT') || 0;
        totalAcShippingAmount += record.get('AC_SHIPPING_AMOUNT') || 0;
      });
    }

    // 합계 필드 업데이트
    // me.getView().down('#nf_OrderQty').setValue(totalOrderQty);
    // me.getView().down('#nf_ShipOrderQty').setValue(totalShipOrderQty);
    // me.getView().down('#nf_UnShipOrderQty').setValue(totalUnShipOrderQty);
    // me.getView().down('#nf_ShippingQty').setValue(totalShippingQty);
    // me.getView().down('#nf_UnShippingQty').setValue(totalUnShippingQty);
    // me.getView().down('#nf_AcShippingQty').setValue(totalAcShippingQty);
    me.getView().down('#nf_UnShipOrderAmount').setValue(totalUnShipOrderAmount);
    me.getView().down('#nf_AcShippingAmount').setValue(totalAcShippingAmount);
  },

  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '수주현황 리스트',
        fileName: '수주현황 리스트.xlsx',
        includeSummary: true,
      });
    }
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
        me.onBtn_Move_WSA311(btn); // 수주등록으로 이동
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

  onBtn_Move_WCS503: function (btn) {
    var me = this;

    if (!me.rSelectRecord) {
      Ext.Msg.alert('알림', 'C/S이력을 선택하세요.');
      return;
    }

    if (me.rSelectRecord.get('CS_NO') == '') {
      Ext.Msg.alert('알림', 'C/S접수에서 생성된 수주건이 아닙니다.');
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WCS506_VW');
    if (!childNode) {
      onCreateTap('WCS506_VW', 'Repair 조치내역');
      tabPanel.getActiveTab().getController().rSelectKey =
        '00/' + me.rSelectRecord.get('CS_NO');
      tabPanel.getActiveTab().getController().rSelectSerialNo =
        me.rSelectRecord.get('SERIAL_NO');
      tabPanel.getActiveTab().getController().onView2();
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rSelectKey =
        '00/' + me.rSelectRecord.get('CS_NO');
      tabPanel.getActiveTab().getController().rSelectSerialNo =
        me.rSelectRecord.get('SERIAL_NO');
      tabPanel.getActiveTab().getController().onView2();
    });
  },

  onBtn_Move_WSA311: function (btn) {
    var me = this;

    if (!me.rSelectRecord) {
      Ext.Msg.alert('알림', '수주내역을 선택하세요.');
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WSA311_VW');
    if (!childNode) {
      onCreateTap('WSA311_VW', '수주등록');
      tabPanel.getActiveTab().getController().rSelectRecord = me.rSelectRecord;
      tabPanel
        .getActiveTab()
        .getController()
        .onView2(me.rSelectRecord.get('M_ORDER_NO'));
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rSelectRecord = me.rSelectRecord;
      tabPanel
        .getActiveTab()
        .getController()
        .onView2(me.rSelectRecord.get('M_ORDER_NO'));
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

  onSet_BtnText: function (btn, defaultText, menu, skipSearch) {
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

// 옵션 초기화 중이면 조회 안 함
    if (skipSearch === true) {
      return;
    }

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    // var search1 = me.getView().down('#serchCustName').getValue(),
    var search2 = me.getView().down('#SearchItem').getValue(),
      search3 = me.getView().down('#SearchItemName').getValue(),
      search4 = me.getView().down('#SearchItemSpec').getValue(),
      search5 = me.getView().down('#serchOrderNo').getValue();
    //search6 = me.getView().down('#serchDept').getValue();

    if (search2 || search3 || search4 || search5) {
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
    me.getView().down('#serchOrderNo').setValue('');
    // me.getView().down('#serchDept').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#tfSaleManName').getValue(),
      opt3 = me.getView().down('#cboOrderGbn2').getValue(),
      opt4 = me.getView().down('#cboShipGbn').getValue(),
      opt5 = me.getView().down('#serchCustName').getValue();

    if (opt1 || opt2 || opt3 || opt4 || opt5) {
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

    me.getView().down('#serchCustName').setValue('');
    me.getView().down('#serchCustCode').setValue('');

    me.getView().down('#cboPlant').setValue(null);
    me.getView().down('#cboOrderGbn2').setValue(null);
    me.getView().down('#tfSaleManName').setValue(null);
    me.getView().down('#tfSaleManCode').setValue(null);
    me.getView().down('#cboShipGbn').setValue('0');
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

  onRenderer_OrderGbn: function (value) {
    var me = this;

    var store = this.getViewModel().getStore('cboStoreOrderGbn');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },

  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue();

    me.onView();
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

    me.getView().down('#serchCustCode').setValue(customerCode); //거래처 코드
    me.getView().down('#serchCustName').setValue(custNm); //거래처명

    me.onView_OptionField(me.getView().down('#btn_OptionApply'));
  },
});
