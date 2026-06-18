/***************************************************************************
 * 프로그램명 : 영업관리> 수주관리> Order 등록
 * 파  일  명 : WSA312Controller.js
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.08.28
 * 테  이  블 : TSA307, TSA308, TCO403, TCO101, TCO106
 * 참조 테이블: TIN114, TIN122, TCO601, TCO102, TSA112, TSA308D, TSA308A, TSA406, TZPR112, TZPR113
 * 
 * 수정이력 
 *    1.
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : Order 등록 화면 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA310.WSA312Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA312',

  rSelect: 0,
  rSelectRecord: false, // 선택된 레코드 (수주정보 grid(좌측))
  rOrderNo: false,
  rClickRecord: false,
  rWareHouse: false,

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
      WSA312_VW: {
        boxready: 'onBoxReady',
      },
      'WSA312_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WSA312_VW menu textfield': {
        focusenter: this.onFocusEnter,
      },
      'WSA312_VW #gridCustInfor': {
        select: this.onSelect,
        // cellclick: 'onCellClick_Main',
      },
      'WSA312_VW #gridOrderItem': {
        cellclick: 'onCellClickDetail',
        edit: this.onEdit,
      },
      'WSA312_VW #detailGrid': {
        //beforeedit: this.onBeforeEdit,
      },
      'WSA312_VW textfield': {
        keypress: this.onKeyPress,
      },
      'WSA312_VW button': {
        click: this.onBtnClick,
      },
      'WSA312_VW form textfield': {
        keydown: this.onKeyDown,
        //change: this.onChange_tf (확인해보기)
      },
      'WSA312_VW form combo': {
        change: this.onChangePlant,
        select: this.onSelectCombo,
        //change: this.onChange_tf,
      },
      'WSA312_VW #detailGrid textfield': {
        keydown: this.onKeyDown,
      },

      'WSA312_VW checkboxfield': {
        change: this.onViewOrderItems,
      },
      'WSA312_VW grid checkcolumn': {
        checkchange: this.onCheckChange,
      },

      '#CURRENCY_RATE': {
        change: this.onCurrencyRateChange,
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    me.getView().down('#PLANT_CODE').setValue(gPlantCode);
    me.getView().down('#SALE_MAN_NAME').setValue(gBaseName);
    me.getView().down('#SALE_MAN_CODE').setValue(gUserId);
    me.getView().down('#SALE_DEPT_NAME').setValue(gDeptName);
    me.getView().down('#SALE_DEPT_CODE').setValue(gDeptCode);

    //수주상태
    me.getView().down('#cboStatusGbn').setValue(1);
    //수주구분
    me.getView().down('#cboOrderGbn').setValue(3);
    //초기환율세팅->1
    me.getView().down('#CURRENCY_RATE').setValue(1);
    me.getView().down('#CURRENCY_RATE2').setValue(1);
    //초기통화세팅->USD
    me.getView().down('#CURRENCY_CODE').setValue('000002');
    me.getView().down('#CURRENCY_CODE2').setValue('000002');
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
          if (records.length == 0) {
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
        grid.getColumnManager().headerCt.gridDataColumns[i].initialConfig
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

  // 신규 btn 기능
  onNew: function () {
    var me = this;
    me.rSelect = 0;
    me.rSelectRecord = false;
    me.rOrderNo = false;
    var form = me.getView().down('#formMain');

    form.getForm().findField('OPMAN_NAME').setValue(gBaseName);
    form.getForm().findField('OPMAN_NAME').originalValue = gBaseName;

    form.getForm().findField('ORDER_NO').setReadOnly(true); //수주번호
    form.getForm().findField('OPMAN_NAME').setReadOnly(true); //작성자
    form.getForm().findField('OPTIME').setReadOnly(true); //작성자

    form.reset(); // 세부정보 폼 초기화

    me.getView().down('#PLANT_CODE').setValue(gPlantCode);
    me.getView().down('#SALE_MAN_NAME').setValue(gBaseName);
    me.getView().down('#SALE_MAN_CODE').setValue(gUserId);
    me.getView().down('#SALE_DEPT_NAME').setValue(gDeptName);
    me.getView().down('#SALE_DEPT_CODE').setValue(gDeptCode);

    //수주상태
    me.getView().down('#cboStatusGbn').setValue(1);
    //수주구분
    me.getView().down('#cboOrderGbn').setValue(3);
    //초기환율세팅->1
    me.getView().down('#CURRENCY_RATE').setValue(1);
    me.getView().down('#CURRENCY_RATE2').setValue(1);
    //초기통화세팅->USD
    me.getView().down('#CURRENCY_CODE').setValue('000002');
    me.getView().down('#CURRENCY_CODE2').setValue('000002');

    var tabpanel = me.getView().down('#tabpanelMain');
    tabpanel.setActiveTab(0);

    for (var i = 0; i < tabpanel.items.length; i++) {
      var tabs = tabpanel.items.items[i];
      tabs.setDisabled(i > 0);
    }

    me.getView().down('#gridOrderItem').getStore().removeAll(); // 수주품목 grid 초기화
    me.getView().down('#gridDocu').getStore().removeAll(); // 첨부문서 grid 초기화
    me.getView().down('#gridrderNotiHis').getStore().removeAll(); // 수주통보내역 grid 초기화
    me.getView().down('#gridOrderUnidiList').getStore().removeAll(); // 수주통보미확인리스트 grid 초기화

    me.onReset_Total();

    me.getView()
      .down('#gridCustInfor')
      .getSelectionModel()
      .deselect(me.rSelect);
  },

  onSumAmt: function () {
    var me = this;

    var store = me.getViewModel().getStore('storeOrderItem');
    var orderAmt = 0;
    var orderTaxAmt = 0;
    var orderTotalAmt = 0;
    var form = me.getView().down('#formMain').getForm();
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

    var currencyRate = me.getView().down('#CURRENCY_RATE').getValue();

    if (editor.grid.itemId == 'gridOrderItem') {
      if (
        context.field == 'ORDER_QTY' ||
        context.field == 'F_UPRICE' ||
        context.field == 'F_UPRICE2'
      ) {
        context.record.set(
          'F_AMOUNT',
          context.record.get('ORDER_QTY') * context.record.get('F_UPRICE')
        ); // Buyer 외화금액
        context.record.set(
          'F_AMOUNT2',
          context.record.get('ORDER_QTY') * context.record.get('F_UPRICE2')
        ); // Consignee 외화금액
        context.record.set(
          'ORDER_PRICE',
          context.record.get('F_UPRICE') * currencyRate
        ); // 수주단가 = Buyer 원화단가
        context.record.set(
          'ORDER_AMOUNT',
          context.record.get('F_UPRICE') *
            context.record.get('ORDER_QTY') *
            currencyRate
        );

        // 메인의 금액란에도 반영
        me.calcOrderAmount();
      }
    }
  },

  // 수주품목의 외회금액, 원화금액 변동시 main 금액 자동 세팅
  calcOrderAmount: function () {
    var me = this;

    var grid = me.getView().down('#gridOrderItem');
    var store = grid.getStore();

    var wonTotal = 0;
    var buyerTotal = 0;
    var consigneeTotal = 0;
    store.each(function (rec) {
      wonTotal += Number(rec.get('ORDER_AMOUNT') || 0);
      buyerTotal += Number(rec.get('F_AMOUNT') || 0);
      consigneeTotal += Number(rec.get('F_AMOUNT2') || 0);
    });

    me.getView().down('#ORDER_AMOUNT').setValue(wonTotal);
    me.getView().down('#F_AMOUNT').setValue(buyerTotal);
    me.getView().down('#F_AMOUNT2').setValue(consigneeTotal);
  },

  onCellClick_item: function (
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

    var dataIndex = view.getGridColumns()[cellIndex].dataIndex;

    var grid = me.getView().down('#detailGrid');
    grid.getSelectionModel().select(rowIndex);
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      if (
        textfield.itemId == 'serchCustName' ||
        textfield.itemId == 'serchOrderNo' ||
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

  // 좌측 grid(수주정보) 조회 기능
  onView: function () {
    var me = this;

    var grid = me.getView().down('#gridCustInfor');
    var store = this.getViewModel().getStore('storeCustInfor');
    store.load({
      params: {
        ORDER_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ), // 수주일
        ORDER_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ), // 수주일
        REGISTER_DATE_FROM: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_ToDate').getValue(),
              'Ymd'
            )
          : '', // 등록일
        REGISTER_DATE_TO: me.getView().down('#df_Search02_FromDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_FromDate').getValue(),
              'Ymd'
            )
          : '', // 등록일
        ORDER_NO: me.getView().down('#serchOrderNo').getValue(), // 수주번호
        CUST_NAME: me.getView().down('#serchCustName').getValue(), // 거래처통합검색
        SALE_CUST_NAME: me.getView().down('#serchSaleCustName').getValue(), // 품목통합검색
        PLANT_CODE: me.getView().down('#cboPlantCode').getValue()
          ? me.getView().down('#cboPlantCode').getValue().toString()
          : '', // 선택사항 - 사업장
        ORDER_GUBUN: me.getView().down('#cboOrderGbn2').getValue()
          ? me.getView().down('#cboOrderGbn2').getValue().toString()
          : '', // 선택사항 - 회계구분
        ORDER_GUBUN1: me
          .getView()
          .down('#cbo_OrderGubun1')
          .getValue()
          .toString(), // 수주구분(대)
        ORDER_GUBUN2: me
          .getView()
          .down('#cbo_OrderGubun2')
          .getValue()
          .toString(), // 수주구분(중)
        ORDER_GUBUN3: me
          .getView()
          .down('#cbo_OrderGubun3')
          .getValue()
          .toString(), // 수주구분(소)
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            me.onNew();
            me.getView().getEl().unmask();
            return;
          }

          const findRecord = store.findRecord(
            'ORDER_NO',
            me.rOrderNo ? me.rOrderNo : '',
            0,
            false,
            false,
            true
          );

          me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

          grid.setSelection(me.rSelectRecord);
          grid.getView().focusRow(me.rSelectRecord, true);

          // me.getView().down('#cboCustItemCode').setValue(me.rSelectRecord.get('CUST_ITEM_CODE'));
          me.onViewOrderItems(); // 수주품목 grid 조회
          me.getView().getEl().unmask();
        }
      },
    });
  },

  // tab => 수주품목 grid 조회
  onViewOrderItems: function () {
    var me = this;

    var grid = me.getView().down('#gridOrderItem');
    var store = me.getViewModel().getStore('storeOrderItem'); // 수주 품목 그리드
    var subAssyFlag = me.getView().down('#SUB_ASSY_FLAG').getValue(); // checkfield

    if (!subAssyFlag) {
      subAssyFlag = '0';
    } else {
      subAssyFlag = '1';
    }

    if (me.rSelectRecord) {
      store.load({
        params: {
          FACTORY_CODE: gFactoryCode, // 사업장
          ORDER_NO: me.rSelectRecord.get('ORDER_NO'), // 수주번호
          ORDER_HISTNO: me.rSelectRecord.get('ORDER_HISTNO'), // 수주이력번호
          SUB_ASSY_FLAG: subAssyFlag,
        },
        callback: function (records, op, success) {
          if (success) {
            if (records.length === 0) {
              return;
            }
          }
        },
      });
    }
  },

  // 삭제 btn
  onDelete: function (btn) {
    var me = this;

    let isThere = false;
    // let delItems = [];
    // let items = [];

    const store = me.getViewModel().getStore('storeOrderItem'); // 판매단가 store


    if (store && store.getCount() > 0) {
      store.each(function (record) {
        if (record.get('DELETE')) {
          isThere = true;

          record.set('FACTORY_CODE', gFactoryCode);
          record.set('OPMAN_CODE', gUserId);
          record.set('IUD', 'D');

          // delItems.push(record);
          // items.push(record.data);
        }
      });


      if (!isThere) {
        Ext.Msg.alert(
            replaceLocale(TITLE_INFO),
            replaceLocale(MESSAGE_SELECT_COUNT_GRID)
        );
        return;
      }

      // 품목이 있으면 → 기존 삭제 확인
      Ext.MessageBox.show({
        title: replaceLocale(TITLE_INFO),
        msg: replaceLocale(MESSAGE_DELETE_GRID),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        fn: function (mag) {
          if (mag === 'yes') {
            me.onTSA308_DELETE();
          }
        },
      });
      return;

    }

    // 왼쪽 그리드 선택 안된경우 리턴
    if (!me.rOrderNo) {
      Ext.Msg.alert(
          replaceLocale(TITLE_INFO),
          replaceLocale(MESSAGE_SELECT_COUNT_GRID)
      );
      return;
    }

    // 스토어가 비어있으면(0) → order 자체 삭제 확인
    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale("선택한 order를 삭제하시겠습니까?"),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (mag) {
        if (mag === 'yes') {
          me.onTSA307_DELETE();
        }
      },
    });


    // Ext.MessageBox.show({
    //   title: replaceLocale(TITLE_INFO),
    //   msg: replaceLocale(MESSAGE_DELETE_GRID),
    //   buttons: Ext.Msg.YESNO,
    //   icon: Ext.MessageBox.INFO,
    //   fn: function (mag) {
    //     if (mag === 'yes') {
    //       me.onTSA308_DELETE();
    //     }
    //   },
    // });
  },

  // 메인수주 삭제
  onTSA307_DELETE: function (){
    var me = this;

    // 이중확인
    if (!me.rOrderNo || !me.rSelectRecord) {
      Ext.Msg.alert(
          replaceLocale(TITLE_INFO),
          replaceLocale(MESSAGE_SELECT_COUNT_GRID)
      );
      return;
    }

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'))

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_D',
      params: {
        TSA307VO: Ext.encode({
          FACTORY_CODE: gFactoryCode,
          ORDER_NO: me.rOrderNo,
          ORDER_HISTNO: me.rSelectRecord.get('ORDER_HISTNO'),
          IUD: 'D',
          OPMAN_CODE: gUserId,
        })
      },
      success: function (response) {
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

  // 삭제 기능
  onTSA308_DELETE: function () {
    var me = this;

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_02_D',
      params: {
        TSA308VO: Ext.encode(me.onItemsTSA308_D()),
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
  onItemsTSA308_D: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('storeOrderItem');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('DELETE')) {
        record.set('OPMAN_CODE', gUserId);
        record.set('PLANT_CODE', me.getView().down('#PLANT_CODE').getValue());
        record.set('IUD', 'D');
        items.push(record.data);
      }
    }
    return items;
  },

  // Order 현황 => Order등록 조회
  onView2: function (pOrderNo) {
    var me = this;

    var grid = me.getView().down('#gridCustInfor');
    var store = me.getViewModel().getStore('storeCustInfor');

    me.getView().down('#serchOrderNo').setValue(pOrderNo);
    me.getView().down('#btn_SearchMain').setText('검색어 설정됨');

    store.load({
      params: {
        ORDER_DATE_FROM: '',
        ORDER_DATE_TO: '',
        REGISTER_DATE_FROM: '',
        REGISTER_DATE_TO: '',
        ORDER_NO: pOrderNo,
        CUST_NAME: '',
        SALE_CUST_NAME: '',
        PLANT_CODE: '',
        ORDER_GUBUN: '',
        ORDER_GUBUN1: '',
        ORDER_GUBUN2: '',
        ORDER_GUBUN3: '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }

          const findRecord = store.findRecord(
            'ORDER_NO',
            pOrderNo ? pOrderNo : '',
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

  // onDetailView: function (value) {
  //     var me = this;

  //     var grid = me.getView().down('#detailGrid');
  //     var gridId = grid.itemId;

  //     var store = me.getViewModel().getStore('storeOrderItem');

  //     store.load({
  //         params: {
  //             FACTORY_CODE: gFactoryCode,
  //             //				MAIN_MENU: 'QC',
  //             //				SUB_MENU: '411',
  //             FORM_ID: 'WSA312_VW',
  //             DEPTH: 'TAB_1',
  //             GRID_ID: gridId,
  //             OPMAN_CODE: gUserId,
  //         },
  //         callback: function (records, op, success) {
  //             if (success) {
  //                 if (records.length > 0) {
  //                     var columns = records[0].data['COLUMN_INFO'];
  //                     //						var columns_ = columns.substring(1,145);
  //                     //						columns = columns.replace(columns_, "");
  //                     columns = columns.replace('""', '');

  //                     grid.reconfigure(undefined, JSON.parse(columns));
  //                 }

  //                 me.onDetailView_Data(value);
  //             }
  //         },
  //     });
  // },

  // onDetailView_Data: function (value) {
  //     var me = this;

  //     var ORDER_NO = me.getView().down('#regOrderNo').getValue();

  //     var grid = me.getView().down('#detailGrid');
  //     var store = me.getViewModel().getStore('gridStore_DetailList');
  //     store.load({
  //         params: {
  //             ORDER_NO: ORDER_NO,
  //         },
  //         callback: function (records, op, success) {
  //             if (success) {
  //                 if (records.length == 0) {
  //                     return;
  //                 }

  //                 var isThere = false;
  //                 store.each(function (record) {
  //                     if (record.get('TAXBILL_FLAG')) {
  //                         isThere = true;
  //                     }
  //                 });

  //                 var form = me.getView().down('#formMain');
  //                 form.getForm().findField('SHIPMENT_DATE').setReadOnly(isThere);
  //                 form.getForm().findField('CURRENCY_CODE').getTrigger('clear').hideOnReadOnly = isThere;
  //                 form.getForm().findField('CURRENCY_CODE').setReadOnly(isThere);
  //                 form.getForm().findField('CURRENCY_RATE').setReadOnly(isThere);
  //                 form.getForm().findField('M_VAT_GBN').setReadOnly(isThere);
  //                 form.getForm().findField('M_VAT_INC_FLAG').setReadOnly(isThere);
  //                 form.getForm().findField('M_VAT_FLAG').setReadOnly(isThere);
  //             }
  //         },
  //     });
  // },

  onOrderHistory: function () {
    var me = this;
    var FROM_DATE = Ext.util.Format.date(
      me.getView().down('#dtFromdate2').getValue(),
      'Ymd'
    );
    var TO_DATE = Ext.util.Format.date(
      me.getView().down('#dtTodate2').getValue(),
      'Ymd'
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
          if (records.length == 0) {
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
          if (records.length == 0) {
            return;
          }
        }
      },
    });
  },

  // gridCusinfo 그리드 select
  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.getView().getEl().mask(replaceLocale('데이터 로딩중..'));

    me.rSelect = index;
    me.rSelectRecord = record;
    me.rOrderNo = record.get('ORDER_NO');

    var tabpanel = me.getView().down('#tabpanelMain');

    for (var i = 0; i < tabpanel.items.length; i++) {
      var tabs = tabpanel.items.items[i];
      tabs.setDisabled(false);
    }

    me.onViewMain(); // 영업정보-업종 CBO 조회
  },

  // gridCustInfor 메인 그리드 cellclick_CNT
  onCellClick_Main: function (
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

    const store = me.getViewModel().getStore('storeCustInfor'); // 메인 그리드 스토어
    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex; // 다시 열었을 경우 상태 유지 관련...???

    me.rSelect = store.indexOf(record);
    me.rSelectRecord = record;
    me.rOrderNo = record.get('ORDER_NO');

    var tabpanel = me.getView().down('#tabpanelMain');

    for (var i = 0; i < tabpanel.items.length; i++) {
      var tabs = tabpanel.items.items[i];
      tabs.setDisabled(false);
    }

    // 수주번호 선택시 조회
    if (dataIndex == 'ORDER_NO') {
      me.onViewMain(); // 영업정보-업종 CBO 조회
    }
  },

  // gridInvoiceItem 그리드 cellclick_CNT
  onCellClickDetail: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;
    me.rClickRecord = record;
    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex; // 다시 열었을 경우 상태 유지 관련...???

    if (dataIndex == 'CNT') {
      me.onOpenWindowCNT(); // K/D 정보 win창 열기
    }
  },

  // 영업정보-업종 cbo
  onSetCboCustItemCode: function () {
    var me = this;

    const store = me.getViewModel().getStore('cboStoreCustItemcode');

    var customerCode = me.getView().down('#CONSIGNEE_CODE').getValue();
    var form = me.getView().down('#formMain');
    if (!customerCode) {
      customerCode = '';
    }

    store.load({
      params: {
        CUSTOMER_CODE: customerCode,
      },
      callback: function (records, op, success) {
        if (success) {
          // form.getForm().loadRecord(me.rSelectRecord);

          form
            .getForm()
            .findField('CUST_ITEM_CODE')
            .setValue(records[0] ? records[0].get('CODE_ID') : ''); // 업종코드
        }
      },
    });
  },

  onViewMain: function () {
    var me = this;

    var form = me.getView().down('#formMain');

    if (me.rSelectRecord) {
      const store = me.getViewModel().getStore('cboStoreCustItemcode'); // 영업정보-업종 store
      store.load({
        params: {
          CUSTOMER_CODE: me.rSelectRecord
            ? me.rSelectRecord.get('CONSIGNEE_CODE')
            : '',
        },
        callback: function (records, op, success) {
          if (success) {
            form.getForm().loadRecord(me.rSelectRecord);
            form.getForm().findField('ORDER_NO').setReadOnly(true); //수주번호
            form.getForm().findField('OPMAN_NAME').setReadOnly(true); //작성자

            me.onViewOrderItems(); // 품목 정보 grid 조회

            me.getView().getEl().unmask();
          }
        },
      });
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

      case 'btn_DeliveryDate': {
        me.onSetDeliveryDate(btn); // 납기일 일괄적용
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

  // 납기일 일괄적용
  onSetDeliveryDate: function (btn) {
    var me = this;
    var isThere = false;

    var store = me.getViewModel().getStore('storeOrderItem');

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('SELECT')) {
          isThere = true;
          rec.set('DELIVERY_DATE', me.getView().down('#dfDeliveryDate').getValue());
      }
      // rec.set('DELIVERY_DATE', me.getView().down('#dfDeliveryDate').getValue());
    }

    if (!isThere) {
        Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('대상을 선택하세요.'));
        return;
    } else {
        showToast(replaceLocale('알림'), replaceLocale('납기일을 일괄 적용했습니다.'));
        return;
    }
    // showToast(
    //   replaceLocale('알림'),
    //   replaceLocale('납기일을 일괄 적용했습니다.')
    // );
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

    if (btn.itemId === 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '수주일', menu);
    } else if (btn.itemId === 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '등록일', menu);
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

    // 옵션 초기화 중이면 조회 안 함
    if (skipSearch === true) {
      return;
    }

    me.onView();
  },

  // 상세조건 => 검색어
  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#serchCustName').getValue(), // 거래처통합검색
      search2 = me.getView().down('#serchSaleCustName').getValue(), // 품목통합검색
      search3 = me.getView().down('#serchOrderNo').getValue(); // 수주번호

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
    me.getView().down('#serchOrderNo').setValue('');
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

    me.getView().down('#cboPlantCode').setValue(null);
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
        FORM_ID: 'WSA312_VW',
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
          '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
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
          grid.getColumnManager().headerCt.gridDataColumns[i].initialConfig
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
        FORM_ID: 'WSA312_VW',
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
          '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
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

  onChangePlant: function (field, value) {
    var me = this;

    switch (field.name) {
      case 'PLANT_CODE': {
        // 사업장
        me.onViewWareHouse();
        break;
      }
    }
  },
  // 창고 조회
  onViewWareHouse: function () {
    var me = this;
    var store = this.getViewModel().getStore('storeWareHouse');

    store.load({
      params: {
        PLANT_CODE: me.getView().down('#PLANT_CODE').getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }
          me.rWareHouse = records[0].data;
        }
      },
    });
  },

  // 품목명(column) keyup
  onKeyUpCustomer: function (field, event) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onSearchCustomer(field);
    }
  },
  // btn => 품목 추가
  onBtn_AddMaterial: function (btn) {
    var me = this;

    if (!me.rWareHouse || !me.getView().down('#PLANT_CODE').getValue()) {
      Ext.Msg.alert('알림', '사업장을 선택한 후, 품목을 추가해주세요');
      return;
    }
    if (!me.rWareHouse || !me.getView().down('#CONSIGNEE_CODE').getValue()) {
      Ext.Msg.alert('알림', 'Consignee 거래처를 선택하세요.');
      return;
    }
    const win = Ext.create('iPlusERP.view.common.window.AddMaterial');

    win.getController().pCtrl = me;
    win.getController().pLocation = btn.up('grid');
    win.getController().pSingleFlag = false; // 단일여부
    win.getController().pOverapFlag = true; // 중복여부
    win.getController().pParam2 = '1120402'; // 품목계정을 제품으로 기본세팅
    win.show();
    // 조회조건 세팅은 win.show가 끝난후 세팅해야 설정됨.
  },

  //품목추가 btn => 품목명 win창(2) multi
  onSetMultiMaterial: function (grid, pStore) {
    var me = this;
    var store = grid.getStore();

    var firstPlantCode = pStore.getAt(0).get('PLANT_CODE');
    // console.log(firstPlantCode);
    me.getView().down('#PLANT_CODE').setValue(firstPlantCode);

    me.onViewWareHouse(); // 사업장에 맞는 창고 조회

    let items = [];
    pStore.each(function (record, index) {
      const findRecord = store.findRecord(
        'MATERIAL_CODE',
        record.get('MATERIAL_CODE').trim(),
        0,
        false,
        false,
        true
      );

      let cRecord = record.copy(null);

      //동일품목 등록 가능
      cRecord.set('ITEM_CODE', record.get('MATERIAL_CODE').trim(), {
        dirty: false,
      });
      cRecord.set('STD_UPRICE', record.get('STANDARD_PRICE').trim());
      cRecord.set('PROD_DEPT', '000001');
      cRecord.set('PROD_DEPT_NAME', '생산부');
      cRecord.set('WAREHOUSE_NAME', record.get('WAREHOUSE_NAME').trim());
      cRecord.set('WAREHOUSE_CODE', record.get('WAREHOUSE_CODE').trim());

      // 재고, 최근 수주 외화단가 세팅
      let custCode = me.getView().down('#CUSTOMER_CODE').getValue();
      let consigneeCode = me.getView().down('#CONSIGNEE_CODE').getValue();

      me.onSetMaterialInfo(custCode, consigneeCode, cRecord);

      items.push(cRecord);
    });

    store.add(items);
  },
  // 재고, 최근 수주 외화단가 세팅
  onSetMaterialInfo: function (custCode, consigneeCode, record) {
    let me = this;
    let rec = [];
    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_MATERIAL_INFO',
      async: false,
      params: {
        FACTORY_CODE: gFactoryCode,
        CUSTOMER_CODE: custCode,
        CONSIGNEE_CODE: consigneeCode,
        MATERIAL_CODE: record.get('MATERIAL_CODE'),
      },
      success: function (response) {
        var obj = JSON.parse(response.responseText);

        if (obj.data && obj.data.length > 0) {
          record.set('STD_UPRICE', obj.data[0].STANDARD_PRICE);
          record.set('F_UPRICE', obj.data[0].ITEM_PRICE);
          record.set('F_UPRICE2', obj.data[0].ITEM_PRICE2);
          record.set('SAVE_TIME_STOCK_QTY', obj.data[0].NOW_QTY1); // 현재고량 (cnt)
          record.set('SAVE_TIME_STOCK_QTY2', obj.data[0].NOW_QTY2); // 현재고량 (CA)
          record.set('DIVIDED', obj.data[0].DIVIDED == '1'); // K/D
        }
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        return null;
      },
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
            field.up('form').getForm().findField('M_VAT_INC_FLAG').getValue()
          ); // 부가세여부
          record.set(
            'VAT_FLAG',
            field.up('form').getForm().findField('M_VAT_FLAG').getValue()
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
            record.get('ORDER_AMOUNT') + record.get('ORDER_AMOUNT') * 0.1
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
            record.get('ORDER_AMOUNT') + record.get('ORDER_AMOUNT') * 0.1
          );
        }
        me.onSumAmt();
      }
    });
  },

  onChange: function (field, value) {
    var me = this;

    var cf_Expansion = me.getView().down('#cf_Expansion').getValue();
    var treepanel = me.getView().down('#gridCustInfor');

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
  // 세부정보 form => 생산 CAPA 버튼 (win)
  onOpenWindowCAPA: function (btn) {
    var me = this;

    var win = Ext.create('iPlusERP.view.SA.WSA320.WSA321_WIN01_VW');
    win.show();
  },
  // 수주품목 grid => K/D 정보 (win)
  onOpenWindowCNT: function (btn) {
    var me = this;

    if (
      me.rClickRecord.get('DIVIDED') &&
      me.rClickRecord.get('CNT') == undefined
    ) {
      Ext.Msg.alert('알림', '품목을 저장한 후, K/D 정보 설정이 가능합니다.');
      return;
    } else if (
      me.rClickRecord.get('CNT') == '설정됨' ||
      me.rClickRecord.get('DIVIDED')
    ) {
      var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW');
      win.getController().pCtrl = me;
      win.getController().rSelectRecord = me.rSelectRecord; // 메인 화면의 레코드
      win.getController().rClickRecord = me.rClickRecord; // 디테일 화면의 레코드
      win.getController().rRegFlag = true;
      win.getController().rSearchFlag = true;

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
            ')'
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
            ')'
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
            ')'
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
            ')'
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
            ')'
        );
      win.show();
      win.getController().onView();
    } else if (field.itemId == 'SALE_MAN_NAME') {
      // 담당자 정보 => 영업담당
      const win = Ext.create('iPlusERP.view.common.window.AddUsers');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = true; // 단일여부
      win.getController().pOverapFlag = false; // 중복여부

      win.show();
      win.setTitle('영업 담당 추가');
    } else if (field.itemId == 'CONSIGNEE_ENG_NAME') {
      // buyer 거래처
      const win = Ext.create('iPlusERP.view.common.window.AddCustomer');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().rWinApplyFlag = true;
      // win.getController().onSetSearchName(field.getValue());
      win.show();
      win.setTitle('거래처 추가');
    } else if (field.itemId == 'CUSTOMER_ENG_NAME') {
      // Consignee 거래처
      me.onViewMain(); // 영업정보-업종관련
      const win = Ext.create('iPlusERP.view.common.window.AddCustomer');
      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().rWinApplyFlag = true;
      win.show();
      win.setTitle('거래처 추가');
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
      const win = Ext.create('iPlusERP.view.common.window.AddProdDept');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.show();
    } else if (field.itemId == 'WAREHOUSE_NAME') {
      // 수주품목 grid => 생산/개발부서
      const win = Ext.create('iPlusERP.view.common.window.AddWareHouse');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pTypeFlag = '1';
      win.getController().rWinApplyFlag = true;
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
      // 결재조건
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
  // win => 거래처 관련
  onSetSingleCustomer: function (field, record) {
    var me = this;
    var custCode = false;
    var consCode  = false;

    // buyer 거래처 세팅
    if (field.itemId == 'CUSTOMER_ENG_NAME') {
      custCode = record.get('CUSTOMER_CODE').trim();
      me.onSetLastCustInfo(custCode);
    }
    // Consignee 거래처 세팅
    else if (field.itemId == 'CONSIGNEE_ENG_NAME') {
      consCode = record.get('CUSTOMER_CODE').trim();
      me.getView().down('#cboCustItemCode').setValue(record.get('CUST_ITEM_CODE').trim()); // 영업정보
      me.onSetLastConsigneeInfo2(consCode);
      me.onSetCboCustItemCode(); // 영업정보-업종
    }
  },
  // win => 영업 담당 추가(2)
  onSetSingleUser: function (field, record) {
    var me = this;

    me.getView()
      .down('#SALE_MAN_NAME')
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

    var grid = me.getView().down('#gridOrderItem'); // 수주품목 grid
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    const findRecord = store.findRecord(
      'MATERIAL_CODE',
      record.get('MATERIAL_CODE').trim(),
      0,
      false,
      false,
      true
    );

    if (!findRecord) {
      sm.set('MATERIAL_CODE', record.get('MATERIAL_CODE'));
      sm.set('ITEM_CODE', record.get('MATERIAL_CODE'));
      sm.set('MATERIAL_NAME', record.get('MATERIAL_NAME'));
      sm.set('MATERIAL_SPEC', record.get('MATERIAL_SPEC'));
      sm.set('UNIT_NAME', record.get('UNIT_NAME'));
      sm.set('STD_UPRICE', record.get('STANDARD_PRICE'));
      sm.set('PROD_DEPT', '000001');
      sm.set('PROD_DEPT_NAME', '생산부');
      sm.set('WAREHOUSE_CODE', me.rWareHouse.WAREHOUSE_CODE);
      sm.set('WAREHOUSE_NAME', me.rWareHouse.WAREHOUSE_NAME);
    }
  },
  // win => 창고 추가 (2)
  onSet_WORK_Single: function (pRocation, record, Param) {
    var me = this;

    var sm = pRocation.getSelectionModel().getSelection()[0];
    sm.set('WAREHOUSE_CODE', record.get('WAREHOUSE_CODE'));
    sm.set('WAREHOUSE_NAME', record.get('WAREHOUSE_NAME'));
  },

  // 거래처세팅
  onSetLastCustInfo: function (custCode) {
    var me = this;
    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_LAST_CUST_INFO',
      async: false,
      params: {
        FACTORY_CODE: gFactoryCode,
        CUSTOMER_CODE: custCode,
      },
      success: function (response) {
        var obj = JSON.parse(response.responseText);

        if (Number(obj.data.length) > 0) {
          if (!obj.data[0].CUST_ENG_NAME) {
            Ext.Msg.alert('알림', 'Buyer 거래처의 영문명이 등록되어 있지 않습니다.<br><br>거래처 기준정보를 확인해 주세요.');
            return;
          }
          me.getView().down('#CUSTOMER_ENG_NAME').setValue(obj.data[0].CUST_ENG_NAME);
          me.getView().down('#CUSTOMER_CODE').setValue(custCode);
          me.getView().down('#CUSTOMER_ENG_ADDRESS').setValue(obj.data[0].CUST_ENG_ADDRESS);
          me.getView().down('#CUST_CHARGE').setValue(obj.data[0].CUST_CHARGE);
          me.getView().down('#CUST_TEL').setValue(obj.data[0].CUST_TEL);
          me.getView().down('#CURRENCY_CODE').setValue(obj.data[0].CURRENCY_CODE);
          me.getView().down('#CURRENCY_RATE').setValue(obj.data[0].CURRENCY_RATE);


          //컨사이니정보 세팅
          me.onSetLastConsigneeInfo(custCode);
        }
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          'Buyer 거래처 정보를 가져오지 못했습니다.<br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        return;
      },
    });
  },
  // 컨사이니세팅(buyer기준 가장 최근 수주에서 consignee정보 가져오기)
  onSetLastConsigneeInfo: function (custCode) { // buyer코드 기준
    var me = this;

    //단가단위 및 단가금액가져오기
    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_LAST_CONSIGNEE_INFO',
      async: false,
      params: {
        FACTORY_CODE: gFactoryCode,
        CUSTOMER_CODE: custCode, // 이건 buyer코드
        GBN_CODE: '1',
      },
      success: function (response) {
        var obj = JSON.parse(response.responseText);

        if (Number(obj.data.length) > 0) {

          if (!obj.data[0].CUST_ENG_NAME || !obj.data[0].CUST_CODE) {
            Ext.Msg.alert(
                '알림',
                '불러온 Consignee 거래처코드와 영문명이 기준정보와 일치하지않습니다.<br><br>Consignee를 재선택 해주세요.'
            );
            return;
          }

          me.getView().down('#CONSIGNEE_ENG_NAME').setValue(obj.data[0].CUST_ENG_NAME);
          me.getView().down('#CONSIGNEE_CODE').setValue(obj.data[0].CUST_CODE);
          me.getView().down('#CONSIGNEE_ENG_ADDRESS').setValue(obj.data[0].CUST_ENG_ADDRESS);
          me.getView().down('#CONSIGNEE_CHARGE').setValue(obj.data[0].CUST_CHARGE);
          me.getView().down('#CONSIGNEE_TEL').setValue(obj.data[0].CUST_TEL);
          me.getView().down('#INCOTERMS').setValue(obj.data[0].INCOTERMS);
          me.getView().down('#DELIVERY_LOCATION').setValue(obj.data[0].DELIVERY_LOCATION);
          me.getView().down('#DELIVERY_CONDITION').setValue(obj.data[0].DELIVERY_CONDITION);
          me.getView().down('#PAYMENT1').setValue(obj.data[0].PAYMENT1);
          me.getView().down('#PAYMENT2').setValue(obj.data[0].PAYMENT2);
          me.getView().down('#PAYMENT_MEMO').setValue(obj.data[0].PAYMENT_MEMO);
          me.getView().down('#CARRIAGE_ITEM').setValue(obj.data[0].CARRIAGE_ITEM);
          me.getView().down('#TRANSHIP').setValue(obj.data[0].TRANSHIP);
          me.getView().down('#PATIALSHIP').setValue(obj.data[0].PATIALSHIP);
          me.getView().down('#LOADING').setValue(obj.data[0].LOADING);
          me.getView().down('#DESTINATION').setValue(obj.data[0].DESTINATION);
          me.getView().down('#TRAN_METHOD').setValue(obj.data[0].TRAN_METHOD);
          me.getView().down('#CURRENCY_CODE2').setValue(obj.data[0].CURRENCY_CODE2);
          me.getView().down('#CURRENCY_RATE2').setValue(obj.data[0].CURRENCY_RATE2);
        }
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          'Consignee 거래처 정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        return;
      },
    });
  },
  // 컨사이니세팅( 윈도우창에서 직접 선택시)
  onSetLastConsigneeInfo2: function (consCode) {
    var me = this;

    //단가단위 및 단가금액가져오기
    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_LAST_CONSIGNEE_INFO',
      async: false,
      params: {
        FACTORY_CODE: gFactoryCode,
        CUSTOMER_CODE: consCode, // 이건 직접 선택했으니 consignee코드임
        GBN_CODE: '2',
      },
      success: function (response) {
        var obj = JSON.parse(response.responseText);
        if (Number(obj.data.length) > 0) {

          me.getView().down('#CONSIGNEE_ENG_NAME').setValue(obj.data[0].CUST_ENG_NAME);
          me.getView().down('#CONSIGNEE_CODE').setValue(obj.data[0].CUST_CODE);
          me.getView().down('#CONSIGNEE_ENG_ADDRESS').setValue(obj.data[0].CUST_ENG_ADDRESS);
          me.getView().down('#CONSIGNEE_CHARGE').setValue(obj.data[0].CUST_CHARGE);
          me.getView().down('#CONSIGNEE_TEL').setValue(obj.data[0].CUST_TEL);
          me.getView().down('#INCOTERMS').setValue(obj.data[0].INCOTERMS);
          me.getView().down('#DELIVERY_LOCATION').setValue(obj.data[0].DELIVERY_LOCATION);
          me.getView().down('#DELIVERY_CONDITION').setValue(obj.data[0].DELIVERY_CONDITION);
          me.getView().down('#PAYMENT1').setValue(obj.data[0].PAYMENT1);
          me.getView().down('#PAYMENT2').setValue(obj.data[0].PAYMENT2);
          me.getView().down('#PAYMENT_MEMO').setValue(obj.data[0].PAYMENT_MEMO);
          me.getView().down('#CARRIAGE_ITEM').setValue(obj.data[0].CARRIAGE_ITEM);
          me.getView().down('#TRANSHIP').setValue(obj.data[0].TRANSHIP);
          me.getView().down('#PATIALSHIP').setValue(obj.data[0].PATIALSHIP);
          me.getView().down('#LOADING').setValue(obj.data[0].LOADING);
          me.getView().down('#DESTINATION').setValue(obj.data[0].DESTINATION);
          me.getView().down('#TRAN_METHOD').setValue(obj.data[0].TRAN_METHOD);
          me.getView().down('#CURRENCY_CODE2').setValue(obj.data[0].CURRENCY_CODE2);
          me.getView().down('#CURRENCY_RATE2').setValue(obj.data[0].CURRENCY_RATE2);
        }
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          'Consignee 거래처 정보를 가져오지 못했습니다.. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        return;
      },
    });
  },

  onSet_Material_Single: function (grid, record) {
    var me = this;
    var OrderDate = Ext.util.Format.date(
      me.getView().down('#dtOrderDate').getValue(),
      'Ymd'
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
        sm.set('SAVE_TIME_STOCK_QTY', record.get('NOW_QTY')); // 현재고량 (cnt)
        sm.set('SAVE_TIME_STOCK_QTY2', record.get('NOW_QTY2')); // 현재고량 (ca)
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
          '금액정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        return;
      },
    });
  },

  onSet_Customer_Single: function (location, record) {
    var me = this;

    if (location.itemId == 'regDelCustName') {
      var form = location.up('form').getForm();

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
    record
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
            win.getController().pParam5 = me.getView().down('#regCustCode').getValue();
            win.getController().pParam6 = me.getView().down('#regCustName').getValue();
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
          // win.down('#grid_02').setHidden(true);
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
              '현 거래처에 해당 거래처품목코드로 등록된 이큐글로벌품목이 없습니다.<br>기초정보>거래처품목매칭등록 화면에서 확인하세요.'
            );
          }
        } else {
          Ext.Msg.alert(
            '시스템',
            '거래처품목코드를 변환하지 못했습니다.<br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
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
      'Ymd'
    );

    record.set('FACTORY_CODE', gFactoryCode);
    record.set(
      'CUST_ITEM_CODE',
      me.getView().down('#txtCustItemCode').getValue()
    );
    record.set(
      'DELIVERY_DATE',
      Ext.util.Format.date(
        me.getView().down('#dtDeliveryDate').getValue(),
        'Y-m-d'
      )
    );
    record.set('DELETE_FLAG', '0');
    record.set('ORDER_SEQNO', 0);

    record.set('ORDER_UPRICE_UNIT', '');
    record.set('SAVE_TIME_STOCK_QTY', record.get('NOW_QTY'));
    record.set('ESTIMATE_COMPANY', '');
    record.set('REMARK', '');

    record.set(
      'DELIVERY_CUSTOMER',
      me.getView().down('#regDelCustCode').getValue()
    );
    record.set(
      'DEL_CUSTOMER_NAME',
      me.getView().down('#regDelCustName').getValue()
    );
    record.set(
      'SALES_CUSTOMER_CODE',
      me.getView().down('#regSelCustCode').getValue()
    );
    record.set(
      'SAL_CUSTOMER_NAME',
      me.getView().down('#regSelCustName').getValue()
    );

    record.set(
      'SHIP_GBN',
      me.getView().down('#cboShipGbn').getValue()
        ? me.getView().down('#cboShipGbn').getValue()
        : ''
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
          Number(obj.length) > 0 ? obj[0].UPRICE_UNIT : '003'
        );
        record.set(
          'ORDER_UPRICE_UNIT',
          Number(obj.length) > 0 ? obj[0].UPRICE_UNIT : '003'
        );
        record.set(
          'ORDER_PRICE',
          Number(obj.length) > 0 ? obj[0].INPUT_UPRICE : 0
        );
        record.set(
          'VAT_FLAG',
          Number(obj.length) > 0
            ? obj[0].VAT_FLAG
            : me.getView().down('#cboVatFlag').getValue()
        );
        record.set(
          'VAT_INC_FLAG',
          Number(obj.length) > 0
            ? obj[0].VAT_IN_FLAG
            : me.getView().down('#cboVatInFlag').getValue()
        );
        record.set(
          'MAX_ORDER_QTY',
          Number(obj.length) > 0 ? obj[0].MAX_ORDER_QTY : ''
        );
        record.set(
          'MIN_ORDER_QTY',
          Number(obj.length) > 0 ? obj[0].MIN_ORDER_QTY : ''
        );
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '금액정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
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

      if (record.get('DELIVERY_DATE') === '') {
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

  // 저장 => 세부정보
  onReg: function () {
    var me = this;

    const form = me.getView().down('#formMain').getForm();

    const orderNo = form.findField('ORDER_NO').getValue();

    if (!form.isValid()) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
      return;
    }

    //그리드 유효성 체크!
    if (!me.onCheckTSA308()) {
      return;
    }

    const store = me.getViewModel().getStore('storeOrderItem');

    // ORDERNO 없으면(신규인경우) 전부 체크
    if (!orderNo && store && store.getCount() > 0) {
      store.each(function (rec) {
        rec.set('SELECT', true);
      });
    }

    // 체크된 건 수 계산
    var checkedCnt = 0;
    store.each(function (rec) {
      if (rec.get('SELECT') === true) {
        checkedCnt++;
      }
    });


    // 메시지 분기
    var msg;
    if (checkedCnt === 0) {
      msg = 'Order만 변경하시겠습니까?<br>품목은 저장되지 않습니다.<br>품목 저장시에는 체크박스를 선택해주세요.';
    } else {
      msg = 'Order와 품목(' + checkedCnt + ' 건)을 저장하시겠습니까?';
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(msg),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg === 'yes') {

          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_IUD',
            params: {
              TSA307VO: Ext.encode(me.onItemsTSA307(form)), // 메인 폼데이터
              TSA308VO: Ext.encode(me.onItemsTSA308()),
            },
            success: function (response) {
              // me.getView().getEl().unmask();
              var obj = response.responseText
                  ? Ext.JSON.decode(response.responseText)
                  : response.responseJson;
              if (obj && obj.success === 'false') {
                me.getView().getEl().unmask();
                Ext.MessageBox.show({
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                });
                return;
              }
              me.rOrderNo = obj.ORDER_NO;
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


    //
    //
    //
    // Ext.MessageBox.show({
    //   title: replaceLocale(TITLE_INFO),
    //   msg: replaceLocale(MESSAGE_REG_QUESTION),
    //   buttons: Ext.Msg.YESNO,
    //   icon: Ext.MessageBox.INFO,
    //   fn: function (msg) {
    //     if (msg == 'yes') {
    //       me.getView().getEl().mask(replaceLocale('데이터 처리중..'));
    //
    //       Ext.Ajax.request({
    //         method: 'POST',
    //         url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA312_01_IUD',
    //         params: {
    //           TSA307VO: Ext.encode(me.onItemsTSA307(form)), // 메인 폼데이터
    //           TSA308VO: Ext.encode(me.onItemsTSA308()),
    //         },
    //         success: function (response) {
    //           // me.getView().getEl().unmask();
    //           var obj = response.responseText
    //             ? Ext.JSON.decode(response.responseText)
    //             : response.responseJson;
    //           if (obj && obj.success === 'false') {
    //             me.getView().getEl().unmask();
    //             Ext.MessageBox.show({
    //               title: TITLE_ERROR,
    //               msg: obj.message,
    //               icon: Ext.MessageBox.ERROR,
    //               buttons: Ext.Msg.OK,
    //             });
    //             return;
    //           }
    //           me.rOrderNo = obj.ORDER_NO;
    //           showToast(TITLE_INFO, MESSAGE_REG);
    //           me.onView();
    //         },
    //         failure: function () {
    //           me.getView().getEl().unmask();
    //         },
    //       });
    //     }
    //   },
    // });
  },
  // 세부정보 저장 [params]
  onItemsTSA307: function (form) {
    var me = this;
    const values = form.getValues();

    values.IUD = 'IU';
    values.OPMAN_CODE = gUserId;
    values.FACTORY_CODE = gFactoryCode;
    values.OPMAN_CODE2 = gUserId;
    //values.gPlantCode = gPlantCode;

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

  // tab => 수주품목 grid [params]
  onItemsTSA308: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('storeOrderItem');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      // if (record.dirty) {
      if (record.get('SELECT') === true) {
        record.set(
          'DELIVERY_DATE2',
          Ext.util.Format.date(record.get('DELIVERY_DATE'), 'Ymd')
        ); // 납기일
        record.set('OPMAN_CODE', gUserId);
        record.set('PLANT_CODE', me.getView().down('#PLANT_CODE').getValue());
        record.set('IUD', 'IU');
        record.set('PROD_END_FLAG', false);
        //record.set('ORDER_SEQNO', 0);
        // record.set('CONSIGNEE_ORDER_NO', '');
        // record.set('PARENT_ITEM_CODE', '');
        record.set('BOM_QTY', 0);
        record.set('PARENT_ORDER_SEQNO', 0);
        // record.set('CUST_ORDER_NO', '');

        //record.set('PROD_DEPT', record.get('PROD_DEPT') ? record.get('PROD_DEPT') : '000001');
        items.push(record.data);
      }
    }

    return items;
  },

  // tab => 수주품목 grid 조회
  onCheckTSA308: function () {
    var me = this;
    let isThere = true;

    const grid = me.getView().down('#gridOrderItem');
    const store = me.getViewModel().getStore('storeOrderItem');

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (!record.get('MATERIAL_CODE')) {
        // 품목코드
        onCellEditFocusAlert(i, 'MATERIAL_CODE', grid);
        return;
      }
      if (!record.get('MATERIAL_NAME')) {
        // 품목명
        onCellEditFocusAlert(i, 'MATERIAL_NAME', grid);
        return;
      }
      if (!record.get('ORDER_QTY')) {
        // 수주량
        onCellEditFocusAlert(i, 'ORDER_QTY', grid);
        return;
      }
      // if (!record.get('F_UPRICE')) {
      //     // 외화단가 (Buyer)
      //     onCellEditFocusAlert(i, 'F_UPRICE', grid);
      //     return;
      // }
      // if (!record.get('F_UPRICE2')) {
      //     // 외화단가(Consignee)
      //     onCellEditFocusAlert(i, 'F_UPRICE2', grid);
      //     return;
      // }
      if (!record.get('DELIVERY_DATE')) {
        // 납기일
        onCellEditFocusAlert(i, 'DELIVERY_DATE', grid);
        return;
      }
      if (!record.get('PROD_DEPT_NAME')) {
        // 생산부서
        onCellEditFocusAlert(i, 'PROD_DEPT_NAME', grid);
        return;
      }
      if (!record.get('WAREHOUSE_NAME')) {
        // 창고
        onCellEditFocusAlert(i, 'WAREHOUSE_NAME', grid);
        return;
      }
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

    (upload = btn.fileInputEl.dom), (files = upload.files);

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
                '접수방법 등록에 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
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
          '첨부파일을 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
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
                '접수방법을 삭제하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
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
          sm.get('DOCU_CODE').trim()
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
          if (btn == 'yes') {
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

  //환율 정보를 load를 끈낸 후에 재 계산을 진행한다.
  onSet_ForeignCurrency: function (form, store) {
    var me = this;

    //------------계산식: onEdit() 에서 가져옴 start------------------------------------------------------------------------
    var currencyRate = me.getView().down('#CURRENCY_RATE').getValue();

    // console.log('currencyRate : ' + currencyRate);

    store.each(function (record, index) {
      record.set('ORDER_FOR_PRICE', record.get('ORDER_FOR_PRICE_COPY'));

      record.set(
        'ORDER_FOR_AMOUNT',
        record.get('ORDER_FOR_PRICE') * record.get('ORDER_UNIT_QTY')
      );

      record.set('ORDER_AMOUNT', record.get('ORDER_FOR_AMOUNT') * currencyRate);
      record.set('TOTAL_AMOUNT', record.get('ORDER_FOR_AMOUNT') * currencyRate);

      record.set(
        'ORDER_PRICE',
        record.get('ORDER_AMOUNT') / record.get('ORDER_UNIT_QTY')
      );
    });

    me.onSumAmt();
    //------------계산식: onEdit() 에서 가져옴 end--------------------------------------------------------------------------
  },

  // 영업정보-업종
  onBeforeQuery_CUST_ITEM_CODE: function (cbo) {
    var me = this;

    var customerCode = me.getView().down('#CONSIGNEE_CODE').getValue();
    if (!customerCode) {
      Ext.Msg.alert('알림', 'Consignee 거래처를 선택하세요.');
      Ext.defer(function () {
        me.getView().down('#CONSIGNEE_CODE').focus();
      }, 100);
      return;
    }

    const store = cbo.getStore();

    store.load({
      params: {
        CUSTOMER_CODE: customerCode,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  // 영업정보-업종 Setting
  onSettingCustItem: function (btn) {
    var me = this;

    var customerCode = me.getView().down('#CONSIGNEE_CODE').getValue();

    if (customerCode) {
      var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN02');
      win.getController().rCustomerCode = customerCode;
      win.getController().pOverapFlag = false; // 중복가능
      win.show();
    } else {
      Ext.Msg.alert('알림', 'Consignee 거래처를 선택해주세요.');
      return;
    }
  },

  // 콤보박스 선택
  onSelectCombo: function (field) {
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
      form.findField('ORDER_DATE').getValue(),
      'Ymd'
    );
    var store = me.getViewModel().getStore('store_Currency');

    const isCurrencyCodeField = itemId == 'CURRENCY_CODE';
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
          if (records.length == 0) {
            Ext.Msg.alert('알림', '환율정보를 가져올 수 없습니다.');
            if (isCurrencyCodeField) {
              form.findField('CURRENCY_RATE').setValue(1);
            } else {
              form.findField('CURRENCY_RATE2').setValue(1);
            }
            return;
          }

          const targetField = form.findField(
            isCurrencyCodeField ? 'CURRENCY_RATE' : 'CURRENCY_RATE2'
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
      if (record.get('cur_unit').substring(0, 3) == currencyCode) {
        currencyField.setValue(record.get('deal_bas_r').replace(',', ''));
        rateFound = true;
      }
    });

    if (!rateFound) {
      currencyField.setValue(1);
    }
    return;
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
        .onViewOne(me.rClickRecord.get('ITEM_CODE'));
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
        .onViewOne(me.rClickRecord.get('ITEM_CODE'));
    });
  },

  // win => 생산/개발부서 추가 (2)
  onSetSingleProdDept: function (field, pRecord) {
    var me = this;

    var grid = me.getView().down('#gridOrderItem'); // 수주품목 grid
    var record = grid.getSelectionModel().getSelection()[0];

    record.set('PROD_DEPT', pRecord.get('PROD_DEPT_CODE'));
    record.set('PROD_DEPT_NAME', pRecord.get('PROD_DEPT_NAME'));
  },

  onSetSingleWareHouse: function (field, pRecord) {
    var me = this;

    var grid = me.getView().down('#gridOrderItem'); // 수주품목 grid
    var record = grid.getSelectionModel().getSelection()[0];

    record.set('WAREHOUSE_CODE', pRecord.get('WAREHOUSE_CODE'));
    record.set('WAREHOUSE_NAME', pRecord.get('WAREHOUSE_NAME'));
  },

  onCheckChange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    // 체크 되었을때 공급가액, 부가세액, 총금액 합계
    var me = this;

    var grid = checkcolumn.view;
    var dataIndex = checkcolumn.dataIndex;
    var store = grid.getStore();
    var record = store.getAt(rowIndex);

    if (dataIndex == 'SELECT') {
      record.set('DELETE', false);
    } else if (dataIndex == 'DELETE') {
      record.set('SELECT', false);
    }
  },

  // 환율 변경되었을 때
  onCurrencyRateChange: function (field, newValue, oldValue) {
    var me = this;

    var grid = me.getView().down('#gridOrderItem'); // 수주품목 grid
    if (!grid) return;

    const store = grid.getStore();
    if (store && store.getCount() > 0) {
      store.each(function (record) {
        var qty = record.get('ORDER_QTY') || 0;
        var uprice = record.get('F_UPRICE') || 0;
        // ORDER_AMOUNT 다시 계산
        var orderAmount = qty * uprice * newValue;
        record.set('ORDER_PRICE', uprice * newValue);
        record.set('ORDER_AMOUNT', orderAmount);
      });
    }
  },

  onReset_Total:function (){
    var me = this;
    var v = me.getView();

    var searchBtn = v.down('#btn_SearchMain');
    if (searchBtn) {
      searchBtn.setText('검색어');

      var searchMenu = searchBtn.getMenu();
      if (searchMenu) {
        var f1 = searchMenu.down('#serchCustName');     if (f1) f1.setValue('');
        var f2 = searchMenu.down('#serchSaleCustName'); if (f2) f2.setValue('');
        var f3 = searchMenu.down('#serchOrderNo');      if (f3) f3.setValue('');
      }
    }

    // itemId 없으니 text로 찾음
    var optionBtn = v.down('button[ytype=true][text=선택사항]');
    if (optionBtn) {
      optionBtn.setText('선택사항');

      var optionMenu = optionBtn.getMenu();
      if (optionMenu) {
        var c1 = optionMenu.down('#cboPlantCode');    if (c1) c1.setValue(null);
        var c2 = optionMenu.down('#cbo_OrderGubun1'); if (c2) c2.setValue(null);
        var c3 = optionMenu.down('#cbo_OrderGubun2'); if (c3) c3.setValue(null);
        var c4 = optionMenu.down('#cbo_OrderGubun3'); if (c4) c4.setValue(null);
        var c5 = optionMenu.down('#cboOrderGbn2');    if (c5) c5.setValue(null);
        var cf = optionMenu.down('#cf_Expansion');    if (cf) cf.setValue(false);
      }
    }


  },
});
