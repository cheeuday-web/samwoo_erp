Ext.define('iPlusERP.controller.SA.WSA410.WSA414_CT', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA414_CT',

  rSelect: 0,
  rSelectRecord: false,

  init: function () {
    this.control({
      WSA414_VW: {},
      'WSA414_VW grid': {
        select: this.onSelect,
        cellclick: 'onCellClickMain',
      },
      'WSA414_VW button': {
        click: this.onBtn_Click,
      },
      'WSA414_VW textfield': {
        keypress: this.onKeyPress,
      },
      'WSA414_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
    });

    /*	onSetCommonCombo(this, 'storeCombo_02', '509'); // 배송방법
			onSetCommonCombo(this, 'storeCombo_OrderGbn', '504'); // 회계구분	
			onSetCommonCombo(this, 'storeCombo_OrderGbn2', '504'); // 회계구분	
			onSetCommonCombo(this, 'storeCombo_Plant', '132'); // 사업장	
			onSetCommonCombo(this, 'cboStore_GBN1', '520'); // 수주구분(대)
			onSetCommonCombo(this, 'cboStore_GBN2', '521'); // 수주구분(중)
			onSetCommonCombo(this, 'cboStore_GBN3', '522'); // 수주구분(소)*/

    this.onSet_Plant();
  },

  onSet_Plant: function () {
    var me = this;
  },

  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rSelectRecord = record;
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 출고일 적용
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
      case 'btn_Move_WSA404': {
        if (me.rSelectRecord.get('M_ORDER_GBN') == '999') {
          me.onBtn_Move_WSA404(btn); //
        } else {
          me.onBtn_Move_WSA405(btn); // 거래명세서 발행으로 이동
        }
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

    me.onView();
  },

  onBtn_Move_WSA404: function (btn) {
    var me = this;

    if (!me.rSelectRecord) {
      Ext.Msg.alert('알림', '출하내역을 선택하세요.');
      return;
    }

    var tabPanel = Ext.getCmp('GroupWare');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WSA404_VW');
    if (!childNode) {
      var xtype = onCreateTap('WSA404_VW', '출하등록(C/S)');
      tabPanel
        .getActiveTab()
        .getController()
        .onView_OutMain(
          me.rSelectRecord.get('FACTORY_CODE'),
          me.rSelectRecord.get('SHIPPING_NO')
        );
      tabPanel
        .getActiveTab()
        .getController()
        .onView_OutDetail(
          me.rSelectRecord.get('FACTORY_CODE'),
          me.rSelectRecord.get('SHIPPING_NO')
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
        .onView_OutMain(
          me.rSelectRecord.get('FACTORY_CODE'),
          me.rSelectRecord.get('SHIPPING_NO')
        );
      tabPanel
        .getActiveTab()
        .getController()
        .onView_OutDetail(
          me.rSelectRecord.get('FACTORY_CODE'),
          me.rSelectRecord.get('SHIPPING_NO')
        );
    });
  },

  // 거래명세서 발행으로 이동
  onBtn_Move_WSA405: function (btn) {
    var me = this;

    if (!me.rSelectRecord) {
      Ext.Msg.alert('알림', '출하내역을 선택하세요.');
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WCS506_VW');
    if (!childNode) {
      onCreateTap('WSA405_VW', '거래명세서발행');
      tabPanel
        .getActiveTab()
        .getController()
        .onView_OutMain(
          me.rSelectRecord.get('FACTORY_CODE'),
          me.rSelectRecord.get('SHIPPING_NO')
        );
      tabPanel
        .getActiveTab()
        .getController()
        .onView_OutDetail(
          me.rSelectRecord.get('FACTORY_CODE'),
          me.rSelectRecord.get('SHIPPING_NO')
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
        .onView_OutMain(
          me.rSelectRecord.get('FACTORY_CODE'),
          me.rSelectRecord.get('SHIPPING_NO')
        );
      tabPanel
        .getActiveTab()
        .getController()
        .onView_OutDetail(
          me.rSelectRecord.get('FACTORY_CODE'),
          me.rSelectRecord.get('SHIPPING_NO')
        );
    });

    // onCreateTap('WSA405_VW', '출하처리등록[거래명세서발행]');

    // // 출하처리 grid 조회
    // tabPanel.getActiveTab().getController().onView_OutMain(me.rSelectRecord.get('FACTORY_CODE'), me.rSelectRecord.get('SHIPPING_NO'));
    // tabPanel.getActiveTab().getController().onView_OutDetail(me.rSelectRecord.get('FACTORY_CODE'), me.rSelectRecord.get('SHIPPING_NO'));
  },

  onKeyPress: function (field, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.getView().down('#btn_Search').click();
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

    var grid = me.getView().down('#grid_OutExe3');
    var store = me.getViewModel().getStore('gridStore_OutExe3');
    store.load({
      params: {
        SHIPPING_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        SHIPPING_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        DELIVERY_DATE_FROM: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_ToDate').getValue(),
              'Ymd'
            )
          : '',
        DELIVERY_DATE_TO: me.getView().down('#df_Search02_FromDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_FromDate').getValue(),
              'Ymd'
            )
          : '',
        SEARCH_CUST_NAME: me.getView().down('#serchCustName').getValue(),
        ITEM_CODE: me.getView().down('#SearchItem').getValue(),
        ITEM_NAME: me.getView().down('#SearchItemName').getValue(),
        ITEM_SPEC: me.getView().down('#SearchItemSpec').getValue(),
        DEPT_NAME: me.getView().down('#SearchDeptName').getValue(),
        CUST_ORDER_NO: me.getView().down('#SearchCustomerOrderNo').getValue(),
        ORDER_NO: me.getView().down('#serchOrderNo').getValue(),
        SHIPPING_NO: me.getView().down('#serchShippingNo').getValue(),
        SHIP_ORDER_NO: me.getView().down('#serchShipOrderNo').getValue(),
        ORDER_GBN: me.getView().down('#cboOrderGbn2').getValue().toString()
          ? me.getView().down('#cboOrderGbn2').getValue().toString()
          : '',
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        SEARCH_NAME: me.getView().down('#tf_Search').getValue()
          ? me.getView().down('#tf_Search').getValue()
          : '',
        SALES_CHARGE: me.getView().down('#tfSaleManCode').getValue()
          ? me.getView().down('#tfSaleManCode').getValue()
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

          var record = store.findRecord(
            'ROW_KEY',
            me.rSelectRecord ? me.rSelectRecord.get('ROW_KEY') : ''
          );
          if (record) {
            me.rSelect = store.indexOf(record);
          } else {
            me.rSelect = 0;
          }

          grid.lockedGrid.bufferedRenderer.scrollTo(me.rSelect, false);
          // grid.getView().focusRow(me.rSelect);
          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '출고일', menu);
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
      fromDate.setMonth(fromDate.getMonth() + 1);

      if (btn.itemId == 'btn_SearchDate02') {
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
      search5 = me.getView().down('#SearchDeptName').getValue(),
      search6 = me.getView().down('#SearchCustomerOrderNo').getValue(),
      search7 = me.getView().down('#serchOrderNo').getValue(),
      search8 = me.getView().down('#serchShipOrderNo').getValue(),
      search9 = me.getView().down('#serchShippingNo').getValue();

    if (
      search1 ||
      search2 ||
      search3 ||
      search4 ||
      search5 ||
      search6 ||
      search7 ||
      search8 ||
      search9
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
    me.getView().down('#SearchDeptName').setValue('');
    me.getView().down('#SearchCustomerOrderNo').setValue('');
    me.getView().down('#serchOrderNo').setValue('');
    me.getView().down('#serchShipOrderNo').setValue('');
    me.getView().down('#serchShippingNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlant').getValue();
    var opt2 = me.getView().down('#cboOrderGbn2').getValue();
    // 	, opt3 = me.getView().down('#PROD_DEPT').getValue()
    // 	, opt4 = me.getView().down('#cboOrderGbn').getValue()
    // 	, opt4 = me.getView().down('#cbo_OrderGubun1').getValue()
    // 	, opt5 = me.getView().down('#cbo_OrderGubun2').getValue()
    // 	, opt6 = me.getView().down('#cbo_OrderGubun3').getValue();
    var opt7 = me.getView().down('#tfSaleManName').getValue();

    if (opt1 || opt2 || opt7) {
      //opt1 || opt2 || opt3 || opt4 || opt5 || opt6 ||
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

    me.getView().down('#cboPlant').setValue(null);
    // me.getView().down('#DELIVERY_WAY').setValue(null);
    // me.getView().down('#PROD_DEPT').setValue(null);
    // me.getView().down('#cbo_OrderGubun1').setValue(null);
    // me.getView().down('#cbo_OrderGubun2').setValue(null);
    // me.getView().down('#cbo_OrderGubun3').setValue(null);
    // me.getView().down('#cboOrderGbn').setValue(null);
    me.getView().down('#tfSaleManName').setValue(null);
    me.getView().down('#tfSaleManCode').setValue(null);
    me.getView().down('#cboOrderGbn2').setValue(null);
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

  onRenderer_StatusGbn: function (value) {
    var me = this;

    var store = this.getViewModel().getStore('cboStoreOrderStatus');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },

  //인쇄
  onPrint: function () {
    var me = this;
    var arr_val = new Array();
    var arr_CustCode = new Array();
    var isThere = false;

    var store = me.getViewModel().getStore('gridStore_OutExe3'); // 출하처리 현황

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);
      if (rec.get('PRINT')) {
        arr_val.push(rec.get('SHIPPING_NO'));
        arr_CustCode.push(rec.get('M_CUSTOMER_CODE'));
        isThere = true;
      }
    }

    if (arr_CustCode.length > 1) {
      for (let i = 0; i < arr_CustCode.length; i++) {
        // 거래처가 동일 한 경우만 인쇄 가능
        if (
          arr_CustCode.indexOf(arr_CustCode[i]) ===
          arr_CustCode.lastIndexOf(arr_CustCode[i])
        ) {
          //  console.log(`The word '${arr_CustCode[i]}' is unique.`);
          Ext.Msg.alert('알림', '일괄 인쇄는 같은 거래처만 선택할수있습니다.');
          return;
        } else {
          //  console.log(`The word '${arr_CustCode[i]}' is duplicated.`);
        }
      }
    }

    if (!isThere) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('거래명세서 출력 대상을 선택하세요.')
      );
      return;
    }

    // var form = document.getElementById('viewerForm_WSA414');
    // form.action = Ext.manifest.reportUrl + 'SA/WSA400/WSA414_REPORT.jsp';
    // form.target = 'viewerForm_WSA414';
    var form = document.getElementById('viewerForm_WSA405');
    form.action = Ext.manifest.reportUrl + 'SA/WSA400/WSA405_REPORT.jsp';
    form.target = 'viewerForm_WSA405';
    form.method = 'POST';

    var shippingseqno = rec.get('SHIPPING_SEQNO');
    var shippingno = rec.get('SHIPPING_NO');
    var shippan_seq = rec.get('SHIPPLAN_SEQ');
    var order_no = rec.get('ORDER_NO');
    var order_seqno = rec.get('ORDER_SEQNO');
    var order_seqno = rec.get('ORDER_SEQNO');

    form.FACTORY_CODE.value = gFactoryCode;
    //   form.SHIPPING_NO.value = arr_val.toString();
    form.SHIPPING_NO.value = shippingno;
    form.SHIPPING_SEQNO.value = shippingseqno ? shippingseqno : '';
    form.SHIPPLAN_SEQ.value = shippan_seq ? shippan_seq : '';
    form.ORDER_NO.value = order_no ? order_no : '';
    form.ORDER_SEQNO.value = order_seqno ? order_seqno : '';

    // form.FACTORY_CODE.value = gFactoryCode;
    // form.SHIPPING_DATE_FROM.value = Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd');
    // form.SHIPPING_DATE_TO.value = Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd');
    // form.DELIVERY_DATE_FROM.value = me.getView().down('#df_Search02_ToDate').getValue()
    //     ? Ext.util.Format.date(me.getView().down('#df_Search02_ToDate').getValue(), 'Ymd')
    //     : '';
    // form.DELIVERY_DATE_TO.value = me.getView().down('#df_Search02_FromDate').getValue()
    //     ? Ext.util.Format.date(me.getView().down('#df_Search02_FromDate').getValue(), 'Ymd')
    //     : '';
    // form.ORDER_NO.value = me.getView().down('#serchOrderNo').getValue();

    // form.SHIPPING_NO.value = arr_val.toString();
    // form.SEARCH_CUST_NAME.value = me.getView().down('#serchCustName').getValue();
    // form.SEARCH_MAT_NAME.value = me.getView().down('#SearchItem').getValue();
    // form.ORDER_GUBUN1.value = ''; // me.getView().down('#cbo_OrderGubun1').getValue().toSring()
    // form.ORDER_GUBUN2.value = ''; // me.getView().down('#cbo_OrderGubun2').getValue().toString()
    // form.ORDER_GUBUN3.value = ''; //me.getView().down('#cbo_OrderGubun3').getValue().toString()
    // form.ORDER_GBN.value = me.getView().down('#cboOrderGbn').getValue().toString();
    // form.PLANT_CODE.value = me.getView().down('#cboPlant').getValue() ? me.getView().down('#cboPlant').getValue() : '';
    // form.DELIVERY_WAY.value = me.getView().down('#DELIVERY_WAY').getValue() ? me.getView().down('#DELIVERY_WAY').getValue() : '';
    // form.SERIAL_NO.value = me.getView().down('#serchSerialNo').getValue();
    // form.SEARCH_NAME.value = me.getView().down('#tf_Search').getValue() ? me.getView().down('#tf_Search').getValue() : '';
    // form.SALE_MAN_CODE.value = me.getView().down('#tfSaleManCode').getValue() ? me.getView().down('#tfSaleManCode').getValue() : '';

    // form.SHIPPING_NO.value = arr_val;
    // form.OPMAN_CODE.value = gUserId;
    // form.AMT_VIEW_FLAG.value = '1';

    form.submit();
  },

  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_OutExe3');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '출하현황 리스트',
        fileName: '출하현황 리스트.xlsx',
        includeSummary: true,
      });
    }
  },

  // k/d 정보 조회
  // gridOrderList  cellclick_CNT
  onCellClickMain: function (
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
    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

    if (dataIndex == 'CNT') {
      me.onOpenWindowCNT(); // K/D 정보 win창 열기
    }
  },

  // 수주현황 grid => K/D 정보 (win)
  onOpenWindowCNT: function (btn) {
    var me = this;

    if (
      me.rSelectRecord.get('CNT') == '설정됨' ||
      me.rSelectRecord.get('DIVIDED')
    ) {
      var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW');
      win.getController().rSelectRecord = me.rSelectRecord;
      win.getController().rClickRecord = me.rSelectRecord;
      win.getController().rRegFlag = false;
      win.getController().rSearchFlag = false;

      win.show();
    }
  },
});
