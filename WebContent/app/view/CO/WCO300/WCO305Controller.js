/***************************************************************************
 * 프로그램명 : 영업관리 > 영업기준정보 > 품목별판매 판매단가 등록 
 * 파  일  명 : WCO305Controller.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2018.11.13
 * 테  이  블 : TCO403, TSA102	
 * 참조 테이블: TSA101, TCO601, TIN114, TCO101
 * 
 * 수정이력 
 *    1. 2023.08.23
 *       - 수정자   : 김유진
 *       - 수정내역 : 

 * 설      명 : 판매단가를 등록하는 controller
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO300.WCO305Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WCO305',

  newSelect: false,
  rSelectRecord: false, // 선택된 레코드(gridItem)
  gRecord: false, // 선택된 레코드(gridUnitSales)

  init: function () {
    this.control({
      WCO305_VW: {
        boxready: 'onBoxReady',
      },
      'WCO305_VW textfield': {
        keypress: 'onKeyPress',
      },
      'WCO305_VW grid': {
        select: this.onSelect,
      },
      'WCO305_VW button': {
        click: 'onBtnClick',
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    me.onSetPanel(); // 품목계정(cbo)
  },

  // 품목계정(tagfield) 설정
  onSetPanel: function () {
    var me = this;

    var items = [];

    var store = me.getViewModel().getStore('cboMaterialFlag');

    store.load({
      params: {
        TAC_CODE: 'A0401', // 공통으로 품목계정 가져옴 (상품, 제품)
        DR_CR_FLAG: '0',
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  // 상품 스토어 grid 조회 기능
  onView: function () {
    var me = this;

    var grid = me.getView().down('#gridItem');
    var store = me.getViewModel().getStore('storeItem');

    store.load({
      params: {
        MATERIAL_CODE: me.getView().down('#tf_MaterialCode').getValue(),
        MATERIAL_NAME: me.getView().down('#tf_MaterialName').getValue(),
        MATERIAL_SPEC: me.getView().down('#tf_MaterialSpec').getValue(),
        CUSTOMER_NAME: me.getView().down('#tf_CustomerName').getValue(),
        MATERIAL_FLAG: me.getView().down('#tf_MaterialFlag').getValue()
          ? me.getView().down('#tf_MaterialFlag').getValue().toString()
          : '', // 품목계정(tagfield) value만 가져오기 (상품 : '1120202' , 제품 : '1120402' )
        REG_FLAG: me.getView().down('#cbo_MaterialAccount').getValue(),
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          // 수정

          const findRecord = store.findRecord(
            'MATERIAL_CODE',
            me.rSelectRecord ? me.rSelectRecord.get('MATERIAL_CODE') : '',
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

  // 판매단가 이력 grid 탭 뷰
  onView_UnitS_Rcrd: function (rec) {
    var me = this;

    var store = me.getViewModel().getStore('storeUnitSalesRecords');
    store.load({
      params: {
        MATERIAL_CODE: rec.get('MATERIAL_CODE'),
        OPMAN_CODE: gUserId,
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

  // 판매단가및 납품처 설정 tab => 납품처 설정 grid 조회 기능
  onView_DeliverySet: function () {
    var me = this;

    var store = me.getViewModel().getStore('storeDeliverySet'); // 납품처 설정 store

    store.load({
      params: {
        CUSTOMER_CODE: me.getView().down('#tf_CUSTOMER_CODE').getValue(),
        MATERIAL_CODE: me.rSelectRecord.get('MATERIAL_CODE'),
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          me.getView()
            .down('#tf_CUSTOMER_CODE')
            .setValue(me.gRecord.get('CUSTOMER_CODE'));
        }
      },
    });
  },

  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;

    switch (rowmodel.view.grid.itemId) {
      // 상품 스토어 grid
      case 'gridItem': {
        me.rSelectRecord = record;
        me.onView_Unit_Sales(record); // 판매 단가 grid 조회
        me.onView_UnitS_Rcrd(record); // 판매단가 이력 grid 탭 뷰

        break;
      }
      // 판매 단가 설정 grid
      case 'gridUnitSales': {
        me.newSelect = false;
        me.gRecord = record;
        me.onSet_DeliverySelectItem();
        break;
      }
    }
  },

  // 판매단가 및 납품처 설정 tab	 => 판매 단가 grid 조회
  onView_Unit_Sales: function (rec) {
    var me = this;

    var grid = me.getView().down('#gridUnitSales');
    var store = me.getViewModel().getStore('storeUnitSales');

    store.load({
      params: {
        MATERIAL_CODE: me.rSelectRecord.get('MATERIAL_CODE'),
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onDel_DeliverySelectItem(); // 납품처 설정
            return;
          }
        }
      },
    });
  },

  onSet_DeliverySelectItem: function () {
    var me = this;

    me.getView()
      .down('#tf_SELECT_ITEM')
      .setValue(me.rSelectRecord.get('MATERIAL_NAME'));
    me.getView()
      .down('#tf_SELECT_ITEM_CODE')
      .setValue(me.rSelectRecord.get('MATERIAL_CODE'));

    //납품처 설정 grid 조회 기능
    me.onView_DeliverySet();
  },

  onDel_DeliverySelectItem: function () {
    var me = this;

    var store = me.getViewModel().getStore('storeDeliverySet'); // 납품처 설정 grid

    me.getView().down('#tf_SELECT_ITEM').setValue('');
    me.getView().down('#tf_SELECT_ITEM_CODE').setValue('');

    store.removeAll();
    store.clearData();

    me.onView_DeliverySet(); // v단가 납품처설정 리스트
  },

  onKeyPress: function (textfield, event, options) {
    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'BtnNew': {
        me.onBtn_New(btn); // 행추가
        break;
      }
      case 'BtnDelete': {
        me.onBtn_Delete(btn); // 행삭제
        break;
      }
      case 'btn_AddCustom': {
        me.onBtn_AddCustom(btn); // 거래처 추가(onBtn_AddCustom) => 멀티인걸로 수정해야함
        break;
      }
      case 'btn_Reg_Delivery': {
        me.onBtn_Reg_Delivery(btn); // 납품처설정 저장
        break;
      }
    }
  },

  // 거래처 추가 (btn)
  onBtn_AddCustom: function (btn) {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
      win.getController().pCtrl = me;
      win.getController().pLocation = btn.up('grid');
      win.getController().pSingleFlag = '2'; // 멀티
      win.getController().pParam1 = '';
      win.getController().pParam2 = '';
      win
        .down('#grid_Customer')
        .columnManager.getHeaderByDataIndex('SELECT')
        .setHidden(false);
      win.down('#panel_BtnAll').setHidden(false);
      win.down('#grid_SelectCustomer').setHidden(false);
      win.getController().onView();
    }
    win.show();
  },

  // 행추가 기능 (btn)
  onBtn_New: function (btn) {
    var me = this;

    var grid = me.getView().down('#gridItem');
    var sm = grid.getSelectionModel().getSelection()[0];

    if (me.rSelectRecord) {
      var sMatUnit = sm.get('UNIT');
      if (sMatUnit == '') {
        sMatUnit = '003';
      }

      var grid = me.getView().down('#gridUnitSales'); // 판매 단가 grid
      var store = grid.getStore();

      var record = {
        MATERIAL_CODE: me.rSelectRecord.get('MATERIAL_CODE'), // 품목 코드
        DEFAULT_CUST: false, // 기본
        CUSTOMER_CODE: '', // 거래처코드
        CUSTOMER_NAME: '', // 거래처명
        UPRICE_UNIT: sMatUnit, // 단가 단위
        VAT_FLAG: '1', // 부가세 구분
        VAT_IN_FLAG: '1', // 부가세 포함여부
        INPUT_UPRICE: '', // 원화 단가
        FOR_UPRICE: '', // 외화 단가
        CURRENCY_CODE: '000001', // 외화 통화
        APPLY_DATE: getServerDateSync(), // 적용일
        BASE_NAME: '', // 처리자
        OPTIME: '', // 처리일시
        OPMAN_CODE: gUserId,
        IUD: 'IU',
      };
      store.add(record);
    } else {
      Ext.Msg.alert('알림', '품목코드를 선택해주세요.');
      return;
    }
  },

  // 행삭제 기능 (btn)
  onBtn_Delete: function (btn) {
    var me = this;

    let isThere = false;
    let delItems = [];
    let items = [];

    const store = me.getViewModel().getStore('storeUnitSales'); // 판매단가 store

    store.each(function (record) {
      if (record.get('CHECK_FLAG')) {
        isThere = true;

        record.set('MATERIAL_CODE', me.rSelectRecord.get('MATERIAL_CODE'));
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
        if (mag == 'yes') {
          store.remove(delItems);

          store.sync({
            success: function (response, response2) {
              me.getView().getEl().unmask();
              showToast(TITLE_INFO, MESSAGE_DELETE);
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

  // 납품처 저장
  onBtn_Reg_Delivery: function (btn) {
    var me = this;

    var grid = me.getView().down('#gridDeliverySet');
    var store = grid.getStore();

    if (!me.getView().down('#tf_SELECT_ITEM').getValue()) {
      Ext.Msg.alert('알림', '선택된 품목이 없어 저장 할 수 없습니다.');
      return;
    } else {
      for (var i = 0; i < store.getCount(); i++) {
        var record = store.getAt(i);

        if (record.get('SELECT_CHECK')) {
          if (record.dirty) {
            record.set(
              'CUSTOMER_CODE',
              me.getView().down('#tf_CUSTOMER_CODE').getValue()
            );
            record.set(
              'MATERIAL_CODE',
              me.getView().down('#tf_SELECT_ITEM_CODE').getValue()
            );
            record.set('OPMAN_CODE', gUserId);
            record.set('IUD', 'IU');
          }
        } else {
          if (record.dirty) {
            record.set(
              'CUSTOMER_CODE',
              me.getView().down('#tf_CUSTOMER_CODE').getValue()
            );
            record.set(
              'MATERIAL_CODE',
              me.getView().down('#tf_SELECT_ITEM_CODE').getValue()
            );
            record.set('OPMAN_CODE', gUserId);
            record.set('IUD', 'D');
          }
        }
      }
      me.onBtn_Reg_Delivery();
    }
  },

  onBtn_Reg_Delivery: function () {
    var me = this;

    var grid = me.getView().down('#gridDeliverySet');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      showToast('알림', '수정된 내용이 없습니다.');
      return;
    }

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
        me.onView();
      },
      callback: function () {},
    });
  },

  // 판매 단가 grid 저장 기능
  onReg: function () {
    var me = this;

    var grid = me.getView().down('#gridUnitSales'); // 판매 단가 grid
    var store = me.getViewModel().getStore('storeUnitSales');

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get('CUSTOMER_NAME').trim() == '') {
        onCellEditFocusAlert(i, 'CUSTOMER_NAME', grid);
        return;
      }

      // if (!record.get('UPRICE_UNIT')) {
      // 	onCellEditFocusAlert(i, 'UPRICE_UNIT', grid);
      // 	return;
      // }

      if (!record.get('VAT_FLAG')) {
        onCellEditFocusAlert(i, 'VAT_FLAG', grid);
        return;
      }

      if (!record.get('VAT_IN_FLAG')) {
        onCellEditFocusAlert(i, 'VAT_IN_FLAG', grid);
        return;
      }

      if (!record.get('INPUT_UPRICE')) {
        onCellEditFocusAlert(i, 'INPUT_UPRICE', grid);
        return;
      }

      if (!record.get('CURRENCY_CODE')) {
        onCellEditFocusAlert(i, 'CURRENCY_CODE', grid);
        return;
      }

      if (!record.get('APPLY_DATE')) {
        onCellEditFocusAlert(i, 'APPLY_DATE', grid);
        return;
      }

      if (record.dirty) {
        record.set('MATERIAL_CODE', me.rSelectRecord.get('MATERIAL_CODE'));
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');
      }
    }

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
      },
      callback: function () {
        me.onView();
      },
    });
  },

  // 거래처명(column) keyup
  onKeyUpCustomer: function (field, event) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onSearchCustomer(field);
    }
  },

  // 거래처명(column) win(1)
  onSearchCustomer: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddCustomer');
    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().rWinApplyFlag = true;
    win.getController().onSetSearchName(field.getValue());
    win.setTitle('거래처 선택');
    win.show();
  },
  // 거래처명(column) win(1) single
  onSetSingleCustomer: function (field, record) {
    var me = this;

    var grid = field.up('grid'); // 판매 단가 grid
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    const findRecord = store.findRecord(
      'CUSTOMER_CODE',
      record.get('CUSTOMER_CODE').trim(),
      0,
      false,
      false,
      true
    );

    if (!findRecord) {
      sm.set('CUSTOMER_CODE', record.get('CUSTOMER_CODE').trim());
      sm.set('CUSTOMER_NAME', record.get('CUSTOMER_NAME').trim());
    } else {
      Ext.Msg.alert('알림', '품목코드가 존재합니다');
      sm.set('CUSTOMER_CODE', '');
      sm.set('CUSTOMER_NAME', '');
      return;
    }
  },

  onSetUnit: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_PriceUnit');
    var record = store.findRecord('UPRICE_UNIT', value);
    if (record) {
      value = record.get('UPRICE_UNIT_NAME');
    }

    if (value == null || value == 'null') {
      value = '';
    }
    return value;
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

  // 납품처 설정 grid => 수주 단위 (column)
  onRendererShipUnit: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_ShipUnit');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },

  // 판매단가 grid => 단가단위 (column) renderer
  onRenderer_PriceUnit: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_PriceUnit');
    if (value) {
      var record = store.findRecord('UPRICE_UNIT', value);
      if (record) {
        return record.get('UPRICE_UNIT_NAME');
      }
    }
  },

  // 판매단가 grid => 부가세구분 (column) renderer
  onRenderer_VatFlag: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_VatFlag');
    if (value) {
      var findRecord = store.findRecord('CODE_ID', value);
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },

  //  판매단가 grid => 부가세포함여부 (column) renderer
  onRenderer_VatInFlag: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_VatInFlag');
    if (value) {
      var findRecord = store.findRecord('CODE_ID', value);
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },

  // 외화통화 (column) renderer
  onRenderer_Currency: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_Currency');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },

  // 납품처 설정 grid => 사업자 번호 (column)
  onBusinessNoRenderer: function (value, meta, rec) {
    if (value.trim() != '') {
      if (value.length == 10) {
        return (
          value.substring(0, 3) +
          '-' +
          value.substring(3, 5) +
          '-' +
          value.substring(5)
        );
      } else {
        return value;
      }
    }
  },
});
