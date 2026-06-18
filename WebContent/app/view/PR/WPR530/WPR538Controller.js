/***************************************************************************
 * 프로그램명 : 생산관리 > 출고관리 > 수주 출고 진행 현황
 * 파  일  명 : WPR538Controller.js
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.12.12
 * 수정이력 
 *    1.
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 수주 출고 진행 현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA320.WPR538Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WPR538',

  rSelect: 0,
  rSelectRecord: false,
  rDeptRecords: '',

  init: function () {
    this.control({
      WPR538: {
        boxready: 'onBoxReady',
      },
      'WPR538 grid': {
        select: this.onSelect,
        cellclick: 'onCellClick_CNT',
        edit: this.onGridEdit,
      },
      'WPR538 menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WPR538 textfield': {
        specialkey: this.onKeyPress,
      },
      'WPR538 #tf_Search': {
        change: this.onChange,
      },
      'WPR538 button': {
        click: this.onBtn_Click,
      },
    });
  },

  onBoxReady: function () {
    var me = this;
  },

  onSet_Factory: function () {
    var me = this;

    //me.getView().down('#cboPlant').setValue(gPlantCode);
  },
  onGridAfterRender: function (grid) {
    var cellEditing = grid.getPlugin('cellEditor');

    if (cellEditing) {
      // CellEditing edit = cellchange
      cellEditing.on('edit', this.onCellChange, this);
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onGridEdit: function (editor, context, eOpts) {
    context.record.set('SELECT', 1);
    // console.log(context.record);

    // Name 필드가 비어있으면 Email 필드도 비우기
    if (context.field === 'DELIVERY_LATE_NAME' && context.value === '') {
      context.record.set('DELIVERY_LATE_CODE', '');
    }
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

    if (field.itemId == 'tf_DeliveryLate') {
      //지연사유
      const win = Ext.create('iPlusERP.view.common.window.FrmSY113_Window');
      win.getController().pCtrl = me; // 호출한 부모 컨트롤
      win.getController().pLocation = field;
      win.getController().pSingleFlag = '1'; // 싱글선택 유무
      win.getController().pParam1 = '512'; // 파라미터1
      win.getController().pParam2 = ''; // 파라미터2
      win.setTitle(
        '지연사유 ' +
          replaceLocale(' 선택') +
          '<span style="font-size:12px;">(' +
          replaceLocale('공통코드') +
          ':512' +
          ')',
      );

      win.down('#onReg').setHidden(true);
      win.down('#btn_Add').setHidden(true);
      win.down('grid').down('actioncolumn').setHidden(true);
      win.show();
      win.getController().onView();
    }
  },

  // 돋보기창 => 지연사유
  onSet_GubunText: function (field, record) {
    var me = this;

    me.rSelectRecord.set('DELIVERY_LATE_NAME', record.get('CODE_NAME'));
    me.rSelectRecord.set('DELIVERY_LATE_CODE', record.get('CODE_ID2'));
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

  // 조회
  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = me.getViewModel().getStore('store_01');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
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
        STATUS_GBN: me.getView().down('#cboOrderStatus').getValue()
          ? me.getView().down('#cboOrderStatus').getValue()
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
        ISSUE_FLAG: me.getView().down('#cbf_Issue').getValue(),
        ORDER_CANCEL_FLAG: me.getView().down('#cbf_OrderCancel').getValue(),
        SALE_MAN_CODE: me.getView().down('#tfSaleManCode').getValue()
          ? me.getView().down('#tfSaleManCode').getValue()
          : '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.getView()
              .down('#nf_DeliveryRate1')
              .setValue(Ext.util.Format.number(0, '0,000.00'));
            me.getView()
              .down('#nf_DeliveryRate2')
              .setValue(Ext.util.Format.number(0, '0,000.00'));
            return;
          }

          const findRecord = store.findRecord(
            'ORDER_NO',
            me.rSelectRecord ? me.rSelectRecord.get('ORDER_NO') : '',
            0,
            false,
            false,
            true,
          );
          me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

          grid.setSelection(me.rSelectRecord);
          grid.getView().focusRow(me.rSelectRecord, true);

          me.getView()
            .down('#nf_DeliveryRate1')
            .setValue(store.getAt(0).get('DELIVER_RATE_CNT1'));
          me.getView()
            .down('#nf_DeliveryRate2')
            .setValue(store.getAt(0).get('DELIVER_RATE_CNT2'));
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
      case 'btn_Move_WSA423': {
        me.onBtn_Move_WSA423(btn); // 제조원가 내역서 보기
        break;
      }
      case 'btn_check_Delivery': {
        me.onBtn_check_Delivery(btn); // 변경된 납기일 확인
        break;
      }
    }
  },

  // 변경된 납기일을 확인시, 다시 검정 text로 변경
  onBtn_check_Delivery: function (btn) {
    var me = this;
    var isThere = false;

    const store = me.getViewModel().getStore('store_01');

    store.each(function (record) {
      if (record.get('SELECT')) {
        isThare = true;
      }
    });

    if (!isThare) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요.'),
      );
      return;
    }

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/PR/WPR530/jvWPR538_01_IUD',
      params: {
        TSA308VO: Ext.encode(me.onItemsTSA308_C()),
      },
      success: function (response) {
        me.getView().getEl().unmask();
        var obj = response.responseText
          ? Ext.JSON.decode(response.responseText)
          : response.responseJson;
        if (obj && obj.success == 'false') {
          Ext.MessageBox.show({
            title: TITLE_ERROR,
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }
        showToast(TITLE_INFO, MESSAGE_REG);
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onItemsTSA308_C: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('store_01');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.dirty) {
        record.set(
          'PROD_PLAN_END_DATE_1',
          Ext.util.Format.date(record.get('PROD_PLAN_END_DATE'), 'Ymd'),
        ); // 납기일
        record.set(
          'PROD_PLAN_END_DATE2_1',
          Ext.util.Format.date(record.get('PROD_PLAN_END_DATE2'), 'Ymd'),
        ); // 납기일
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'C');
        items.push(record.data);
      }
    }

    return items;
  },
  //제조원가 내역서보기
  onBtn_Move_WSA423: function (btn) {
    var me = this;

    if (!me.rSelectRecord) {
      Ext.Msg.alert('알림', '수주내역을 선택하세요.');
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WSA423');
    if (!childNode) {
      onCreateTap('WSA423', '표준원가대비 제조원가');
      tabPanel.getActiveTab().getController().rSelectRecord = me.rSelectRecord;
      tabPanel
        .getActiveTab()
        .getController()
        .onViewOne(me.rSelectRecord.get('ITEM_CODE'));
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
        .onViewOne(me.rSelectRecord.get('ITEM_CODE'));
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
        toDate.setDate(toDate.getDate() - 1);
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

  onView_SearchField: function (btn) {
    var me = this;

    // var search1 = me.getView().down('#serchCustName').getValue(),
    var search2 = me.getView().down('#SearchItem').getValue(),
      search3 = me.getView().down('#serchOrderNo').getValue();
    // search4 = me.getView().down('#serchPoNo').getValue();

    if (search2 || search3) {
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
    me.getView().down('#serchOrderNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlant').getValue(), //사업장
      opt2 = me.getView().down('#tfSaleManName').getValue(), //영업담당자
      opt3 = me.getView().down('#cboOrderGbn2').getValue(), //수주구분
      opt4 = me.getView().down('#cboShipGbn').getValue(), //출고상태
      opt5 = me.getView().down('#serchCustName').getValue(), //거래처
      opt6 = me.getView().down('#cboOrderStatus').getValue(), //수주상태
      opt7 = me.getView().down('#cbf_Issue').getValue(), //이슈 건만 보기
      opt8 = me.getView().down('#cbf_OrderCancel').getValue(); //수주취소건 미조회

    if (opt1 || opt2 || opt3 || opt4 || opt5 || opt6 || opt7 || opt8) {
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

    // me.getView().down('#cboPlant').setValue(gPlantCode);
    me.getView().down('#cboOrderGbn2').setValue(null);
    me.getView().down('#tfSaleManName').setValue(null);
    me.getView().down('#tfSaleManCode').setValue(null);
    me.getView().down('#cboShipGbn').setValue(null);
    me.getView().down('#cboOrderStatus').setValue(null);
    me.getView().down('#cbf_Issue').setValue(null);
    me.getView().down('#cbf_OrderCancel').setValue('1');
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

  // 저장 => 세부정보
  onReg: function () {
    var me = this;
    var isThare = false;

    const store = me.getViewModel().getStore('store_01');

    store.each(function (record) {
      if (record.get('SELECT')) {
        isThare = true;
      }
    });

    if (!isThare) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요.'),
      );
      return;
    }

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/PR/WPR530/jvWPR538_01_IUD',
      params: {
        TSA308VO: Ext.encode(me.onItemsTSA308()),
      },
      success: function (response) {
        me.getView().getEl().unmask();
        var obj = response.responseText
          ? Ext.JSON.decode(response.responseText)
          : response.responseJson;
        if (obj && obj.success == 'false') {
          Ext.MessageBox.show({
            title: TITLE_ERROR,
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }
        showToast(TITLE_INFO, MESSAGE_REG);
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onItemsTSA308: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('store_01');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.dirty) {
        record.set(
          'PROD_PLAN_END_DATE_1',
          Ext.util.Format.date(record.get('PROD_PLAN_END_DATE'), 'Ymd'),
        ); // 납기일
        record.set(
          'PROD_PLAN_END_DATE2_1',
          Ext.util.Format.date(record.get('PROD_PLAN_END_DATE2'), 'Ymd'),
        ); // 납기일
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');
        items.push(record.data);
      }
    }

    return items;
  },
});
