/***************************************************************************
 * 프로그램명 : 품질관리>출하검사>출하검사현황
 * 파  일  명 : WQC322_CT.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2024.12.17
 * 수정이력
 *    1.
 *       - 수정자   :
 *       - 수정내역 :
 * 설      명 : 출하검사현황 조회하는 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.QC.WQC320.WQC322_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WQC322_CT',

  rSelect: 0,
  rRecord: false,

  init: function () {
    this.control({
      'WQC322_VW #grid_01': {
        select: this.onSelect,
      },
      'WQC322_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WQC322_VW button': {
        click: this.onBtn_Click,
      },
    });

    this.onInit();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onInit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onInit: function () {
    var me = this;

    me.onSet_ErrorExe();
    // me.getView().down('#cboPlant').setValue('001');
    // me.getView().down('#cboPlant').setValue(['001', '002', '003']);
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_ErrorExe()
   * 내용설명 : 부합처리 세팅
   *-------------------------------------------------------------------------*/
  onSet_ErrorExe: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_ErrorExe');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        CODE_ID1: '432',
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;
    me.onView_grid02();
  },

  // 조회버튼 클릭
  onView: function () {
    var me = this,
      grid = me.getView().down('#grid_01'),
      store = me.getViewModel().getStore('gridStore_01'),
      store2 = me.getViewModel().getStore('gridStore_02'),
      INSPECT_DATE_FROM = Ext.util.Format.date(
        me.getView().down('#df_Search01_FromDate').getValue(),
        'Ymd'
      ),
      INSPECT_DATE_TO = Ext.util.Format.date(
        me.getView().down('#df_Search01_ToDate').getValue(),
        'Ymd'
      ),
      PACKING_DATE_FROM = Ext.util.Format.date(
        me.getView().down('#df_Search02_FromDate').getValue(),
        'Ymd'
      ),
      PACKING_DATE_TO = Ext.util.Format.date(
        me.getView().down('#df_Search02_ToDate').getValue(),
        'Ymd'
      ),
      search_item_name = me.getView().down('#SearchItemName').getValue(),
      search_MaterialSpec = me.getView().down('#searchMaterialSpec').getValue(),
      orderNo = me.getView().down('#searchOrderNo').getValue(),
      shipOrderNo = me.getView().down('#searchShipOrderNo').getValue(),
      packingNo = me.getView().down('#searchPackingNo').getValue(),
      PlANT_CODE = me.getView().down('#cboPlant').getValue().toString(),
      error_Exe = me.getView().down('#cboError_Exe').getValue(),
      search_cust_code = me.getView().down('#searchCustomerCode').getValue(),
      search_item_code = me.getView().down('#SearchMaterialCode').getValue();

    store.removeAll();
    store2.removeAll();

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        INSPECT_DATE_FROM: INSPECT_DATE_FROM,
        INSPECT_DATE_TO: INSPECT_DATE_TO,
        PACKING_DATE_FROM: PACKING_DATE_FROM,
        PACKING_DATE_TO: PACKING_DATE_TO,
        SEARCH_ITEM_NAME: search_item_name,
        SEARCH_MATERIALSPEC: search_MaterialSpec,
        ORDER_NO: orderNo,
        SHIPORDERNO: shipOrderNo,
        PAKCINGNO: packingNo,
        PLANT_CODE: PlANT_CODE,
        ERROR_EXE: error_Exe,
        SEARCH_CUST_CODE: search_cust_code,
        SEARCH_ITEM_CODE: search_item_code,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length > 0) {
            // grid.getSelectionModel().select(me.rSelect);
          }
        }
      },
    });
  },

  onView_grid02: function () {
    var me = this,
      grid = me.getView().down('#grid_02'),
      store = me.getViewModel().getStore('gridStore_02'),
      sm = me.getView().down('#grid_01').getSelectionModel().getSelection()[0];

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        INSPECT_NO: sm.get('INSPECT_NO'),
        INSPECT_SEQNO: sm.get('INSPECT_SEQNO'),
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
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

    if (item && item.xtype == 'textfield') {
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

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply':
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn);
        break;
      }
      case 'btn_Search': {
        me.onView_SearchField(btn);
        break;
      }
      case 'btn_SearchReset': {
        me.onReset_SearchField(btn);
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
    }
  },

  onKeyPress: function (textfield, event, options) {
    var me = this,
      btn = me.getView().down('#btn_Search');

    if (event.getKey() == event.ENTER) {
      this.onView_SearchField(btn);
    }
  },

  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue('');
  },

  onBtn_Menu_Click: function (menu) {
    var me = this,
      btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '검사일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '패킹일', menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = new Date(),
      fromDate = new Date(),
      toDate = new Date(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      if (btn.itemId == 'btn_SearchDate02') {
        fromDate = null;
        toDate = null;
      }
    } else {
      if (gubun == '01') {
        fromDate.setDate(fromDate.getDate() - 1);
      } else if (gubun == '02') {
        fromDate.setDate(fromDate.getDate() - 7);
      } else if (gubun == '03') {
        fromDate.setMonth(fromDate.getMonth() - 1);
      } else if (gubun == '04') {
        fromDate.setFullYear(fromDate.getFullYear() - 1);
      } else if (gubun == '05') {
        fromDate = me
          .getView()
          .down('#' + btn.dfLink + '_FromDate')
          .getValue();
        toDate = me
          .getView()
          .down('#' + btn.dfLink + '_ToDate')
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);

      fromDate = me
        .getView()
        .down('#' + btn.dfLink + '_FromDate')
        .getValue();
      toDate = me
        .getView()
        .down('#' + btn.dfLink + '_ToDate')
        .getValue();

      settingText =
        defaultText +
        ' ' +
        Ext.util.Format.date(fromDate, 'Y/m/d') +
        '~' +
        Ext.util.Format.date(toDate, 'Y/m/d');
    }

    btn.setText(settingText);

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this,
      search1 = me.getView().down('#SearchItemName').getValue(),
      search2 = me.getView().down('#searchMaterialSpec').getValue(),
      search3 = me.getView().down('#searchShipOrderNo').getValue(),
      search4 = me.getView().down('#searchOrderNo').getValue(),
      search5 = me.getView().down('#searchPackingNo').getValue(),
      menu = btn.up('toolbar').ownerCt;

    if (search1 || search2 || search3 || search4 || search5) {
      btn.up('button').setText('검색어 설정됨');
    } else {
      btn.up('button').setText('검색어');
    }

    menu.hide();
    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    btn.up('button').setText('검색어');

    me.getView().down('#SearchItemName').setValue('');
    me.getView().down('#searchMaterialSpec').setValue('');
    me.getView().down('#searchShipOrderNo').setValue('');
    me.getView().down('#searchOrderNo').setValue('');
    me.getView().down('#searchPackingNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this,
      opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#cboError_Exe').getValue(),
      opt3 = me.getView().down('#searchCustomer').getValue(),
      opt4 = me.getView().down('#searchCustomerCode').getValue(),
      opt5 = me.getView().down('#SearchMaterialCode').getValue(),
      menu = btn.up('toolbar').ownerCt;

    if (opt1 || opt2 || opt3 || opt4 || opt5) {
      btn.up('button').setText('선택사항 설정됨');
    } else {
      btn.up('button').setText('선택사항');
    }

    menu.hide();
    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    btn.up('button').setText('선택사항');

    //me.getView().down('#cboPlant').setValue(gPlantCode);
    me.getView().down('#cboError_Exe').setValue(null);
    me.getView().down('#searchCustomer').setValue(null);
    me.getView().down('#searchCustomerCode').setValue(null);
    me.getView().down('#SearchMaterialCode').setValue(null);
  },

  onSearchCustomer: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddCustomer');
    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().onSetSearchName(field.getValue());
    win.setTitle('거래처 선택');
    win.getController().onView();
    win.show();
  },

  onSetSingleCustomer: function (field, record) {
    var me = this;

    me.getView().down('#searchCustomer').setValue(record.get('CUSTOMER_NAME'));
    me.getView()
      .down('#searchCustomerCode')
      .setValue(record.get('CUSTOMER_CODE'));
  },

  onKeyUpMaterial: function (field, event) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onSearchMaterial(field);
    }
  },

  onSearchMaterial: function (field) {
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddMaterial');

    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().pSingleFlag = true; // 단일여부
    win.getController().pOverapFlag = false; // 중복여부
    win.getController().pParam3 = field.getValue();
    win.setTitle('품목코드 선택');
    win.getController().onView();

    win.show();
  },

  // tab => PackingList 조회 => 품목코드
  onSetSingleMaterial: function (field, record) {
    var me = this;
    me.getView()
      .down('#SearchMaterialCode')
      .setValue(record.get('MATERIAL_CODE').trim());
  },
});
