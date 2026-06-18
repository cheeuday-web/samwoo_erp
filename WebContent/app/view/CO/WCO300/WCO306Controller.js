/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>거래처별 구매단가 등록 
 * 파  일  명 : WCO306_CT.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.04
 * 테  이  블 : TCO601	
 * 참조 테이블: TSA101, TCO101
 * 
 * 수정이력 
 *    1. 2019.04.04
 *       - 수정자   : 박선희
 *       - 수정내역 :  

 * 설      명 : 거래처별 펀매단가를 등록하는 controller
 ***************************************************************************/
Ext.define('iPlusERP.view.CO.WCO300.WCO306Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WCO306',

  newSelect: false,
  rSelectRecord: false, // 선택된 레코드(gridCustInfor)
  gRecord: false, // 선택된 레코드(gridUnitSales)

  init: function () {
    this.control({
      WCO306_VW: {
        boxready: 'onBoxReady',
      },
      'WCO306_VW textfield': {
        specialkey: 'onKeyPress',
      },
      'WCO306_VW grid': {
        select: this.onSelect,
      },
      'WCO306_VW button': {
        click: 'onBtnClick',
      },
    });
    // this.onSet_cboStore_Currency(); // 통화구분
    // this.onSet_cboStore_PriceUnit(); // 단가단위
  },

  onBoxReady: function () {
    var me = this;
  },

  // 상세조건 => 거래처통합검색
  onKeyPress: function (textfield, event, options) {
    var me = this;

    switch (textfield.itemId) {
      case 'txtSearchCustomerCode': // 상세조건 => 거래처통합검색
        if (event.getKey() == event.ENTER) {
          me.onView();
        }
        break;
    }
  },

  onSet_cboStore_PriceUnit: function () {
    //단가단위
    var me = this;

    var store = this.getViewModel().getStore('cboStore_PriceUnit');
    store.load({
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
        }
      },
    });
  },

  onSet_cboStore_Currency: function () {
    //외화통화 combo
    var me = this;

    var store = this.getViewModel().getStore('cboStore_Currency');
    store.load({
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
        }
      },
    });
  },

  // 거래처 정보 조회 기능
  onView: function () {
    var me = this;

    var grid = me.getView().down('#gridCustInfor');
    var store = me.getViewModel().getStore('storeCustInfor');

    store.load({
      params: {
        CUSTOMER_CODE: me.getView().down('#txtSearchCustomerCode').getValue(), // 거래처 통합검색
        CUSTOMER_NAME: '',
        BUSINESS_NO: '',
        REG_FLAG: me.getView().down('#UnitPriceFlag').getValue(), // 단가등록여부
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.getView().down('#BtnNew').setDisabled(true);
            me.getView().down('#BtnDelete').setDisabled(true);
            me.getView().down('#btn_AddMaterial').setDisabled(true);
            me.getView().down('#btn_Reg_Delivery').setDisabled(true);
            return;
          }

          const findRecord = store.findRecord(
            'CUSTOMER_NAME',
            me.rSelectRecord ? me.rSelectRecord.get('CUSTOMER_NAME') : '',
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

  // 판매단가 이력 grid 조회
  onView_UnitS_Rcrd: function (rec) {
    var me = this;

    var store = me.getViewModel().getStore('storeUnitSalesRecords');

    store.load({
      params: {
        CUSTOMER_CODE: me.rSelectRecord.get('CUSTOMER_CODE'),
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

  // 납품처설정 grid 조회
  onView_Delivery_Set: function () {
    var me = this;

    var store = me.getViewModel().getStore('store_DELIVERY_Set');
    store.load({
      params: {
        CUSTOMER_CODE: me.rSelectRecord.get('CUSTOMER_CODE'),
        MATERIAL_CODE: me.getView().down('#tf_SELECT_ITEM_CODE').getValue(),
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          me.getView()
            .down('#tf_CUSTOMER_CODE')
            .setValue(me.rSelectRecord.get('CUSTOMER_CODE'));
        }
      },
    });
  },

  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;

    switch (rowmodel.view.grid.itemId) {
      case 'gridCustInfor': {
        me.rSelectRecord = record;
        me.onView_Unit_Sales(record); // 구매단가 탭 리스트
        me.onView_UnitS_Rcrd(record); // 구매단가 이력 탭 리스트
        me.getView().down('#BtnNew').setDisabled(false);
        me.getView().down('#BtnDelete').setDisabled(false);
        me.getView().down('#btn_AddMaterial').setDisabled(false);
        me.getView().down('#btn_Reg_Delivery').setDisabled(false);
        break;
      }
      // 판매단가 설정 grid
      case 'gridUnitSales': {
        me.newSelect = false;
        me.gRecord = record;
        me.onSet_DeliverySelectItem(record);
        break;
      }
    }
  },

  // 판매단가 설정 tab => 판매단가 grid 조회
  onView_Unit_Sales: function (rec) {
    var me = this;

    var grid = me.getView().down('#gridUnitSales');
    var store = me.getViewModel().getStore('storeUnitSales');

    store.load({
      params: {
        CUSTOMER_CODE: rec.get('CUSTOMER_CODE'),
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            //me.onDel_DeliverySelectItem();
            return;
          }
          //grid.getSelectionModel().select(0);
        }
      },
    });
  },

  onSet_DeliverySelectItem: function (rec) {
    var me = this;

    me.getView().down('#tf_SELECT_ITEM').setValue(rec.get('MATERIAL_NAME'));
    me.getView()
      .down('#tf_SELECT_ITEM_CODE')
      .setValue(rec.get('MATERIAL_CODE'));

    me.onView_Delivery_Set(); // 구매단가 납품처설정 리스트
  },

  onDel_DeliverySelectItem: function () {
    var me = this;

    var store = me.getViewModel().getStore('store_DELIVERY_Set');

    me.getView().down('#tf_SELECT_ITEM').setValue('');
    me.getView().down('#tf_SELECT_ITEM_CODE').setValue('');

    store.removeAll();
    store.clearData();

    //		me.onView_Delivery_Set();	// 구매단가 납품처설정 리스트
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
      case 'btn_AddMaterial': {
        me.onbtn_AddMaterial(btn); // 품목추가
        break;
      }
      case 'btn_Reg_Delivery': {
        me.onReg_Check_Del(btn); // 납품처설정 저장
        break;
      }
    }
  },

  // 품목추가 btn => 품목명 win창(1) multi
  onbtn_AddMaterial: function (btn) {
    var me = this;

    if (me.rSelectRecord) {
      const win = Ext.create('iPlusERP.view.common.window.AddMaterial');

      win.getController().pCtrl = me;
      win.getController().pLocation = btn.up('grid');
      win.getController().pSingleFlag = false; // 단일여부
      win.getController().pOverapFlag = false; // 중복여부
      win.show();
    } else {
      Ext.Msg.alert('알림', '거래처를 선택해주세요.');
      return;
    }
  },
  //품목추가 btn => 품목명 win창(2) multi
  onSetMultiMaterial: function (grid, pStore) {
    var me = this;

    var store = grid.getStore();

    if (me.rSelectRecord) {
      pStore.each(function (record, index) {
        const findRecord = store.findRecord(
          'MATERIAL_CODE',
          record.get('MATERIAL_CODE').trim(),
          0,
          false,
          false,
          true
        );

        if (!findRecord) {
          var record = {
            CUSTOMER_CODE: me.rSelectRecord.get('CUSTOMER_CODE'),
            DEFAULT_CUST: false,
            MATERIAL_CODE: record.get('MATERIAL_CODE'),
            MATERIAL_NAME: record.get('MATERIAL_NAME'),
            MATERIAL_SPEC: record.get('MATERIAL_SPEC'),
            UPRICE_UNIT: record.get('UNIT'),
            VAT_FLAG: '1',
            VAT_IN_FLAG: '1',
            INPUT_UPRICE: '',
            FOR_UPRICE: '',
            CURRENCY_CODE: '000001',
            APPLY_DATE: getServerDateSync(),
            BASE_NAME: '',
            OPTIME: '',
            OPMAN_CODE: gUserId,
            IUD: 'IU',
          };
          store.add(record);

          grid.setSelection(store.getCount() - 1);
          grid.getView().focusRow(store.getCount() - 1, true);
        }
      });
    } else {
      Ext.Msg.alert('알림', '거래처를 선택해주세요.');
      return;
    }
  },

  // 행추가 btn
  onBtn_New: function (btn) {
    var me = this;

    var grid = me.getView().down('#gridUnitSales'); // 판매단가 grid
    var store = me.getViewModel().getStore('storeUnitSales');

    if (me.rSelectRecord) {
      var record = {
        CUSTOMER_CODE: me.rSelectRecord.get('CUSTOMER_CODE'),
        DEFAULT_CUST: false,
        MATERIAL_CODE: '',
        MATERIAL_NAME: '',
        UPRICE_UNIT: '',
        VAT_FLAG: '1',
        VAT_IN_FLAG: '1',
        INPUT_UPRICE: '',
        FOR_UPRICE: '',
        CURRENCY_CODE: '000001',
        APPLY_DATE: getServerDateSync(),
        BASE_NAME: '',
        OPTIME: '',
        OPMAN_CODE: gUserId,
        IUD: 'IU',
      };
      store.add(record);
    } else {
      Ext.Msg.alert('알림', '거래처를 선택해주세요.');
      return;
    }
  },

  // 행삭제 btn
  onBtn_Delete: function (btn) {
    var me = this;

    let isThere = false;
    let delItems = [];
    let items = [];

    const store = me.getViewModel().getStore('storeUnitSales'); // 판매단가 store

    store.each(function (record) {
      if (record.get('CHECK_FLAG')) {
        isThere = true;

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
              me.getView();
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  // 납품처 설정 저장 btn
  onReg_Check_Del: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_DELIVERY_Set');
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

    var grid = me.getView().down('#grid_DELIVERY_Set');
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

  // 판매단가 설정 tab => 판매단가 grid 저장 기능
  onReg: function () {
    var me = this;

    var grid = me.getView().down('#gridUnitSales');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get('MATERIAL_NAME').trim() == '') {
        onCellEditFocusAlert(i, 'MATERIAL_NAME', grid);
        return;
      }

      if (!record.get('UPRICE_UNIT')) {
        onCellEditFocusAlert(i, 'UPRICE_UNIT', grid);
        return;
      }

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

  // 품목명(column) keyup
  onKeyUpMaterial: function (field, event) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onSearchMaterial(field);
    }
  },

  // 판매단가 grid => 품목명 win창(1) single
  onSearchMaterial: function (field) {
    // 품목명 윈도우 팝업창 오픈
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddMaterial');

    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().pSingleFlag = true; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부
    win.getController().pParam3 = field.getValue();

    win.show();
  },
  // 판매단가 grid => 품목명 win창(2) => single
  onSetSingleMaterial: function (field, record) {
    var me = this;

    var grid = field.up('grid'); // 판매 단가 grid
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

    me.onSet_cboStore_PriceUnit(); // 단가단위

    if (!findRecord) {
      sm.set('MATERIAL_CODE', record.get('MATERIAL_CODE'));
      sm.set('MATERIAL_NAME', record.get('MATERIAL_NAME'));
      sm.set('MATERIAL_SPEC', record.get('MATERIAL_SPEC'));
      sm.set('UPRICE_UNIT', record.get('UNIT'));
    } else {
      Ext.Msg.alert('알림', '품목코드가 존재합니다');
      sm.set('MATERIAL_CODE', '');
      sm.set('MATERIAL_NAME', '');
      sm.set('MATERIAL_SPEC', '');
      sm.set('UPRICE_UNIT', '');
      return;
    }
  },

  // 판매단가 및 납품처 설정 tab => 납품처 설정 grid => 수주단위(column)
  onRenderer_cboStore_SHIP_UNIT: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_SHIP_UNIT');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },

  // 판매단가 설정 tab => 판매단가 grid => 단가단위(column) renderer
  onRenderer_PriceUnit: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_PriceUnit'); // 단가단위 store
    if (value) {
      var record = store.findRecord('UPRICE_UNIT', value);
      if (record) {
        return record.get('UPRICE_UNIT_NAME');
      }
    }
  },

  // 판매단가 grid => 부가세 구분(column)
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

  // 거래처정보 grid => 사업자번호 renderer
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

  // 거래처정보 grid => 법인번호(주민번호) renderer
  onJuridNoRenderer: function (value, meta, rec) {
    if (value.trim() != '') {
      if (value.length == 13) {
        return value.substring(0, 6) + '-' + value.substring(7);
      } else {
        return value;
      }
    }
  },
});
