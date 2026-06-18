/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>거래처별 구매단가 등록 
 * 파  일  명 : WCO306_CT.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.04.04
 * 수정이력 
 *    1. 2019.04.04
 *       - 수정자   : 박선희
 *       - 수정내역 :  

 * 설      명 : 거래처별 펀매단가를 등록하는 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.CO.WCO300.WCO306_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WCO306_CT',

  newSelect: false,
  rRecord: false,
  rSelect01: 0,
  rSelect02: 0,

  init: function () {
    this.control({
      'WCO306_VW textfield': {
        specialkey: 'onKeyPress',
      },
      'WCO306_VW grid': {
        select: this.onSelect,
      },
      'WCO306_VW #grid_Unit_Sales textfield': {
        keydown: 'onKeyDown',
      },
      //				'WCO306_VW #grid_Unit_Sales checkcolumn': {
      //					beforecheckchange: this.onbeforecheckchange	// check box 비활성화
      //				},
      'WCO306_VW button': {
        click: 'onBtnClick',
      },
      //				'WCO306_VW tabpanel': {
      //					beforetabchange: this.onBeforeTabChange,
      //					tabchange: this.onTabChange
      //				}
    });

    onSetCommonCombo(this, 'storeCombo_01', '126'); // 등록여부
    onSetCommonCombo(this, 'storeCombo_VatFlag', '537'); // 부가세구분
    onSetCommonCombo(this, 'storeCombo_VatInFlag', '531'); // 부가세포함여부
    onSetCommonCombo(this, 'cboStore_SHIP_UNIT', '106'); // 출고단위

    this.onSet_cboStore_Currency(); // 통화구분
    this.onSet_cboStore_PriceUnit(); // 단가단위
    this.onSet_btn();
  },

  onSet_btn: function () {
    var me = this;

    me.getView().down('#BtnNew').setDisabled(true);
    me.getView().down('#BtnDelete').setDisabled(true);
    me.getView().down('#btn_AddItems').setDisabled(true);

    me.getView().down('#btn_Reg_Delivery').setDisabled(true);
  },

  onKeyPress: function (textfield, event, options) {
    switch (textfield.itemId) {
      case 'txtSearchCustomerCode':
        if (event.getKey() == event.ENTER) {
          this.onView();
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

  onView: function () {
    var me = this;

    var gridCustInfor = me.getView().down('#gridCustInfor');
    var storeCustInfor = me.getViewModel().getStore('storeCustInfor');

    var nCustomerCode = me.getView().down('#txtSearchCustomerCode').getValue();
    var nRegFlag = me.getView().down('#combo_01').getValue();

    gridCustInfor.setStore(storeCustInfor);

    storeCustInfor.load({
      params: {
        CUSTOMER_CODE: nCustomerCode,
        CUSTOMER_NAME: '',
        BUSINESS_NO: '',
        REG_FLAG: nRegFlag,
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.getView().down('#BtnNew').setDisabled(true);
            me.getView().down('#BtnDelete').setDisabled(true);
            me.getView().down('#btn_AddItems').setDisabled(true);

            me.getView().down('#btn_Reg_Delivery').setDisabled(true);
            return;
          }

          gridCustInfor.getView().refresh();
          gridCustInfor.view.bufferedRenderer.scrollTo(me.rSelect01, false);
          gridCustInfor.getView().focusRow(me.rSelect01);
          gridCustInfor.getSelectionModel().select(me.rSelect01);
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
        CUSTOMER_CODE: rec.get('CUSTOMER_CODE'),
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
        CUSTOMER_CODE: me.rRecord.get('CUSTOMER_CODE'),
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
            .setValue(me.rRecord.get('CUSTOMER_CODE'));
        }
      },
    });
  },

  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;

    switch (rowmodel.view.grid.itemId) {
      case 'gridCustInfor': {
        me.rSelect01 = index;
        me.rRecord = record;
        me.onView_Unit_Sales(record); // 구매단가 탭 리스트
        me.onView_UnitS_Rcrd(record); // 구매단가 이력 탭 리스트
        me.getView().down('#BtnNew').setDisabled(false);
        me.getView().down('#BtnDelete').setDisabled(false);
        me.getView().down('#btn_AddItems').setDisabled(false);
        me.getView().down('#btn_Reg_Delivery').setDisabled(false);
        break;
      }
      case 'grid_Unit_Sales': {
        me.newSelect = false;
        me.rSelect02 = index;
        me.onSet_DeliverySelectItem(record);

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
        CUSTOMER_CODE: rec.get('CUSTOMER_CODE'),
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
      case 'btn_AddItems': {
        me.onBtn_AddItems(btn); // 품목추가
        break;
      }
      case 'btn_Reg_Delivery': {
        me.onReg_Check_Del(btn); // 납품처설정 저장
        break;
      }
    }
  },

  onBtn_AddItems: function (btn) {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmCO304_Window');
      win.getController().pCtrl = me;
      win.getController().pLocation = btn.up('grid');
      win.getController().pParam1 = 'A';
      win.getController().pParam2 = '';
    }
    win.show();
    win.getController().onView();
  },

  onBtn_New: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_Unit_Sales');
    var store = grid.getStore();

    var record = {
      CUSTOMER_CODE: me.rRecord.get('CUSTOMER_CODE'),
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
      IRU: 'IU',
    };

    store.add(record);
    onCellEditFocus2(store.getCount() - 1, 'MATERIAL_NAME', grid);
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
        record.set('OPMAN_CODE', gUserId);
        record.set('IRU', 'D');
        store.remove(record);
      }
    });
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

      if (!record.get('MATERIAL_CODE')) {
        onCellEditFocus2(i, 'MATERIAL_CODE', grid);
        return;
      }

      if (record.get('MATERIAL_NAME').trim() == '') {
        onCellEditFocus2(i, 'MATERIAL_NAME', grid);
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
        record.set('OPMAN_CODE', gUserId);
        record.set('IRU', 'IU');
      }
    }

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
      },
      callback: function () {
        store.reload();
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
    // 품목명 윈도우 팝업창 오픈
    var me = this;

    switch (field.dataIndex) {
      case 'MATERIAL_NAME': {
        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.common.window.FrmCO304_Window');
          win.getController().pCtrl = me;
          win.getController().pLocation = field; // field(=textfield전체)를 위치를 win창에 보내기
          win.getController().pSingleFlag = '1';
          win.getController().pParam1 = '';
          win.getController().pParam2 = '';
          win.getController().pParam3 = '';
          win
            .down('#grid_Material')
            .columnManager.getHeaderByDataIndex('SELECT')
            .setHidden(true);
          win.down('#panel_BtnAll').setHidden(true);
          win.down('#grid_SelectMaterial').setHidden(true);
          win.getController().onView();
        }
        win.show();
        break;
      }
    }
  },

  onSet_Material_Single: function (location, record) {
    var me = this;
    var grid = location.up('grid');
    var sm = grid.getSelectionModel().getSelection()[0];

    sm.set('MATERIAL_CODE', record.get('MATERIAL_CODE'));
    sm.set('MATERIAL_NAME', record.get('MATERIAL_NAME'));
    sm.set('MATERIAL_SPEC', record.get('MATERIAL_SPEC'));
    sm.set('UPRICE_UNIT', record.get('UNIT'));
  },

  onSet_Material: function (grid, pStore) {
    var me = this;

    var store = grid.getStore();
    pStore.each(function (record, index) {
      var record = {
        CUSTOMER_CODE: me.rRecord.get('CUSTOMER_CODE'),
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
        IRU: 'IU',
      };
      store.add(record);
    });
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

  onKeyDown: function (field, event, options) {
    // 돋보기 (글 입력 후 엔터 기능)
    var me = this;
    switch (field.dataIndex) {
      case 'MATERIAL_NAME': {
        if (event.getKey() == event.ENTER && field.getValue().length > 0) {
          var win;
          if (!win) {
            win = Ext.create('iPlusERP.view.common.window.FrmCO304_Window');
            win.getController().pCtrl = me;
            win.getController().pLocation = field;
            win.getController().pSingleFlag = '1';
            win.getController().pParam1 = '';
            win.getController().pParam2 = '';
            win.getController().pParam3 = '';
            win
              .down('#grid_Material')
              .columnManager.getHeaderByDataIndex('SELECT')
              .setHidden(true);
            win.down('#panel_BtnAll').setHidden(true);
            win.down('#grid_SelectMaterial').setHidden(true);
            //						win.getController().onView();
          }
          win.show();
          win.down('#tf_Search').setValue(field.getValue());
          win.getController().onView();
          break;
        }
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

    excelArray.push(me.getView().down('#gridCustInfor')); // 거래처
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

    var form = me.getView().down('#form_Unit_Sales');
    if (form.isDirty()) {
      isThere = true;
    }

    if (isThere) {
      Ext.MessageBox.show({
        title: '알림',
        msg: '변경된 내영이 있습니다. <br>저장하시겠습니까?',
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
