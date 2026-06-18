Ext.define('iPlusERP.controller.CO.WCO300.WCO305_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WCO305_CT',

  newSelect: false,
  rSelect01: 0,
  rSelect02: 0,
  rRecord: false,
  gRecord: false,

  init: function () {
    this.control({
      WCO305_VW: {
        //					beforeclose: this.onBeforeClose,
        //					beforedeactivate: this.onBeforeClose
      },
      'WCO305_VW #form_01 textfield': {
        keypress: 'onKeyPress',
      },
      'WCO305_VW #grid_Unit_Sales textfield': {
        keydown: 'onKeyDown',
      },
      'WCO305_VW grid': {
        select: this.onSelect,
      },
      'WCO305_VW button': {
        click: 'onBtnClick',
      },
    });
    // this.onInit();
    // this.onSet_btn();
  },

  onInit: function () {
    var me = this;

    me.onSetPanel(); // 품목계정 패널
  },

  onSet_btn: function () {
    var me = this;

    me.getView().down('#BtnNew').setDisabled(true);
    me.getView().down('#BtnDelete').setDisabled(true);
    me.getView().down('#btn_AddCustom').setDisabled(true);

    me.getView().down('#btn_Reg_Delivery').setDisabled(true);
  },

  onKeyPress: function (textfield, event, options) {
    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  onSetPanel: function () {
    // 품목계정 패널
    var me = this;

    var items = [];

    var store = this.getViewModel().getStore('panelStore_MaterialFlag');
    store.load({
      params: {
        TAC_CODE: 'A0401', // 공통으로 품목계정 가져옴 (상품, 제품)
        DR_CR_FLAG: '0',
      },
      callback: function (records, op, success) {
        if (success) {
          store.each(function (record, index) {
            // 돌면서 배열 만듬
            if (record.get('CODE_ID').trim() /*!= '1120502'*/) {
              // A'ssy 빼고 상품, 제품 셋팅
              items.push({
                boxLabel: record.get('CODE_NAME').trim(), // text 값
                name: 'chk_01', // 체크된 값 가져올때 reference.name
                inputValue: record.get('CODE_ID').trim(), //value 값
              });
            }
          });
          me.getView().lookup('panel_01').add({
            xtype: 'checkboxgroup',
            reference: 'cbg_01', // 체크된 값 가져올때 reference.name
            columns: 1,
            padding: '0 0 0 10',
            vertical: true,
            items: items,
          });
        }
      },
    });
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

  onView: function () {
    var me = this;

    var MATERIAL = me.getView().lookup('cbg_01').getValue(); // 품목계정 메뉴들 value만 가져오기

    var grid = me.getView().down('#grid_Item');
    var store = me.getViewModel().getStore('gridStore_Item');
    store.load({
      params: {
        MATERIAL_CODE: me.getView().down('#tf_MaterialCode').getValue(),
        MATERIAL_NAME: me.getView().down('#tf_MaterialName').getValue(),
        MATERIAL_SPEC: me.getView().down('#tf_MaterialSpec').getValue(),
        CUSTOMER_NAME: me.getView().down('#CUSTOMER_NAME').getValue(),
        MATERIAL_FLAG: MATERIAL.chk_01 ? MATERIAL : '', // value.name으로 접근해서 true면 value값 false면 빈값
        REG_FLAG: me.getView().down('#combo_01').getValue(),
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          grid.getSelectionModel().select(me.rSelect01);
        }
      },
    });
  },

  onView_UnitS_Rcrd: function (rec) {
    // 판매단가 이력 탭 뷰
    var me = this;

    var store = me.getViewModel().getStore('gridStore_UnitSales_Records');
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

  onView_Delivery_Set: function () {
    // 판매단가 납품처설정 리스트
    var me = this;

    var store = me.getViewModel().getStore('store_DELIVERY_Set');
    store.load({
      params: {
        CUSTOMER_CODE: me.gRecord.get('CUSTOMER_CODE'),
        MATERIAL_CODE: me.rRecord.get('MATERIAL_CODE'),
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
      case 'grid_Item': {
        me.rSelect01 = index;
        me.rRecord = record;
        me.onView_Unit_Sales(record); // 구매단가 탭 리스트
        me.onView_UnitS_Rcrd(record); // 구매단가 이력 탭 리스트
        me.getView().down('#BtnNew').setDisabled(false);
        me.getView().down('#BtnDelete').setDisabled(false);
        me.getView().down('#btn_AddCustom').setDisabled(false);

        me.getView().down('#btn_Reg_Delivery').setDisabled(false);
        break;
      }
      case 'grid_Unit_Sales': {
        me.newSelect = false;
        me.rSelect02 = index;
        me.gRecord = record;
        me.onSet_DeliverySelectItem();
        break;
      }
    }
  },

  onView_Unit_Sales: function (rec) {
    var me = this;

    var grid = me.getView().down('#grid_Unit_Sales');
    var store = me.getViewModel().getStore('gridStore_Unit_Sales');
    store.load({
      params: {
        MATERIAL_CODE: rec.get('MATERIAL_CODE'),
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onDel_DeliverySelectItem();
            return;
          }

          grid.getSelectionModel().select(0);
        }
      },
    });
  },

  onSet_DeliverySelectItem: function () {
    var me = this;

    me.getView()
      .down('#tf_SELECT_ITEM')
      .setValue(me.rRecord.get('MATERIAL_NAME'));
    me.getView()
      .down('#tf_SELECT_ITEM_CODE')
      .setValue(me.rRecord.get('MATERIAL_CODE'));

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
      case 'btn_AddCustom': {
        me.onBtn_AddCustom(btn); // 거래처 추가
        break;
      }
      case 'btn_Reg_Delivery': {
        me.onReg_Check_Del(btn); // 납품처설정 저장
        break;
      }
    }
  },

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

  onBtn_New: function (btn) {
    var me = this;

    var grid_01 = me.getView().down('#grid_Item');
    var sm = grid_01.getSelectionModel().getSelection()[0];
    var sMatUnit = sm.get('UNIT');
    if (sMatUnit == '') {
      sMatUnit = '003';
    }

    var grid = me.getView().down('#grid_Unit_Sales');
    var store = grid.getStore();

    var record = {
      MATERIAL_CODE: me.rRecord.get('MATERIAL_CODE'),
      DEFAULT_CUST: false,
      CUSTOMER_CODE: '',
      CUSTOMER_NAME: '',
      UPRICE_UNIT: sMatUnit,
      VAT_FLAG: '1',
      VAT_IN_FLAG: '1',
      INPUT_UPRICE: '',
      FOR_UPRICE: '',
      CURRENCY_CODE: '000001',
      APPLY_DATE: getServerDateSync(),
      BASE_NAME: '',
      OPTIME: '',
      OPMAN_CODE: gUserId,
      IRU: 'IU',
    };

    store.add(record);
    onCellEditFocus2(store.getCount() - 1, 'CUSTOMER_NAME', grid);
  },

  onBtn_Delete: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_Unit_Sales');
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    isThare_1 = false;
    store.each(function (record) {
      if (record.get('CHECK_FLAG')) {
        isThare_1 = true;
        return;
      }
    });

    if (!isThare_1) {
      Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
      return;
    }

    store.each(function (record) {
      if (record.get('CHECK_FLAG')) {
        record.set('MATERIAL_CODE', me.rRecord.get('MATERIAL_CODE'));
        record.set('OPMAN_CODE', gUserId);
        record.set('IRU', 'D');
        store.remove(record);
      }
    });
    /*
		sm.set('MATERIAL_CODE', me.rRecord.get('MATERIAL_CODE'));
		sm.set('OPMAN_CODE', gUserId);
		sm.set('IRU', 'D');
		store.remove(sm);*/
    Ext.Msg.alert('알림', '항목을 제거하였습니다.');
  },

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
            record.set('IRU', 'IU');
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
            record.set('IRU', 'D');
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
        //				store.reload();
      },
      callback: function () {},
    });
  },

  onReg: function () {
    var me = this;

    var grid = me.getView().down('#grid_Unit_Sales');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (!record.get('CUSTOMER_CODE')) {
        onCellEditFocus2(i, 'CUSTOMER_CODE', grid);
        return;
      }

      if (record.get('CUSTOMER_NAME').trim() == '') {
        onCellEditFocus2(i, 'CUSTOMER_NAME', grid);
        return;
      }

      if (!record.get('UPRICE_UNIT')) {
        onCellEditFocus2(i, 'UPRICE_UNIT', grid);
        return;
      }

      if (!record.get('VAT_FLAG')) {
        onCellEditFocus2(i, 'VAT_FLAG', grid);
        return;
      }

      if (!record.get('VAT_IN_FLAG')) {
        onCellEditFocus2(i, 'VAT_IN_FLAG', grid);
        return;
      }

      if (!record.get('INPUT_UPRICE')) {
        onCellEditFocus2(i, 'INPUT_UPRICE', grid);
        return;
      }

      if (!record.get('CURRENCY_CODE')) {
        onCellEditFocus2(i, 'CURRENCY_CODE', grid);
        return;
      }

      if (!record.get('APPLY_DATE')) {
        onCellEditFocus2(i, 'APPLY_DATE', grid);
        return;
      }

      if (record.dirty) {
        record.set('MATERIAL_CODE', me.rRecord.get('MATERIAL_CODE'));
        record.set('OPMAN_CODE', gUserId);
        record.set('IRU', 'IU');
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

  onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
    // 체크box 비활성화
    var me = this;

    var grid = checkcolumn.view;
    var store = grid.getStore();
    var record = store.getAt(rowIndex);

    grid.getSelectionModel().select(rowIndex);

    return false;
  },

  onOpenWindow_Grid: function (field) {
    // 거래처명 윈도우 팝업창 오픈
    var me = this;

    switch (field.dataIndex) {
      case 'CUSTOMER_NAME': {
        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
          win.getController().pCtrl = me;
          win.getController().pLocation = field;
          win.getController().pParam1 = '';
          win.getController().pParam2 = '';
          win.getController().onView();
        }
        win.show();
        break;
      }
    }
  },

  onSet_CUSTOMER: function (location, record) {
    var me = this;

    var grid = location.up('grid');
    var sm = grid.getSelectionModel().getSelection()[0];

    sm.set('CUSTOMER_CODE', record.get('CUSTOMER_CODE').trim());
    sm.set('CUSTOMER_NAME', record.get('CUSTOMER_NAME').trim());
  },

  onSet_CUSTOMER_Multi: function (grid, pStore) {
    var me = this;

    var store = grid.getStore();

    pStore.each(function (record, index) {
      var record = {
        CUSTOMER_CODE: record.get('CUSTOMER_CODE'),
        CUSTOMER_NAME: record.get('CUSTOMER_NAME'),
        DEFAULT_CUST: false,
        MATERIAL_CODE: me.rRecord.get('MATERIAL_CODE'),
        UPRICE_UNIT: '003',
        VAT_FLAG: '1',
        VAT_IN_FLAG: '1',
        INPUT_UPRICE: '',
        FOR_UPRICE: '',
        CURRENCY_CODE: '000001',
        APPLY_DATE: getServerDateSync(),
        BASE_NAME: '',
        OPTIME: '',
        OPMAN_CODE: gUserId,
        IRU: 'IU',
      };
      store.add(record);
    });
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

  onChange: function (field, value) {
    var me = this;

    switch (field.name) {
      case 'CUSTOMER_NAME': {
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
    }
  },

  onKeyDown: function (field, event, options) {
    // 돋보기 (글 입력 후 엔터 기능)
    var me = this;

    switch (field.name) {
      case 'CUSTOMER_NAME': {
        if (event.getKey() == event.ENTER && field.getValue().length > 0) {
          var win;
          if (!win) {
            win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
            win.getController().pCtrl = me;
            win.getController().pLocation = field; // field(=textfield전체)를 위치를 win창에 보내기
            win.getController().pParam1 = field.getValue();
            win.getController().pParam2 = '';
            win.getController().onView();
          }
          win.show();
        }
        break;
      }
    }
  },

  onRenderer_cboStore_SHIP_UNIT: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_SHIP_UNIT');
    if (value) {
      var record = store.findRecord('CODE_ID2', value);
      if (record) {
        return record.get('CODE_NAME_FULL');
      }
    }
  },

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

  onRenderer_VatFlag: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('storeCombo_VatFlag');
    if (value) {
      var record = store.findRecord('CODE_ID2', value);
      if (record) {
        return record.get('CODE_NAME_FULL');
      }
    }
  },

  onRenderer_VatInFlag: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('storeCombo_VatInFlag');
    if (value) {
      var record = store.findRecord('CODE_ID2', value);
      if (record) {
        return record.get('CODE_NAME_FULL');
      }
    }
  },

  onRenderer_Currency: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStore_Currency');
    if (value) {
      var record = store.findRecord('CODE_', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },

  onExcel: function () {
    var me = this;

    var grid = me.getView().down('#grid_Item');
    var sm = grid.getSelectionModel().getSelection()[0];

    if (!sm) {
      Ext.Msg.alert('알림', '제품을 선택하세요.');
      return;
    }

    var tabpanel = this.getView().down('tabpanel');
    for (var i = tabpanel.items.length; i > -1; i--) {
      var tabs = tabpanel.items.items[i];

      tabpanel.setActiveTab(tabs);
    }

    var excelArray = [];

    excelArray.push(me.getView().down('#grid_Item')); // 상품
    excelArray.push(me.getView().down('#grid_Unit_Sales')); // 판매단가
    excelArray.push(me.getView().down('#grid_UnitSales_Records')); // 판매단가 이력
    excelArray.push(me.getView().down('#grid_OUT_History')); // 출고내역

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

  onBeforeClose: function () {
    var me = this;

    var isThere = false;

    if (isThere) {
      Ext.MessageBox.show({
        title: '알림',
        msg: '변경된 내용이 있습니다. <br>저장하시겠습니까?',
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        buttonText: {
          yes: '예',
          no: '아니요',
          cancel: '취소',
        },
        fn: function (btn) {
          if (btn == 'yes') {
            me.onBtn_Reg(btn);
          } else if (btn == 'no') {
            form.getForm().reset();
            me.getView().up('tabpanel').getTabBar().closeTab(me.getView().tab);
          }
        },
      });

      return false;
    }
  },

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
