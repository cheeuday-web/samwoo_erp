/***************************************************************************
 * 프로그램명 : 영업관리 > 매출관리 > 세금계산서발행
 * 파  일  명 : WSA501_CT
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.02.25
 * 수정이력 
 *    1. 2019.02.25
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 세금계산서발행 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA500.WSA501_CT', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA501_CT',

  rSelect: 0,
  rSelectRecord: false,
  rTaxBillNo: '',
  rSTATUS: '',
  rOrderGubun1: false,
  rBusinessNo: '',

  init: function () {
    this.control({
      WSA501_VW: {
        boxready: 'onBoxReady',
      },
      'WSA501_VW #gridTranscList': {
        select: this.onSelect,
      },
      'WSA501_VW #gridShippingDetail': {
        select: this.onSelect2,
        edit: this.onDetailEdit,
      },
      'WSA501_VW form textfield': {
        //keydown: 'onKeyDown',
        change: 'onChange_tf',
      },
      'WSA501_VW #tf_Search': {
        keydown: this.onKeyPress2,
      },
      'WSA501_VW fieldcontainer numberfield ': {
        change: this.onChange,
      },
      'WSA501_VW fieldcontainer combobox ': {
        change: this.onChangeCombo,
      },
      'WSA501_VW button': {
        click: this.onBtn_Click,
      },
      'WSA501_VW grid checkcolumn': {
        beforecheckchange: this.onbeforecheckchange,
        checkchange: this.onCheckChange,
        headercheckchange: this.onHeaderCheckChange,
      },
      'WSA501_VW fieldcontainer textfield': {
        //keypress: this.onKeyPress,
        change: 'onChange',
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    me.getView().down('#VAT_FLAG').setValue(1); // 부가세 포함 여부 = > 미포함으로 셋팅
  },

  onSet_BeginValue: function () {
    var me = this;

    var form = me.getView().down('#form_Main');

    // 폼의 최초 세팅값을 다시 설정함.
    var fields = form.getForm().getFields().items;

    Ext.each(fields, function (field) {
      field.beginValue = field.originalValue;
      field.dirtyCls = 'fieldDirtyCls01';
    });
  },

  onKeyPress: function (field, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onView();
    }
  },

  onKeyPress2: function (field, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.getView().down('#ShippingL2ist').click();
    }
  },

  // 상세조건 > 회사 세팅
  onSet_cboStore_Factory: function () {
    var me = this;

    var store = me.getViewModel().getStore('cboStoreFactory');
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

  // 신규
  onNew: function () {
    var me = this;

    var grid = me.getView().down('#gridTranscList');
    grid.getSelectionModel().deselect(me.rSelect);

    var form = me.getView().down('#form_Main');

    if (form.getForm().findField('CUSTOMER_CODE').value != '') {
      Ext.MessageBox.show({
        title: '알림',
        msg: '현재 선택된 매출처로 신규 발행할까요?',
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        buttonText: {
          yes: '예',
          no: '아니요',
        },
        fn: function (btn) {
          if (btn == 'yes') {
            form.getForm().findField('TAXBILL_NO').setValue('');

            me.rTaxBillNo = '';
            me.rSTATUS = '3';

            me.getView().down('#ShippingList').click();
            me.getView().down('#ISSUE_CHARGE_NAME').setValue(null);
            me.getView().down('#ISSUE_CHARGE').setValue(null);
            me.getView().down('#ISSUE_AMOUNT').setValue(0);
            me.getView().down('#ADD_AMOUNT').setValue(0);
            me.getView().down('#TOTAL_AMOUNT').setValue(0);
            me.getView().down('#VAT_FLAG').setValue('1'); //신규 선택시, 부가세 포함 여부 '포함'
          } else {
            // 폼의 최초 세팅값을 다시 설정함.
            var fields = form.getForm().getFields().items;
            Ext.each(fields, function (field) {
              field.originalValue = field.beginValue;
            });

            me.getView().down('#form_Main').reset(); // 세부정보 폼 초기화
            // me.getView().down('#ADD_DIVISION').setValue(1); // 부가세구분 => 과세로 셋팅
            // me.getView().down('#VAT_FLAG').setValue(1); // 부가세 포함 여부 = > 미포함으로 셋팅

            var store = me.getViewModel().getStore('storeShippingDetail');
            store.each(function (record, index) {
              record.set('SELECT_CHECK', false);
            });
            store.removeAll();
            store.clearData();

            me.rTaxBillNo = '';
            me.rSTATUS = '3';

            form
              .getForm()
              .findField('CUSTOMER_NAME')
              .getTrigger('search').hideOnReadOnly = false;
            form.getForm().findField('CUSTOMER_NAME').setReadOnly(false);
            me.getView().down('#VAT_FLAG').setValue('1'); //신규 선택시, 부가세 포함 여부 '포함'
          }
        },
      });
      return;
    } else {
      // 폼의 최초 세팅값을 다시 설정함.
      var fields = form.getForm().getFields().items;
      Ext.each(fields, function (field) {
        field.originalValue = field.beginValue;
      });

      me.getView().down('#form_Main').reset(); // 세부정보 폼 초기화
      // me.getView().down('#ADD_DIVISION').setValue(1); // 부가세구분 => 과세로 셋팅
      me.getView().down('#VAT_FLAG').setValue(1); // 부가세 포함 여부 = > 미포함으로 셋팅
      // 출하내역 초기화
      var store = me.getViewModel().getStore('storeShippingDetail');
      store.each(function (record, index) {
        record.set('SELECT_CHECK', false);
      });
      store.removeAll();
      store.clearData();

      me.getView().down('#df_IssueDate').setValue(getServerDateSync());
      form
        .getForm()
        .findField('CUSTOMER_NAME')
        .getTrigger('search').hideOnReadOnly = false;
      form.getForm().findField('CUSTOMER_NAME').setReadOnly(false);
      me.rTaxBillNo = '';
      me.rSTATUS = '3';
    }
    me.getView().down('#VAT_FLAG').setValue('1'); //신규 선택시, 부가세 포함 여부 '포함'
  },

  onView: function () {
    var me = this;

    var grid = me.getView().down('#gridTranscList');
    var store = me.getViewModel().getStore('storeTranscList');

    store.load({
      params: {
        ISSUE_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        ISSUE_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        CUSTOMER_CODE: me.getView().down('#tf_Customer').getValue()
          ? me.getView().down('#tf_Customer').getValue()
          : '',
        DEPARTMENT_NAME: me.getView().down('#tf_deptName').getValue()
          ? me.getView().down('#tf_deptName').getValue()
          : '',
        CHARG_MAN_CODE: me.getView().down('#tfSaleManCode').getValue()
          ? me.getView().down('#tfSaleManCode').getValue()
          : '',
        TAXBILL_NO: me.getView().down('#tf_taxbillNo').getValue()
          ? me.getView().down('#tf_taxbillNo').getValue()
          : '',
        ORDER_NO: me.getView().down('#tf_orderNo').getValue()
          ? me.getView().down('#tf_orderNo').getValue()
          : '',
        PLANT_CODE: me.getView().down('#cboPlantCode').getValue()
          ? me.getView().down('#cboPlantCode').getValue().toString()
          : '',
        BUSINESS_NO: me.getView().down('#tf_businessNo').getValue()
          ? me.getView().down('#tf_businessNo').getValue()
          : '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }

          const findRecord = store.findRecord(
            'TAXBILL_NO',
            me.rTaxBillNo ? me.rTaxBillNo : '',
            0,
            false,
            false,
            true
          );

          me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

          grid.setSelection(me.rSelectRecord);
          grid.getView().focusRow(me.rSelectRecord, true);
          me.getView().getEl().unmask();
        }
      },
    });
  },

  //계산서 발행 내역 조회
  onDetailView: function () {
    var me = this;

    var store = me.getViewModel().getStore('storeTaxbillDetail');
    var detailStore = me.getViewModel().getStore('storeShippingDetail');
    store.load({
      params: {
        TAXBILL_NO: me.rTaxBillNo,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          if (detailStore.getCount() > 0) {
            detailStore.removeAll();
          }
          detailStore.add(records);
        }
      },
    });
  },

  // 세금계산서 발행 이동으로 넘어온 건 조회
  onDetailView2: function (salesCode, mRecord) {
    var me = this;
    var store = me.getViewModel().getStore('storeShippingDetail');

    // 기본 세팅
    me.getView()
      .down('#SalesDate_From_')
      .setValue(Ext.Date.add(getServerDateSync(), Ext.Date.MONTH, -1));
    me.getView().down('#SalesDate_To_').setValue(getServerDateSync());
    me.getView().down('#tf_Search').setValue('');
    me.getView().down('#ISSUE_CHARGE_NAME').setValue(gBaseName);
    me.getView().down('#ISSUE_CHARGE').setValue(gUserId);

    store.load({
      params: {
        SalesCode: salesCode,
        FACTORY_CODE: gFactoryCode,
        SalesDate_From_: Ext.util.Format.date(
          me.getView().down('#SalesDate_From_').getValue(),
          'Ymd',
        ),
        SalesDate_To_: Ext.util.Format.date(
          me.getView().down('#SalesDate_To_').getValue(),
          'Ymd',
        ),
        TAXBILL_NO: '',
        FLAG: '3',
        SEARCH_ITEM_NAME: me.getView().down('#tf_Search').getValue(),
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }

          for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            me.getView().down('#VAT_FLAG').setValue(record.get('VAT_FLAG'));
          }
        }
      },
    });
  },

  // 세금계산서 발행으로 이동된 건
  onView2: function (mRecord) {
    var me = this;

    var grid = me.getView().down('#gridTranscList');
    var store = me.getViewModel().getStore('storeTranscList');

    // 기본 세팅
    me.getView().down('#SalesDate_From_').setValue(mRecord.get('ISSUE_DATE'));
    me.getView().down('#SalesDate_To_').setValue(mRecord.get('ISSUE_DATE'));
    store.load({
      params: {
        ISSUE_DATE_FROM: Ext.util.Format.date(mRecord.get('ISSUE_DATE'), 'Ymd'),
        ISSUE_DATE_TO: Ext.util.Format.date(mRecord.get('ISSUE_DATE'), 'Ymd'),
        CUSTOMER_CODE: '',
        // ITEM_CODE: me.getView().down('#tf_itemCode').getValue() ? me.getView().down('#tf_itemCode').getValue() : '',
        // ITEM_NAME: me.getView().down('#tf_itemMame').getValue() ? me.getView().down('#tf_itemMame').getValue() : '',
        // ITEM_SPEC: me.getView().down('#tf_itemSpec').getValue() ? me.getView().down('#tf_itemSpec').getValue() : '',
        DEPARTMENT_NAME: '',
        CHARG_MAN_CODE: '',
        TAXBILL_NO: mRecord.get('TAXBILL_NO'),
        ORDER_NO: '',
        PLANT_CODE: '',
        BUSINESS_NO: '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }

          const findRecord = store.findRecord(
            'TAXBILL_NO',
            me.rTaxBillNo ? me.rTaxBillNo : '',
            0,
            false,
            false,
            true,
          );
          me.rSelectRecord = findRecord ? findRecord : store.getAt(0);
          grid.setSelection(me.rSelectRecord);
          grid.getView().focusRow(me.rSelectRecord, true);
        }
      },
    });
  },
  // 거래명세서 발행->세금계산서 발행으로 이동된 건
  onView3: function (mRecord) {
    var me = this;
    var grid = me.getView().down('#gridTranscList');
    var store = me.getViewModel().getStore('storeTranscList');

    // 스토어 초기화
    store.removeAll();
    me.rSelectRecord = false;

    // 기본 세팅
    me.getView().down('#SalesDate_From_').setValue(mRecord.get('SHIPPING_DATE'));
    me.getView().down('#SalesDate_To_').setValue(mRecord.get('SHIPPING_DATE'));
    me.getView().down('#CUSTOMER_NAME').setValue(mRecord.get('CUSTOMER_NAME'));
    me.getView().down('#CUSTOMER_CODE').setValue(mRecord.get('M_CUSTOMER_CODE'));
    me.getView().down('#ISSUE_CHARGE').setValue(gUserId);
    me.getView().down('#ISSUE_CHARGE_NAME').setValue(gBaseName);

    me.rTaxBillNo = '';
    me.rSTATUS = '3';
    me.onViewShippingDetail();
  },
  // 출하내역 조회
  onViewShippingDetail: function () {
    var me = this;

    var store = me.getViewModel().getStore('storeShippingDetail');
    // 스토어 초기화
    store.removeAll();

    var SalesCode = me.getView().down('#CUSTOMER_CODE').getValue()
      ? me.getView().down('#CUSTOMER_CODE').getValue()
      : '';


    var SalesDate_From_ = Ext.util.Format.date(
      me.getView().down('#SalesDate_From_').getValue(),
      'Ymd',
    );
    var SalesDate_To_ = Ext.util.Format.date(
      me.getView().down('#SalesDate_To_').getValue(),
      'Ymd',
    );

    if (SalesDate_From_ > SalesDate_To_) {
      Ext.Msg.alert('알림', '매출일 뒷일이 앞일보다 이전입니다.');
      return;
    }
    if (me.rSTATUS === '3') {
      store.load({
        params: {
          SalesCode: SalesCode,
          FACTORY_CODE: gFactoryCode,
          SalesDate_From_: SalesDate_From_,
          SalesDate_To_: SalesDate_To_,
          TAXBILL_NO: '',
          FLAG: '3',
          SEARCH_ITEM_NAME: me.getView().down('#tf_Search').getValue(),
          OPMAN_CODE: gUserId,
        },
        callback: function (records, op, success) {
          if (success) {
            if (records.length === 0) {
              return;
            }

            for (var i = 0; i < store.getCount(); i++) {
              var record = store.getAt(i);

              // me.getView().down('#ADD_DIVISION').setValue(record.get('VAT_GBN'));
              me.getView().down('#VAT_FLAG').setValue(record.get('VAT_FLAG'));
            }
          }
        },
      });
    } else {
      store.load({
        params: {
          SalesCode: SalesCode,
          FACTORY_CODE: gFactoryCode,
          SalesDate_From_: SalesDate_From_,
          SalesDate_To_: SalesDate_To_,
          TAXBILL_NO: '',
          FLAG: '2',
          SEARCH_ITEM_NAME: me.getView().down('#tf_Search').getValue(),
          OPMAN_CODE: gUserId,
        },
        callback: function (records, op, success) {
          if (success) {
            if (records.length === 0) {
              return;
            }

            for (var i = 0; i < store.getCount(); i++) {
              var record = store.getAt(i);

              // if (!record.get('VAT_GBN')) {
              //     record.set('VAT_GBN', me.getView().down('#ADD_DIVISION').getValue());
              // }
              if (!record.get('VAT_FLAG')) {
                record.set(
                  'VAT_FLAG',
                  me.getView().down('#VAT_FLAG').getValue(),
                );
              }
            }
            store.commitChanges();
          }
        },
      });
    }
  },

  // 출하내역 grid 유효성 검사
  onCheckTSA501A: function () {
    var me = this;

    var grid = me.getView().down('#gridShippingDetail');
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get('SELECT_CHECK')) {
        if (
          !record.get('CREDIT_CODE') ||
          record.get('CREDIT_CODE').trim() == ''
        ) {
          // 매출구분
          onCellEditFocusAlert(i, 'CREDIT_CODE', grid);
          return;
        }
      } else {
        if (record.dirty) {
          Ext.Msg.alert('알림', '수정된 된 내역이 선택되지 않았습니다.');
          return;
        }
      }
    }

    return true;
  },

  // 저장
  onReg: function () {
    var me = this;
    var isThere = false;
    var form = me.getView().down('#form_Main').getForm();

    var grid = me.getView().down('#gridShippingDetail'); // 출하내역 grid
    var store = grid.getStore();

    if (!form.isValid()) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get('SELECT_CHECK')) {
        isThere = true;
      }
    }

    if (!isThere) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID); // 공통JS => 대상 선택 알림
      return;
    }

    // 출하내역 grid 유효성검사
    if (!me.onCheckTSA501A()) {
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(MESSAGE_REG_QUESTION),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));
          // if (me.rTaxBillNo == '') {
          //     me.onGetTaxbillNo(form); // 세금계산서번호 생성
          // } else {
          //     me.onReg_Main(form);
          // }
          me.onReg_Main(form);
        }
      },
    });
  },

  // 저장 메인
  onReg_Main: function (form) {
    var me = this;
    var values = form.getFieldValues();

    // me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_01_IUD',
      params: {
        TSA501VO: Ext.encode(me.onItemsTSA501(form)), // 메인 폼데이터
        TSA501AVO: Ext.encode(me.onItemsTSA501A()),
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

  // 세부정보 저장 [params]
  onItemsTSA501: function (form) {
    var me = this;
    const values = form.getValues();

    values.IUD = 'IU';
    values.OPMAN_CODE = gUserId;
    values.FACTORY_CODE = gFactoryCode;
    values.OPMAN_CODE2 = gUserId;

    return values;
  },

  // 출하내역 저장 [PARAM]
  onItemsTSA501A: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('storeShippingDetail');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('SELECT_CHECK')) {
        if (record.dirty) {
          if (record.get('TAXBILL_NO') == '') {
            record.set(
              'TAXBILL_NO',
              me.getView().down('#TAXBILL_NO').getValue(),
            );
          }

          if (record.get('TAXBILL_SEQNO') == '') {
            record.set('TAXBILL_SEQNO', 0);
          }

          record.set('FACTORY_CODE', gFactoryCode);
          record.set(
            'CUSTOMER_CODE',
            me.getView().down('#CUSTOMER_CODE').getValue(),
          );
          record.set(
            'ISSUE_DATE2',
            Ext.util.Format.date(
              me.getView().down('#df_IssueDate').getValue(),
              'Ymd',
            ),
          );
          record.set(
            'SHIPPING_DATE2',
            Ext.util.Format.date(record.get('SALES_DATE'), 'Ymd'),
          );
          record.set('OPMAN_CODE', gUserId);
          // record.set('TAXBILL_NO', me.rTaxBillNo);
          record.set('IUD', 'IU');
          items.push(record.data);
        }
      }
    }
    return items;
  },

  onReg_Detail: function (TAXBILL_NO) {
    var me = this;

    var grid = me.getView().down('#gridShippingDetail');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      showToast('알림', '저장하였습니다.');
      me.onView();
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get('SELECT_CHECK')) {
        if (record.dirty) {
          if (record.get('TAXBILL_NO') == '') {
            record.set('TAXBILL_NO', TAXBILL_NO);
          }

          if (record.get('TAXBILL_SEQNO') == '') {
            record.set('TAXBILL_SEQNO', 0);
          }

          record.set('FACTORY_CODE', gFactoryCode);
          record.set(
            'ISSUE_DATE',
            Ext.util.Format.date(
              me.getView().down('#df_IssueDate').getValue(),
              'Ymd',
            ),
          );
          record.set('OPMAN_CODE', gUserId);
          record.set('IRU', 'IU');
        }
      }
    }

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
        me.onView();
      },
      callback: function () {},
    });
  },

  // 삭제 기능
  onDelete: function () {
    var me = this;
    var isThere = false;
    let delItems = [];
    let items = [];

    var grid = me.getView().down('#gridShippingDetail'); // 출하내역
    var store = grid.getStore();

    store.each(function (record) {
      if (record.get('SLIP_FLAG') == '1') {
        Ext.Msg.alert('알림', '전표처리된건은 삭제할 수 없습니다.');
        return;
      }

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
      Ext.Msg.alert(TITLE_INFO, '삭제할 데이터를 선택해주세요.'); // 공통JS => 대상 선택 알림
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale('대상을 삭제할까요?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (mag) {
        if (mag == 'yes') {
          me.onTSA501A_DELETE();
        }
      },
    });
  },

  // 삭제 기능
  onTSA501A_DELETE: function () {
    var me = this;
    var store = me.getViewModel().getStore('storeShippingDetail');

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_02_IUD',
      params: {
        data: Ext.encode(me.onItemsTSA501A_D()),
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

        showToast(TITLE_INFO, MESSAGE_DELETE);
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },
  // 삭제 [params]
  onItemsTSA501A_D: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('storeShippingDetail'); // 출하내역 grid

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.dirty) {
        record.set('FACTORY_CODE', gFactoryCode);
        record.set('OPMAN_CODE', gUserId);
        record.set(
          'CUSTOMER_CODE',
          me.getView().down('#CUSTOMER_CODE').getValue(),
        );
        record.set(
          'SHIPPING_DATE2',
          Ext.util.Format.date(record.get('SALES_DATE'), 'Ymd'),
        );
        record.set('IUD', 'D');
        items.push(record.data);
      }
    }
    return items;
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;
    me.rSelect = index;
    me.rSelectRecord = record;
    me.rSTATUS = '';
    me.rTaxBillNo = record.get('TAXBILL_NO');
    me.rBusinessNo = record.get('BUSINESS_NO');
    me.rOrderGubun1 = false;

    me.getView().down('#form_Main').reset(); // 세부정보 폼 초기화

    var form = me.getView().down('#form_Main');

    form.getForm().findField('ISSUE_CHARGE').tagfield = record.get('ISSUE_DEPT');
    form.getForm().loadRecord(me.rSelectRecord);
    // form.getForm().findField('CUSTOMER_NAME').getTrigger('search').hideOnReadOnly = true; // 수주처
    // form.getForm().findField('CUSTOMER_NAME').getTrigger('clear').hideOnReadOnly = true;
    form.getForm().findField('CUSTOMER_NAME').setReadOnly(true);
    form.getForm().findField('CUSTOMER_NAME').readOnlyCls = 'fieldReadOnlyCls';

    me.onDetailView();
  },

  onSelect2: function (grid, record, index, eOpts) {
    var me = this;

    me.rOrderGubun1 = record.get('ORDER_GUBUN1');
  },

  onBtnClick: function (btn) {
    var me = this;
    var grid = me.getView().down('#gridTranscList'); // 거래명세서 발행내역
    var sm = grid.getSelectionModel().getSelection()[0];

    switch (btn.itemId) {
      case 'ShippingList': {
        // 매출마감 대상조회
        var SalesCode = me.getView().down('#CUSTOMER_CODE').getValue()
          ? me.getView().down('#CUSTOMER_CODE').getValue()
          : '';

        if (SalesCode == '') {
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale('거래처를 선택하세요'),
          );
          return;
        }

        if (sm) {
          var sales_cust = sm.get('CUSTOMER_CODE');

          if (SalesCode != sales_cust) {
            Ext.Msg.alert('알림', '신규 클릭 후 재조회 하세요.');
            return;
          }
        }

        me.rOrderGubun1 = false;
        me.onViewShippingDetail(); //
        break;
      }
      case 'maechul': {
        // btn 매출전표처리
        if (!me.getView().down('#TAXBILL_NO').getValue()) {
          Ext.Msg.alert('알림', '매출내역을 선택하세요.');
          return;
        } else {
          var TaxbillNo = me.getView().down('#TAXBILL_NO').getValue();
          var Sales_CD = me.getView().down('#CUSTOMER_CODE').getValue();
          var Sales_NM = me.getView().down('#CUSTOMER_NAME').getValue();
          var Sales_Sup = me.getView().down('#ISSUE_AMOUNT').getValue();
          var Sales_Vat = me.getView().down('#ADD_AMOUNT').getValue();
          var AccDate = Ext.util.Format.date(
            me.getView().down('#df_IssueDate').getValue(),
            'Ymd',
          );
          var JicDate = Ext.util.Format.date(
            me.getView().down('#ACC_FORE_DATE').getValue(),
            'Ymd',
          );

          //console.log(JicDate);

          var win;
          if (!win) {
            win = Ext.create('iPlusERP.view.SA.WSA500.WSA501_WIN01');
            win.getController().pCtrl = me;
            win.getController().pLocation = btn.up('grid');
            win.getController().pSingleFlag = '';
            win.getController().pParam1 = '';
            win.getController().pParam2 = '';
            win.getController().pTaxbill_No = TaxbillNo;
            win.getController().pSales_CD = Sales_CD;
            win.getController().pSales_NM = Sales_NM;
            win.getController().pSales_Sup = Sales_Sup;
            win.getController().pSales_Vat = Sales_Vat;

            win.getController().pSales_Dept = gDeptCode;
            win.getController().pAccDate = AccDate;
            win.getController().pJicDate = JicDate;
            win.getController().pBussinessNo = me.rBusinessNo;
          }
          win.show();
          win.getController().onSetValue();
        }
        break;
      }
      case 'ELECTROTAXBILL': {
        me.onElectroTaxBill(btn);
        //				me.getView().down('#CONFIRM').show();
        //				me.getView().down('#CONFIRM').setText('발행여부 확인');
        break;
      }
      case 'ELECTROTAXBILL_C': {
        me.onElectroTaxBill_Cancel(btn);
        //				me.getView().down('#CONFIRM').show();
        //				me.getView().down('#CONFIRM').setText('취소여부 확인');
        break;
      }
      case 'CONFIRM': {
        me.onStatus(btn);
        break;
      }
      case 'ELECTROTAXBILL_MAN': {
        if (!me.getView().down('#TAXBILL_NO').getValue()) {
          Ext.Msg.alert('알림', '매출내역을 선택하세요.');
          return;
        } else {
          var Sales_CD = me.getView().down('#CUSTOMER_CODE').getValue();
          var factoryCode = me.getView().down('#FACTORY').getValue()
            ? me.getView().down('#FACTORY').getValue()
            : '';

          Ext.Ajax.request({
            url:
              Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_CHARGEMAN_STATE',
            method: 'GET',
            async: false,
            params: {
              CUSTOMER_CODE: Sales_CD,
            },
            success: function (response01) {
              var obj01 = JSON.parse(response01.responseText);

              if (Number(obj01.data[0].CHARGE_MAN_CNT) == 0) {
                Ext.Msg.alert(
                  '알림',
                  '등록된 거래처담당자가 없습니다.<br><br>해당 매출처의 거래처담당자를 등록 후 진행하세요.',
                );
                return;
              } else {
                var win;
                if (!win) {
                  win = Ext.create('iPlusERP.view.SA.WSA500.WSA501_WIN03');
                  win.getController().pCtrl = me;
                  win.getController().pLocation = btn.up('grid');
                  win.getController().pSingleFlag = '';
                  win.getController().pParam1 = '';
                  win.getController().pParam2 = '';
                  win.getController().pSales_CD = Sales_CD;
                  win.getController().pFactoryCode = factoryCode;
                }
                win.show();
              }
            },
          });
        }
        break;
      }
      case 'btn_totalConfirm': {
        var cboPlant = me.getView().down('#FACTORY').getValue()
          ? me.getView().down('#FACTORY').getValue()
          : '';
        var SalesDate_From = Ext.util.Format.date(
          me.getView().down('#SalesDate_From').getValue(),
          'Ymd',
        );
        var SalesDate_To = Ext.util.Format.date(
          me.getView().down('#SalesDate_To').getValue(),
          'Ymd',
        );
        var grid = me.getView().down('#gridTranscList');
        var sm = grid.getSelectionModel().getSelection()[0];

        var myMask1 = new Ext.LoadMask({
          msg: '전자세금계산서 상태 조회 중...',
          target: me.getView(),
        });

        Ext.Ajax.request({
          url:
            Ext.manifest.api_url +
            '/com/SA/WSA500/jvWSA501_Electronic_TAX_Status',
          method: 'GET',
          async: false,
          params: {
            FACTORY_CODE: cboPlant,
            TAXBILL_NO: sm.get('TAXBILL_NO'),
            OPMAN_CODE: gUserId,
          },
          success: function (response01) {
            var obj01 = JSON.parse(response01.responseText);

            myMask1.show();
            setTimeout(function () {
              //setTimeout이 없으면 에러는 안나지만, 무조건 발행취소가 가능한 것 처럼 보일 수 있음.
              myMask1.hide();

              Ext.Ajax.request({
                url:
                  Ext.manifest.api_url +
                  '/com/SA/WSA500/jvWSA501_Electronic_TAX_LIST',
                method: 'GET',
                async: false,
                params: {
                  FACTORY_CODE: cboPlant,
                  TAXBILL_NO: sm.get('TAXBILL_NO'),
                  OPMAN_CODE: gUserId,
                },
                success: function (response02) {
                  var obj02 = JSON.parse(response02.responseText);

                  switch (obj02.data[0].FG_FINAL) {
                    case '1': {
                      Ext.Msg.alert(
                        '알림',
                        '[발행 완료 전]<br>수신자에게 전자세금계산서를 확인 요청했습니다.',
                      );
                      break;
                    }
                    case '2': {
                      Ext.Msg.alert(
                        '알림',
                        '[발행 완료]<br>수신자가 전자세금계산서를 확인했습니다.',
                      );
                      break;
                    }
                    case '3': {
                      Ext.Msg.alert(
                        '알림',
                        '[반려]<br>수신자가 전자세금계산서를 반려했습니다.<br><br>* 메일 확인 및 검토 후 다시 발행하세요.',
                      );
                      break;
                    }
                    case '9': {
                      Ext.Msg.alert(
                        '알림',
                        '[발행 취소]<br>발행자가 전자세금계산서 발행을 취소했습니다.',
                      );
                      break;
                    }
                  }

                  me.onView();
                },
              });
            }, 3000); //CMP_TAX_ST = '2'로 업데이트 된 후 FG_FINAL 값이 자동 변경될때까지 Delay필요 (취소,반려 상태확인 시 일정시간이 소요됨)
          },
        });

        //				Ext.MessageBox.show({
        //					title:'알림',
        //					msg:  '[단일] 해당 계산서만 확인합니다. (바로 확인 가능)<br>'
        //						+ '[전체] 조회조건에 해당하는 계산서들을 확인합니다.<br><br>'
        //						+ '※ 계산서 수 ↑ = 반영 시간 ↑<br>'
        //						+ '※ 완료 메시지 ≠ 반영 시점 (일정시간 후에 반영)',
        //					buttons: Ext.Msg.YESNOCANCEL,
        //					icon: Ext.MessageBox.INFO,
        //					buttonText:{
        //						yes: '단일',
        //						no: '전체',
        //						cancel: '취소'
        //					},
        //					fn: function(btn){
        //						if (btn == 'yes' || btn == 'no'){
        //							상태조회
        //								no일 경우 다른 메시지 띄우기
        //						} else {
        //							return;
        //						}
        //
        //					}
        //				});

        break;
      }
    }
  },

  onElectroTaxBill: function (btn) {
    var me = this;

    var grid = me.getView().down('#gridTranscList');
    var sm = grid.getSelectionModel().getSelection()[0];
    var cboPlant = me.getView().down('#FACTORY').getValue()
      ? me.getView().down('#FACTORY').getValue()
      : '';

    //		var flag = me.getView().down('#ELEC_TAX').getValue();
    //
    //		if (flag == true) {
    //			Ext.Msg.alert('알림', '이미 전자세금계산서 처리가 되었습니다.');
    //			return;
    //		}

    if (!sm) {
      Ext.Msg.alert('알림', '매출번호를 선택하세요.');
      return;
    }

    if (!me.rTaxBillNo) {
      Ext.Msg.alert('알림', '매출번호가 생성되지 않았습니다.');
      return;
    }

    if (gHandPhoneNo == '' && gUserId != '0000') {
      Ext.Msg.alert(
        '알림',
        '발행자(로그인 사용자)의 휴대폰 번호가 등록되어있지 않습니다.<br><br>발행자의 휴대폰 번호를 등록 후 진행하세요.',
      );
      return;
    }

    var Sales_CD = me.getView().down('#CUSTOMER_CODE').getValue();

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_CHARGEMAN_STATE',
      method: 'GET',
      async: false,
      params: {
        CUSTOMER_CODE: Sales_CD,
      },
      success: function (response03) {
        var obj01 = JSON.parse(response03.responseText);

        if (me.onCheck_CustomerInfo(obj01.data)) {
          Ext.Ajax.request({
            url:
              Ext.manifest.api_url +
              '/com/SA/WSA500/jvWSA501_Electronic_TAX_Status',
            method: 'GET',
            async: false,
            params: {
              FACTORY_CODE: cboPlant,
              TAXBILL_NO: sm.get('TAXBILL_NO'),
              OPMAN_CODE: gUserId,
            },
            success: function (response01) {
              var obj01 = JSON.parse(response01.responseText);

              Ext.Ajax.request({
                url:
                  Ext.manifest.api_url +
                  '/com/SA/WSA500/jvWSA501_Electronic_TAX_LIST',
                method: 'GET',
                async: false,
                params: {
                  FACTORY_CODE: cboPlant,
                  TAXBILL_NO: sm.get('TAXBILL_NO'),
                  OPMAN_CODE: gUserId,
                },
                success: function (response02) {
                  var obj02 = JSON.parse(response02.responseText);

                  if (obj02.data[0] == undefined) {
                    // 처음 전자세금계산서를 발행할때(TB_TAX table에 값이 없음)
                    Ext.Ajax.request({
                      url:
                        Ext.manifest.api_url +
                        '/com/SA/WSA500/jvWSA501_Electronic_TAX',
                      method: 'GET',
                      async: false,
                      params: {
                        FACTORY_CODE: cboPlant,
                        TAXBILL_NO: sm.get('TAXBILL_NO'),
                        GUBUN: '2',
                        OPMAN_CODE: gUserId,
                      },
                      success: function (response03) {
                        var obj03 = JSON.parse(response03.responseText);

                        me.getView().down('#CONFIRM').show();
                        me.getView().down('#CONFIRM').btnkind = '1';
                        me.getView()
                          .down('#CONFIRM')
                          .setText('발행&nbsp;&nbsp; 확인');
                        //												me.getView().down('#btn_totalConfirm').show();
                        me.getView().down('#ELECTROTAXBILL').setDisabled(true);

                        // 전자세금계산서정발행완료
                        //												Ext.Msg.alert('알림', '전자세금계산서 처리소요시간 5초~10초 후</br>	-> [발행 확인] 버튼을 클릭</br>-> 최종상태 확인');
                        Ext.Msg.alert(
                          '알림',
                          '정상 처리되었습니다.<br><br>처리 소요시간 5초~10초 후</br> ▷ [발행 확인] 버튼을 클릭</br> ▷ 최종상태 확인가능',
                        );
                      },
                      failure: function () {
                        Ext.Msg.alert(
                          '알림',
                          '전자세금계산서 발행을 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                        );
                        return;
                      },
                    });
                  } else {
                    // 이미 발행한 전자세금계산서가 있을때(그 중 FG_FIANL값이 9면 전자세금계산서를 발행하기전에 TB_TAX table과 TB_TAX_LINE table을 삭제하고 다시 발행
                    // '0': ERR_MSG 컬럼 확인.
                    // '3': 반려 건
                    // '9': 취소 건
                    if (
                      obj02.data[0].FG_FINAL == '0' ||
                      obj02.data[0].FG_FINAL == '3' ||
                      obj02.data[0].FG_FINAL == '9'
                    ) {
                      //AGENT테이블명세서.xlsx FG_FINAL 참조

                      Ext.Ajax.request({
                        url:
                          Ext.manifest.api_url +
                          '/com/SA/WSA500/jvWSA501_Electronic_TAX',
                        method: 'GET',
                        async: false,
                        params: {
                          FACTORY_CODE: cboPlant,
                          TAXBILL_NO: sm.get('TAXBILL_NO'),
                          GUBUN: '1',
                          OPMAN_CODE: gUserId,
                        },
                        success: function (response03) {
                          var obj03 = JSON.parse(response03.responseText);

                          me.getView().down('#CONFIRM').show();
                          me.getView().down('#CONFIRM').btnkind = '1';
                          me.getView()
                            .down('#CONFIRM')
                            .setText('발행&nbsp;&nbsp; 확인');
                          //													me.getView().down('#btn_totalConfirm').show();
                          me.getView()
                            .down('#ELECTROTAXBILL')
                            .setDisabled(true);

                          // 전자세금계산서정발행완료
                          //													Ext.Msg.alert('알림', '전자세금계산서 처리소요시간 5초~10초 후</br>	-> 상태여부확인 버튼을 클릭</br>-> 최종상태 확인');
                          Ext.Msg.alert(
                            '알림',
                            '정상 처리되었습니다.<br><br>처리 소요시간 5초~10초 후</br> ▷ [발행 확인] 버튼을 클릭</br> ▷ 최종상태 확인가능',
                          );
                        },
                        failure: function () {
                          Ext.Msg.alert(
                            '알림',
                            '전자세금계산서 발행을 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                          );
                          return;
                        },
                      });
                    } else if (obj02.data[0].FG_FINAL == '1') {
                      Ext.Msg.alert(
                        '알림',
                        '이미 발행 후 확인요청 되었습니다.<br><br>다시 발행하기 위해서는 발행취소 후 진행하세요.',
                      );
                      me.onView();
                      return;
                    } else {
                      Ext.Msg.alert(
                        '알림',
                        '전자세금계산서 발행을 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.<br><br>* FG_FINAL = ' +
                          obj02.data[0].FG_FINAL,
                      );
                      return;
                    }
                  }
                },
              });
            },
          });
        }
      },
    });
  },

  /*
   * 전자세금계산서 발행 전 거래처담당자 정보 유효성검사
   */
  onCheck_CustomerInfo: function (custInfoArr) {
    var me = this;

    //index:0 => 거래처담당자 현황
    if (Number(custInfoArr[0].CHARGE_MAN_CNT) == 0) {
      Ext.Msg.alert(
        '알림',
        '등록된 거래처담당자가 없습니다.<br><br>거래처의 거래처담당자를 등록 후 진행하세요.',
      );
      return false;
    } else if (Number(custInfoArr[0].CUST_DEFAULT_CNT) == 0) {
      Ext.Msg.alert(
        '알림',
        '기본사용으로 체크된 거래처담당자가 없습니다.<br><br>[담당자 선택]버튼을 클릭하여 담당자를 선택한 후 진행하세요.',
      );
      return false;
    } else if (Number(custInfoArr[0].CUST_DEFAULT_CNT) > 1) {
      Ext.Msg.alert(
        '알림',
        '거래처담당자는 1명만 선택할 수 있습니다.<br><br>[담당자 선택]버튼을 클릭하여 담당자를 1명으로 선택한 후 진행하세요.',
      );
      return false;
    }

    //거래처 정보 (TCO606과 INNER JOIN이기 때문에, 거래처담당자정보가 있어야만 거래처정보를 가져올 수 있음)
    if (custInfoArr[1].BUSINESS_NO == '') {
      Ext.Msg.alert(
        '알림',
        '거래처의 사업자번호가 등록되어있지 않습니다.<br><br>거래처의 사업자번호를 등록 후 진행하세요.',
      );
      return false;
    } else if (custInfoArr[1].PRESIDENT_NAME == '') {
      Ext.Msg.alert(
        '알림',
        '거래처의 대표자명이 등록되어있지 않습니다.<br><br>거래처의 대표자명을 등록 후 진행하세요.',
      );
      return false;
    } else if (custInfoArr[1].ADDRESS == '') {
      Ext.Msg.alert(
        '알림',
        '거래처의 주소가 등록되어있지 않습니다.<br><br>거래처의 주소를 등록 후 진행하세요.',
      );
      return false;
    }

    //index:1~ 각 거래처담당자 정보
    for (var i = 1; i < custInfoArr.length; i++) {
      var customerInfo = custInfoArr[i];

      if (customerInfo.HP_TEL == '') {
        Ext.Msg.alert(
          '알림',
          '기본 사용으로 체크된 거래처담당자의 휴대폰번호가 없습니다.<br><br>해당 거래처담당자의 휴대폰번호를 등록 후 진행하세요.',
        );
        return false;
      } else if (
        customerInfo.HP_TEL != '' &&
        !me.onCheck_PhoneFormat(customerInfo.HP_TEL)
      ) {
        Ext.Msg.alert(
          '알림',
          '기본 사용으로 체크된 거래처담당자의 휴대폰번호의 형식이 올바르지 않습니다.<br>해당 거래처담당자의 휴대폰번호를 수정 후 진행하세요.<br><br>예)010-1234-1234, 011-555-6666',
        );
        return false;
      } else if (customerInfo.EMAIL == '') {
        Ext.Msg.alert(
          '알림',
          '기본 사용으로 체크된 거래처담당자의 이메일이 없습니다.<br><br>해당 거래처담당자의 이메일을 등록 후 진행하세요.',
        );
        return false;
      } else if (
        customerInfo.EMAIL != '' &&
        !me.onCheck_EmailFormat(customerInfo.EMAIL)
      ) {
        Ext.Msg.alert(
          '알림',
          '기본 사용으로 체크된 거래처담당자의 이메일의 형식이 올바르지 않습니다.<br><br>해당 거래처담당자의 이메일을 수정 후 진행하세요',
        );
        return false;
      }
    }

    return true;
  },

  onCheck_PhoneFormat: function (p) {
    var me = this;

    p = p.replace(/ /gi, '');
    p = p.split('-').join('');

    //010-XXXX-XXXX 또는 010XXXXXXXX
    //011~9 시작일 경우 뒷번호는 6~7자리수. 010 시작일 경우 뒷번호는 7자리수
    //가운데 번호 3~4자리의 첫번째 번호는 1이상
    var regPhone = /^((01[1|6|7|8|9])[1-9]+[0-9]{6,7})|(010[1-9][0-9]{7})$/;

    return regPhone.test(p);
  },

  onCheck_EmailFormat: function (email) {
    var me = this;

    email = email.replace(/ /gi, '');

    var regEmail = /^[A-Za-z0-9_\.\-]+@[A-Za-z0-9\-]+\.[A-Za-z0-9\-]+/;

    return regEmail.test(email);
  },

  onElectroTaxBill_Cancel: function (btn) {
    var me = this;

    var grid = me.getView().down('#gridTranscList');
    var sm = grid.getSelectionModel().getSelection()[0];
    var cboPlant = me.getView().down('#FACTORY').getValue()
      ? me.getView().down('#FACTORY').getValue()
      : '';

    var myMask1 = new Ext.LoadMask({
      msg: '전자세금계산서 발행 취소 중...',
      target: me.getView(),
    });

    Ext.Ajax.request({
      url:
        Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_Electronic_TAX_Status',
      method: 'GET',
      async: false,
      params: {
        FACTORY_CODE: cboPlant,
        TAXBILL_NO: sm.get('TAXBILL_NO'),
        OPMAN_CODE: gUserId,
      },
      success: function (response01) {
        var obj01 = JSON.parse(response01.responseText);

        myMask1.show();
        setTimeout(function () {
          //setTimeout이 없으면 에러는 안나지만, 발행취소가 되는 것 처럼 보일 수 있음.
          myMask1.hide();

          Ext.Ajax.request({
            url:
              Ext.manifest.api_url +
              '/com/SA/WSA500/jvWSA501_Electronic_TAX_LIST',
            method: 'GET',
            async: false,
            params: {
              FACTORY_CODE: cboPlant,
              TAXBILL_NO: sm.get('TAXBILL_NO'),
              OPMAN_CODE: gUserId,
            },
            success: function (response02) {
              var obj02 = JSON.parse(response02.responseText);
              var TODATE = Ext.util.Format.date(getServerDateSync(), 'Ymd');

              if (
                obj02.data[0].YMD_WRITE == TODATE &&
                obj02.data[0].FG_FINAL == '1'
              ) {
                // 전자세금계산서 취소조건 (발행일=오늘, 수신자가 확인하기 이전상태)
                Ext.Ajax.request({
                  url:
                    Ext.manifest.api_url +
                    '/com/SA/WSA500/jvWSA501_Electronic_TAX_Cancel',
                  method: 'GET',
                  async: false,
                  params: {
                    FACTORY_CODE: cboPlant,
                    TAXBILL_NO: sm.get('TAXBILL_NO'),
                    OPMAN_CODE: gUserId,
                  },
                  success: function (response03) {
                    var obj03 = JSON.parse(response03.responseText);

                    // 전자세금계산서 취소완료
                    //										Ext.Msg.alert('알림', '전자세금계산서 처리소요시간 5초~10초 후</br>	-> [취소 확인] 버튼을 클릭</br>-> 최종상태 확인');
                    Ext.Msg.alert(
                      '알림',
                      '정상 처리되었습니다.<br><br>처리 소요시간 5초~10초 후</br> ▷ [취소 확인] 버튼을 클릭</br> ▷ 최종상태 확인가능',
                    );

                    me.getView().down('#CONFIRM').show();
                    me.getView().down('#CONFIRM').btnkind = '2';
                    me.getView()
                      .down('#CONFIRM')
                      .setText('취소&nbsp;&nbsp; 확인');
                    //										me.getView().down('#btn_totalConfirm').show();
                    me.getView().down('#ELECTROTAXBILL_C').setDisabled(true);
                  },
                  failure: function () {
                    Ext.Msg.alert(
                      '알림',
                      '전자세금계산서 취소를 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                    );
                    return;
                  },
                });
              } else {
                if (obj02.data[0].YMD_WRITE != TODATE) {
                  Ext.Msg.alert(
                    '알림',
                    '[취소 불가]<br>전자세금계산서 발행일이 하루이상 지나 취소가 불가능한 건입니다.',
                  );
                  return;
                } else if (obj02.data[0].FG_FINAL == '2') {
                  Ext.Msg.alert(
                    '알림',
                    '[취소 불가]<br>수신자가 확인하여 취소가 불가능한 건입니다.',
                  );
                  me.onView();
                  return;
                } else if (obj02.data[0].FG_FINAL == '9') {
                  Ext.Msg.alert(
                    '알림',
                    '[취소]<br>해당 발행 건은 이미 취소 되었습니다.',
                  );
                  me.onView();
                  return;
                } else if (obj02.data[0].FG_FINAL == '3') {
                  Ext.Msg.alert(
                    '알림',
                    '[반려]<br>해당 발행 건은 반려되었습니다.<br><br>* 메일을 확인 후에 다시 발행을 진행하세요.',
                  );
                  me.onView();
                  return;
                } else {
                  Ext.Msg.alert(
                    '알림',
                    '잠시 후 다시 시도하세요.<br><br>계속 동작되지 않을 경우 관리자에게 문의하세요.',
                  );
                  return;
                }
              }
            },
          });
        }, 3000); //CMP_TAX_ST = '2'로 업데이트 된 후 FG_FINAL 값이 자동 변경될때까지 Delay필요
      },
    });
  },

  onStatus: function (btn) {
    // 발행, 취소여부 확인
    var me = this;

    var grid = me.getView().down('#gridTranscList');
    var sm = grid.getSelectionModel().getSelection()[0];
    var cboPlant = me.getView().down('#FACTORY').getValue()
      ? me.getView().down('#FACTORY').getValue()
      : '';

    //		var text = me.getView().down('#CONFIRM').getText();

    //발행 여부 확인
    if (btn.btnkind == '1') {
      Ext.Ajax.request({
        url:
          Ext.manifest.api_url +
          '/com/SA/WSA500/jvWSA501_Electronic_TAX_Status',
        method: 'GET',
        async: false,
        params: {
          FACTORY_CODE: cboPlant,
          TAXBILL_NO: sm.get('TAXBILL_NO'),
          OPMAN_CODE: gUserId,
        },
        success: function (response01) {
          var obj01 = JSON.parse(response01.responseText);

          Ext.Ajax.request({
            url:
              Ext.manifest.api_url +
              '/com/SA/WSA500/jvWSA501_Electronic_TAX_LIST',
            method: 'GET',
            async: false,
            params: {
              FACTORY_CODE: cboPlant,
              TAXBILL_NO: sm.get('TAXBILL_NO'),
              OPMAN_CODE: gUserId,
            },
            success: function (response02) {
              var obj02 = JSON.parse(response02.responseText);

              if (obj02.data[0].FG_FINAL == '1') {
                // 수신자에게 확인요청 중일때
                Ext.Msg.alert(
                  '알림',
                  '[발행 완료 전]</br>수신자에게 전자세금계산서를 확인 요청했습니다.',
                );
                me.onView();
                return;
              } else if (obj02.data[0].FG_FINAL == '2') {
                Ext.Msg.alert(
                  '알림',
                  '[발행 완료]</br>수신자가 전자세금계산서를 확인했습니다.',
                );
                me.onView();
                return;
              } else if (obj02.data[0].FG_FINAL == '3') {
                Ext.Msg.alert(
                  '알림',
                  '[반려]<br>반려 상태입니다.<br><br>잠시 후 다시 시도하세요.',
                );
                return;
              } else if (obj02.data[0].FG_FINAL == '9') {
                Ext.Msg.alert(
                  '알림',
                  '[취소]<br>취소 상태입니다.<br><br>잠시 후 다시 시도하세요.',
                );
                return;
              } else {
                Ext.Msg.alert(
                  '알림',
                  '잠시 후 다시 시도하세요.<br><br>계속 동작되지 않을 경우 관리자에게 문의하세요.',
                );
                return;
              }
            },
          });
        },
      });

      //취소 여부 확인
    } else if (btn.btnkind == '2') {
      Ext.Ajax.request({
        url:
          Ext.manifest.api_url +
          '/com/SA/WSA500/jvWSA501_Electronic_TAX_Status',
        method: 'GET',
        async: false,
        params: {
          FACTORY_CODE: cboPlant,
          TAXBILL_NO: sm.get('TAXBILL_NO'),
          OPMAN_CODE: gUserId,
        },
        success: function (response01) {
          var obj01 = JSON.parse(response01.responseText);

          Ext.Ajax.request({
            url:
              Ext.manifest.api_url +
              '/com/SA/WSA500/jvWSA501_Electronic_TAX_LIST',
            method: 'GET',
            async: false,
            params: {
              FACTORY_CODE: cboPlant,
              TAXBILL_NO: sm.get('TAXBILL_NO'),
              OPMAN_CODE: gUserId,
            },
            success: function (response02) {
              var obj02 = JSON.parse(response02.responseText);

              if (obj02.data[0].FG_FINAL == '9') {
                Ext.Msg.alert(
                  '알림',
                  '[발행 취소]<br>전자세금계산서 발행이 취소되었습니다.',
                );
                me.onView();
                return;
              } else if (obj02.data[0].FG_FINAL == '2') {
                Ext.Msg.alert(
                  '알림',
                  '[취소 불가]<br>수신자가 확인하여 취소가 불가능한 건입니다.',
                );
                return;
              } else if (obj02.data[0].FG_FINAL == '3') {
                Ext.Msg.alert(
                  '알림',
                  '[반려]<br>반려 상태입니다.<br><br>잠시 후 다시 시도하세요.',
                );
                return;
              } else if (obj02.data[0].FG_FINAL == '1') {
                Ext.Msg.alert(
                  '알림',
                  '[발행 완료 전]</br>확인 요청 상태입니다.<br><br>잠시 후 다시 시도하세요.',
                );
                return;
              } else {
                Ext.Msg.alert(
                  '알림',
                  '잠시 후 다시 시도하세요.<br><br>계속 동작되지 않을 경우 관리자에게 문의하세요.',
                );
                return;
              }
            },
          });
        },
      });
    }
  },

  // 거래처명(column) keyup
  onKeyUpCustomer: function (field, event) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onOpenWindow(field);
    }
  },

  // win창
  onOpenWindow: function (field) {
    var me = this;

    switch (field.name) {
      case 'CUSTOMER_NAME': {
        // 매출처

        const win = Ext.create('iPlusERP.view.common.window.AddCustomer');

        win.getController().pCtrl = me;
        win.getController().pLocation = field;
        win.getController().onSetSearchName(field.getValue());
        win.getController().rWinApplyFlag = true;
        win.show();
        win.setTitle('거래처 추가');
        break;
      }
      case 'ISSUE_CHARGE_NAME': {
        // 발행자
        const win = Ext.create('iPlusERP.view.common.window.AddUsers');

        win.getController().pCtrl = me;
        win.getController().pLocation = field;
        win.getController().pSingleFlag = true; // 단일여부
        win.getController().pOverapFlag = false; // 중복여부

        win.show();
        win.setTitle('발행자 추가');
        break;
      }
      case 'SALE_MAN_NAME': {
        // 선택사항 > 영업담당
        const win = Ext.create('iPlusERP.view.common.window.AddUsers');

        win.getController().pCtrl = me;
        win.getController().pLocation = field;
        win.getController().pSingleFlag = false; // 단일여부
        win.getController().pOverapFlag = false; // 중복여부

        win.show();
        win.setTitle('영업 담당자 선택');
      }
    }
  },

  // 선택사항 > 영업담당 win(2) (single)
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

  // win => 매출처관련
  onSetSingleCustomer: function (field, record) {
    var me = this;

    var form = field.up('form').getForm();
    me.rSTATUS = '3';

    form.findField('CUSTOMER_NAME').setValue(record.get('CUSTOMER_NAME'));
    form.findField('CUSTOMER_CODE').setValue(record.get('CUSTOMER_CODE'));

    me.uLSetSalesCharge(record.get('CUSTOMER_CODE'));

    me.onViewShippingDetail();
  },

  // win => 발행자 추가
  onSetSingleUser: function (field, record) {
    var me = this;

    var form = field.up('form').getForm();
    form.findField('ISSUE_CHARGE').setValue(record.get('EMPLOYEE_NO').trim());
    form
      .findField('ISSUE_CHARGE_NAME')
      .setValue(record.get('BASE_NAME').trim());
    form
      .findField('ISSUE_DEPT_CODE')
      .setValue(record.get('DEPARTMENT_CODE').trim());
  },

  onSetAddrMan: function (field, cName, empCode, empName, deptCode, deptName) {
    var me = this;

    var form = field.up('form').getForm();

    if (field.name == 'ISSUE_CHARGE_NAME') {
      form.findField('ISSUE_CHARGE').setValue(empCode);
      form.findField('ISSUE_CHARGE').tagfield = deptCode;
      form.findField('ISSUE_CHARGE_NAME').setValue(empName);
    }
  },

  // 영업담당자 세팅 (매출처(form) 선택시)
  uLSetSalesCharge: function (C) {
    var me = this;
    var store = me.getViewModel().getStore('SalesChargeStore');

    store.load({
      params: {
        CUSTOMER_CODE: C,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length != 0) {
            me.getView()
              .down('#ISSUE_CHARGE_NAME')
              .setValue(records[0].get('CHARGE_EMP_ANME')); //담당자 이름
            me.getView()
              .down('#ISSUE_CHARGE')
              .setValue(records[0].get('CHARGE_EMP_CODE')); //담당자코드
            //me.getView().down('#ISSUE_CHARGE').tagfield = records[0].get('DEPARTMENT_CODE'); //부서코드
            me.getView()
              .down('#ISSUE_DEPT_CODE')
              .setValue(records[0].get('CHARGE_EMP_CODE')); //담당자코드
          } else {
            me.getView().down('#ISSUE_CHARGE_NAME').setValue(gBaseName); //담당자 이름
            me.getView().down('#ISSUE_CHARGE').setValue(gUserId); //담당자코드
            //me.getView().down('#ISSUE_CHARGE').tagfield = ; //부서코드
            me.getView().down('#ISSUE_DEPT_CODE').setValue(gDeptCode); //담당자코드
          }
        }
      },
    });
  },

  onClearTrigger: function (field) {
    var me = this;

    switch (field.name) {
      case 'CUSTOMER_NAME': {
        me.onRemove_FieldValue(field);
        break;
      }
    }
  },

  onRemove_FieldValue: function (field) {
    var me = this;

    var form = field.up('form').getForm();

    if (field.name == 'CUSTOMER_NAME') {
      form.findField('CUSTOMER_CODE').setValue('');
    }
    field.setValue('');
  },

  onChange_tf: function (field, value) {
    var me = this;

    switch (field.name) {
      case 'CUSTOMER_NAME': {
        if (value.length > 0) {
          field.getTrigger('search').hide();
        } else {
          field.getTrigger('search').show();

          me.onRemove_FieldValue(field);
        }
        break;
      }
    }
  },

  // 거래처명(column) keyup
  onKeyUpCustomer: function (field, event) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onOpenWindow(field);
    }
  },

  // onKeyDown: function (field, event, options) {	// 돋보기 (글 입력 후 엔터 기능)
  // 	var me = this;

  // 	switch (field.name) {
  // 		case 'CUSTOMER_NAME': {
  // 			if (event.getKey() == event.ENTER && field.getValue().length > 0) {
  // 				var win;
  // 				if (!win) {
  // 					win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
  // 					win.getController().pCtrl = me;
  // 					win.getController().pLocation = field;	// field(=textfield전체)를 위치를 win창에 보내기
  // 					win.getController().pParam1 = field.getValue();
  // 					win.getController().pParam2 = '';
  // 					win.getController().onView();
  // 					//						win.down('#tf_Search').setValue(field.getValue());
  // 				}
  // 				win.show();
  // 			}
  // 			break;
  // 		}
  // 	}
  // },

  onRenderer_cboStore_SALES_UNIT: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_SALES_UNIT');
    if (value) {
      var record = store.findRecord('CODE_ID2', value);
      if (record) {
        return record.get('CODE_NAME_FULL');
      }
    }
  },

  onGetAccForeDate: function () {
    var me = this;

    var CUSTOMER_CODE = me.getView().down('#CUSTOMER_CODE').getValue();
    var ISSUE_DATE = me.getView().down('#df_IssueDate').getValue();
    var FACTORY_CODE = '000001';

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA501_Get_PayDate',
      method: 'GET',
      async: false,
      params: {
        FACTORY_CODE: FACTORY_CODE,
        CUSTOMER_CODE: CUSTOMER_CODE,
        ISSUE_DATE: ISSUE_DATE,
      },
      success: function (response01) {
        var obj = JSON.parse(response01.responseText);

        if (obj.data && obj.data.length > 0) {
          me.getView().down('#ACC_FORE_DATE').setValue(obj.data[0].PAY_DATE);
        }
      },
    });
  },

  onChange: function (field, value) {
    var me = this;

    var SALES_SUP_AMOUNT = me.getView().down('#ISSUE_AMOUNT').getValue();
    var SALES_VAT_AMOUNT = value;
    var SALES_TOTAL_AMOUNT = me.getView().down('#TOTAL_AMOUNT').getValue();

    var ISSUE_DATE = me.getView().down('#df_IssueDate').getValue();

    if (field.itemId == 'ADD_AMOUNT') {
      SALES_TOTAL_AMOUNT = SALES_SUP_AMOUNT + SALES_VAT_AMOUNT;
      me.getView()
        .down('#TOTAL_AMOUNT')
        .setValue(Math.floor(SALES_TOTAL_AMOUNT));
    } else if (field.itemId == 'df_IssueDate') {
      me.onGetAccForeDate(); //수금예정일 가져오기
      //me.getView().down('#ACC_FORE_DATE').setValue(ISSUE_DATE);
    }
  },

  //  부가세 포함여부 (미포함, 포함)
  onChangeCombo: function (field, value) {
    var me = this;

    var VatFlag = me.getView().down('#VAT_FLAG').getValue(); //부가세포함여부
    var store = me.getViewModel().getStore('storeShippingDetail');
    var amount = 0; //공급가액
    var vat = 0; //부가세액

    if (VatFlag == '0') {
      for (var i = 0; i < store.getCount(); i++) {
        var rec = store.getAt(i);
        rec.set('ORDER_TAX', 0); //부가세 미포함이여서 부가세 초기화

        if (rec.get('SELECT_CHECK')) {
          amount += parseInt(
            rec.get('ORDER_AMOUNT') ? rec.get('ORDER_AMOUNT') : 0,
          );
        }
      }

      me.getView().down('#ISSUE_AMOUNT').setValue(amount);
      me.getView().down('#ADD_AMOUNT').setValue(0);
      me.getView().down('#TOTAL_AMOUNT').setValue(amount);
    } else if (VatFlag == '1') {
      for (var i = 0; i < store.getCount(); i++) {
        var rec = store.getAt(i);

        if (rec.get('SELECT_CHECK')) {
          amount += parseInt(
            rec.get('ORDER_AMOUNT') ? rec.get('ORDER_AMOUNT') : 0,
          );
          vat += parseInt(rec.get('ORDER_TAX') ? rec.get('ORDER_TAX') : 0);
        }
      }

      me.getView().down('#ISSUE_AMOUNT').setValue(amount);
      me.getView().down('#ADD_AMOUNT').setValue(vat);
      me.getView()
        .down('#TOTAL_AMOUNT')
        .setValue(amount + vat);
    }
  },

  onRenderer_cboStore_VAT_GBN: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('storeCombo_VatFlag');
    if (value) {
      var record = store.findRecord('CODE_ID2', value);
      if (record) {
        return record.get('CODE_NAME_FULL');
      }
    }
  },

  onRenderer_cboStore_VAT_FLAG: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('storeCombo_VatInFlag');
    if (value) {
      var record = store.findRecord('CODE_ID2', value);
      if (record) {
        return record.get('CODE_NAME_FULL');
      }
    }
  },

  onRenderer_Edit: function (editor, context, eOpts) {
    var me = this;

    var grid = context.grid;
    var store = grid.getStore();
    var record = context.record;

    var SALES_QTY = record.get('SALES_QTY'); // 매출단위수량
    var UNIT_WEIGHT = record.get('UNIT_WEIGHT'); // 단위중량
    var SALES_UNIT_UPRICE = record.get('SALES_UNIT_UPRICE'); // 매출단위단가
    var SALES_SUP_AMOUNT = record.get('SALES_SUP_AMOUNT'); // 매출금액
    var SALES_VAT_AMOUNT = record.get('SALES_VAT_AMOUNT'); // 매출부가세
    var SALES_TOTAL_AMOUNT = record.get('SALES_TOTAL_AMOUNT'); // 매출합계금액
    // 출고량(박스/캔) = 출고량(단위) / unit_weight
    // 매출금액 = 매출단위단가 * 매출량(박스/캔)

    //console.log(UNIT_WEIGHT);
    switch (context.field) {
      case 'SALES_QTY': {
        if (record.get('SALES_UNIT_UPRICE')) {
          if (context.record.get('VAT_FLAG') == '1') {
            // 미포함
            var orderAmount = Math.round(
              context.record.get('SALES_UNIT_UPRICE') *
                context.record.get('SALES_QTY'),
            );
            context.record.set('SALES_SUP_AMOUNT', orderAmount);
            context.record.set(
              'SALES_VAT_AMOUNT',
              Math.round(context.record.get('SALES_SUP_AMOUNT') * 0.1),
            );
            context.record.set(
              'SALES_TOTAL_AMOUNT',
              Math.round(
                context.record.get('SALES_SUP_AMOUNT') +
                  context.record.get('SALES_VAT_AMOUNT'),
              ),
            );
          } else if (context.record.get('VAT_FLAG') == '0') {
            //포함

            //SALES_UNIT_UPRICE 단가, SALES_QTY단가단위수량
            var orderAmount = Math.round(
              ((context.record.get('SALES_UNIT_UPRICE') *
                context.record.get('SALES_QTY')) /
                11) *
                10,
            );
            context.record.set('SALES_SUP_AMOUNT', orderAmount);
            context.record.set(
              'SALES_VAT_AMOUNT',
              context.record.get('SALES_UNIT_UPRICE') *
                context.record.get('SALES_QTY') -
                orderAmount,
            );
            context.record.set(
              'SALES_TOTAL_AMOUNT',
              context.record.get('SALES_UNIT_UPRICE') *
                context.record.get('SALES_QTY'),
            );
          }
        } else {
          return;
        }

        break;
      }
      case 'SALES_UNIT_UPRICE': {
        if (record.get('SALES_QTY')) {
          if (context.record.get('VAT_FLAG') == '1') {
            // 미포함
            var orderAmount = Math.round(
              context.record.get('SALES_UNIT_UPRICE') *
                context.record.get('SALES_QTY'),
            );
            context.record.set('SALES_SUP_AMOUNT', orderAmount);
            context.record.set(
              'SALES_VAT_AMOUNT',
              Math.round(context.record.get('SALES_SUP_AMOUNT') * 0.1),
            );
            context.record.set(
              'SALES_TOTAL_AMOUNT',
              Math.round(
                context.record.get('SALES_SUP_AMOUNT') +
                  context.record.get('SALES_VAT_AMOUNT'),
              ),
            );
          } else if (context.record.get('VAT_FLAG') == '0') {
            //포함

            var orderAmount = Math.round(
              ((context.record.get('SALES_UNIT_UPRICE') *
                context.record.get('SALES_QTY')) /
                11) *
                10,
            );
            context.record.set('SALES_SUP_AMOUNT', orderAmount);
            context.record.set(
              'SALES_VAT_AMOUNT',
              context.record.get('SALES_UNIT_UPRICE') *
                context.record.get('SALES_QTY') -
                orderAmount,
            );
            context.record.set(
              'SALES_TOTAL_AMOUNT',
              context.record.get('SALES_UNIT_UPRICE') *
                context.record.get('SALES_QTY'),
            );
          }
        } else {
          return;
        }
        break;
      }
      case 'SALES_SUP_AMOUNT': {
        if (context.record.get('VAT_FLAG') == '1') {
          // 미포함

          context.record.set(
            'SALES_VAT_AMOUNT',
            Math.round(context.record.get('SALES_SUP_AMOUNT') * 0.1),
          );
          context.record.set(
            'SALES_TOTAL_AMOUNT',
            Math.round(
              context.record.get('SALES_SUP_AMOUNT') +
                context.record.get('SALES_VAT_AMOUNT'),
            ),
          );
        } else if (context.record.get('VAT_FLAG') == '0') {
          //포함

          //SALES_UNIT_UPRICE 단가, SALES_QTY단가단위수량

          var orderAmount = Math.round(
            ((context.record.get('SALES_UNIT_UPRICE') *
              context.record.get('SALES_QTY')) /
              11) *
              10,
          );
          context.record.set(
            'SALES_VAT_AMOUNT',
            context.record.get('SALES_UNIT_UPRICE') *
              context.record.get('SALES_QTY') -
              context.record.get('SALES_SUP_AMOUNT'),
          );
          context.record.set(
            'SALES_TOTAL_AMOUNT',
            context.record.get('SALES_UNIT_UPRICE') *
              context.record.get('SALES_QTY'),
          );
        }
        break;
      }
      case 'SALES_VAT_AMOUNT': {
        record.set(
          'SALES_TOTAL_AMOUNT',
          Math.ceil(SALES_SUP_AMOUNT + SALES_VAT_AMOUNT),
        );
        break;
      }
      case 'VAT_FLAG': {
        if (context.record.get('VAT_FLAG') == '1') {
          // 미포함
          var orderAmount = Math.round(
            context.record.get('SALES_UNIT_UPRICE') *
              context.record.get('SALES_QTY'),
          );
          record.set('SALES_SUP_AMOUNT', orderAmount);
          context.record.set(
            'SALES_VAT_AMOUNT',
            Math.round(context.record.get('SALES_SUP_AMOUNT') * 0.1),
          );
          context.record.set(
            'SALES_TOTAL_AMOUNT',
            Math.round(
              context.record.get('SALES_SUP_AMOUNT') +
                context.record.get('SALES_SUP_AMOUNT') * 0.1,
            ),
          );
        } else if (context.record.get('VAT_FLAG') == '0') {
          //포함

          //SALES_UNIT_UPRICE 단가, SALES_QTY단가단위수량
          var orderAmount = Math.round(
            ((context.record.get('SALES_UNIT_UPRICE') *
              context.record.get('SALES_QTY')) /
              11) *
              10,
          );
          context.record.set('SALES_SUP_AMOUNT', orderAmount);
          context.record.set(
            'SALES_VAT_AMOUNT',
            context.record.get('SALES_UNIT_UPRICE') *
              context.record.get('SALES_QTY') -
              orderAmount,
          );
          context.record.set(
            'SALES_TOTAL_AMOUNT',
            context.record.get('SALES_UNIT_UPRICE') *
              context.record.get('SALES_QTY'),
          );
        }
        break;
      }
    }

    var SALES_SUP_AMOUNT = 0;
    var SALES_VAT_AMOUNT = 0;
    var SALES_TOTAL_AMOUNT = 0;

    store.each(function (rec, index) {
      if (rec.get('SELECT_CHECK')) {
        SALES_SUP_AMOUNT += rec.get('SALES_SUP_AMOUNT');
        SALES_VAT_AMOUNT += rec.get('SALES_VAT_AMOUNT');
        SALES_TOTAL_AMOUNT += rec.get('SALES_TOTAL_AMOUNT');
      }
    });

    me.getView().down('#ISSUE_AMOUNT').setValue(SALES_SUP_AMOUNT);
    me.getView().down('#ADD_AMOUNT').setValue(SALES_VAT_AMOUNT);
    me.getView().down('#TOTAL_AMOUNT').setValue(SALES_TOTAL_AMOUNT);
  },

  onCheckChange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    // 체크 되었을때 공급가액, 부가세액, 총금액 합계
    var me = this;

    var grid = checkcolumn.view;
    var dataIndex = checkcolumn.dataIndex;
    var store = grid.getStore();
    var record = store.getAt(rowIndex);
    var SALES_SUP_AMOUNT = 0;
    var SALES_VAT_AMOUNT = 0;
    var SALES_TOTAL_AMOUNT = 0;
    grid.getSelectionModel().select(rowIndex);
    me.rOrderGubun1 = record.get('ORDER_GUBUN1');

    if (dataIndex == 'SELECT_CHECK') {
      store.each(function (rec, index) {
        if (rec.get('SELECT_CHECK')) {
          SALES_SUP_AMOUNT += parseInt(
            rec.get('ORDER_AMOUNT') ? rec.get('ORDER_AMOUNT') : 0,
          ); //공급가액
          SALES_VAT_AMOUNT += parseInt(
            rec.get('ORDER_TAX') ? rec.get('ORDER_TAX') : 0,
          ); //부가세액
          SALES_TOTAL_AMOUNT += parseInt(
            rec.get('TOTAL_ORDER_AMOUNT') ? rec.get('TOTAL_ORDER_AMOUNT') : 0,
          ); //합계액
        }

        rec.set('DELETE', false);
      });
    } else if (dataIndex == 'DELETE') {
      store.each(function (rec, index) {
        if (!rec.get('DELETE')) {
          SALES_SUP_AMOUNT += parseInt(
            rec.get('ORDER_AMOUNT') ? rec.get('ORDER_AMOUNT') : 0,
          ); //공급가액
          SALES_VAT_AMOUNT += parseInt(
            rec.get('ORDER_TAX') ? rec.get('ORDER_TAX') : 0,
          ); //부가세액
          SALES_TOTAL_AMOUNT += parseInt(
            rec.get('TOTAL_ORDER_AMOUNT') ? rec.get('TOTAL_ORDER_AMOUNT') : 0,
          ); //합계액
        }
        rec.set('SELECT_CHECK', false);
      });
    }

    me.getView().down('#ISSUE_AMOUNT').setValue(Math.floor(SALES_SUP_AMOUNT));
    me.getView().down('#ADD_AMOUNT').setValue(Math.floor(SALES_VAT_AMOUNT));
    me.getView().down('#TOTAL_AMOUNT').setValue(Math.floor(SALES_TOTAL_AMOUNT));
  },

  onHeaderCheckChange: function (checkcolumn, checked, e, eOpts) {
    var me = this;

    var store = me.getViewModel().getStore('storeShippingDetail');
    var SALES_SUP_AMOUNT = 0;
    var SALES_VAT_AMOUNT = 0;
    var SALES_TOTAL_AMOUNT = 0;

    store.each(function (rec, index) {
      if (rec.get('SELECT_CHECK')) {
        SALES_SUP_AMOUNT += parseInt(
          rec.get('ORDER_AMOUNT') ? rec.get('ORDER_AMOUNT') : 0,
        ); //공급가액
        SALES_VAT_AMOUNT += parseInt(
          rec.get('ORDER_TAX') ? rec.get('ORDER_TAX') : 0,
        ); //부가세액
        SALES_TOTAL_AMOUNT += parseInt(
          rec.get('TOTAL_ORDER_AMOUNT') ? rec.get('TOTAL_ORDER_AMOUNT') : 0,
        ); //합계액
      }
    });

    me.getView().down('#ISSUE_AMOUNT').setValue(Math.floor(SALES_SUP_AMOUNT));
    me.getView().down('#ADD_AMOUNT').setValue(Math.floor(SALES_VAT_AMOUNT));
    me.getView().down('#TOTAL_AMOUNT').setValue(Math.floor(SALES_TOTAL_AMOUNT));
  },

  onbeforecheckchange: function (
    checkcolumn,
    rowIndex,
    checked,
    record,
    e,
    eOpts,
  ) {
    // 화면에 체크되기전에 실행되는 함수 (return false 시, 체크가 안됨)
    var me = this;

    if (me.rOrderGubun1) {
      if (me.rOrderGubun1 != record.get('ORDER_GUBUN1')) {
        Ext.MessageBox.show({
          title: '알림',
          msg: '수주구분이 다릅니다. <br>선택하신 수주구분으로 변경할까요?',
          buttons: Ext.Msg.YESNO,
          icon: Ext.MessageBox.WARNING,
          buttonText: {
            yes: '예(Y)',
            no: '아니요(N)',
          },
          fn: function (btn) {
            if (btn == 'yes') {
              var grid = checkcolumn.view;
              var store = grid.getStore();

              record.set('SELECT_CHECK', true);
              store.each(function (record, index) {
                if (rowIndex != index) {
                  record.set('SELECT_CHECK', false);
                }
              });
              grid.getSelectionModel().select(rowIndex);

              var SALES_SUP_AMOUNT = 0;
              var SALES_VAT_AMOUNT = 0;
              var SALES_TOTAL_AMOUNT = 0;
              store.each(function (rec, index) {
                if (rec.get('SELECT_CHECK')) {
                  SALES_SUP_AMOUNT += rec.get('SALES_SUP_AMOUNT');
                  SALES_VAT_AMOUNT += rec.get('SALES_VAT_AMOUNT');
                  SALES_TOTAL_AMOUNT += rec.get('SALES_TOTAL_AMOUNT');
                }
              });

              me.getView()
                .down('#ISSUE_AMOUNT')
                .setValue(Math.floor(SALES_SUP_AMOUNT));
              me.getView()
                .down('#ADD_AMOUNT')
                .setValue(Math.floor(SALES_VAT_AMOUNT));
              me.getView()
                .down('#TOTAL_AMOUNT')
                .setValue(Math.floor(SALES_TOTAL_AMOUNT));
            }
          },
        });
        return false;
      }
    }
  },

  // 세금계산서번호 생성
  onGetTaxbillNo: function (form) {
    var me = this;

    var store = me.getViewModel().getStore('store_TaxbillNo');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
      },
      callback: function (records, op, success) {
        if (success) {
          me.rTaxBillNo = records[0].get('TAXBILL_NO');

          form.findField('TAXBILL_NO').setValue(me.rTaxBillNo);

          me.onReg_Main(form);
        }
      },
    });
  },

  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down('#gridTranscList');
    var sm = grid.getSelectionModel().getSelection()[0];

    if (!sm) {
      Ext.Msg.alert('알림', '매출번호를 선택하세요.');
      return;
    }

    var excelArray = [];

    excelArray.push(me.getView().down('#gridTranscList'));
    excelArray.push(me.getView().down('#gridShippingDetail'));

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmSY112_Window');
      win.getController().pCtrl = me;
      win.getController().pLocation = '';
      win.getController().pParam1 = excelArray;
      win.getController().pParam2 = '';
      win.getController().onSetExcel();
    }
    win.show();
  },

  onRenderer_CreditCode: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_CreditCode');

    if (value) {
      var findRecord = store.findRecord('CODE_ID', value.trim());
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },

  // 인쇄
  onPrint: function () {
    var me = this;

    var grid = me.getView().down('#gridShippingDetail'); // 출하내역 그리드
    const store = me.getViewModel().getStore('storeShippingDetail');

    if (!me.rSelectRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('해당 문서는 저장되지 않은 상태입니다.'),
      );
      return;
    }

    if (me.getView().down('#CUSTOMER_NAME').getValue() == '') {
      Ext.Msg.alert(
        '알림',
        '거래처정보가 없습니다. 거래처를 다시 확인해 주세요',
      );
      return;
    }

    var formMain = me.getView().down('#form_Main').getForm();

    var form = document.getElementById('viewerForm_WSA501');

    form.action = Ext.manifest.reportUrl + 'SA/WSA500/WSA501_REPORT.jsp';
    form.target = 'viewerForm_WSA501';
    form.method = 'POST';
    form.FACTORY_CODE.value = gFactoryCode;
    form.TAXBILL_NO.value = me.rTaxBillNo;
    form.submit();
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
      case 'ShippingList': {
        // 매출마감 대상조회

        var grid = me.getView().down('#gridTranscList'); // 거래명세서 발행내역
        var sm = grid.getSelectionModel().getSelection()[0];
        var SalesCode = me.getView().down('#CUSTOMER_CODE').getValue()
          ? me.getView().down('#CUSTOMER_CODE').getValue()
          : '';

        if (SalesCode == '') {
          Ext.Msg.alert(
            replaceLocale('알림'),
            replaceLocale('매출처를 선택하세요'),
          );
          return;
        }

        if (sm) {
          var sales_cust = sm.get('CUSTOMER_CODE');

          if (SalesCode != sales_cust) {
            Ext.Msg.alert('알림', '신규 클릭 후 재조회 하세요.');
            return;
          }
        }

        me.rOrderGubun1 = false;
        me.onViewShippingDetail(); //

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

      me.onView();
    });

    toolbar.query('button').forEach(function (button) {
      if (button.ytype) {
        button.setText(replaceLocale(button.text.replace('설정됨', '')));
      }
    });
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

    if (skipSearch === true) {
      return;
    }

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#tf_Customer').getValue(),
      search2 = me.getView().down('#tf_itemCode').getValue(),
      search3 = me.getView().down('#tf_itemMame').getValue(),
      search4 = me.getView().down('#tf_itemSpec').getValue(),
      search5 = me.getView().down('#tf_deptName').getValue(),
      search6 = me.getView().down('#tf_orderNo').getValue(),
      search7 = me.getView().down('#tf_taxbillNo').getValue(),
      search8 = me.getView().down('#tf_orderNo').getValue();

    if (
      search1 ||
      search2 ||
      search3 ||
      search4 ||
      search5 ||
      search6 ||
      search7 ||
      search8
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

    me.getView().down('#tf_Customer').setValue('');
    me.getView().down('#tf_itemCode').setValue('');
    me.getView().down('#tf_itemMame').setValue('');
    me.getView().down('#tf_itemSpec').setValue('');
    me.getView().down('#tf_deptName').setValue('');
    me.getView().down('#tf_orderNo').setValue('');
    me.getView().down('#tf_taxbillNo').setValue('');
    me.getView().down('#tf_businessNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlantCode').getValue(),
      opt2 = me.getView().down('#tfSaleManName').getValue(),
      opt3 = me.getView().down('#tfSaleManCode').getValue();

    if (opt1 || opt2 || opt3) {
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

    me.getView().down('#cboPlantCode').setValue();
    me.getView().down('#tfSaleManName').setValue(null);
    me.getView().down('#tfSaleManCode').setValue(null);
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

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01' || btn.itemId == 'btn_SearchDate04') {
      me.onSet_BtnText(btn, '발행일', menu);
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

    if (btn.itemId == 'btn_SearchDate04') {
      if (me.rSelectRecord) {
        me.onView_TCS2();
      }
      return;
    }

    me.onView();
  },

  // 디테일 그리드 편집

  onDetailEdit: function (editor, context, eOpts) {
    var me = this;
    var vatFlag = me.getView().down('#VAT_FLAG').getValue(); //부가세포함 여부

    //수량 또는 단가 수정시 자동 공급가액, 합계액 계산
    if (context.field == 'ORDER_QTY' || context.field == 'ORDER_UPRICE') {
      //"포함"
      if (vatFlag == '1') {
        context.record.set(
          'ORDER_TAX',
          (context.record.get('ORDER_QTY') *
            context.record.get('ORDER_UPRICE')) /
            10,
        );
      }
      //"미포함"
      else {
        context.record.set('ORDER_TAX', 0, { dirty: false });
      }

      context.record.set(
        'ORDER_AMOUNT',
        context.record.get('ORDER_QTY') * context.record.get('ORDER_UPRICE'),
      );
      context.record.set(
        'TOTAL_ORDER_AMOUNT',
        context.record.get('ORDER_QTY') * context.record.get('ORDER_UPRICE') +
          context.record.get('ORDER_TAX'),
      );
    }
    // 부가세액 선택시,  합계액 자동 계산
    else if (context.field == 'ADD_AMOUNT') {
      context.record.set(
        'TOTAL_AMOUNT',
        context.record.get('ORDER_QTY') * context.record.get('ORDER_UPRICE') +
          context.record.get('ORDER_TAX'),
      );
    }
  },
});
