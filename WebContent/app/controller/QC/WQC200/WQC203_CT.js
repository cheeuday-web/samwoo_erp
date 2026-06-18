/***************************************************************************
 * 프로그램명 : 품질관리>제품검사>성적서등록
 * 파  일  명 : WCO203_CT.js
 * 작  성  자 : 김창영
 * 작  성  일 : 2020.08.07
 * 수정이력 
 *    1. 2020.08.07
 *       - 수정자   : 김창영
 *       - 수정내역 : 

 * 설      명 : 성적서등록 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.QC.WQC200.WQC203_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WQC203_CT',

  rSelect: 0,
  pInsectNo: '',
  pNewInspectNo: '',

  init: function () {
    this.control({
      'WQC203_VW #mainGrid': {
        select: this.onSelect,
      },
      'WQC203_VW textfield': {
        keyup: this.onKeyUP,
        change: this.onChange,
      },
      'WQC203_VW button': {
        click: this.onBtnClick,
      },
    });

    //		onSetCommonCombo(this, 'storeCombo_Plant', '132'); // 사업장
    //		onSetCommonCombo(this, 'storeCombo_OrderGbn', '504'); // 회계구분
    //		onSetCommonCombo(this, 'cboStore_GBN5', '521'); // 수주구분(중)
    //		onSetCommonCombo(this, 'cboStore_InspectFlag', '126'); // 조회구분
    this.onSet_BeginValue();
    this.onSetCombo_Total_Result();

    this.onInit();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onInit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onInit: function () {
    var me = this;

    me.onSet_Plant();
    me.onSet_GBN5();
    me.onSet_InspectFlag();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Plant()
   * 내용설명 : 사업장 세팅
   *-------------------------------------------------------------------------*/
  onSet_Plant: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_Plant');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        CODE_ID1: '131',
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down('#cboPlant').setStore(store);
          me.getView().down('#cboPlant').setValue(store.getAt(0));
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_GBN5()
   * 내용설명 : 수주구분(중) 세팅
   *-------------------------------------------------------------------------*/
  onSet_GBN5: function () {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_GBN5');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        CODE_ID1: '521',
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down('#cbo_OrderGubun2').setStore(store);
          me.getView().down('#cbo_OrderGubun2').setValue(store.getAt(0));
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_InspectFlag()
   * 내용설명 : 성적서 등록여부 세팅
   *-------------------------------------------------------------------------*/
  onSet_InspectFlag: function () {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_InspectFlag');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        CODE_ID1: '126',
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down('#cbo_InspectFlag').setStore(store);
          me.getView().down('#cbo_InspectFlag').setValue(store.getAt(0));
        }
      },
    });
  },

  onSet_BeginValue: function () {
    var me = this,
      form = me.getView().down('#form_01'),
      fields = form.getForm().getFields().items;

    Ext.each(fields, function (field) {
      field.beginValue = field.originalValue;
      field.dirtyCls = 'fieldDirtyCls01';
    });
  },

  onView: function (INSPECT_NO) {
    var me = this;
    var grid = me.getView().down('#mainGrid');
    var store = grid.getStore();

    var plantCode = me.getView().down('#cboPlant').getValue()
        ? me.getView().down('#cboPlant').getValue()
        : '',
      Prod_To_date = Ext.util.Format.date(
        me.getView().down('#Prod_To_Date').getValue(),
        'Ymd'
      ),
      Prod_From_Date = Ext.util.Format.date(
        me.getView().down('#Prod_From_Date').getValue(),
        'Ymd'
      ),
      Order_Check = me.getView().down('#ORDER_CHECK').getValue(),
      Order_To_Date = Ext.util.Format.date(
        me.getView().down('#Order_To_Date').getValue(),
        'Ymd'
      ),
      Order_From_Date = Ext.util.Format.date(
        me.getView().down('#Order_From_Date').getValue(),
        'Ymd'
      ),
      Item_Name = me.getView().down('#tf_Item_Name').getValue(),
      Customer_Name = me.getView().down('#tf_Customer_Name').getValue(),
      Order_Gubun2 = me
        .getView()
        .down('#cbo_OrderGubun2')
        .getValue()
        .toString(),
      Inspect_Gbn = me.getView().down('#cbo_InspectFlag').getValue()
        ? me.getView().down('#cbo_InspectFlag').getValue()
        : '';

    if (Order_Check) {
      Order_Check = '1';
    } else {
      Order_Check = '0';
    }

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        PLANT_CODE: plantCode,
        PROD_TO_DATE: Prod_To_date,
        PROD_FROM_DATE: Prod_From_Date,
        ORDER_CHECK: Order_Check,
        ORDER_TO_DATE: Order_To_Date,
        ORDER_FROM_DATE: Order_From_Date,
        ITEM_NAME: Item_Name,
        CUSTOMER: Customer_Name,
        ORDER_GUBUN2: Order_Gubun2,
        INSPECT_GBN: Inspect_Gbn,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          //저장한 Inspect_no 포커스 맞추기위함
          var record = store.findRecord(
            'INSPECT_NO',
            INSPECT_NO ? INSPECT_NO : ''
          );
          if (record) {
            me.rSelect = store.indexOf(record);
          } else {
            me.rSelect = 0;
          }

          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },

  onView_Detail: function () {
    var me = this,
      grid = me.getView().down('#grid_02'),
      store = grid.getStore(),
      sm = me.getView().down('#mainGrid').getSelectionModel().getSelection()[0],
      customerCode = sm ? sm.data['M_CUSTOMER_CODE'] : '',
      inspectNo = sm ? sm.data['INSPECT_NO'] : '',
      shippingNo = sm ? sm.data['SHIPPING_NO'] : '',
      shippingSeqno = sm ? sm.data['SHIPPING_SEQNO'] : '',
      qcKind1Code = sm ? sm.data['ITEM_KIND1'] : '',
      qcKind2Code = sm ? sm.data['ITEM_KIND2'] : '';
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        INSPECT_NO: inspectNo,
        CUSTOMER_CODE: customerCode,
        SHIPPING_NO: shippingNo,
        SHIPPING_SEQNO: shippingSeqno,
        QC_KIND1_CODE: qcKind1Code,
        QC_KIND2_CODE: qcKind2Code,
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this,
      form = me.getView().down('#form_01').getForm();

    form.reset();

    form.loadRecord(record);

    if (
      !record.get('INSPECT_CHARGE') ||
      record.get('INSPECT_CHARGE_NAME') == ''
    ) {
      form.findField('INSPECT_CHARGE').setValue(gUserId);
      form.findField('INSPECT_CHARGE_NAME').setValue(gBaseName);
    }

    if (!record.get('INSPECT_DATE') || record.get('INSPECT_DATE') == '') {
      form.findField('INSPECT_DATE').setValue(getServerDateSync());
    }

    if (
      !record.get('INSPECT_AGREEMENT') ||
      record.get('INSPECT_AGREEMENT') == ''
    ) {
      form.findField('INSPECT_AGREEMENT').setValue('001');
    }

    me.pInsectNo = record.get('INSPECT_NO');

    me.onView_Detail();
  },

  onReg: function () {
    var me = this;
    var Inspect_No = me.getView().down('#tf_INSPECT_NO').getValue();

    if (me.pInsectNo == '') {
      me.onGetNewCode();
    } else {
      me.onReg_Main(Inspect_No);
    }
  },

  onGetNewCode: function () {
    var me = this;

    var store = this.getViewModel().getStore('get_MaxInspecttNo');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
      },
      callback: function (records, op, success) {
        if (success) {
          me.pNewInspectNo = records[0].data['INSPECT_NO'];
          me.onReg_Main(me.pNewInspectNo);
        }
      },
    });
  },

  onReg_Main: function (INSPECT_NO) {
    var me = this;
    var detailStore = me.getViewModel().getStore('gridStore_02');
    var Inspect_no = me.getView().down('#tf_INSPECT_NO').getValue();
    var isModified = false;

    if (me.onModifiedCheck_Form()) {
      isModified = true;
    }

    if (me.onModifiedCheck_Grid()) {
      isModified = true;
    }

    if (!isModified) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    if (Inspect_no == '') {
      me.getView().down('#tf_INSPECT_NO').setValue(INSPECT_NO);
    }

    var form = me.getView().down('#form_01').getForm();

    var inspectNo = me.pInsectNo == '' ? me.pNewInspectNo : me.pInsectNo;
    var sm = me
      .getView()
      .down('#mainGrid')
      .getSelectionModel()
      .getSelection()[0];

    var prodDate = sm.data['PROD_DATE'] != null ? sm.data['PROD_DATE'] : '';
    var orderNo = sm ? sm.data['ORDER_NO'] : '';
    var oderHistNo = sm ? sm.data['ORDER_HISTNO'] : '';
    var orderSeqNo = sm ? sm.data['ORDER_SEQNO'] : '';
    //		var inputQty = sm ? sm.data['INPUT_QTY'] : '';
    var shippingDate =
      sm.data['SHIPPING_DATE'] != null
        ? Ext.util.Format.date(sm.data['SHIPPING_DATE'], 'Ymd')
        : '';
    var shipUnitQty = sm ? sm.data['SHIP_UNIT_QTY'] : 0;
    var shippingNo = sm.get('SHIPPING_NO'),
      shippingSeqNo = sm.get('SHIPPING_SEQNO');

    if (detailStore.getCount() > 0) {
      if (form.isValid()) {
        form.submit({
          url: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC203_02_01_IUD',
          method: 'POST',
          async: false,
          params: {
            FACTORY_CODE: gFactoryCode,
            INSPECT_NO: inspectNo,
            PROD_DATE: prodDate,
            //					INPUT_QTY : inputQty,
            OUTPUT_QTY: shipUnitQty,
            DELIVERY_DATE: shippingDate,
            INSPECT_CHARGE: gUserId,
            ORDER_NO: orderNo,
            ORDER_HISTNO: oderHistNo,
            ORDER_SEQNO: orderSeqNo,
            OPMAN_CODE: gUserId,
            SHIPPING_NO: shippingNo,
            SHIPPING_SEQNO: shippingSeqNo,
            IUD: 'IU',
          },
          waitMsg: '성적서 저장중...',
          success: function (fp, res) {
            showToast('알림', '저장 하였습니다.');
            me.onReg_Detail();
            me.onView(INSPECT_NO);
          },
          failure: function (error) {
            Ext.Msg.alert(
              '알림',
              '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
            );
            return;
          },
        });
      } else {
        Ext.Msg.alert('알림', '필수 값을 입력해주세요');
        return;
      }
    } else {
      if (!sm.get('INSPECT_NO')) {
        Ext.Msg.alert(
          '알림',
          "성적서 양식이 설정되어있지 않습니다.<br>'성적서양식설정'메뉴에서 거래처, 제품유형을 확인하세요."
        );
        return;
      }
    }
  },

  onReg_Detail: function () {
    var me = this;

    var isThare = false;

    var grid = me.getView().down('#grid_02');
    var store = grid.getStore();
    var Inspect_No = me.pInsectNo == '' ? me.pNewInspectNo : me.pInsectNo;

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      record.set('FACTORY_CODE', gFactoryCode);
      record.set('INSPECT_NO', Inspect_No);
      record.set('INSPECT_SEQ', i + 1);
      record.set('OPMAN_CODE', gUserId);
      record.set('IUD', 'IU');
    }

    store.sync({
      success: function () {},
      callback: function () {
        store.reload();
      },
    });
  },

  // 수정여부 체크 - Form
  onModifiedCheck_Form: function () {
    var me = this;

    var isModified = false;
    var form = me.getView().down('#form_01');

    if (form.isDirty()) {
      isModified = true;
    }

    return isModified;
  },

  // 수정여부 체크 - Grid
  onModifiedCheck_Grid: function () {
    var me = this;

    var isModified = false;

    var grid = me.getView().down('#grid_02');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords();
    var removedRecords = store.getRemovedRecords();

    if (modifiedRecords.length > 0 || removedRecords.length > 0) {
      isModified = true;
    }

    return isModified;
  },

  onKeyUP: function (field, event) {
    var me = this;

    switch (field.itemId) {
      case 'tf_Item_Name':
      case 'tf_Customer_Name': {
        if (event.getKey() == event.ENTER) {
          me.onView();
        }
        break;
      }
    }
  },

  onChange: function (field, record) {
    var me = this;

    switch (field.itemId) {
      case 'tf_Item_Name': //품목통합검색
      case 'tf_Customer_Name': {
        //거래처통합검색
        field.getTrigger('clear')[field.getValue() ? 'show' : 'hide']();
        break;
      }
      case 'cbo_InspectFlag': {
        //성적서등록여부
        me.onView();
        break;
      }
    }
  },

  onClearTrigger: function (field) {
    var me = this;

    switch (field.itemId) {
      case 'tf_Customer_Name': // 검색필드 - 거래처통합검색
      case 'tf_Item_Name': {
        // 검색필드 - 품목통합검색
        field.setValue('');
        me.onView();
        break;
      }
    }
  },

  onBtnClick: function (btn) {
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
    }
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cbo_OrderGubun2').getValue();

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
    me.getView().down('#cboOrderGbn2').setValue(null);
  },

  // 출력물
  onPrint: function (btn) {
    var me = this;

    var grid = me.getView().down('#mainGrid');
    var sm = grid.getSelectionModel().getSelection()[0];

    if (!sm) {
      Ext.Msg.alert('알림', '출력할 성적서를 선택하세요.');
      return;
    }

    if (me.pInsectNo == '') {
      Ext.Msg.alert('알림', '성적서가 등록되어 있지 않습니다.');
      return;
    }

    var shippingNo = sm.get('SHIPPING_NO');
    var customerCode = sm.get('M_CUSTOMER_CODE');
    var inspectNo = sm.get('INSPECT_NO');

    var url = reportUrl + '/QC/WQC200/WQC203_REPORT.jsp?';

    var w = window.open('', 'viewer');

    var form = document.getElementById('printForm_WQC203');
    form.action = url;
    form.target = 'viewer';
    form.method = 'post';
    form.FACTORY_CODE.value = gFactoryCode;
    form.INSPECT_NO.value = inspectNo;
    form.SHIPPING_NO.value = shippingNo;
    form.CUSTOMER_CODE.value = customerCode;
    form.OPMAN_CODE.value = gUserId;
    form.submit();
  },

  onSetCombo_Total_Result: function () {
    //종합판정
    const me = this,
      store = this.getViewModel().getStore('storeCombo_Total_Result');

    store.load({});
  },

  onRenderer_OrderGbn: function (value) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_OrderGbn');
    if (value) {
      var record = store.findRecord('CODE_ID2', value);
      if (record) {
        return record.get('CODE_NAME_FULL');
      }
    }
  },

  onDelete: function () {
    var me = this;
    var sm = me
      .getView()
      .down('#mainGrid')
      .getSelectionModel()
      .getSelection()[0];
    var form = me.getView().down('#form_01').getForm();

    if (me.pInsectNo == '') {
      Ext.Msg.alert('알림', '성적서가 등록되어 있지 않은 대상입니다.');
      return;
    }

    if (sm) {
      Ext.MessageBox.show({
        title: '알림',
        msg: '해당 성적서를 삭제하시겠습니까?',
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.WARNING,
        buttonText: {
          yes: '예(Y)',
          no: '아니요(N)',
        },
        fn: function (btn) {
          if (btn == 'yes') {
            form.submit({
              url: Ext.manifest.api_url + '/com/QC/WQC200/jvWQC203_02_01_IUD',
              method: 'POST',
              async: false,
              params: {
                FACTORY_CODE: gFactoryCode,
                INSPECT_NO: sm.get('INSPECT_NO'),
                PROD_DATE: '',
                //								INPUT_QTY : inputQty,
                OUTPUT_QTY: '',
                DELIVERY_DATE: '',
                INSPECT_CHARGE: '',
                ORDER_NO: '',
                ORDER_HISTNO: '',
                ORDER_SEQNO: '',
                OPMAN_CODE: gUserId,
                SHIPPING_NO: '',
                SHIPPING_SEQNO: 0,
                IUD: 'D',
              },
              waitMsg: '성적서 삭제중...',
              success: function (fp, res) {
                showToast('알림', '삭제 하였습니다.');
                me.onView();
              },
              failure: function (error) {
                Ext.Msg.alert(
                  '알림',
                  '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
                );
                return;
              },
            });
          }
        },
      });
    } else {
      Ext.Msg.alert('알림', '필수 값을 입력해주세요');
      return;
    }
  },
});
