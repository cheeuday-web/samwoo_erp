/***************************************************************************
 * 프로그램명 : 구매자재>재고관리>BOM별 가용재고현황
 * 파  일  명 : WMA625_ST.js
 * 작  성  자 : 김정홍 
 * 작  성  일 : 2025.01.07
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 
 *       

 * 설      명 : BOM별 가용재고현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.MA.WMA600.WMA625_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WMA625_CT',
  rSelect: 0,
  rRecord: false,

  init: function () {
    this.control({
      'WMA625 #grid_Material': {
        select: this.onSelect,
      },
      'WMA625 button': {
        click: 'onBtnClick',
      },
      'WMA625 textfield': {
        keyup: this.onKeyPress,
      },
      'WMA625 combo': {
        select: this.onComboSelect,
      },
      'WMA625 checkcolumn': {
        beforecheckchange: this.onbeforecheckchange,
      },
    });

    this.onInit();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onInit(obj)
   * 내용설명 : 초기값 설정
   *-------------------------------------------------------------------------*/
  onInit: function () {
    var me = this;
    me.onSetCombo01();
    me.onSetCombo02();
    // me.getView().down('#cboPlant').setValue(['001', '002', '003']);
  },

  onKeyPress: function (textfield, event, options) {
    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },
  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;
    me.rRecord = record;
    me.rSelect = index;
    me.onView_02();
  },
  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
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
    }
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#tf_MaterialCode').getValue(),
      search2 = me.getView().down('#tf_MaterialName').getValue(),
      search3 = me.getView().down('#tf_MaterialSpec').getValue();
    if (search1 || search2 || search3) {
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

    me.getView().down('#tf_MaterialCode').setValue('');
    me.getView().down('#tf_MaterialName').setValue('');
    me.getView().down('#tf_MaterialSpec').setValue('');
  },
  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#cboMatCataGbn').getValue(),
      opt3 = me.getView().down('#ITEM_KIND1').getValue(),
      opt4 = me.getView().down('#ITEM_KIND2').getValue(),
      opt5 = me.getView().down('#ITEM_KIND3').getValue();
    if (opt1 || opt2 || opt3 || opt4 || opt5) {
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

    me.getView().down('#cboPlant').setValue(['001', '002', '003']);
    me.getView().down('#cboMatCataGbn').setValue(null);
    me.getView().down('#ITEM_KIND1').setValue(null);
    me.getView().down('#ITEM_KIND2').setValue(null);
    me.getView().down('#ITEM_KIND3').setValue(null);
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onbeforecheckchange()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onbeforecheckchange: function (
    checkcolumn,
    rowIndex,
    checked,
    record,
    e,
    eOpts
  ) {
    var me = this;

    var grid = checkcolumn.view;

    grid.getSelectionModel().select(rowIndex);

    if (
      checkcolumn.dataIndex == 'BOM_FLAG' ||
      checkcolumn.dataIndex == 'DELETE_FLAG'
    ) {
      return false;
    }
  },

  onSetCombo01: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_01');
    store.load({
      params: {
        TAC_CODE: 'A0403',
        DR_CR_FLAG: '0',
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },
  onSetCombo02: function () {
    var me = this;

    let itemGbn = 'A';
    let itemId = me.getView().down('#cboMatCataGbn').getValue();
    if (itemId == '1120202' || itemId == '1120402') {
      itemGbn = 'A';
    } else if (
      itemId == '1120802' ||
      itemId == '1120902' ||
      itemId == '1121004'
    ) {
      itemGbn = 'B';
    }
    if (itemId == '1120502') {
      itemGbn = 'C';
    }

    var store = this.getViewModel().getStore('storeCombo_02');
    store.load({
      params: {
        ITEM_GBN: itemGbn,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },
  onSetCombo03: function (ITEM_KIND1) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_03');
    store.load({
      params: {
        ITEM_KIND1: ITEM_KIND1,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },
  onSetCombo04: function (ITEM_KIND1, ITEM_KIND2) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_04');
    store.load({
      params: {
        ITEM_KIND1: ITEM_KIND1,
        ITEM_KIND2: ITEM_KIND2,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onComboSelect: function (field) {
    var me = this;

    switch (field.itemId) {
      case 'cboMatCataGbn': {
        me.getView().down('#ITEM_KIND1').setValue(null);
        me.getView().down('#ITEM_KIND2').setValue(null);
        me.getView().down('#ITEM_KIND3').setValue(null);

        me.getView().down('#ITEM_KIND1').getStore().removeAll();
        me.getView().down('#ITEM_KIND2').getStore().removeAll();
        me.getView().down('#ITEM_KIND3').getStore().removeAll();

        me.onSetCombo02();
        break;
      }
      case 'ITEM_KIND1': {
        // 대분류
        me.getView().down('#ITEM_KIND2').setValue(null);
        me.getView().down('#ITEM_KIND3').setValue(null);

        me.getView().down('#ITEM_KIND2').getStore().removeAll();
        me.getView().down('#ITEM_KIND3').getStore().removeAll();

        me.onSetCombo03(field.getValue());
        break;
      }
      case 'ITEM_KIND2': {
        // 대분류
        me.getView().down('#ITEM_KIND3').setValue(null);
        me.onSetCombo04(
          me.getView().down('#ITEM_KIND1').getValue(),
          field.getValue()
        );
        break;
      }
    }
  },
  onView: function () {
    var me = this;

    me.onView_01();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_01()
   * 내용설명 : MAIN GRID
   *-------------------------------------------------------------------------*/
  onView_01: function () {
    var me = this;

    var grid = me.getView().down('#grid_Material');
    var store = this.getViewModel().getStore('gridStore_Material');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        DATE: Ext.Date.format(getServerDateSync(), 'Ymd'),

        MATERIAL_CODE: me.getView().down('#tf_MaterialCode').getValue(),
        MATERIAL_NAME: me.getView().down('#tf_MaterialName').getValue(),
        MATERIAL_SPEC: me.getView().down('#tf_MaterialSpec').getValue(),

        PLANT_CODE: me.getView().down('#cboPlant').getValue().toString(),
        MATCATAGBN: me.getView().down('#cboMatCataGbn').getValue(),
        ITEM_KIND1: me.getView().down('#ITEM_KIND1').getValue(),
        ITEM_KIND2: me.getView().down('#ITEM_KIND2').getValue(),
        ITEM_KIND3: me.getView().down('#ITEM_KIND3').getValue(),
        SEARCH_ITEM_NAME: me.getView().down("#tf_Search").getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_02()
   * 내용설명 : DETAIL GRID
   *-------------------------------------------------------------------------*/
  onView_02: function () {
    var me = this;

    var grid = me.getView().down('#grid_02');
    var store = this.getViewModel().getStore('gridStore_02');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        MATERIAL_CODE: me.rRecord.get('ITEM_CODE'),
        DATE: Ext.Date.format(getServerDateSync(), 'Ymd'),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          var displayField = me.getView().down('#display_BOM_Count');
          if (displayField) {
            displayField.setValue(
              '총 구성품 수 : <span style="color: blue; font-weight: bold;" data-qtip="구성품의 총 개수입니다.">' +
              records.length +
              '</span> 개'
            );
          }
        }
      },
    });
  },
  onRenderer: function (value, meta, record) {
    if (Number(value) == 0 || value == null) {
      return '';
    } else {
      return Ext.util.Format.number(value, '0,000.###');
      // if (record.get('NOW_QTY')) {
      //     return Ext.util.Format.number(value, '0,000');
      // } else if (record.get('INPUT_UPRICE')) {
      //     return Ext.util.Format.number(value, '0,000.00');
      // } else if (record.get('UNIT_WEIGHT')) {
      //     return Ext.util.Format.number(value, '0,000.000');
      // } else if (record.get('STANDARD_PRICE')) {
      //     return Ext.util.Format.number(value, '0,000.000');
      // }
    }
  },
});
