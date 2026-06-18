/***************************************************************************
 * 프로그램명 : 영업관리> 출고관리 > invoice 등록
 * 파  일  명 : WSA421Controller.js
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.06
 * 수정이력 
 *    1.
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : invoice 등록 화면 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA420.WSA421Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA421',

  rSelect: 0,
  rSelectRecord: false, // 선택된 레코드 (수주정보 grid(좌측))
  rShipplanSeq: false,
  rOrderNo: false,
  rClickRecord: false,
  invoiceRecord: false,
  NAMES: [],
  SIZES: [],
  TYPES: [],
  array_: [],
  arrayDocu: '',
  LS_GROUP: false,
  roomID: false,
  rClickField: false,

  init: function () {
    this.control({
      WSA421_VW: {
        boxready: 'onBoxReady',
      },
      'WSA421_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WSA421_VW menu textfield': {
        focusenter: this.onFocusEnter,
      },
      'WSA421_VW #gridInvoiceInfor': {
        select: this.onSelect,
      },
      'WSA421_VW #gridInvoiceItem': {
        cellclick: 'onCellClickDetail',
      },
      'WSA421_VW #detailGrid': {
        beforeedit: this.onBeforeEdit,
        edit: this.onEdit,
      },
      'WSA421_VW textfield': {
        keypress: this.onKeyPress,
      },
      'WSA421_VW button': {
        click: this.onBtnClick,
      },
      'WSA421_VW form textfield': {
        keydown: this.onKeyDown,
        //change: this.onChange_tf (확인해보기)
      },
      'WSA421_VW form combo': {
        //change: this.onChange_tf,
        select: this.onSelect_Combo,
      },
      'WSA421_VW #detailGrid textfield': {
        keydown: this.onKeyDown,
      },
      'WSA421_VW checkboxfield': {
        //change: this.onChange (확인해보기)
      },
      'WSA421_VW #df_SHIPPING_PLAN_DATE': {
        //select: this.onSelect_Combo
      },
    });
  },

  onBoxReady: function () {
    var me = this;
  },

  onSet_LocalStorage: function () {
    var me = this;

    me.LS_GROUP = window.localStorage.getItem('WSA421_VW');
  },

  onLoad_WCO109_Win: function () {
    var me = this;

    var store = me.getViewModel().getStore('EmptyStore');

    var LS_val;
    if (me.LS_GROUP != null) {
      //로컬스토리지
      LS_val = me.LS_GROUP;
    } else {
      LS_val = '';
    }

    store.load({
      params: {
        SYSTEM_GBN: 'B',
        DUTY_GBN_CODE: '001',
        DUTY_GBN_SEQ: LS_val,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }

          me.roomID = records[0].get('ROOMID');
        }
      },
    });
  },

  onForGridCol: function () {
    var me = this;

    var grid = me.getView().down('#detailGrid');

    for (var i = 0; i < grid.columns.length; i++) {
      me.array_.push(
        grid.getColumnManager().headerCt.gridDataColumns[i].initialConfig,
      );
    }
  },

  onSetCombo_SHIP_GBN: function () {
    var me = this;

    var store = me.getViewModel().getStore('storeCombo_ShipGbn');
    store.load({
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  uLSetSalesCharge: function () {
    var me = this;
    var store = me.getViewModel().getStore('SalesChargeStore');
    var nCustomerCode = me.getView().down('#regCustCode').getValue();

    store.load({
      params: {
        CUSTOMER_CODE: nCustomerCode,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length != 0) {
            me.getView()
              .down('#regChargeName')
              .setValue(records[0].get('CHARGE_EMP_ANME')); //담당자 이름
            me.getView()
              .down('#regChargeCode')
              .setValue(records[0].get('CHARGE_EMP_CODE')); //담당자코드
          } else {
            me.getView().down('#regChargeName').setValue(gBaseName); //담당자 이름
            me.getView().down('#regChargeCode').setValue(gUserId); //담당자코드
          }
        }
      },
    });
  },

  onSumAmt: function () {
    var me = this;

    var store = me.getViewModel().getStore('storeInvoiceItem');
    var orderAmt = 0;
    var orderTaxAmt = 0;
    var orderTotalAmt = 0;
    var form = me.getView().down('#formMain').getForm();

    try {
      var MisuAmt = form.findField('MISU_AMT').getValue();

      for (var i = 0; i < store.getCount(); i++) {
        var record = store.getAt(i);

        orderAmt = orderAmt + record.get('ORDER_AMOUNT');
        orderTaxAmt = orderTaxAmt + record.get('VAT_AMOUNT');
      }

      form.findField('M_ORDER_AMOUNT').setValue(orderAmt);
      form.findField('M_VAT_AMOUNT').setValue(orderTaxAmt);
      form.findField('M_TOTAL_AMOUNT').setValue(orderTaxAmt + orderAmt);
      if (MisuAmt != 0) {
        form.findField('MISU_AMT').setValue(MisuAmt - orderTaxAmt - orderAmt);
      }
    } catch (e) {}
  },
  onLastSumAmt: function () {
    var me = this;
    //부가세합계금액 필드 수장시 합계금액 다시계산;
    var form = me.getView().down('#formMain').getForm();
    var MisuAmt = form.findField('MISU_AMT').getValue();

    var orderAmt = form.findField('M_ORDER_AMOUNT').getValue();
    var orderTaxAmt = form.findField('M_VAT_AMOUNT').getValue();
    var MisuAmt = form.findField('MISU_AMT').getValue();
    form.findField('M_TOTAL_AMOUNT').setValue(orderTaxAmt + orderAmt);

    if (MisuAmt != 0) {
      form.findField('MISU_AMT').setValue(MisuAmt - orderTaxAmt - orderAmt);
    }
  },

  onChange_ORDER_UNIT_QTY: function (field, value, oldValue) {
    var me = this;

    var grid = field.up('grid');
    var sm = grid.getSelectionModel().getSelection()[0];

    var MAX_ORDER_QTY = sm.get('MAX_ORDER_QTY');
    var MIN_ORDER_QTY = sm.get('MIN_ORDER_QTY');
    if (MAX_ORDER_QTY > 0 && MIN_ORDER_QTY > 0) {
      if (value < MIN_ORDER_QTY) {
        Ext.Msg.alert('알림', '등록된 최소수량보다 작습니다.');
        return;
      } else if (value > MAX_ORDER_QTY) {
        Ext.Msg.alert('알림', '등록된 최대수량보다 큽니다.');
        return;
      }
    }
  },

  onBeforeEdit: function (editor, context, eOpts) {
    var me = this;

    var vOrderGubun1 = me.getView().down('#cbo_ORDER_GUBUN1').getValue();
    var vCurrency = me.getView().down('#cboCurrency').getValue();

    if (vCurrency || vOrderGubun1 == '002') {
      if (me.getView().down('#nf_CURRENCY_RATE').getValue() == 0) {
        Ext.Msg.alert('알림', '환율을 입력하세요.');
        return false;
      }

      if (
        context.field == 'ESTIMATE_PRICE' ||
        context.field == 'ORDER_PRICE' ||
        context.field == 'NEGO_AMOUNT' ||
        context.field == 'ORDER_AMOUNT' ||
        context.field == 'VAT_AMOUNT' ||
        context.field == 'TOTAL_AMOUNT'
      ) {
        return false;
      }
    } else {
      if (
        context.field == 'ORDER_FOR_PRICE' ||
        context.field == 'ORDER_FOR_AMOUNT'
      ) {
        return false;
      }
    }

    if (context.record.get('TAXBILL_FLAG')) {
      return false;
    }
  },

  onEdit: function (editor, context, eOpts) {
    var me = this;

    if (editor.grid.itemId == 'gridInvoiceItem') {
      // 수량, 수주단가 변경시
      if (context.field == 'SHIP_ORDER_QTY') {
        var me = this;

        if (me.getView().down('#cboCurrency').getValue()) {
          // var currencyRate = me.getView().down('#nf_CURRENCY_RATE').getValue();
          var currencyRate = me.getView().down('CURRENCY_RATE').getValue();

          context.record.set(
            'ORDER_FOR_AMOUNT',
            context.record.get('ORDER_FOR_PRICE') *
              context.record.get('ORDER_UNIT_QTY'),
          );

          context.record.set(
            'ORDER_AMOUNT',
            context.record.get('ORDER_FOR_AMOUNT') * currencyRate,
          );
          context.record.set(
            'TOTAL_AMOUNT',
            context.record.get('ORDER_FOR_AMOUNT') * currencyRate,
          );

          context.record.set(
            'ORDER_PRICE',
            context.record.get('ORDER_AMOUNT') /
              context.record.get('ORDER_UNIT_QTY'),
          );
        } else {
          context.record.set(
            'ORDER_UPRICE_QTY',
            context.record.get('ORDER_UNIT_QTY'),
          );

          var qty = context.record.get('ORDER_UPRICE_QTY');
          var uprice = context.record.get('ORDER_PRICE');

          if (
            context.record.get('VAT_FLAG') == '1' &&
            context.record.get('VAT_INC_FLAG') == '0'
          ) {
            var orderAmount = Math.round(
              ((context.record.get('ORDER_PRICE') *
                context.record.get('ORDER_UPRICE_QTY')) /
                11) *
                10,
            );
            context.record.set('ORDER_AMOUNT', orderAmount);
            context.record.set(
              'VAT_AMOUNT',
              context.record.get('ORDER_PRICE') *
                context.record.get('ORDER_UPRICE_QTY') -
                orderAmount,
            );
            context.record.set(
              'TOTAL_AMOUNT',
              context.record.get('ORDER_PRICE') *
                context.record.get('ORDER_UPRICE_QTY'),
            );
          } else if (
            context.record.get('VAT_FLAG') == '1' &&
            context.record.get('VAT_INC_FLAG') == '1'
          ) {
            context.record.set('ORDER_AMOUNT', Math.round(qty * uprice));
            context.record.set('VAT_AMOUNT', Math.round(qty * uprice * 0.1));
            context.record.set(
              'TOTAL_AMOUNT',
              context.record.get('ORDER_AMOUNT') +
                context.record.get('VAT_AMOUNT'),
            );
          } else {
            context.record.set('ORDER_AMOUNT', Math.round(qty * uprice));
            context.record.set('VAT_AMOUNT', 0);
            context.record.set(
              'TOTAL_AMOUNT',
              context.record.get('ORDER_AMOUNT') +
                context.record.get('VAT_AMOUNT'),
            );
          }
        }
        me.onSumAmt();
      }

      // 네고금액 계산
      if (context.field == 'ESTIMATE_PRICE' || context.field == 'ORDER_PRICE') {
        context.record.set(
          'NEGO_AMOUNT',
          context.record.get('ESTIMATE_PRICE') -
            context.record.get('ORDER_PRICE') <
            0
            ? 0
            : context.record.get('ESTIMATE_PRICE') -
                context.record.get('ORDER_PRICE'),
        );
      }

      // 원화금액, 외화금액 계산
      if (context.field == 'ORDER_FOR_PRICE') {
        var currencyRate = me.getView().down('#nf_CURRENCY_RATE').getValue();

        context.record.set(
          'ORDER_FOR_AMOUNT',
          context.value * context.record.get('ORDER_UNIT_QTY'),
        );

        context.record.set(
          'ORDER_AMOUNT',
          context.record.get('ORDER_FOR_AMOUNT') * currencyRate,
        );
        context.record.set(
          'TOTAL_AMOUNT',
          context.record.get('ORDER_FOR_AMOUNT') * currencyRate,
        );

        context.record.set(
          'ORDER_PRICE',
          context.record.get('ORDER_AMOUNT') /
            context.record.get('ORDER_UNIT_QTY'),
        );

        me.onSumAmt();
      }
    }
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      if (
        textfield.itemId == 'serchCustName' ||
        textfield.itemId == 'serchShipOrderNo' ||
        textfield.itemId == 'serchSaleCustName'
      ) {
        var btn = me.getView().down('#btn_Search');
        this.onView_SearchField(btn);
      } else if (
        textfield.itemId == 'txtCustItemCode' &&
        textfield.getValue().length > 0
      ) {
        var customerCode = me.getView().down('#regCustCode').getValue();
        var DelCustCode = me.getView().down('#regDelCustCode').getValue();
        var SalCustCode = me.getView().down('#regSelCustCode').getValue();

        if (customerCode == '') {
          Ext.Msg.alert('알림', '수주처를 선택하세요');
          return;
        } else if (DelCustCode == '') {
          showToast('알림', '납품처를 미리 선택하세요.');
          return;
        } else if (SalCustCode == '') {
          showToast('알림', '매출처를 미리 선택하세요.');
          return;
        }

        var vatGbn = me.getView().down('#cboVatGbn').getValue();
        var VatInFlag = me.getView().down('#cboVatInFlag').getValue();
        var VatFlag = me.getView().down('#cboVatFlag').getValue();

        if (vatGbn == '') {
          showToast('알림', '부가세 종류를 선택하세요.');
          return;
        } else if (VatInFlag == '') {
          showToast('알림', '부가세 포함여부를 선택하세요.');
          return;
        } else if (VatFlag == '') {
          showToast('알림', '부가세 여부를 선택하세요.');
          return;
        }
        var custItemCode = textfield.getValue();

        me.onExchangeItemCode(customerCode, custItemCode);
      }
    }
  },

  // 신규 btn 기능
  onNew: function () {
    var me = this;

    var form = me.getView().down('#formMain');

    form.getForm().findField('OPMAN_NAME').setValue(gBaseName);
    form.getForm().findField('OPMAN_NAME').originalValue = gBaseName;

    form.reset(); // 세부정보 폼 초기화

    var tabpanel = me.getView().down('#tabpanelMain');
    tabpanel.setActiveTab(0);

    for (var i = 0; i < tabpanel.items.length; i++) {
      var tabs = tabpanel.items.items[i];
      tabs.setDisabled(i > 0 ? true : false);
    }

    me.getView().down('#gridInvoiceItem').getStore().removeAll(); // invoice grid 초기화
    me.getView().down('#gridPacking').getStore().removeAll(); // Packing grid 초기화

    var btn_OptionAllReset = me.getView().down('#btn_OptionAllReset');
    me.onReset_OptionAllField(btn_OptionAllReset);

    me.getView()
      .down('#gridInvoiceInfor')
      .getSelectionModel()
      .deselect(me.rSelect);

    me.rSelect = 0;
    me.rSelectRecord = false;
    me.rOrderNo = false;
    me.invoiceRecord = false;
  },

  // 좌측 grid(INVOICE 정보) 조회 기능
  onView: function () {
    var me = this;

    var grid = me.getView().down('#gridInvoiceInfor');
    var store = me.getViewModel().getStore('storeInvoiceInfor');

    store.load({
      params: {
        SHIP_ORDER_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd',
        ), // 수주일
        SHIP_ORDER_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd',
        ), // 수주일
        SHIPPLAN_SEQ: me.getView().down('#serchShipOrderNo').getValue(), // 출고의뢰번호
        CUST_NAME: me.getView().down('#serchCustName').getValue(), // 거래처통합검색
        SALE_CUST_NAME: me.getView().down('#serchSaleCustName').getValue(), // 품목통합검색
        PLANT_CODE: me.getView().down('#cboPlantCode').getValue()
          ? me.getView().down('#cboPlantCode').getValue().toString()
          : '', // 선택사항 - 사업장
        ORDER_GUBUN: me.getView().down('#cboOrderGbn2').getValue()
          ? me.getView().down('#cboOrderGbn2').getValue()
          : '', // 선택사항 - 회계구분
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            me.onNew();
            me.getView().getEl().unmask();
            return;
          }

          const findRecord = store.findRecord(
            'SHIPPLAN_SEQ',
            me.rShipplanSeq ? me.rShipplanSeq : '',
            0,
            false,
            false,
            true,
          );
          me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

          grid.setSelection(me.rSelectRecord);
          grid.getView().focusRow(me.rSelectRecord, true);

          // form 세부정보 조회
          //me.onViewFormMain();

          // [tab] => Invoice grid
          me.onViewInvoiceItems();
          // [tab] => Packing grid
          me.onViewPackingList();
          me.getView().getEl().unmask();
        }
      },
    });
  },

  // Invoice 현황에서 넘어오는 출고의뢰번호 조회
  onView2: function (pShipOrderNo) {
    var me = this;

    var grid = me.getView().down('#gridInvoiceInfor');
    var store = this.getViewModel().getStore('storeInvoiceInfor');

    // pShipOrderNo 값을 검색 필드에 세팅
    me.getView().down('#serchShipOrderNo').setValue(pShipOrderNo);
    me.getView().down('#btn_SearchMain').setText('검색어 설정됨');

    store.load({
      params: {
        SHIP_ORDER_DATE_FROM: '',
        SHIP_ORDER_DATE_TO: '',
        SHIPPLAN_SEQ: pShipOrderNo, // 출고의뢰번호
        CUST_NAME: '',
        SALE_CUST_NAME: '',
        PLANT_CODE: '',
        ORDER_GUBUN: '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            me.onNew();
            return;
          }

          const findRecord = store.findRecord(
            'SHIPPLAN_SEQ',
            me.rShipplanSeq ? me.rShipplanSeq : '',
            0,
            false,
            false,
            true,
          );
          me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

          grid.setSelection(me.rSelectRecord);
          grid.getView().focusRow(me.rSelectRecord, true);

          // form 세부정보 조회
          //me.onViewFormMain();

          // [tab] => Invoice grid
          me.onViewInvoiceItems();
          // [tab] => Packing grid
          me.onViewPackingList();
        }
      },
    });
  },

  // form 세부정보 조회
  onViewFormMain: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeFormMain'); // 세부정보 (form)

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SHIPPLAN_SEQ: me.rShipplanSeq,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }
        }
      },
    });
  },

  // tab => Invoice grid 조회
  onViewInvoiceItems: function () {
    var me = this;

    var grid = me.getView().down('#gridInvoiceItem');
    var store = me.getViewModel().getStore('storeInvoiceItem'); // Invoice grid

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        // SHIPPLAN_SEQ: me.rShipplanSeq,
        SHIP_ORDER_NO: me.rSelectRecord.get('SHIP_ORDER_NO'),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }
        }
      },
    });
  },

  // tab => Packing List 조횐
  onViewPackingList: function () {
    var me = this;

    var grid = me.getView().down('#gridPacking');
    var store = me.getViewModel().getStore('gridStorePacking'); // Packing

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        //SHIPPLAN_SEQ: me.rShipplanSeq,
        SHIP_ORDER_NO: me.rSelectRecord.get('SHIP_ORDER_NO'),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }
        }
      },
    });
  },

  // 삭제 btn
  onDelete: function (btn) {
    var me = this;

    let isThere = false;
    let delItems = [];
    let items = [];

    const store = me.getViewModel().getStore('storeInvoiceItem'); // Invoice store
    const storePacking = me.getViewModel().getStore('gridStorePacking'); // PackingList store

    // Invoice 탭
    store.each(function (record) {
      if (record.get('SELECT')) {
        isThere = true;

        record.set('FACTORY_CODE', gFactoryCode);
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'D');

        delItems.push(record);
        items.push(record.data);
      }
    });

    //PackingList 탭
    storePacking.each(function (record) {
      if (record.get('DELETE')) {
        isThere = true;

        record.set('FACTORY_CODE', gFactoryCode);
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'D');

        delItems.push(record);
        items.push(record.data);
      }
    });

    if (!isThere) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID); // 공통JS => 대상 선택 알림
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(MESSAGE_DELETE_GRID),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (mag) {
        if (mag === 'yes') {
          me.onTSA406_DELETE();
        }
      },
    });
  },
  // 삭제 기능
  onTSA406_DELETE: function () {
    var me = this;

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA421_02_D',
      params: {
        TSA406VO: Ext.encode(me.onItemsTSA406_D()),
        TSA406PVO: Ext.encode(me.onItemsTSA406P_D()),
      },
      success: function (response) {
        // me.getView().getEl().unmask();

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
          me.getView().getEl().unmask();
          return;
        }

        showToast(TITLE_INFO, MESSAGE_DELETE);
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },
  // tab => 수주품목 grid [params]
  onItemsTSA406_D: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('storeInvoiceItem');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('SELECT')) {
        record.set('OPMAN_CODE', gUserId);
        record.set(
          'SHIP_REQ_DATE2',
          Ext.util.Format.date(record.get('SHIP_REQ_DATE'), 'Ymd'),
        ); // 납기일
        record.set('FACTORY_CODE', gFactoryCode);
        record.set('IUD', 'D');
        items.push(record.data);
      }
    }
    return items;
  },

  // tab => Packing grid [params]
  onItemsTSA406P_D: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('gridStorePacking');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('DELETE')) {
        record.set('OPMAN_CODE', gUserId);
        record.set('FACTORY_CODE', gFactoryCode);
        record.set('IUD', 'D');
        items.push(record.data);
      }
    }
    return items;
  },

  onDetailView: function (value) {
    var me = this;

    var grid = me.getView().down('#detailGrid');
    var gridId = grid.itemId;

    var store = me.getViewModel().getStore('storeInvoiceItem');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        //				MAIN_MENU: 'QC',
        //				SUB_MENU: '411',
        FORM_ID: 'WSA421_VW',
        DEPTH: 'TAB_1',
        GRID_ID: gridId,
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length > 0) {
            var columns = records[0].data['COLUMN_INFO'];
            //						var columns_ = columns.substring(1,145);
            //						columns = columns.replace(columns_, "");
            columns = columns.replace('""', '');

            grid.reconfigure(undefined, JSON.parse(columns));
          }

          me.onDetailView_Data(value);
        }
      },
    });
  },

  onDetailView_Data: function (value) {
    var me = this;

    var ORDER_NO = me.getView().down('#regOrderNo').getValue();

    var grid = me.getView().down('#detailGrid');
    var store = me.getViewModel().getStore('gridStore_DetailList');
    store.load({
      params: {
        ORDER_NO: ORDER_NO,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }

          var isThere = false;
          store.each(function (record) {
            if (record.get('TAXBILL_FLAG')) {
              isThere = true;
            }
          });

          var form = me.getView().down('#formMain');
          form.getForm().findField('SHIPMENT_DATE').setReadOnly(isThere);
          form
            .getForm()
            .findField('CURRENCY_CODE')
            .getTrigger('clear').hideOnReadOnly = isThere;
          form.getForm().findField('CURRENCY_CODE').setReadOnly(isThere);
          form.getForm().findField('CURRENCY_RATE').setReadOnly(isThere);
          form.getForm().findField('M_VAT_GBN').setReadOnly(isThere);
          form.getForm().findField('M_VAT_INC_FLAG').setReadOnly(isThere);
          form.getForm().findField('M_VAT_FLAG').setReadOnly(isThere);
        }
      },
    });
  },

  onOrderHistory: function () {
    var me = this;
    var FROM_DATE = Ext.util.Format.date(
      me.getView().down('#dtFromdate2').getValue(),
      'Ymd',
    );
    var TO_DATE = Ext.util.Format.date(
      me.getView().down('#dtTodate2').getValue(),
      'Ymd',
    );
    var CUSTOMER_CODE = me.getView().down('#regCustCode').getValue();
    var MATERIAL_NAME = me.getView().down('#txt_itemName').getValue();

    var store = this.getViewModel().getStore('gridStore_OrderHistory');
    store.load({
      params: {
        FROM_DATE: FROM_DATE,
        TO_DATE: TO_DATE,
        CUSTOMER_CODE: CUSTOMER_CODE,
        MATERIAL_NAME: MATERIAL_NAME,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }
        }
      },
    });
  },

  onFileView: function (orderNo) {
    var me = this;
    var ORDER_NO = orderNo;

    var store = this.getViewModel().getStore('gridStore_FileList');
    store.load({
      params: {
        ORDER_NO: ORDER_NO,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }
        }
      },
    });
  },

  // gridCusinfo 그리드 select
  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rSelectRecord = record;
    me.rShipplanSeq = record.get('SHIPPLAN_SEQ');
    me.rOrderNo = record.get('ORDER_NO');

    var tabpanel = me.getView().down('#tabpanelMain');

    for (var i = 0; i < tabpanel.items.length; i++) {
      var tabs = tabpanel.items.items[i];
      tabs.setDisabled(false);
    }

    var form = me.getView().down('#formMain');

    if (me.rSelectRecord) {
      form.getForm().loadRecord(me.rSelectRecord);

      // form.getForm().findField('SHIP_ORDER_NO').setReadOnly(true); // 출고의뢰번호
      form.getForm().findField('SHIPPLAN_SEQ').setReadOnly(true);
      form.getForm().findField('OPMAN_NAME').setReadOnly(true); //작성자

      me.onViewInvoiceItems(); // [tab] Invoice 그리드
      me.onViewPackingList(); // [tab] PackingList 그리드
    }
  },

  // gridInvoiceItem 그리드 cellclick_CNT
  onCellClickDetail: function (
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

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex; // 다시 열었을 경우 상태 유지 관련...???

    if (dataIndex == 'CNT') {
      me.rClickRecord = record;
      me.onOpenWindowCNT(); // K/D 정보 win창 열기
    }
  },

  onList_TaxPlan: function (record) {
    var me = this;

    var store = me.getViewModel().getStore('gridStore_TaxPlan');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        ORDER_NO: record.get('M_ORDER_NO'),
        ORDER_HISTNO: record.get('M_ORDER_HISTNO'),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onInit_TaxPlan();
            return;
          }
        }
      },
    });
  },

  onInit_TaxPlan: function () {
    var me = this;

    var grid = me.getView().down('#grid_TaxPlan');
    var store = me.getViewModel().getStore('gridStore_TaxPlan');

    var arrayRecords = [];
    for (var i = 0; i < 3; i++) {
      var record = {
        FACTORY_CODE: gFactoryCode,
        ORDER_NO: me.rSelectRecord.get('M_ORDER_NO'),
        ORDER_HISTNO: me.rSelectRecord.get('M_ORDER_HISTNO'),
        TAX_PLAN_SEQNO: 0,
        TAX_PLAN_DATE: '',
        TAX_PLAN_AMOUNT: 0,
        TAX_PLAN_BIGO: '',
      };
      arrayRecords.push(record);
    }

    store.add(arrayRecords);
    // grid.setStore()
  },

  onSet_SalesMan2: function (record) {
    var me = this;

    me.getView()
      .down('#image_User')
      .setSrc(Ext.manifest.imageUrl + 'userImage/' + record.get('EMPLOYEE_NO'));

    var panel = me.getView().down('#panel_UserInfo');
    panel.removeAll();
    panel.add({
      xtype: 'label',
      padding: '0 0 3 0',
      html:
        '<span style="font-weight:bold;color:#3867E8;">[영업담당]</span><br>' +
        record.get('LEVEL_NAME') +
        ' ' +
        record.get('BASE_NAME') +
        '<br>' +
        record.get('DEPARTMENT_NAME') +
        ' / ' +
        record.get('PLANT_NAME'),
    });
  },

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_AddMaterial': {
        // 품목추가
        me.onBtn_AddMaterial(btn);
        break;
      }
      case 'btnCopy': {
        me.onBtn_CopyMaterial(btn); // 선택품목 수주복사
        break;
      }
      case 'filefield': {
        var OrderNo = me.getView().down('#regOrderNo').getValue();

        if (OrderNo == '') {
          Ext.Msg.alert('알림', '수주를 먼저 등록하세요.');
          return;
        }
        var fileType = me.getView().down('#cboFileType').getValue();

        if (fileType == '') {
          Ext.Msg.alert('알림', '접수방법을 먼저 선택하세요.');
          return;
        }
        break;
      }
      case 'btn_HisitemAdd': {
        me.onBtn_HisitemAdd(btn); // 선택품목 수주복사
        break;
      }
      case 'btn_Grid': {
        me.onSaveGridColumns(); // 그리드 양식저장
        break;
      }
      case 'btn_Grid_init': {
        me.onInitGridColumns(); // 그리드 양식초기화
        break;
      }
      case 'AL_SET': {
        if (me.getView().down('#regOrderNo').getValue() == '') {
          showToast('알림', '수주정보를 조회하세요.');
          return;
        }

        var LS_val;
        if (me.LS_GROUP != null) {
          //로컬스토리지
          LS_val = me.LS_GROUP;
        } else {
          LS_val = '';
        }

        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.common.window.WCO109_Window');
          win.getController().pCtrl = me;
          win.getController().pParam1 = 'B'; // 시스템
          win.getController().pParam2 = '001'; // 통보업무
          win.getController().pParam3 = LS_val; // 수신그룹명코드
          win.on('close', function () {
            me.onLoad_WCO109_Win();
          });
        }
        win.show();
        //				win.getController().onView();

        break;
      }
      case 'ALARM': {
        if (me.getView().down('#regOrderNo').getValue() == '') {
          showToast('알림', '수주정보를 조회하세요.');
          return;
        }

        if (!me.LS_GROUP) {
          showToast('알림', '통보설정을 하세요.');
          return;
        }
        me.onOrderMSGSend();
        break;
      }

      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 수주일 적용
        break;
      }
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn); // 등록일 적용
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

      case 'btn_RegTax': {
        me.onBtn_RegTax(btn); // 계산서 발행예정 저장
        break;
      }

      case 'btn_CiNo': {
        me.onBtn_CiNo(btn); // C/I No 자동 생성
        break;
      }

      case 'btn_PiNo': {
        me.onBtn_PiNo(btn); // Pi No 자동 생성
        break;
      }

      case 'btn_SyncPacking': {
        me.onBtn_SyncPacking(btn); // invoice 동기화
        break;
      }

      case 'btn_DeletePacking': {
        me.onBtn_DeletePacking(btn); // Packing 삭제
        break;
      }

      case 'btn_OptionAllReset': {
        me.onReset_OptionAllField(btn); // 모든 옵션 초기화
        break;
      }

      case 'btn_ShipReqDate': {
        me.onSetShipReqDate(btn); // 출고요청일
        break;
      }

      case 'btn_ShipReqDateNull': {
        me.onSetShipReqDateNull(btn); // 출고요청일
        break;
      }
    }
  },

  // 모든 옵션  초기화
  onReset_OptionAllField: function (btn) {
    var me = this;

    const toolbar = btn.up('toolbar');
    const menus = [];

    toolbar.query('button').forEach(function (button) {
      var menuCmp = button.getMenu ? button.getMenu() : button.menu;
      if (menuCmp) {
        // // 1. 날짜 메뉴라면 gubun을 '00'으로 세팅하고 onSet_BtnText 호출
        // if (button.dfLink) {
        //     me.onSet_BtnText(button, replaceLocale(button.text.split(' ')[0]), button.menu.items.items[0], true);
        // } else {
        menus.push(menuCmp);
        // }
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

    // 사업장 초기세팅
    // me.getView().down('#cboPlantCode').setValue(gPlantCode);
  },

  /* 
        Buyer과 Consignee 동일한 C/I No를 사용한다.
        ex) 24-SS-0000 자동생성
            연도- 거래처 약어 - consignee의 순번
     */
  onBtn_CiNo: function (btn) {
    var me = this;

    if (!me.rSelectRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요'),
      );
      return;
    }

    if (
      !me.getView().down('#CUSTOMER_CODE').getValue() ||
      me.getView().down('#CUSTOMER_CODE').getValue() == ''
    ) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(
          'Buyer 거래처 정보가 없습니다. <br> Buyer 거래처를 선택해주세요.',
        ),
      );
      return;
    }

    if (
      !me.getView().down('#CONSIGNEE_CODE').getValue() ||
      me.getView().down('#CONSIGNEE_CODE').getValue() == ''
    ) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(
          'Consignee 거래처 정보가 없습니다. <br> Consignee 거래처를 선택해주세요.',
        ),
      );
      return;
    }

    if (me.getView().down('#CI_NO').getValue() != '') {
      // if (me.rSelectRecord.get('CONSIGNEE_CODE') != me.getView().down('#CONSIGNEE_CODE').getValue()) {
      //     Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('Consignee 정보가 변경되었습니다. 저장 후, C/I No를 재생성 해주세요.'));
      //     return;
      // }
      // if (me.rSelectRecord.get('CONSIGNEE_CODE') == me.getView().down('#CONSIGNEE_CODE').getValue()) {
      //     Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('거래처 정보가 변경된 내역이 없습니다.'));
      //     return;
      // }
    }

    const form = me.getView().down('#formMain').getForm();

    me.getView().getEl().mask(replaceLocale('C/I No 생성중..'));

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA421_01_IUD',
      params: {
        TSA405CIVO: Ext.encode(me.onItemsTSA405CI(form)), // 메인 폼데이터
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
        showToast(TITLE_INFO, 'C/I No 생성되었습니다.');
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  /* 
        PI NO 생성
        ex) SW-I-00001 자동생성
     */
  onBtn_PiNo: function (btn) {
    var me = this;

    if (!me.rSelectRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요'),
      );
      return;
    }

    if (
      !me.getView().down('#CUSTOMER_CODE').getValue() ||
      me.getView().down('#CUSTOMER_CODE').getValue() == ''
    ) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(
          'Buyer 거래처 정보가 없습니다. <br> Buyer 거래처를 선택해주세요.',
        ),
      );
      return;
    }

    if (
      !me.getView().down('#CONSIGNEE_CODE').getValue() ||
      me.getView().down('#CONSIGNEE_CODE').getValue() == ''
    ) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale(
          'Consignee 거래처 정보가 없습니다. <br> Consignee 거래처를 선택해주세요.',
        ),
      );
      return;
    }

    if (me.getView().down('#PI_NO').getValue() != '') {
      Ext.MessageBox.show({
        title: replaceLocale('P/I No'),
        msg: replaceLocale('P/I No 재생성 하시겠습니까?'),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        fn: function (msg) {
          if (msg == 'yes') {
            me.onRegPINo();
          }
        },
      });
      return;
    }

    me.onRegPINo();
  },

  onRegPINo: function () {
    var me = this;
    const form = me.getView().down('#formMain').getForm();

    me.getView().getEl().mask(replaceLocale('P/I No 생성중..'));

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA421_01_IUD',
      params: {
        TSA405PIVO: Ext.encode(me.onItemsTSA405CI(form)), // 메인 폼데이터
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
        showToast(TITLE_INFO, 'P/I No 생성되었습니다.');
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  // 세부정보 저장 [params]
  onItemsTSA405CI: function (form) {
    var me = this;
    const values = form.getValues();

    values.IUD = 'IU';
    values.OPMAN_CODE = gUserId;
    values.FACTORY_CODE = gFactoryCode;
    values.OPMAN_CODE2 = gUserId;

    return values;
  },

  // Invoice 동기화 (변경: packing 등록화면에 등록된 packing 정보)
  onBtn_SyncPacking: function (btn) {
    var me = this;
    var invoiceStore = me.getViewModel().getStore('storeInvoiceItem'); //invoice store
    var packingStore = me.getViewModel().getStore('gridStorePacking'); //Packing store
    var regPacking = false;

    if (!me.rSelectRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요'),
      );
      return;
    }

    for (var i = 0; i < packingStore.getCount(); i++) {
      var rec = packingStore.getAt(i);
      if (rec.get('SHIP_PACKING_SEQNO')) {
        regPacking = true;
      }
    }

    if (packingStore.getCount() > 0) {
      Ext.MessageBox.show({
        title: replaceLocale('알림'),
        msg: replaceLocale(
          'Packing 정보가 있습니다. <br>다시 Packing 동기화를 하시겠습니까?',
        ),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        fn: function (btn) {
          if (btn == 'yes') {
            if (regPacking) {
              Ext.Msg.alert(
                replaceLocale(TITLE_INFO),
                replaceLocale('재 동기화는 삭제후 진행해주세요. '),
              );
              return;
            } else {
              if (packingStore.getCount() > 0) {
                packingStore.removeAll();
                packingStore.clearData();
              }

              me.onsetPacking(); // Packing 정보 재세팅
            }
          }
        },
      });
    } else {
      me.onsetPacking(); // Packing 정보 세팅
    }
  },

  onsetPacking: function () {
    var me = this;
    var store = me.getViewModel().getStore('storePackingInfor');
    var packingStore = me.getViewModel().getStore('gridStorePacking'); //Packing store

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SHIP_ORDER_NO: me.rSelectRecord.get('SHIP_ORDER_NO'), // 출고의뢰번호 //SHIPPLAN_sEQ 넘기는건 더 테스트 필요
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            Ext.Msg.alert(
              replaceLocale('알림'),
              replaceLocale('등록된 Packing 정보가 없습니다.'),
            );
            return;
          }

          var arrayRecords = [];
          for (var i = 0; i < records.length; i++) {
            var record = records[i];
            // 중복레코드 방지로 인해 조건 사용(순번)
            // if (!packingStore.findRecord('SHIP_ORDER_SEQNO', record.get('SHIP_ORDER_SEQNO'), 0, false, false, true)) {
            //     arrayRecords.push(cRecord);
            // }
            console.log(record);

            // record.set('BOX_QTY', '', { dirty: false });
            record.set('BOX_SIZE', record.get('BOX_SIZE')); //박스 사이즈
            record.set('QTY_NAME', record.get('QTY_NAME')); //박스 사이즈
            record.set('NET_WEIGHT', record.get('BOX_WEIGHT'));
            record.set('CT_NO', record.get('CT_NO'));
            record.set('BOX_QTY', record.get('BOX_QTY'));

            arrayRecords.push(record);
          }

          packingStore.add(arrayRecords);
        }
      },
    });
  },

  onBtn_RegTax: function (btn) {
    var me = this;

    var grid = btn.up('grid');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('TAX_PLAN_DATE') || rec.get('TAX_PLAN_AMOUNT')) {
        if (rec.get('TAX_PLAN_DATE')) {
          if (rec.get('TAX_PLAN_AMOUNT') == 0) {
            onCellEditFocus2(i, 'TAX_PLAN_AMOUNT', grid);
            return;
          }
        }

        if (rec.get('TAX_PLAN_AMOUNT') > 0) {
          if (!rec.get('TAX_PLAN_DATE')) {
            onCellEditFocus2(i, 'TAX_PLAN_DATE', grid);
            return;
          }
        }
      }

      rec.set('OPMAN_CODE', gUserId);
      rec.set('IUD', 'IU');
    }

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
        store.reload();
      },
      callback: function () {},
    });
  },

  // 수주일, 등록일
  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '수주일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '등록일', menu);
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

  // 상세조건 => 검색어
  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#serchCustName').getValue(), // 거래처통합검색
      search2 = me.getView().down('#serchSaleCustName').getValue(), // 품목통합검색
      search3 = me.getView().down('#serchShipOrderNo').getValue(); // 출고의뢰번호

    if (search1 || search2 || search3) {
      btn.up('button').setText('검색어 설정됨');
    } else {
      btn.up('button').setText('검색어');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  // 상세조건 => 검색어 초기화
  onReset_SearchField: function (btn) {
    var me = this;

    btn.up('button').setText('검색어');

    me.getView().down('#serchCustName').setValue('');
    me.getView().down('#serchSaleCustName').setValue('');
    me.getView().down('#serchShipOrderNo').setValue('');
  },

  // 상세조건 => 선택사항 조회
  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlantCode').getValue(),
      opt2 = me.getView().down('#cf_Expansion').getValue(),
      opt3 = me.getView().down('#cboOrderGbn2').getValue(),
      opt4 = me.getView().down('#cbo_OrderGubun1').getValue(),
      opt5 = me.getView().down('#cbo_OrderGubun2').getValue(),
      opt6 = me.getView().down('#cbo_OrderGubun3').getValue();

    if (opt1 || opt2 || opt3 || opt4 || opt5 || opt6) {
      btn.up('button').setText('선택사항 설정됨');
    } else {
      btn.up('button').setText('선택사항');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  // 상세조건 => 선택사항 초기화
  onReset_OptionField: function (btn) {
    var me = this;

    btn.up('button').setText('선택사항');

    me.getView().down('#cboPlantCode').setValue(gPlantCode);
    me.getView().down('#cbo_OrderGubun1').setValue(null);
    me.getView().down('#cbo_OrderGubun2').setValue(null);
    me.getView().down('#cbo_OrderGubun3').setValue(null);
    me.getView().down('#cboOrderGbn2').setValue(null);
    me.getView().down('#cf_Expansion').setValue(false);
  },

  onInitGridColumns: function () {
    var me = this;

    var grid = me.getView().down('#detailGrid');
    var gridId = grid.itemId;

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/common/jvGrid_Columns_IUD',
      method: 'POST',
      params: {
        FACTORY_CODE: gFactoryCode,
        //				MAIN_MENU: 'QC',
        //				SUB_MENU: '411',
        FORM_ID: 'WSA421_VW',
        DEPTH: 'TAB_1',
        GRID_ID: gridId,
        COLUMN_INFO: JSON.stringify(me.array_).replace(/\\/gi, ''),
        OPMAN_CODE: gUserId,
      },
      success: function (response) {
        Ext.Msg.alert('알림', '그리드 양식을 초기화 하였습니다.');
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
        );
        return;
      },
    });
  },

  // 그리드 양식 저장
  onSaveGridColumns: function () {
    var me = this;

    var grid = me.getView().down('#detailGrid');
    var gridId = grid.itemId;

    var array = [];
    for (var i = 0; i < grid.columns.length; i++) {
      if (i > 0) {
        array.push(
          grid.getColumnManager().headerCt.gridDataColumns[i].initialConfig,
        );
      }
      //			array.push(grid.lockedGrid.getColumnManager().headerCt.gridDataColumns[i].initialConfig);
    }

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/common/jvGrid_Columns_IUD',
      method: 'POST',
      params: {
        FACTORY_CODE: gFactoryCode,
        //				MAIN_MENU: 'QC',
        //				SUB_MENU: '411',
        FORM_ID: 'WSA421_VW',
        DEPTH: 'TAB_1',
        GRID_ID: gridId,
        COLUMN_INFO: JSON.stringify(array).replace(/\\/gi, ''),
        OPMAN_CODE: gUserId,
      },
      success: function (response) {
        Ext.Msg.alert('알림', '그리드 양식을 저장 하였습니다.');
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
        );
        return;
      },
    });
  },

  onBtn_HisitemAdd: function (btn) {
    var me = this;
    var date = getServerDateSync();
    var form = me.getView().down('#formMain');

    var storeHis = me.getView().down('#historyGrid').getStore();
    var storeDetail = me.getView().down('#detailGrid').getStore();

    storeHis.each(function (record) {
      if (record.get('CHECK_FLAG')) {
        record.set('SHIPPING_QTY', 0);
        record.set('OPMAN_NAME', '');
        record.set('OPMAN_CODE', '');
        record.set('OPTIME', '');
        record.set('CHECK_FLAG', false);
        record.set('ADD_ORDER_FLAG', false);
        record.set('CUST_ITEM_CODE', '');
        record.commit();
        record.set('DELIVERY_DATE', date);
        storeDetail.add(record);
      }
    });

    me.onSumAmt();
  },

  onBtn_CopyMaterial: function (btn) {
    var me = this;
    var date = getServerDateSync();
    var form = me.getView().down('#formMain');
    form.getForm().findField('formMain').setReadOnly(false);
    form.getForm().findField('M_ORDER_DATE').setReadOnly(false);

    me.getView().down('#regOrderNo').setValue('');
    me.getView().down('#dtOrderDate').setValue(date);
    me.getView().down('#dtDeliveryDate').setValue(date);
    var store = me.getView().down('#detailGrid').getStore();

    store.each(function (record) {
      if (!record.get('CHECK_FLAG')) {
        store.remove(record);
      } else {
        record.set('DELIVERY_DATE', date);
        record.set('ADD_ORDER_FLAG', false);
      }
    });

    me.onSumAmt();
  },

  Before_onBtn_AddMaterial: function (btn) {
    var me = this;

    var store = me.getView().down('#detailGrid').getStore();

    var record = {
      FACTORY_CODE: gFactoryCode,
      MATERIAL_CODE: '',
      SEARCH_ITEM_NAME: '',
      DELIVERY_DATE: me.getView().down('#dtDeliveryDate').getValue(),
      DELETE_FLAG: '0',
      ORDER_SEQNO: 0,
      CUST_ITEM_CODE: '',
      ORDER_UPRICE_UNIT: '',
      SAVE_TIME_STOCK_QTY: 0,
      ESTIMATE_COMPANY: '',
      REMARK: '',
      DELIVERY_CUSTOMER: me.getView().down('#regDelCustCode').getValue(),
      DEL_CUSTOMER_NAME: me.getView().down('#regDelCustName').getValue(),
      SALES_CUSTOMER_CODE: me.getView().down('#regSelCustCode').getValue(),
      SAL_CUSTOMER_NAME: me.getView().down('#regSelCustName').getValue(),

      SHIP_GBN: me.getView().down('#cboShipGbn').getValue()
        ? me.getView().down('#cboShipGbn').getValue()
        : '',
      VAT_GBN: me.getView().down('#cboVatGbn').getValue(),
      PROD_FLAG: '0',

      ORDER_UNIT_QTY: 0,
      BOXCAN_QTY: 0,
      PALLETE_QTY: 0,
      KG_QTY: 0,
      ORDER_UPRICE_QTY: 0,

      ORDER_UNIT: '003',
      ORDER_UPRICE_UNIT: '003',
      ORDER_PRICE: 0,
      VAT_FLAG: me.getView().down('#cboVatFlag').getValue(),
      VAT_INC_FLAG: me.getView().down('#cboVatInFlag').getValue(),

      ORDER_FOR_PRICE: 0,
      ORDER_FOR_AMOUNT: 0,
      PR: '',
      ESTIMATE_AMOUNT: 0,
      NEGO_AMOUNT: 0,

      CHECK_FLAG: false,
      ADD_ORDER_FLAG: false,
    };

    store.add(record);
  },

  // 품목명(column) keyup
  onKeyUpMaterial: function (field, event) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onSearchCustomer(field);
    }
  },
  // btn => 품목 추가
  onBtn_AddMaterial: function (btn) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddMaterial');

    win.getController().pCtrl = me;
    win.getController().pLocation = btn.up('grid');
    win.getController().pSingleFlag = false; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부
    win.show();
  },
  //품목추가 btn => 품목명 win창(2) multi
  onSetMultiMaterial: function (grid, pStore) {
    var me = this;

    var store = grid.getStore();

    pStore.each(function (record, index) {
      const findRecord = store.findRecord(
        'MATERIAL_CODE',
        record.get('MATERIAL_CODE').trim(),
        0,
        false,
        false,
        true,
      );

      if (!findRecord) {
        var record = {
          MATERIAL_CODE: record.get('MATERIAL_CODE').trim(), // 품목코드
          MATERIAL_NAME: record.get('MATERIAL_NAME').trim(), // 품목명
          MATERIAL_SPEC: record.get('MATERIAL_SPEC').trim(), // 규격
          UNIT: record.get('UNIT').trim(), //단위
          PART_NO: record.get('PART_NO').trim(), //PART_NO
          ITEM_KIND_NAME1: record.get('ITEM_KIND_NAME1').trim(), //대분류
          IUD: 'IU',
          //WAREHOUSE_NAME: record.get('WAREHOUSE_NAME') ? record.get('WAREHOUSE_NAME') : '', //창고
        };
        store.add(record);

        grid.setSelection(store.getCount() - 1);
        grid.getView().focusRow(store.getCount() - 1, true);
      }
    });
  },

  onSearchTrigger: function (field) {
    var me = this;
    var form = field.up('form').getForm();

    switch (field.itemId) {
      case 'CURRENCY_RATE':
      case 'CURRENCY_RATE2': {
        if (field.getValue()) {
          me.onGetTodayCurrencyRate(form, field.itemId);
        }
        break;
      }
    }
  },

  onCurrencyRateChange: function (field, newValue, oldValue) {
    if (newValue === oldValue) return;

    var me = this;
    var currencyRate = Number(newValue || 0);

    var grid = me.getView().down('#gridInvoiceItem');
    if (!grid) return;

    var store = grid.getStore();
    if (!store || store.getCount() === 0) return;

    store.each(function (record) {
      var qty = Number(record.get('SHIP_ORDER_QTY') || 0);
      var fu = Number(record.get('F_UPRICE') || 0);
      var fu2 = Number(record.get('F_UPRICE2') || 0);

      record.set({
        F_AMOUNT: qty * fu,
        F_AMOUNT2: qty * fu2,
        ORDER_PRICE: fu * currencyRate,
        ORDER_AMOUNT: qty * fu * currencyRate,
      });
    });
  },

  // 세부정보 form => win창 트리거 관련
  onClearTrigger: function (field) {
    var me = this;

    var grid = field.up('grid');
    //    	var store = grid.getStore();

    switch (field.itemId) {
      case 'INCOTERMS': {
        // INCOTERMS
        field.setValue('');
        me.getView().down('#INCOTERMS').setValue('');
        field.getTrigger('clear').hide();
        break;
      }
      case 'tf_PAYMENT_CODTN': {
        // INCOTERMS
        field.setValue('');
        me.getView().down('#tf_PAYMENT_CODTN').setValue('');
        field.getTrigger('clear').hide();
        break;
      }

      case 'regDelCustName': {
        field.setValue('');
        field.tagValue = '';
        //		    	me.getView().down('#regDelCustCode').setValue('');
        //		    	field.getTrigger('clear').hide();
        break;
      }
      case 'regOutputCustName': {
        field.setValue('');
        me.getView().down('#regOutputCustCode').setValue('');
        field.getTrigger('clear').hide();
        break;
      }
      case 'regSelCustName': {
        field.setValue('');
        me.getView().down('#regSelCustCode').setValue('');
        field.getTrigger('clear').hide();
        break;
      }
      case 'regChargeName': {
        field.setValue('');
        me.getView().down('#regChargeCode').setValue('');
        field.getTrigger('clear').hide();
        break;
      }
      case 'cboCurrency': {
        field.setValue('');
        field.up('form').getForm().findField('ORDER_GUBUN1').setValue('001');
        field.up('form').getForm().findField('M_VAT_INC_FLAG').setValue('1');
        field.up('form').getForm().findField('M_VAT_FLAG').setValue('1');
        field.up('form').getForm().findField('CURRENCY_RATE').setValue(0);

        var grid = me.getView().down('#detailGrid');
        var store = grid.getStore();

        store.each(function (record) {
          record.set(
            'VAT_INC_FLAG',
            field.up('form').getForm().findField('M_VAT_INC_FLAG').getValue(),
          ); // 부가세여부
          record.set(
            'VAT_FLAG',
            field.up('form').getForm().findField('M_VAT_FLAG').getValue(),
          ); // 부가세구분

          record.set('ESTIMATE_PRICE', 0);
          record.set('ORDER_PRICE', 0);
          record.set('NEGO_AMOUNT', 0);
          record.set('ORDER_AMOUNT', 0);
          record.set('VAT_AMOUNT', 0);
          record.set('TOTAL_AMOUNT', 0);

          record.set('ORDER_FOR_PRICE', 0);
          record.set('ORDER_FOR_AMOUNT', 0);
        });
        break;
      }
    }
  },

  onChange_tf: function (field, value) {
    var me = this;

    switch (field.name) {
      case 'M_DELIVERY_DATE': {
        var grid = me.getView().down('#detailGrid');
        var store = grid.getStore();
        for (var i = 0; i < store.getCount(); i++) {
          var record = store.getAt(i);
          record.set('DELIVERY_DATE', value);
        }
        break;
      }
      case 'M_CUSTOMER_NAME': {
        if (value.length > 0) {
          field.getTrigger('search').hide();
          field.getTrigger('clear').show();
        } else {
          field.getTrigger('search').show();
          field.getTrigger('clear').hide();

          me.onRemove_FieldValue(field);
        }
        break;
      }

      case 'M_SALE_CHARGE_NAME': {
        if (value.length > 0) {
          field.getTrigger('search').hide();
          field.getTrigger('clear').show();
        } else {
          field.getTrigger('search').show();
          field.getTrigger('clear').hide();

          me.onRemove_FieldValue(field);
        }
        break;
      }
      case 'M_VAT_AMOUNT': {
        me.onLastSumAmt();
        break;
      }
      case 'M_SHIP_GBN': {
        var grid = me.getView().down('#detailGrid');
        var store = grid.getStore();
        for (var i = 0; i < store.getCount(); i++) {
          var record = store.getAt(i);
          record.set('SHIP_GBN', value);
          //
        }
        break;
      }
      case 'CURRENCY_CODE': {
        if (value && value.length > 0) {
          field.getTrigger('clear').show();
        } else {
          field.getTrigger('clear').hide();
        }

        me.getView().down('#df_Currency').setHidden(!value);
        break;
      }
    }
  },

  onSet_AutoEdit: function (dataIndex, value) {
    var me = this;

    var grid = me.getView().down('#detailGrid');
    var store = grid.getStore();

    store.each(function (record, index) {
      if (dataIndex == 'VAT_FLAG') {
        if (value == '2' || value == '3') {
          record.set('VAT_INC_FLAG', '1');
          record.set('VAT_AMOUNT', 0);
          record.set('TOTAL_AMOUNT', record.get('ORDER_AMOUNT'));
        } else if (value == '1') {
          record.set('VAT_INC_FLAG', '0');
          record.set('VAT_AMOUNT', record.get('ORDER_AMOUNT') * 0.1);
          record.set(
            'TOTAL_AMOUNT',
            record.get('ORDER_AMOUNT') + record.get('ORDER_AMOUNT') * 0.1,
          );
        }
        me.onSumAmt();
      }

      if (dataIndex == 'VAT_INC_FLAG') {
        if (value == '1') {
          record.set('VAT_AMOUNT', 0);
          record.set('TOTAL_AMOUNT', record.get('ORDER_AMOUNT'));
        } else if (value == '0') {
          record.set('VAT_AMOUNT', record.get('ORDER_AMOUNT') * 0.1);
          record.set(
            'TOTAL_AMOUNT',
            record.get('ORDER_AMOUNT') + record.get('ORDER_AMOUNT') * 0.1,
          );
        }
        me.onSumAmt();
      }
    });
  },

  onChange: function (field, value) {
    var me = this;

    var cf_Expansion = me.getView().down('#cf_Expansion').getValue();
    var treepanel = me.getView().down('#gridInvoiceInfor');

    if (treepanel.getStore().getCount() == 0) {
      return;
    }

    if (cf_Expansion) {
      treepanel.expandAll();
    } else {
      treepanel.collapseAll();
    }
  },

  onRemove_FieldValue: function (field) {
    var me = this;

    var form = field.up('form').getForm();
    field.setValue('');

    if (field.name == 'M_SALE_CHARGE_NAME') {
      form.findField('M_SALE_CHARGE').setValue('');
      form.findField('M_SALE_CHARGE').tagfield = '';
    } else if (field.name == 'M_CUSTOMER_NAME') {
      form.findField('M_CUSTOMER_CODE').setValue('');
    } else if (field.name == 'M_SALE_CHARGE_NAME') {
      form.findField('M_SAL_CUST_CODE').setValue('');
    }
  },

  // 수주품목 grid => K/D 정보 (win)
  onOpenWindowCNT: function (btn) {
    var me = this;

    if (
      me.rClickRecord.get('CNT') == '설정됨' ||
      me.rClickRecord.get('DIVIDED')
    ) {
      var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW');
      win.getController().pCtrl = me;
      win.getController().rSelectRecord = me.rSelectRecord;
      win.getController().rClickRecord = me.rClickRecord;
      win.show();
    }
  },

  // 세부정보 form =>  win창 열기(1)
  onOpenWindow: function (field) {
    var me = this;

    if (field.itemId == 'DELIVERY_LOCATION') {
      var win = Ext.create('iPlusERP.view.common.window.FrmSY113_Window');
      win.getController().pCtrl = me; // 호출한 부모 컨트롤
      win.getController().pLocation = field;
      win.getController().pSingleFlag = '1'; // 싱글선택 유무
      win.getController().pParam1 = '815'; // 파라미터1
      win.getController().pParam2 = ''; // 파라미터2
      win
        .down('grid')
        .setTitle(
          'INCOTERMS ' +
            replaceLocale(' 선택') +
            '<span style="font-size:12px;">(' +
            replaceLocale('공통코드') +
            ':815' +
            ')',
        );
      win.show();
      win.getController().onView();
    } else if (field.itemId == 'PAYMENT_MEMO') {
      //결제조건
      var win = Ext.create('iPlusERP.view.common.window.FrmSY113_Window');

      win.getController().pCtrl = me; // 호출한 부모 컨트롤
      win.getController().pLocation = field;
      win.getController().pSingleFlag = '1'; // 싱글선택 유무
      win.getController().pParam1 = '816'; // 파라미터1
      win.getController().pParam2 = ''; // 파라미터2
      win
        .down('grid')
        .setTitle(
          '결제조건 ' +
            replaceLocale(' 선택') +
            '<span style="font-size:12px;">(' +
            replaceLocale('공통코드') +
            ':816' +
            ')',
        );
      win.show();
      win.getController().onView();
    } else if (field.itemId == 'CARRIAGE_ITEM') {
      //선적방법
      var win = Ext.create('iPlusERP.view.common.window.FrmSY113_Window');
      win.getController().pCtrl = me; // 호출한 부모 컨트롤
      win.getController().pLocation = field;
      win.getController().pSingleFlag = '1'; // 싱글선택 유무
      win.getController().pParam1 = '817'; // 파라미터1
      win.getController().pParam2 = ''; // 파라미터2
      win
        .down('grid')
        .setTitle(
          '선적방법 ' +
            replaceLocale(' 선택') +
            '<span style="font-size:12px;">(' +
            replaceLocale('공통코드') +
            ':817' +
            ')',
        );
      win.show();
      win.getController().onView();
    } else if (field.itemId == 'LOADING') {
      //Loading
      var win = Ext.create('iPlusERP.view.common.window.FrmSY113_Window');

      win.getController().pCtrl = me; // 호출한 부모 컨트롤
      win.getController().pLocation = field;
      win.getController().pSingleFlag = '1'; // 싱글선택 유무
      win.getController().pParam1 = '813'; // 파라미터1
      win.getController().pParam2 = ''; // 파라미터2
      win
        .down('grid')
        .setTitle(
          'Loading ' +
            replaceLocale(' 선택') +
            '<span style="font-size:12px;">(' +
            replaceLocale('공통코드') +
            ':813' +
            ')',
        );
      win.show();
      win.getController().onView();
    } else if (field.itemId == 'DESTINATION') {
      //Destination
      var win = Ext.create('iPlusERP.view.common.window.FrmSY113_Window');

      win.getController().pCtrl = me; // 호출한 부모 컨트롤
      win.getController().pLocation = field;
      win.getController().pSingleFlag = '1'; // 싱글선택 유무
      win.getController().pParam1 = '814'; // 파라미터1
      win.getController().pParam2 = ''; // 파라미터2
      win
        .down('grid')
        .setTitle(
          'Destination ' +
            replaceLocale(' 선택') +
            '<span style="font-size:12px;">(' +
            replaceLocale('공통코드') +
            ':814' +
            ')',
        );
      win.show();
      win.getController().onView();
    } else if (field.itemId == 'SALE_EMP_NAME') {
      // 담당자 정보 => 영업담당
      const win = Ext.create('iPlusERP.view.common.window.AddUsers');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = true; // 단일여부
      win.getController().pOverapFlag = false; // 중복여부

      win.show();
      win.setTitle('영업 담당 추가');
    } else if (
      field.itemId == 'CONSIGNEE_ENG_NAME' ||
      field.itemId == 'CUSTOMER_ENG_NAME'
    ) {
      // buyer 거래처 // Consignee 거래처
      const win = Ext.create('iPlusERP.view.common.window.AddCustomer');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().rWinApplyFlag = true;
      // win.getController().onSetSearchName(field.getValue());
      win.show();
      win.setTitle('거래처 추가');
    } else if (field.itemId == 'WAREHOUSE_NAME') {
      // 수주품목 grid => 창고column
      const win = Ext.create('iPlusERP.view.CO.WCO100.WCO104_WIN01');

      win.getController().pCtrl = me;
      win.getController().pLocation = field.up('grid');
      win.getController().pSingleFlag = '1';
      win.getController().pParam1 = '';
      win.getController().pParam2 = 'WareHouse';
      win.down('#panel_BtnAll').setHidden(true);
      win.down('#grid_02').setHidden(true);
      win.getController().onStoreCombo_02();
      win.show();
    } else if (field.itemId == 'MATERIAL_NAME') {
      // 수주품목 grid => 품목명
      const win = Ext.create('iPlusERP.view.common.window.AddMaterial');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = true; // 단일여부
      win.getController().pOverapFlag = false; // 중복여부
      win.show();
    } else if (field.itemId == 'PROD_DEPT_NAME') {
      // 수주품목 grid => 생산/개발부서
      const win = Ext.create('iPlusERP.view.common.window.AddDept');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.show();
    }
  },
  // win => 세부정보 form => win 창 열기(2)
  onSet_GubunText: function (field, record) {
    var me = this;

    if (field.itemId == 'DELIVERY_LOCATION') {
      // DELIVERY_LOCATION
      me.getView()
        .down('#DELIVERY_LOCATION')
        .setValue(record.get('CODE_NAME').trim());
    } else if (field.itemId == 'PAYMENT_MEMO') {
      // 결제조건
      me.getView()
        .down('#PAYMENT_MEMO')
        .setValue(record.get('CODE_NAME').trim());
    } else if (field.itemId == 'CARRIAGE_ITEM') {
      // 선적방법
      me.getView()
        .down('#CARRIAGE_ITEM')
        .setValue(record.get('CODE_NAME').trim());
    } else if (field.itemId == 'LOADING') {
      // Loading
      me.getView().down('#LOADING').setValue(record.get('CODE_NAME').trim());
    } else if (field.itemId == 'DESTINATION') {
      // Destination
      me.getView()
        .down('#DESTINATION')
        .setValue(record.get('CODE_NAME').trim());
    }
  },
  // Order 내역 불러오기
  onOpenOrderList: function (btn) {
    var me = this;

    // 신규(btn) 또는 빈화면 일 경우 Order 내역을 불러온다
    if (!me.rSelectRecord) {
      const win = Ext.create('iPlusERP.view.SA.WSA320.WSA327_WIN');
      var grid = me.getView().down('#gridInvoiceItem');

      win.getController().pCtrl = me;
      win.getController().pLocation = grid;
      win.getController().onView();
      win.show();
    } else {
      Ext.Msg.alert('알림', '신규 버튼 클릭시 , Order내역 확인 가능합니다.');
      return;
    }
  },

  // Order 내역 불러오기 btn => win창(2) multi
  onSetMultiOrderList: function (grid, pStore, selectItems) {
    var me = this;

    var store = grid.getStore();
    var form = me.getView().down('#formMain');

    selectItems[0].set('PI_NO', '');
    for (var i = 0; i < pStore.getCount(); i++) {
      var record = pStore.getAt(i);

      if (record.get('SELECT')) {
        const findOrderno = store.findRecord(
          'ORDER_NO',
          record.get('ORDER_NO').trim(),
          0,
          false,
          false,
          true,
        );
        const findRecord = store.findRecord(
          'ORDER_SEQNO',
          record.get('ORDER_SEQNO').trim(),
          0,
          false,
          false,
          true,
        );

        form.getForm().loadRecord(selectItems[0]);

        // 신규코드
        var exist = store.findBy(function(r) {
          return (
              r.get('ORDER_NO') === record.get('ORDER_NO').trim() &&
              r.get('ORDER_SEQNO') === record.get('ORDER_SEQNO').trim()
          );
        });

        if (exist !== -1) continue;

        var rec = {
          ORDER_NO: record.get('ORDER_NO').trim(), // 수주번호
          ITEM_CODE: record.get('ITEM_CODE').trim(), // 품목코드
          MATERIAL_NAME: record.get('MATERIAL_NAME').trim(), // 품목명
          MATERIAL_SPEC: record.get('MATERIAL_SPEC').trim(), // 규격
          UNIT: record.get('UNIT_NAME').trim(), // 단위
          DESC1: record.get('DESC1').trim(), // DESC1
          DESC2: record.get('DESC2').trim(), // DESC2
          DIVIDED: record.get('DIVIDED'), // K/D
          CNT: record.get('CNT').trim(), // K/D정보
          WAREHOUSE_NAME: record.get('WAREHOUSE_NAME').trim(), // 창고
          WAREHOUSE_CODE: record.get('WAREHOUSE_CODE').trim(), // 창고
          DELIVERY_DATE: record.get('DELIVERY_DATE'), // 납기일
          PLANT_CODE: record.get('PLANT_CODE').trim(), // 사업장
          BIGO: record.get('BIGO').trim(), // 주문개요
          BOX_METHOD: record.get('BOX_METHOD').trim(), // 포장방법
          REMARK: record.get('REMARK').trim(), // 비고
          ORDER_HISTNO: record.get('ORDER_HISTNO').trim(),
          ORDER_SEQNO: record.get('ORDER_SEQNO').trim(),
          CUSTOMER_CODE: record.get('CUSTOMER_CODE').trim(),
          CUST_ORDER_NO: record.get('CUST_ORDER_NOD').trim(),
          CONSIGNEE_ORDER_NO: record.get('CONSIGNEE_ORDER_NOD').trim(),
          CUST_ORDER_NOB: record.get('CUST_ORDER_NO').trim(),
          ORDER_AMOUNT: record.get('ORDER_AMOUNT').trim(),
          ORDER_PRICE: record.get('ORDER_PRICE').trim(),
          ORDER_QTY: record.get('ORDER_QTY').trim(),
          SHIP_ORDER_QTY: record.get('ORDER_QTY').trim(),

          SAVE_TIME_STOCK_QTY:
              record.get('PLANT_CODE').trim() == 'CNT'
                  ? record.get('SAVE_TIME_STOCK_QTY')
                  : record.get('SAVE_TIME_STOCK_QTY2'),

          F_UPRICE: record.get('F_UPRICE'),
          F_AMOUNT: record.get('F_AMOUNT'),
          F_UPRICE2: record.get('F_UPRICE2'),
          F_AMOUNT2: record.get('F_AMOUNT2'),
          INSPECT_REQ_FLAG: '1', // 항상 체크
          IUD: 'IU',
          INCOTERMS: record.get('INCOTERMS'),
          DELIVERY_LOCATION: record.get('DELIVERY_LOCATION'),
          PAYMENT1: record.get('PAYMENT1'),
          PAYMENT2: record.get('PAYMENT2'),
          PAYMENT_MEMO: record.get('PAYMENT_MEMO'),
          CARRIAGE_ITEM: record.get('CARRIAGE_ITEM'),
          TRANSHIP: record.get('TRANSHIP'),
          PATIALSHIP: record.get('PATIALSHIP'),
          LOADING: record.get('LOADING'),
          CARRIAGE_CHARGE: record.get('CARRIAfGE_CHARGE'),
          DESTINATION: record.get('DESTINATION'),
          PRESIDENT_ITEM: record.get('PRESIDENT_ITEM'),
          TRAN_METHOD: record.get('TRAN_METHOD'),

          CUST_CHARGE: record.get('CUST_CHARGE'),
          CURRENCY_CODE: record.get('CURRENCY_CODE'),
          CUST_TEL: record.get('CUST_TEL'),
          CURRENCY_RATE: record.get('CURRENCY_RATE'),
        };
        // 신규코드

        // 원래코드
        // if (!findRecord || (!findOrderno && findRecord)) {
        //   var rec = {
        //     ORDER_NO: record.get('ORDER_NO').trim(), // 수주번호
        //     ITEM_CODE: record.get('ITEM_CODE').trim(), // 품목코드
        //     MATERIAL_NAME: record.get('MATERIAL_NAME').trim(), // 품목명
        //     MATERIAL_SPEC: record.get('MATERIAL_SPEC').trim(), // 규격
        //     UNIT: record.get('UNIT_NAME').trim(), // 단위
        //     DESC1: record.get('DESC1').trim(), // DESC1
        //     DESC2: record.get('DESC2').trim(), // DESC2
        //     DIVIDED: record.get('DIVIDED'), // K/D
        //     CNT: record.get('CNT').trim(), // K/D정보
        //     WAREHOUSE_NAME: record.get('WAREHOUSE_NAME').trim(), // 창고
        //     WAREHOUSE_CODE: record.get('WAREHOUSE_CODE').trim(), // 창고
        //     DELIVERY_DATE: record.get('DELIVERY_DATE'), // 납기일
        //     PLANT_CODE: record.get('PLANT_CODE').trim(), // 사업장
        //     BIGO: record.get('BIGO').trim(), // 주문개요
        //     BOX_METHOD: record.get('BOX_METHOD').trim(), // 포장방법
        //     REMARK: record.get('REMARK').trim(), // 비고
        //     ORDER_HISTNO: record.get('ORDER_HISTNO').trim(),
        //     ORDER_SEQNO: record.get('ORDER_SEQNO').trim(),
        //     CUSTOMER_CODE: record.get('CUSTOMER_CODE').trim(),
        //     CUST_ORDER_NO: record.get('CUST_ORDER_NOD').trim(),
        //     CONSIGNEE_ORDER_NO: record.get('CONSIGNEE_ORDER_NOD').trim(),
        //     CUST_ORDER_NOB: record.get('CUST_ORDER_NO').trim(),
        //     ORDER_AMOUNT: record.get('ORDER_AMOUNT').trim(),
        //     ORDER_PRICE: record.get('ORDER_PRICE').trim(),
        //     ORDER_QTY: record.get('ORDER_QTY').trim(),
        //     SHIP_ORDER_QTY: record.get('ORDER_QTY').trim(),
        //
        //     SAVE_TIME_STOCK_QTY:
        //       record.get('PLANT_CODE').trim() == 'CNT'
        //         ? record.get('SAVE_TIME_STOCK_QTY')
        //         : record.get('SAVE_TIME_STOCK_QTY2'),
        //
        //     F_UPRICE: record.get('F_UPRICE'),
        //     F_AMOUNT: record.get('F_AMOUNT'),
        //     F_UPRICE2: record.get('F_UPRICE2'),
        //     F_AMOUNT2: record.get('F_AMOUNT2'),
        //     INSPECT_REQ_FLAG: '1', // 항상 체크
        //     IUD: 'IU',
        //     INCOTERMS: record.get('INCOTERMS'),
        //     DELIVERY_LOCATION: record.get('DELIVERY_LOCATION'),
        //     PAYMENT1: record.get('PAYMENT1'),
        //     PAYMENT2: record.get('PAYMENT2'),
        //     PAYMENT_MEMO: record.get('PAYMENT_MEMO'),
        //     CARRIAGE_ITEM: record.get('CARRIAGE_ITEM'),
        //     TRANSHIP: record.get('TRANSHIP'),
        //     PATIALSHIP: record.get('PATIALSHIP'),
        //     LOADING: record.get('LOADING'),
        //     CARRIAGE_CHARGE: record.get('CARRIAfGE_CHARGE'),
        //     DESTINATION: record.get('DESTINATION'),
        //     PRESIDENT_ITEM: record.get('PRESIDENT_ITEM'),
        //     TRAN_METHOD: record.get('TRAN_METHOD'),
        //
        //     CUST_CHARGE: record.get('CUST_CHARGE'),
        //     CURRENCY_CODE: record.get('CURRENCY_CODE'),
        //     CUST_TEL: record.get('CUST_TEL'),
        //     CURRENCY_RATE: record.get('CURRENCY_RATE'),
        //   };
        // }
        // 원래코드

        if (store.getCount() >= 1 && selectItems.length >= 1) {
          me.invoiceRecord = store.getAt(0);

          for (var j = 0; j < selectItems.length; j++) {
            // if (me.invoiceRecord.get('CUST_ORDER_NOB') != selectItems[j].get('CUST_ORDER_NO')) {
            if (
              me.invoiceRecord.get('CUSTOMER_CODE') != selectItems[j].get('CUSTOMER_CODE')
            ) {
              Ext.Msg.alert(
                '알림',
                '거래처정보가 다릅니다' +
                  '<br>거래처를 확인 후, 다시 선택해주세요',
              );
              return;
            } else {
              store.add(rec);
            }
          }
          me.invoiceRecord = false;
        } else if (store.getCount() == 0) {
          store.add(rec);
        }
      }
    }
  },

  // win => 거래처 관련
  onSetSingleCustomer: function (field, record) {
    var me = this;

    if (field.itemId == 'CUSTOMER_ENG_NAME') {
      // buyer 거래처
      me.getView()
        .down('#CUSTOMER_ENG_NAME')
        .setValue(record.get('CUSTOMER_NAME').trim());
      me.getView()
        .down('#CUSTOMER_CODE')
        .setValue(record.get('CUSTOMER_CODE').trim());
      me.getView()
        .down('#CUSTOMER_ENG_ADDRESS')
        .setValue(record.get('ADDRESS').trim());
      me.getView()
        .down('#CUSTOMER_CHARGE')
        .setValue(record.get('CUST_CHARGE_NAME').trim());
      me.getView()
        .down('#CUSTOMER_TEL')
        .setValue(record.get('CUST_CHARGE_TEL').trim());
    } else if (field.itemId == 'CONSIGNEE_ENG_NAME') {
      // Consignee 거래처
      me.getView()
        .down('#CONSIGNEE_ENG_NAME')
        .setValue(record.get('CUSTOMER_NAME').trim());
      me.getView()
        .down('#CONSIGNEE_CODE')
        .setValue(record.get('CUSTOMER_CODE').trim());
      me.getView()
        .down('#CONSIGNEE_ENG_ADDRESS')
        .setValue(record.get('ADDRESS').trim());
      me.getView()
        .down('#CONSIGNEE_CHARGE')
        .setValue(record.get('CUST_CHARGE_NAME').trim());
      me.getView()
        .down('#CONSIGNEE_TEL')
        .setValue(record.get('CUST_CHARGE_TEL').trim());
    }
  },
  // win => 영업 담당 추가(2)
  onSetSingleUser: function (field, record) {
    var me = this;

    me.getView()
      .down('#SALE_EMP_NAME')
      .setValue(record.get('BASE_NAME').trim());
    me.getView()
      .down('#SALE_MAN_CODE')
      .setValue(record.get('EMPLOYEE_NO').trim());
    me.getView()
      .down('#SALE_DEPT_NAME')
      .setValue(record.get('DEPARTMENT_NAME').trim());
    me.getView()
      .down('#SALE_DEPT_CODE')
      .setValue(record.get('DEPARTMENT_CODE').trim());
  },
  //win => 품목명 win창(2) single
  onSetSingleMaterial: function (field, record) {
    var me = this;

    var grid = me.getView().down('#gridInvoiceItem'); // 수주품목 grid
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    const findRecord = store.findRecord(
      'MATERIAL_CODE',
      record.get('MATERIAL_CODE').trim(),
      0,
      false,
      false,
      true,
    );
    if (!findRecord) {
      sm.set('ITEM_CODE', record.get('MATERIAL_CODE'));
      sm.set('MATERIAL_NAME', record.get('MATERIAL_NAME'));
      sm.set('MATERIAL_SPEC', record.get('MATERIAL_SPEC'));
      sm.set('UNIT_NAME', record.get('UNIT_NAME'));
    }
  },
  // win => 창고 추가 (2)
  onSet_WORK_Single: function (pRocation, record, Param) {
    var me = this;

    var sm = pRocation.getSelectionModel().getSelection()[0];
    sm.set('WAREHOUSE_CODE', record.get('WAREHOUSE_CODE'));
    sm.set('WAREHOUSE_NAME', record.get('WAREHOUSE_NAME'));
  },
  // win => 생산/개발부서 추가 (2)
  onSetSingleDept: function (field, pRecord) {
    var me = this;

    var grid = me.getView().down('#gridInvoiceItem'); // 수주품목 grid
    var record = grid.getSelectionModel().getSelection()[0];

    record.set('PROD_DEPT', pRecord.get('DEPT_CD'));
    record.set('PROD_DEPT_NAME', pRecord.get('DEPT_NM'));
  },

  onSet_Material_Single: function (grid, record) {
    var me = this;
    var OrderDate = Ext.util.Format.date(
      me.getView().down('#dtOrderDate').getValue(),
      'Ymd',
    );
    //단가단위 및 단가금액가져오기
    Ext.Ajax.request({
      url:
        Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_CustPriceUnit',
      async: false,
      params: {
        ITEM_CODE: record.get('MATERIAL_CODE'),
        CUSTOMER_CODE: me.getView().down('#regCustCode').getValue(),
        D_CUSTOMER_CODE: me.getView().down('#regDelCustCode').getValue(),
        DATE: OrderDate,
      },
      success: function (response) {
        var obj = JSON.parse(response.responseText);

        sm = grid.getSelectionModel().getSelection()[0];

        sm.set('SEARCH_ITEM_NAME', record.get('SEARCH_ITEM_NAME'));
        sm.set('MATERIAL_CODE', record.get('MATERIAL_CODE'));
        sm.set('SAVE_TIME_STOCK_QTY', record.get('NOW_QTY')); // 현재고량 세팅
        if (Number(obj.length) > 0) {
          sm.set('ORDER_UNIT', obj[0].UPRICE_UNIT);
          sm.set('ORDER_UPRICE_UNIT', obj[0].UPRICE_UNIT);
          sm.set('ORDER_PRICE', obj[0].INPUT_UPRICE);
          sm.set('VAT_FLAG', obj[0].VAT_FLAG);
          sm.set('VAT_INC_FLAG', obj[0].VAT_IN_FLAG);
          sm.set('MAX_ORDER_QTY', obj[0].MAX_ORDER_QTY);
          sm.set('MIN_ORDER_QTY', obj[0].MIN_ORDER_QTY);
        }
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '금액정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
        );
        return;
      },
    });
  },

  onSet_Customer_Single: function (location, record) {
    var me = this;

    if (location.itemId == 'regDelCustName') {
      var form = location.up('form').getForm();

      /*form.findField('M_DEL_CUST_NAME').setValue(record.get('CUSTOMER_NAME'));*/
      form.findField('M_DEL_CUST_CODE').setValue(record.get('CUSTOMER_CODE'));

      var grid = me.getView().down('#detailGrid');
      var store = grid.getStore();
      for (var i = 0; i < store.getCount(); i++) {
        var pRecord = store.getAt(i);
        pRecord.set('DEL_CUSTOMER_NAME', record.get('CUSTOMER_NAME'));
        pRecord.set('DELIVERY_CUSTOMER', record.get('CUSTOMER_CODE'));
      }
    } else if (location.itemId == 'col_delcustName') {
      var sm = location.up('grid').getSelectionModel().getSelection()[0];
      sm.set('DELIVERY_CUSTOMER', record.get('CUSTOMER_CODE'));
      sm.set('DEL_CUSTOMER_NAME', record.get('CUSTOMER_NAME'));
    }
  },

  onSetAddrMan: function (
    field,
    cName,
    empCode,
    empName,
    deptCode,
    deptName,
    record,
  ) {
    var me = this;

    var form = field.up('form').getForm();
    if (field.name == 'M_SALE_CHARGE_NAME') {
      form.findField('M_SALE_CHARGE').setValue(empCode);
      form.findField('M_SALE_CHARGE').tagfield = deptCode;
      form.findField('M_SALE_CHARGE_NAME').setValue(empName);

      me.onSet_SalesMan2(record);
    }
  },

  onKeyDown: function (field, event, options) {
    var me = this;

    switch (field.name) {
      case 'M_SALE_CHARGE_NAME': {
        if (event.getKey() == event.ENTER && field.getValue().length > 0) {
          var win;
          if (!win) {
            win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
            win.getController().onSetView(me, field, '');
            win.lookup('tf_02').setValue(field.getValue());
            win.getController().onView();
          }
          win.show();
        }
        break;
      }
      case 'M_CUSTOMER_NAME': {
        if (event.getKey() == event.ENTER && field.getValue().length > 0) {
          var win;
          if (!win) {
            win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
            win.getController().pCtrl = me;
            win.getController().pLocation = field; // field(=textfield전체)를 위치를 win창에 보내기
            win.getController().pParam1 = field.value;
            win.getController().pParam2 = '';
            //						win.getController().onView();
          }
          win.show();
          win.down('#tf_Search').setValue(field.getValue());
          win.getController().onView();
        }
        break;
      }

      case 'col_srchitemName': {
        if (event.getKey() == event.ENTER && field.getValue().length > 0) {
          var custCode = me.getView().down('#regCustCode').getValue();

          if (custCode == '') {
            Ext.Msg.alert('알림', '수주처를 먼저 선택해야 합니다');
            return;
          }

          var grid = field.up('grid');
          var sm = grid.getSelectionModel().getSelection()[0];
          var val = '';
          if (
            sm.get('DELIVERY_CUSTOMER') !=
            me.getView().down('#regDelCustCode').getValue()
          ) {
            val = sm.get('DELIVERY_CUSTOMER');
          } else {
            val = me.getView().down('#regDelCustCode').getValue();
          }

          var win;
          if (!win) {
            win = Ext.create('iPlusERP.view.SA.WSA310.WSA311_WIN01');
            win.getController().pCtrl = me;
            win.getController().pLocation = me.getView().down('#detailGrid');
            win.getController().pParam1 = 'B';
            win.getController().pParam2 = '';
            win.getController().pParam5 = me
              .getView()
              .down('#regCustCode')
              .getValue();
            win.getController().pParam6 = me
              .getView()
              .down('#regCustName')
              .getValue();
            win.getController().pParam7 = '1';
            win.getController().pParam8 = val;
            //						win.getController().onView();
          }
          win.show();
          win.down('#tf_Search').setValue(field.getValue());
          win.getController().onView();
        }
        break;
      }
      case 'col_delcustName': {
        if (event.getKey() == event.ENTER && field.getValue().length > 0) {
          var custCode = me.getView().down('#regCustCode').getValue();

          if (custCode == '') {
            Ext.Msg.alert('알림', '수주처를 먼저 선택해야 합니다');
            return;
          }

          var win;
          if (!win) {
            win = Ext.create('iPlusERP.view.common.window.WSA311_Cust_Window');
            win.getController().pCtrl = me;
            win.getController().pLocation = field;
            win.getController().pParam1 = field.getValue();
            win.getController().pParam2 = '';
            win.getController().pViewFlag = '1';
          }
          win.show();
          win.down('#cboViewFlag').setValue('1');
          win.getController().pCustCode = custCode;
          win.getController().pSingleFlag = '1';
          win.down('#panel_BtnAll').setHidden(true);
          win.down('#grid_02').setHidden(true);
          win.getController().onView();
        }
        break;
      }
      case 'col_salcustName': {
        if (event.getKey() == event.ENTER && field.getValue().length > 0) {
          var custCode = me.getView().down('#regCustCode').getValue();

          if (custCode == '') {
            Ext.Msg.alert('알림', '수주처를 먼저 선택해야 합니다');
            return;
          }

          var win;
          if (!win) {
            win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
            win.getController().pCtrl = me;
            win.getController().pLocation = field; // field(=textfield전체)를 위치를 win창에 보내기
            win.getController().pParam1 = field.getValue();
            win.getController().pParam2 = '';
            //						win.getController().onView();
          }
          win.show();
          win.down('#tf_Search').setValue(field.getValue());
          win.getController().onView();
        }
        break;
      }
    }
  },
  onExchangeItemCode: function (customerCode, custItemCode) {
    var me = this;
    var store = Ext.getStore('common.store_Function');

    store.load({
      url:
        Ext.manifest.api_url +
        '/com/common/jvStoreFunction_Get_Exchange_ItemCode',
      params: {
        CUSTOMER_CODE: customerCode,
        CUST_ITEM_CODE: custItemCode,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length != 0) {
            me.onExchangeItemInfo(records);
          } else {
            Ext.Msg.alert(
              '시스템',
              '현 거래처에 해당 거래처품목코드로 등록된 이큐글로벌품목이 없습니다.<br>기초정보>거래처품목매칭등록 화면에서 확인하세요.',
            );
          }
        } else {
          Ext.Msg.alert(
            '시스템',
            '거래처품목코드를 변환하지 못했습니다.<br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
          );
          return;
        }
      },
    });
  },
  onExchangeItemInfo: function (records) {
    var me = this;
    var record = records[0];

    var store = me.getView().down('#detailGrid').getStore();
    var MaterialNames = '';
    var OrderDate = Ext.util.Format.date(
      me.getView().down('#dtOrderDate').getValue(),
      'Ymd',
    );

    record.set('FACTORY_CODE', gFactoryCode);
    record.set(
      'CUST_ITEM_CODE',
      me.getView().down('#txtCustItemCode').getValue(),
    );
    record.set(
      'DELIVERY_DATE',
      Ext.util.Format.date(
        me.getView().down('#dtDeliveryDate').getValue(),
        'Y-m-d',
      ),
    );
    record.set('DELETE_FLAG', '0');
    record.set('ORDER_SEQNO', 0);

    record.set('ORDER_UPRICE_UNIT', '');
    record.set('SAVE_TIME_STOCK_QTY', record.get('NOW_QTY'));
    record.set('ESTIMATE_COMPANY', '');
    record.set('REMARK', '');

    record.set(
      'DELIVERY_CUSTOMER',
      me.getView().down('#regDelCustCode').getValue(),
    );
    record.set(
      'DEL_CUSTOMER_NAME',
      me.getView().down('#regDelCustName').getValue(),
    );
    record.set(
      'SALES_CUSTOMER_CODE',
      me.getView().down('#regSelCustCode').getValue(),
    );
    record.set(
      'SAL_CUSTOMER_NAME',
      me.getView().down('#regSelCustName').getValue(),
    );

    record.set(
      'SHIP_GBN',
      me.getView().down('#cboShipGbn').getValue()
        ? me.getView().down('#cboShipGbn').getValue()
        : '',
    );
    record.set('VAT_GBN', me.getView().down('#cboVatGbn').getValue());

    record.set('PROD_FLAG', '0');

    record.set('ORDER_UNIT_QTY', 0);
    record.set('BOXCAN_QTY', 0);
    record.set('PALLETE_QTY', 0);
    record.set('KG_QTY', 0);
    record.set('ORDER_UPRICE_QTY', 0);
    record.set('ORDER_PRICE', 0);
    record.set('ORDER_AMOUNT', 0);
    record.set('VAT_AMOUNT', 0);
    record.set('TOTAL_AMOUNT', 0);
    record.set('ORDER_UPRICE_QTY', 0);
    record.set('CHECK_FLAG', false);
    record.set('ADD_ORDER_FLAG', false);

    //단가단위 및 단가금액가져오기
    Ext.Ajax.request({
      url:
        Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_CustPriceUnit',
      async: false,
      params: {
        ITEM_CODE: record.get('MATERIAL_CODE'),
        DATE: OrderDate,
        CUSTOMER_CODE: record.get('SALES_CUSTOMER_CODE'),
      },
      success: function (response) {
        var obj = JSON.parse(response.responseText);

        record.set(
          'ORDER_UNIT',
          Number(obj.length) > 0 ? obj[0].UPRICE_UNIT : '003',
        );
        record.set(
          'ORDER_UPRICE_UNIT',
          Number(obj.length) > 0 ? obj[0].UPRICE_UNIT : '003',
        );
        record.set(
          'ORDER_PRICE',
          Number(obj.length) > 0 ? obj[0].INPUT_UPRICE : 0,
        );
        record.set(
          'VAT_FLAG',
          Number(obj.length) > 0
            ? obj[0].VAT_FLAG
            : me.getView().down('#cboVatFlag').getValue(),
        );
        record.set(
          'VAT_INC_FLAG',
          Number(obj.length) > 0
            ? obj[0].VAT_IN_FLAG
            : me.getView().down('#cboVatInFlag').getValue(),
        );
        record.set(
          'MAX_ORDER_QTY',
          Number(obj.length) > 0 ? obj[0].MAX_ORDER_QTY : '',
        );
        record.set(
          'MIN_ORDER_QTY',
          Number(obj.length) > 0 ? obj[0].MIN_ORDER_QTY : '',
        );
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '금액정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
        );
        return;
      },
    });

    record.commit();
    store.add(record);
  },
  onRegCheck: function (mainStore, detailStore, ORDER_DATE) {
    //유효성 검사var record = store.findRecord('GBN_CODE', value);
    var me = this;

    for (var i = 0; i < detailStore.getCount(); i++) {
      var record = detailStore.getAt(i);
      var grid = me.getView().down('#detailGrid');

      //			grid.getSelectionModel().select(i);
      //			me.isThere = true;

      if (
        Ext.util.Format.date(record.get('DELIVERY_DATE'), 'Ymd') < ORDER_DATE
      ) {
        showToast('알림', '납기일이 수주일보다 이전입니다.');
        onCellEditFocus2(i, 'DELIVERY_DATE', grid);
        //				me.isThere = false;
        return;
      }

      if (record.get('DELIVERY_DATE') == '') {
        showToast('알림', '납기일은 필수입력 사안입니다');
        onCellEditFocus2(i, 'DELIVERY_DATE', grid);
        me.isThere = false;
        return;
      }

      if (me.getView().down('#cboCurrency').getValue()) {
        if (
          me.getView().down('#cbo_ORDER_GUBUN3').value != '001' &&
          me.getView().down('#cbo_ORDER_GUBUN3').value != '003' &&
          me.getView().down('#cbo_ORDER_GUBUN3').value != '006' &&
          me.getView().down('#cbo_ORDER_GUBUN3').value != '007' &&
          record.get('ORDER_FOR_PRICE') == 0
        ) {
          showToast('알림', '단가는 필수입력 사안입니다');
          onCellEditFocus2(i, 'ORDER_FOR_PRICE', grid);
          me.isThere = false;
          return;
        }
      } else {
        if (
          me.getView().down('#cbo_ORDER_GUBUN3').value != '001' &&
          me.getView().down('#cbo_ORDER_GUBUN3').value != '003' &&
          me.getView().down('#cbo_ORDER_GUBUN3').value != '006' &&
          me.getView().down('#cbo_ORDER_GUBUN3').value != '007' &&
          record.get('ORDER_PRICE') == 0
        ) {
          showToast('알림', '단가는 필수입력 사안입니다');
          onCellEditFocus2(i, 'ORDER_PRICE', grid);
          me.isThere = false;
          return;
        }
      }

      if (record.get('ORDER_UNIT_QTY') == 0) {
        onCellEditFocus2(i, 'ORDER_UNIT_QTY', grid);
        showToast('알림', '수주단위수량은 필수입력 사안입니다');
        me.isThere = false;
        return;
      }
    }
    return true;
  },

  // 저장 => 세부정보(form)
  onReg: function () {
    var me = this;

    const form = me.getView().down('#formMain').getForm();

    if (!form.isValid()) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
      return;
    }

    //그리드 유효성 체크!
    if (!me.onCheckTSA406()) {
      return;
    }
    //그리드 유효성 체크!
    if (!me.onCheckTSA406P()) {
      return;
    }

    //     me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(MESSAGE_REG_QUESTION),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg === 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/SA/WSA420/jvWSA421_01_IUD',
            params: {
              TSA405VO: Ext.encode(me.onItemsTSA405(form)), // 메인 폼데이터
              TSA406VO: Ext.encode(me.onItemsTSA406()),
              TSA406PVO: Ext.encode(me.onItemsTSA406P()),
            },
            success: function (response) {
              // me.getView().getEl().unmask();
              var obj = response.responseText
                ? Ext.JSON.decode(response.responseText)
                : response.responseJson;
              if (obj && obj.success == 'false') {
                me.getView().getEl().unmask();
                Ext.MessageBox.show({
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                });
                return;
              }
              me.rShipplanSeq = obj.SHIP_ORDER_NO;
              showToast(TITLE_INFO, MESSAGE_REG);
              me.onView();
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  // 세부정보 저장 [params]
  onItemsTSA405: function (form) {
    var me = this;
    const values = form.getValues();

    values.IUD = 'IU';
    values.OPMAN_CODE = gUserId;
    values.FACTORY_CODE = gFactoryCode;
    values.OPMAN_CODE2 = gUserId;

    if (values.TRANSHIP) {
      values.TRANSHIP = '1';
    } else {
      values.TRANSHIP = '0';
    }

    if (values.PATIALSHIP) {
      values.PATIALSHIP = '1';
    } else {
      values.PATIALSHIP = '0';
    }

    return values;
  },

  // tab =>Invoice
  onItemsTSA406: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('storeInvoiceItem');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      const shipReqDate = record.get('SHIP_REQ_DATE');

      // 9999년이면 ''으로 저장
      if (Ext.isDate(shipReqDate) && shipReqDate.getFullYear() === 9999) {
        record.set('SHIP_REQ_DATE2', '');
      } else if (shipReqDate) {
        record.set(
            'SHIP_REQ_DATE2',
            Ext.util.Format.date(shipReqDate, 'Ymd')
        );
      } else {
        record.set('SHIP_REQ_DATE2', '');
      }

      // if (record.dirty) {
      // record.set(
      //   'SHIP_REQ_DATE2',
      //   Ext.util.Format.date(record.get('SHIP_REQ_DATE'), 'Ymd'),
      // ); // 출고요청일

      record.set('OPMAN_CODE', gUserId);
      record.set('OPMAN_CODE2', gUserId);
      record.set('PLANT_CODE', gPlantCode);
      record.set('IUD', 'IU');
      items.push(record.data);
      // }
    }

    return items;
  },

  // tab => Packing
  onItemsTSA406P: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('gridStorePacking');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      // if (record.dirty) {
      record.set('OPMAN_CODE', gUserId);
      record.set('OPMAN_CODE2', gUserId);
      record.set('PLANT_CODE', gPlantCode);
      record.set('IUD', 'IU');
      items.push(record.data);
      // }
    }

    return items;
  },

  // tab => invoice
  onCheckTSA406: function () {
    var me = this;
    let isThere = true;

    const grid = me.getView().down('#gridInvoiceItem');
    const store = me.getViewModel().getStore('storeInvoiceItem');

    // var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    // if (modifiedRecords.length == 0) {
    //     Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
    //     return;
    // }

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (!record.get('SHIP_ORDER_QTY')) {
        // 출고의뢰량
        onCellEditFocusAlert(i, 'SHIP_ORDER_QTY', grid);
        isThere = false;
        return;
      }

      var shipReqDate = record.get('SHIP_REQ_DATE');
      if (shipReqDate === null || shipReqDate === undefined) {
        onCellEditFocusAlert(i, 'SHIP_REQ_DATE', grid);
        isThere = false;
        return;
      }
    }
	
	// 2025년 10월 01 김영식 추가 ---  패킹분할------------------------------------------------------------------------------------------------
   	for (var i = 0; i < store.getCount(); i++) {
	      var record = store.getAt(i);
		  
		  var M_PACKING_NO = record.get('M_PACKING_NO');
		  var PRE_PACKING_QTY = record.get('PRE_PACKING_QTY');
		  var SHIP_ORDER_QTY_SUM = 0;
		  for (var j = 0; j < store.getCount(); j++) {
		  	  var subRec = store.getAt(j);			  
			  if(M_PACKING_NO == subRec.get('M_PACKING_NO')){
				SHIP_ORDER_QTY_SUM += parseInt(subRec.get('SHIP_ORDER_QTY'));
			  }		  	     
	      }
		  
		  if(PRE_PACKING_QTY != SHIP_ORDER_QTY_SUM && PRE_PACKING_QTY != 0 ){
			Ext.Msg.alert('알림', 'PACKING 등록건인데 출고의뢰량[' + SHIP_ORDER_QTY_SUM + ']이 PACKING수량[' + PRE_PACKING_QTY + ']과 다릅니다.');
			isThere = false ;
			return;
		  }
		  
		  SHIP_ORDER_QTY_SUM = 0;
    }
	// 2025년 10월 01 김영식 추가 ---  패킹분할------------------------------------------------------------------------------------------------
	
    return isThere;
  },

  // tab => Packing List
  onCheckTSA406P: function () {
    var me = this;
    let isThere = true;
    let count = 0;

    const store = me.getViewModel().getStore('gridStorePacking');

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get('DESC1') != '') {
        count++;
      }
    }

    if (count != 0 && count != store.getCount()) {
      Ext.Msg.alert(
        '알림',
        'Customer P/N을 확인해주세요<br>일부 항목이 공란입니다.',
      );
      return;
    }

    return isThere;
  },

  uploadAfterrender: function (fileObj) {
    fileObj.fileInputEl.set({ multiple: 'multiple' });
  },

  uploadChange: function (btn, e, value) {
    var me = this;

    var OrderNo = me.getView().down('#regOrderNo').getValue();

    if (OrderNo == '') {
      Ext.Msg.alert('알림', '수주를 먼저 등록하세요.');
      return;
    }
    var fileType = me.getView().down('#cboFileType').getValue();

    if (fileType == '' || fileType == null || fileType == 'null') {
      Ext.Msg.alert('알림', '접수방법을 먼저 선택하세요.');
      return;
    }
    me.duringFileSelect = true;

    ((upload = btn.fileInputEl.dom), (files = upload.files));

    me.arrayDocu = '';
    me.NAMES = [];
    me.SIZES = [];
    me.TYPES = [];
    value = '';

    if (files) {
      for (var i = 0; i < files.length; i++) {
        me.NAMES.push(files[i].name);
        me.SIZES.push(files[i].size);
        me.TYPES.push(getFileType(files[i].name));
        value = me.NAMES.join(',');
      }
    }

    btn.fileInputEl = btn.button.fileInputEl;
    btn.inputEl.dom.value = value;

    delete this.duringFileSelect;

    me.onLfn_TSA307F_IUD(OrderNo);
  },

  onLfn_TSA307F_IUD: function (OrderNo) {
    var me = this;

    for (var i = 0; i < me.NAMES.length; i++) {
      Ext.Ajax.request({
        url: Ext.manifest.api_url + '/com/common/jvStoreMax_05',
        method: 'GET',
        async: false,
        params: {
          DOCU_CODE: '',
        },
        success: function (response) {
          var obj = JSON.parse(response.responseText);

          var DOCU_CODE = obj[0].DOCU_CODE;

          var myObj = {
            FACTORY_CODE: gFactoryCode,
            ORDER_NO: OrderNo,
            ORDER_FILE_SEQ: '0',
            DOCU_CODE: DOCU_CODE,
            FILE_TYPE: me.getView().down('#cboFileType').getValue(),
            ATTACH_FILE_NAME: me.NAMES[i],
            FILE_EXTENTION: me.TYPES[i].toLowerCase(),
            SAVE_PATH: '',
            OPMAN_CODE: gUserId,
            IUD: 'IU',
          };

          Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_05_IUD',
            method: 'POST',
            async: false,
            params: {
              data: Ext.util.JSON.encode(myObj),
            },
            success: function (response) {
              if (i == 0) {
                vDocCode = DOCU_CODE;
              } else {
                vDocCode += ',' + DOCU_CODE;
              }

              me.arrayDocu = vDocCode;

              me.ftpSubmit(OrderNo);
            },
            failure: function () {
              Ext.Msg.alert(
                '알림',
                '접수방법 등록에 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
              );
              return;
            },
          });
        },
      });
    }
  },

  ftpSubmit: function (OrderNo) {
    var me = this;

    var form = this.getView().down('#form_Docu').getForm();
    form.submit({
      url:
        Ext.manifest.api_url +
        '/com/etc/jvFileUpload?DOCU_CODE=' +
        me.arrayDocu +
        '&GUBUN_CODE=03',
      waitMsg: '파일 업로드중..',
      success: function (fp, res) {
        showToast('알림', '파일을 업로드 하였습니다.');
        me.getView()
          .down('filefield')
          .fileInputEl.set({ multiple: 'multiple' });
        me.onFileView(OrderNo);
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          '알림',
          '첨부파일을 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
        );
        me.getView()
          .down('filefield')
          .fileInputEl.set({ multiple: 'multiple' });

        var vStr = me.arrayDocu.split(',');
        for (var i = 0; i < vStr.length; i++) {
          var myObj = {
            ORDER_NO: OrderNo,
            FILE_TYPE: '',
            ORDER_FILE_SEQ: 0,
            DOCU_CODE: vStr[i],
            ATTACH_FILE_NAME: '',
            FILE_EXTENTION: '',
            SAVE_PATH: '',
            OPMAN_CODE: gUserId,
            IUD: 'D',
          };

          Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_05_IUD',
            method: 'POST',
            async: false,
            params: {
              data: Ext.util.JSON.encode(myObj),
            },
            success: function (response) {
              me.onFileView(OrderNo);
            },
            failure: function () {
              Ext.Msg.alert(
                '알림',
                '접수방법을 삭제하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
              );
              me.onFileView(OrderNo);
              return;
            },
          });
        }

        me.arrayDocu = '';
      },
    });
  },

  onOpenDocu: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);
    var sm = grid.getSelectionModel().getSelection()[0];

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmSY109_Window');
      win
        .getController()
        .onSetView_04(
          this,
          sm.get('ORDER_NO').trim(),
          '',
          sm.get('DOCU_CODE').trim(),
        );
    }
    win.show();
  },

  onCellClick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    var dataIndex = view.getGridColumns()[cellIndex].dataIndex;

    if (dataIndex == 'ATTACH_FILE_NAME') {
      var DOCU_CODE = record.get('DOCU_CODE').trim();
      var DOCU_NAME = record.get('ATTACH_FIsLE_NAME').trim();

      var url =
        Ext.manifest.api_url +
        '/com/etc/jvFileDownload2?FileCode=' +
        DOCU_CODE +
        '&FileName=' +
        encodeURIComponent(DOCU_NAME) +
        '&GubunCode=03';

      window.open(url, '_self');
    }
  },

  //	onChange_g: function(field, newValue, oldValue, eOpts) {
  //		var me = this;
  //
  //		switch (field.itemId) {
  //			case 'ORDER_UNIT_QTY': {
  //				console.log(111);
  //				console.log(newValue);
  //				console.log(oldValue);
  //				if (newValue != oldValue) {
  //					alert(333);
  ////					var qty = Number(context.record.get('ORDER_UPRICE_QTY'));
  ////					var uprice =  Number(context.record.get('ORDER_PRICE'));
  ////
  ////					context.record.set('ORDER_AMOUNT',qty * uprice);
  ////
  ////					if (context.record.get('VAT_FLAG') == '2' || context.record.get('VAT_INC_FLAG') == '3' || context.record.get('VAT_INC_FLAG') == '1') {
  ////						context.record.set('VAT_AMOUNT', 0);
  ////					} else if (context.record.get('VAT_FLAG') == '1') {
  ////						context.record.set('VAT_AMOUNT', qty * uprice* 0.1);
  ////					}
  ////
  ////					context.record.set('TOTAL_AMOUNT',(context.record.get('ORDER_AMOUNT')) +(context.record.get('VAT_AMOUNT')));
  ////
  ////					me.onSumAmt();
  //				}
  //				break;
  //			}
  //		}
  //	},

  onDelDocu: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);
    var sm = grid.getSelectionModel().getSelection()[0];
    var store = grid.getStore();

    if (sm) {
      Ext.MessageBox.show({
        title: '알림',
        msg:
          '이 파일을 삭제하시겠습니까? <br><i class="fa fa-file-o" aria-hidden="true" style="padding:10px 0 0 0;font-size:14px;"></i>&nbsp' +
          sm.get('DOCU_NAME'),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.WARNING,
        buttonText: {
          yes: '예(Y)',
          no: '아니요(N)',
        },
        fn: function (btn) {
          if (btn === 'yes') {
            sm.set('OPMAN_CODE', gUserId);
            sm.set('IUD', 'D');
            store.remove(sm);
            store.sync({
              success: function () {
                showToast('알림', '삭제 하였습니다.');
              },
              callback: function () {
                store.reload();
              },
            });
          }
        },
      });
    }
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

  // onSelect_Combo: function (field) {
  //     var me = this;

  //     switch (field.name) {
  //         case 'ORDER_GUBUN1': {
  //             // 수주구분(대)

  //             var form = field.up('form').getForm();
  //             var grid = me.getView().down('#detailGrid');
  //             var store = grid.getStore();

  //             if (field.getValue() == '001') {
  //                 // 국내
  //                 form.findField('M_VAT_INC_FLAG').setValue('1');
  //                 form.findField('M_VAT_FLAG').setValue('1');
  //                 form.findField('CURRENCY_CODE').setValue('');
  //                 form.findField('CURRENCY_RATE').setValue(0);
  //             } else {
  //                 // 해외
  //                 form.findField('M_VAT_INC_FLAG').setValue('1');
  //                 form.findField('M_VAT_FLAG').setValue('2');
  //             }

  //             store.each(function (record) {
  //                 record.set('VAT_INC_FLAG', form.findField('M_VAT_INC_FLAG').getValue()); // 부가세여부
  //                 record.set('VAT_FLAG', form.findField('M_VAT_FLAG').getValue()); // 부가세구분

  //                 record.set('ESTIMATE_PRICE', 0);
  //                 record.set('ORDER_PRICE', 0);
  //                 record.set('NEGO_AMOUNT', 0);
  //                 record.set('ORDER_AMOUNT', 0);
  //                 record.set('VAT_AMOUNT', 0);
  //                 record.set('TOTAL_AMOUNT', 0);

  //                 record.set('ORDER_FOR_PRICE', 0);
  //                 record.set('ORDER_FOR_AMOUNT', 0);
  //             });

  //             break;
  //         }
  //         case 'ORDER_GUBUN2': {
  //             // 수주구분(중)
  //             var form = field.up('form').getForm();
  //             if (field.value == '001') {
  //                 form.findField('M_ORDER_GBN').setValue('999');
  //             } else if (field.value == '002') {
  //                 form.findField('M_ORDER_GBN').setValue('1');
  //             } else if (field.value == '003') {
  //                 form.findField('M_ORDER_GBN').setValue('2');
  //             }
  //             break;
  //         }
  //         case 'CURRENCY_CODE': {
  //             // 외화통화
  //             var form = field.up('form').getForm();

  //             if (field.getValue()) {
  //                 //					form.findField('ORDER_GUBUN1').setValue('002');
  //                 form.findField('M_VAT_INC_FLAG').setValue('1');
  //                 form.findField('M_VAT_FLAG').setValue('2');

  //                 var grid = me.getView().down('#detailGrid');
  //                 var store = grid.getStore();

  //                 store.each(function (record) {
  //                     record.set('VAT_INC_FLAG', form.findField('M_VAT_INC_FLAG').getValue()); // 부가세여부
  //                     record.set('VAT_FLAG', form.findField('M_VAT_FLAG').getValue()); // 부가세구분

  //                     record.set('ESTIMATE_PRICE', 0);
  //                     record.set('ORDER_PRICE', 0);
  //                     record.set('NEGO_AMOUNT', 0);
  //                     record.set('ORDER_AMOUNT', 0);
  //                     record.set('VAT_AMOUNT', 0);
  //                     record.set('TOTAL_AMOUNT', 0);

  //                     record.set('ORDER_FOR_PRICE_COPY', record.get('ORDER_FOR_PRICE'));
  //                     record.set('ORDER_FOR_PRICE', 0);
  //                     record.set('ORDER_FOR_AMOUNT', 0);
  //                 });

  //                 me.onGetCurrencyRate(form, me.getView().down('#detailGrid').getStore());
  //             }
  //             break;
  //         }

  //         // 계산서구분, 부가세여부, 부가세구분 자동세팅
  //         // case 'M_VAT_GBN':{
  //         // 	me.onSet_AutoEdit('VAT_GBN', field.getValue());
  //         // 	break;
  //         // }
  //         // case 'M_VAT_INC_FLAG':{
  //         // 	me.onSet_AutoEdit('VAT_INC_FLAG', field.getValue());
  //         // 	break;
  //         // }
  //         case 'M_VAT_GBN':
  //         case 'M_VAT_INC_FLAG':
  //         case 'M_VAT_FLAG': {
  //             // me.onSet_AutoEdit('VAT_FLAG', field.getValue());

  //             var form = field.up('form').getForm();
  //             values = form.getFieldValues();

  //             var grid = me.getView().down('#detailGrid');
  //             var store = grid.getStore();

  //             store.each(function (record) {
  //                 if (!record.get('TAXBILL_FLAG')) {
  //                     record.set('VAT_GBN', values.M_VAT_GBN); // 계산서구분
  //                     record.set('VAT_INC_FLAG', values.M_VAT_INC_FLAG); // 부가세여부
  //                     record.set('VAT_FLAG', values.M_VAT_FLAG); // 부가세구분

  //                     record.set('ORDER_UPRICE_QTY', record.get('ORDER_UNIT_QTY'));

  //                     var qty = record.get('ORDER_UPRICE_QTY');
  //                     var uprice = record.get('ORDER_PRICE');

  //                     if (record.get('VAT_FLAG') == '1' && record.get('VAT_INC_FLAG') == '0') {
  //                         var orderAmount = Math.round(((record.get('ORDER_PRICE') * record.get('ORDER_UPRICE_QTY')) / 11) * 10);
  //                         record.set('ORDER_AMOUNT', orderAmount);
  //                         record.set('VAT_AMOUNT', record.get('ORDER_PRICE') * record.get('ORDER_UPRICE_QTY') - orderAmount);
  //                         record.set('TOTAL_AMOUNT', record.get('ORDER_PRICE') * record.get('ORDER_UPRICE_QTY'));
  //                     } else if (record.get('VAT_FLAG') == '1' && record.get('VAT_FLAG') == '1') {
  //                         record.set('ORDER_AMOUNT', Math.round(qty * uprice));
  //                         record.set('VAT_AMOUNT', Math.round(qty * uprice * 0.1));
  //                         record.set('TOTAL_AMOUNT', record.get('ORDER_AMOUNT') + record.get('VAT_AMOUNT'));
  //                     } else {
  //                         record.set('ORDER_AMOUNT', Math.round(qty * uprice));
  //                         record.set('VAT_AMOUNT', 0);
  //                         record.set('TOTAL_AMOUNT', record.get('ORDER_AMOUNT') + record.get('VAT_AMOUNT'));
  //                     }
  //                     // record.set('ESTIMATE_PRICE', 0);
  //                     // record.set('ORDER_PRICE', 0);
  //                     // record.set('NEGO_AMOUNT', 0);
  //                     // record.set('ORDER_AMOUNT', 0);
  //                     // record.set('VAT_AMOUNT', 0);
  //                     // record.set('TOTAL_AMOUNT', 0);

  //                     // record.set('ORDER_FOR_PRICE', 0);
  //                     // record.set('ORDER_FOR_AMOUNT', 0);
  //                 }
  //             });

  //             me.onSumAmt(grid);

  //             break;
  //         }
  //         case 'SHIPPING_PLAN_DATE': {
  //             // 선적일
  //             var form = field.up('form').getForm();

  //             //				form.findField('ORDER_GUBUN1').setValue('002');
  //             form.findField('M_VAT_INC_FLAG').setValue('1');
  //             //				form.findField('M_VAT_FLAG').setValue('2');

  //             var grid = me.getView().down('#detailGrid');
  //             var store = grid.getStore();

  //             store.each(function (record) {
  //                 record.set('VAT_INC_FLAG', form.findField('M_VAT_INC_FLAG').getValue()); // 부가세여부
  //                 record.set('VAT_FLAG', form.findField('M_VAT_FLAG').getValue()); // 부가세구분

  //                 if (form.findField('CURRENCY_CODE').getValue()) {
  //                     record.set('ESTIMATE_PRICE', 0);
  //                     record.set('ORDER_PRICE', 0);
  //                     record.set('NEGO_AMOUNT', 0);
  //                     record.set('ORDER_AMOUNT', 0);
  //                     record.set('VAT_AMOUNT', 0);
  //                     record.set('TOTAL_AMOUNT', 0);

  //                     record.set('ORDER_FOR_PRICE_COPY', record.get('ORDER_FOR_PRICE'));
  //                     //						record.set('ORDER_FOR_PRICE', 0);
  //                     //						record.set('ORDER_FOR_AMOUNT', 0);
  //                 }
  //             });

  //             if (form.findField('CURRENCY_CODE').getValue()) {
  //                 me.onGetCurrencyRate(form, store);
  //             }
  //             break;
  //         }
  //     }
  // },

  // onGetCurrencyRate: function (form, itemStore) {
  //   var me = this;
  //
  //   //		var dDate = Ext.util.Format.date(form.findField('SHIPMENT_DATE').getValue(), 'Ymd');
  //   var dDate = Ext.util.Format.date(
  //     form.findField('SHIPPING_PLAN_DATE').getValue(),
  //     'Ymd'
  //   );
  //   var currency = form.findField('CURRENCY_CODE').getDisplayValue();
  //
  //   var store = me.getViewModel().getStore('store_Currency');
  //   store.load({
  //     params: {
  //       url: 'https://www.koreaexim.go.kr/site/program/financial/exchangeJSON',
  //       authkey: 'kSO82793NWr2QFVHUqRHhnhV5W2xsW1L',
  //       searchdate: dDate,
  //       data: 'AP01',
  //     },
  //     callback: function (records, op, success) {
  //       if (success) {
  //         if (records.length == 0) {
  //           Ext.Msg.alert('알림', '환율정보를 가져올 수 없습니다.');
  //           form.findField('CURRENCY_RATE').setValue(0);
  //           return;
  //         }
  //
  //         store.each(function (record) {
  //           if (record.get('cur_unit').substring(0, 3) == currency) {
  //             form
  //               .findField('CURRENCY_RATE')
  //               .setValue(record.get('deal_bas_r').replace(',', ''));
  //           }
  //         });
  //
  //         me.onSet_ForeignCurrency(form, itemStore);
  //       }
  //     },
  //   });
  // },

  //환율 정보를 load를 끈낸 후에 재 계산을 진행한다.
  onSet_ForeignCurrency: function (form, store) {
    var me = this;

    //------------계산식: onEdit() 에서 가져옴 start------------------------------------------------------------------------
    // var currencyRate = me.getView().down('#nf_CURRENCY_RATE').getValue();
    var currencyRate = me.getView().down('#CURRENCY_RATE').getValue();

    var grid = me.getView().down('#gridInvoiceItem');
    if (!grid) return;
    const itemstore = grid.getStore();
    if (itemstore && itemstore.getCount() > 0) {
      itemstore.each(function (record) {
        if (!record.get('CLOSING_FLAG')) {
          record.set(
            'F_AMOUNT',
            record.get('SHIP_ORDER_QTY') * record.get('F_UPRICE'),
          );
          record.set(
            'F_AMOUNT2',
            record.get('SHIP_ORDER_QTY') * record.get('F_UPRICE2'),
          );
          record.set('ORDER_PRICE', record.get('F_UPRICE') * currencyRate);
          record.set(
            'ORDER_AMOUNT',
            record.get('F_UPRICE') * record.get('ORDER_QTY') * currencyRate,
          );
        }
      });
    }

    // store.each(function (record, index) {
    //   record.set('ORDER_FOR_PRICE', record.get('ORDER_FOR_PRICE_COPY'));
    //
    //   record.set(
    //     'ORDER_FOR_AMOUNT',
    //     record.get('ORDER_FOR_PRICE') * record.get('ORDER_UNIT_QTY')
    //   );
    //
    //   record.set('ORDER_AMOUNT', record.get('ORDER_FOR_AMOUNT') * currencyRate);
    //   record.set('TOTAL_AMOUNT', record.get('ORDER_FOR_AMOUNT') * currencyRate);
    //
    //   record.set(
    //     'ORDER_PRICE',
    //     record.get('ORDER_AMOUNT') / record.get('ORDER_UNIT_QTY')
    //   );
    // });

    me.onSumAmt();
    //------------계산식: onEdit() 에서 가져옴 end--------------------------------------------------------------------------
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

  //인쇄
  // onPrint: function () {
  //   var me = this;
  //   var invoiceStore = me.getViewModel().getStore('storeInvoiceItem'); // TAB Invoice
  //   var packingStore = me.getViewModel().getStore('gridStorePacking'); // TAB Packing List

  //   var mainForm = me.getView().down('#formMain').getForm();

  //   if (!me.rSelectRecord) {
  //     Ext.Msg.alert(
  //       replaceLocale(TITLE_INFO),
  //       replaceLocale('대상을 선택하세요'),
  //     );
  //     return;
  //   }

  //   if (invoiceStore.getCount() == 0) {
  //     Ext.Msg.alert(
  //       replaceLocale(TITLE_INFO),
  //       replaceLocale(
  //         '선택한 출고의뢰번호의 품목정보가 등록되어 있지 않습니다.',
  //       ),
  //     );
  //     return;
  //   }

  //   var form = document.getElementById('viewerForm_WSA421');

  //   //Pi 출력
  //   if (me.getView().down('#cf_PiPrint').getValue()) {
  //     if (!me.getView().down('#PI_NO').getValue()) {
  //       Ext.Msg.alert(
  //         replaceLocale(TITLE_INFO),
  //         replaceLocale(
  //           'P/I No 정보가 없습니다.<br> P/I No 생성 후에 인쇄가 가능합니다.',
  //         ),
  //       );
  //       return;
  //     }
  //     if (!me.getView().down('#BANK').getValue()) {
  //       Ext.Msg.alert(
  //         replaceLocale(TITLE_INFO),
  //         replaceLocale(
  //           '은행 정보가 없습니다.<br> 은행 정보 저장 후에 인쇄가 가능합니다.',
  //         ),
  //       );
  //       return;
  //     }
  //     form.action = Ext.manifest.reportUrl + 'SA/WSA400/WSA421_PI_REPORT.jsp';
  //   }
  //   // 일반 출력
  //   else {
  //     if (packingStore.getCount() === 0) {
  //       Ext.Msg.alert(
  //         replaceLocale(TITLE_INFO),
  //         replaceLocale(
  //           '선택한 출고의뢰번호의 Packing 정보가 등록되어 있지 않습니다.',
  //         ),
  //       );
  //       return;
  //     }

  //     if (!me.getView().down('#CI_NO').getValue()) {
  //       Ext.Msg.alert(
  //         replaceLocale(TITLE_INFO),
  //         replaceLocale(
  //           'C/I No 정보가 없습니다.<br> C/I No 생성 후에 인쇄가 가능합니다.',
  //         ),
  //       );
  //       return;
  //     }
  //     form.action = Ext.manifest.reportUrl + 'SA/WSA400/WSA421_REPORT.jsp';
  //   }

  //   form.target = 'viewerForm_WSA421';
  //   form.method = 'POST';
  //   form.FACTORY_CODE.value = gFactoryCode;
  //   form.SHIP_ORDER_NO.value = me.rSelectRecord.get('SHIP_ORDER_NO');

  //   form.submit();
  // },

  // 멀티출력물 인쇄 주석 배포전까지 처리
  onPrint: function () {
    var me = this;
    var invoiceInforStore = me.getViewModel().getStore('storeInvoiceInfor');

    var mainForm = me.getView().down('#formMain').getForm();

    // SELECT가 체크된 레코드 수집 및 검증
    var shipOrderNos = [];
    var hasError = false;
    var errorMsg = '';

    invoiceInforStore.each(function (record) {
      if (record.get('SELECT') === true) {
        var shipOrderNo = record.get('SHIP_ORDER_NO');
        if (!shipOrderNo) {
          hasError = true;
          errorMsg = '출고의뢰번호가 없습니다.';
          return false;
        }

        // Pi 출력인 경우
        if (me.getView().down('#cf_PiPrint').getValue()) {
          if (!record.get('PI_NO')) {
            hasError = true;
            errorMsg =
              shipOrderNo +
              '의 P/I No 정보가 없습니다.<br> P/I No 생성 후에 인쇄가 가능합니다.';
            return false;
          }
          if (!record.get('BANK')) {
            hasError = true;
            errorMsg =
              shipOrderNo +
              '의 은행 정보가 없습니다.<br> 은행 정보 저장 후에 인쇄가 가능합니다.';
            return false;
          }
        }
        // 일반 출력인 경우
        else {
          if (record.get('PACKING_CNT') == 0) {
            hasError = true;
            errorMsg =
              shipOrderNo + '의 Packing 정보가 등록되어 있지 않습니다.';
            return false;
          }

          if (!record.get('CI_NO')) {
            hasError = true;
            errorMsg =
              shipOrderNo +
              '의 C/I No 정보가 없습니다.<br> C/I No 생성 후에 인쇄가 가능합니다.';
            return false;
          }
        }

        shipOrderNos.push(shipOrderNo);
      }
    });

    // 에러가 있으면 경고
    if (hasError) {
      Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale(errorMsg));
      return;
    }

    // 선택된 레코드가 없으면 경고
    if (shipOrderNos.length === 0) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('대상을 선택하세요'),
      );
      return;
    }

    var form = document.getElementById('viewerForm_WSA421');

    //Pi 출력
    if (me.getView().down('#cf_PiPrint').getValue()) {
      form.action = Ext.manifest.reportUrl + 'SA/WSA400/WSA421_PI_REPORT2.jsp';
    }
    // 일반 출력
    else {
      if (me.getView().down('#cf_palletPrint').getValue()) {
        form.action = Ext.manifest.reportUrl + 'SA/WSA400/WSA421_REPORT2-pallet.jsp';
      }else{
        form.action = Ext.manifest.reportUrl + 'SA/WSA400/WSA421_REPORT2.jsp';
      }
    }

    form.target = 'viewerForm_WSA421';
    form.method = 'POST';
    form.FACTORY_CODE.value = gFactoryCode;
    // 여러 개의 SHIP_ORDER_NO를 콤마로 구분하여 전달
    form.SHIP_ORDER_NO.value = shipOrderNos.join(',');

    form.submit();
  },

  // 콤보박스 선택
  onSelect_Combo: function (field) {
    let me = this;
    var form = field.up('form').getForm();

    switch (field.itemId) {
      case 'CURRENCY_CODE':
      case 'CURRENCY_CODE2':
        if (field.getValue()) {
          me.onGetCurrencyRate(form, field.getDisplayValue(), field.itemId);
        }
        break;
    }
  },

  //환율정보획득->수출입은행 api 사용
  onGetCurrencyRate: function (form, itemStore, itemId) {
    var me = this;
    var dDate = Ext.util.Format.date(
      form.findField('SHIP_ORDER_DATE').getValue(),
      'Ymd',
    );
    var store = me.getViewModel().getStore('store_Currency');

    const isCurrencyCodeField = itemId === 'CURRENCY_CODE';
    const targetCurrency = isCurrencyCodeField
      ? form.findField('CURRENCY_CODE').getDisplayValue()
      : form.findField('CURRENCY_CODE2').getDisplayValue();

    store.load({
      params: {
        url: 'https://www.koreaexim.go.kr/site/program/financial/exchangeJSON',
        authkey: 'kSO82793NWr2QFVHUqRHhnhV5W2xsW1L',
        searchdate: dDate,
        data: 'AP01',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            Ext.Msg.alert('알림', '환율정보를 가져올 수 없습니다.');
            if (isCurrencyCodeField) {
              form.findField('CURRENCY_RATE').setValue(1);
            } else {
              form.findField('CURRENCY_RATE2').setValue(1);
            }
            return;
          }

          const targetField = form.findField(
            isCurrencyCodeField ? 'CURRENCY_RATE' : 'CURRENCY_RATE2',
          );

          me.setCurrencyRate(store, targetField, targetCurrency); // 스토어, 필드명, 필드값

          if (isCurrencyCodeField) {
            me.onSet_ForeignCurrency(form, itemStore);
          }
        }
      },
    });
  },

  onGetTodayCurrencyRate: function (form, itemId) {
    var me = this;
    var dDate = (dDate = Ext.util.Format.date(getServerDateSync(), 'Ymd'));
    var store = me.getViewModel().getStore('store_Currency');

    const isCurrencyCodeField = itemId === 'CURRENCY_RATE';
    const targetCurrency = isCurrencyCodeField
      ? form.findField('CURRENCY_CODE').getDisplayValue()
      : form.findField('CURRENCY_CODE2').getDisplayValue();

    var itemStore = isCurrencyCodeField ? 'CURRENCY_CODE' : 'CURRENCY_CODE2';

    store.load({
      params: {
        url: 'https://www.koreaexim.go.kr/site/program/financial/exchangeJSON',
        authkey: 'kSO82793NWr2QFVHUqRHhnhV5W2xsW1L',
        searchdate: dDate,
        data: 'AP01',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            Ext.Msg.alert('알림', '환율정보를 가져올 수 없습니다.');
            if (isCurrencyCodeField) {
              form.findField('CURRENCY_RATE').setValue(1);
            } else {
              form.findField('CURRENCY_RATE2').setValue(1);
            }
            return;
          }

          const targetField = form.findField(
            isCurrencyCodeField ? 'CURRENCY_RATE' : 'CURRENCY_RATE2',
          );

          me.setCurrencyRate(store, targetField, targetCurrency); // 스토어, 필드명, 필드값

          if (isCurrencyCodeField) {
            me.onSet_ForeignCurrency(form, itemStore);
          }
        }
      },
    });
  },

  // 통화에 맞는 환율 값 세팅
  setCurrencyRate: function (store, currencyField, currencyCode, rateField) {
    var me = this;
    let rateFound = false;

    store.each(function (record) {
      if (record.get('cur_unit').substring(0, 3) === currencyCode) {
        currencyField.setValue(record.get('deal_bas_r').replace(',', ''));
        rateFound = true;
      }
    });

    if (!rateFound) {
      currencyField.setValue(1);
    }
    return;
  },
  onCopyRow01: function (grid, rowIndex, colIndex) {
    grid.getSelectionModel().select(rowIndex);

    var store = grid.getStore();
    var record = store.getAt(rowIndex);

    store.insert(rowIndex + 1, record.copy(null));

    grid.getSelectionModel().select(rowIndex + 1);
    record = store.getAt(rowIndex + 1);
    record.set('SHIP_ORDER_QTY', 0);
    record.set('SHIPPLAN_SEQ', '');
    record.set('SHIP_ORDER_SEQNO', 0);
    record.set('OPMAN_CODE', gUserId);
  },

  onSetShipReqDate: function (btn) {
    var me = this;
    var isThere = false;
    var store = me.getViewModel().getStore('storeInvoiceItem');
    var shipReqDate = me.getView().down('#dfShipReqDate').getValue();

    // 체크된 행 존재 여부 확인
    const hasChecked =
      store.findBy(function (rec) {
        return rec.get('SELECT_CHECK') === true;
      }) !== -1;

    if (!hasChecked) {
      Ext.Msg.alert('알림', '선택된 데이터가 없습니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('SELECT_CHECK') === true) {
        rec.set('SHIP_REQ_DATE', shipReqDate);
      }
    }

    showToast(
      replaceLocale('알림'),
      replaceLocale('출고요청일을 일괄 적용했습니다.'),
    );
  },

  onSetShipReqDateNull: function (btn) {
    var me = this;
    var isThere = false;
    var store = me.getViewModel().getStore('storeInvoiceItem');

    // 체크된 행 존재 여부 확인
    const hasChecked =
        store.findBy(function (rec) {
          return rec.get('SELECT_CHECK') === true;
        }) !== -1;

    if (!hasChecked) {
      Ext.Msg.alert('알림', '선택된 데이터가 없습니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('SELECT_CHECK') === true) {
        // 유효성 체크 피하기위해 우선 99990101로 세팅 후
        // db넘길때 공백으로, 프로시저에선 null로 처리
        rec.set('SHIP_REQ_DATE', '99990101');
      }
    }

    showToast(
        replaceLocale('알림'),
        replaceLocale('출고요청일을 일괄 Holding 했습니다.'),
    );
  },
});
