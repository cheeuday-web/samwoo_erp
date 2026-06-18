/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>품목별 후가공절차등록 현황
 * 파  일  명 : WMA172Controller.js
 * 작  성  자 : 박우재
 * 작  성  일 : 2023.11.01
 * 수정이력 
 *    1. 2023.11.01
 *       - 수정자   : 
 *       - 수정내역 :  

 * 설      명 : 품목별 후가공절차등록 현황 controller
 ***************************************************************************/
Ext.define("iPlusERP.controller.MA.WMA100.WMA172Controller", {
  extend: "Ext.app.ViewController",

  alias: "controller.WMA172",

  rSelect: 0,

  init: function () {
    this.control({
      "WMA172 menu": {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      "WMA172 textfield": {
        keypress: this.onKeyPress,
      },
      "WMA172 button": {
        click: this.onClick_Btn,
      },
      "WMA172 #grid_01": {
        select: "onSelect",
        cellclick: "onCellClick_MATERIAL_CODE",
      },
      "WMA172 combo": {
        select: this.onComboSelect,
      },
    });

    this.onInit();
  },
  onInit: function () {
    var me = this;
    me.onSetCombo01();
    // me.onSetCombo02();
    me.onSet_cboStore_Plant();
  },
  onComboSelect: function (field) {
    var me = this;

    switch (field.itemId) {
      case "cbo_Account": {
        me.getView().down("#combo_01").setValue(null);
        me.getView().down("#combo_02").setValue(null);
        me.getView().down("#combo_03").setValue(null);

        me.getView().down("#combo_01").getStore().removeAll();
        me.getView().down("#combo_02").getStore().removeAll();
        me.getView().down("#combo_03").getStore().removeAll();

        me.onSetCombo02();
        break;
      }
      case "combo_01": {
        // 대분류
        me.getView().down("#combo_02").setValue(null);
        me.getView().down("#combo_03").setValue(null);

        me.getView().down("#combo_02").getStore().removeAll();
        me.getView().down("#combo_03").getStore().removeAll();

        me.onSetCombo03(field.getValue());
        break;
      }
      case "combo_02": {
        // 대분류
        me.getView().down("#combo_03").setValue(null);
        me.onSetCombo04(me.getView().down("#combo_01").getValue(), field.getValue());
        break;
      }
    }
  },
  onSetCombo01: function () {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_01");

    store.load({
      params: {
        TAC_CODE: "A0403",
        DR_CR_FLAG: "0",
      },
      callback: function (records, op, success) {
        if (success) {
          records = records.filter(function (record) {
            return record.get("CODE_ID") !== "1120202" && record.get("CODE_ID") !== "1120402";
          });
          store.loadRecords(records);
        }
      },
    });
  },
  onSetCombo02: function () {
    var me = this;

    let itemGbn = "A";
    let itemId = me.getView().down("#cbo_Account").getValue();
    if (itemId == "1120202" || itemId == "1120402") {
      itemGbn = "A";
    } else if (itemId == "1120802" || itemId == "1120902" || itemId == "1121004") {
      itemGbn = "B";
    }
    if (itemId == "1120502") {
      itemGbn = "C";
    }

    var store = this.getViewModel().getStore("storeCombo_02");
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

    var store = this.getViewModel().getStore("storeCombo_03");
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

    var store = this.getViewModel().getStore("storeCombo_04");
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
  onSet_cboStore_Plant: function () {
    var me = this;
    var store = this.getViewModel().getStore("storeCombo_Factory");
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem("sysId"),
        LANG_CD: window.localStorage.getItem("lang"),
        CODE_ID1: "132",
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down("#cboPlant").setStore(store);
          // me.getView().down("#cboPlant").setValue(store.getAt(0));
          me.getView().down("#cboPlant").setValue(["001", "002", "003"]);
        }
      },
    });
  },

  onView: function () {
    var me = this,
      grid = me.getView().down("#grid_01"),
      store = me.getViewModel().getStore("gridStore_01"),
      FACTORT_CODE = gFactoryCode,
      ACCOUNT = me.getView().down("#cbo_Account").getValue(),
      ITEM_KIND1 = me.getView().down("#combo_01").getValue(),
      ITEM_KIND2 = me.getView().down("#combo_02").getValue(),
      ITEM_KIND3 = me.getView().down("#combo_03").getValue(),
      MATERIAL_CODE = me.getView().down("#txtMaterialCode").getValue(),
      MATERIAL_NAME = me.getView().down("#txtMaterialName").getValue(),
      MATERIAL_SPEC = me.getView().down("#txtMaterialSpec").getValue(),
      MANU_FACTORY = me.getView().down("#txtManuFactory").getValue(),
      PART_NO = me.getView().down("#txtPartNo").getValue(),
      SEARCH_ITEM_NMAE = me.getView().down("#tf_Search").getValue(),
      PLANT_CODE = me.getView().down("#cboPlant").getValue().toString();

    store.load({
      params: {
        FACTORY_CODE: FACTORT_CODE,
        ACCOUNT: ACCOUNT,
        ITEM_KIND1: ITEM_KIND1,
        ITEM_KIND2: ITEM_KIND2,
        ITEM_KIND3: ITEM_KIND3,
        MATERIAL_CODE: MATERIAL_CODE,
        MATERIAL_NAME: MATERIAL_NAME,
        MATERIAL_SPEC: MATERIAL_SPEC,
        MANU_FACTORY: MANU_FACTORY,
        PART_NO: PART_NO,
        SEARCH_ITEM_NMAE: SEARCH_ITEM_NMAE,
        PLANT_CODE: PLANT_CODE,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length > 0) {
            grid.getSelectionModel().select(0);
          }
        }
      },
    });
  },

  onCellClick_MATERIAL_CODE: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

    if (dataIndex == "MATERIAL_CODE") {
      me.rSelectRecord = record;
      me.onView_02();
    }
  },

  onView_02: function (rec) {
    var me = this;

    var grid = me.getView().down("#grid_02");
    var store = me.getViewModel().getStore("gridStore_02");

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        MATERIAL_CODE: me.rSelectRecord ? me.rSelectRecord.get("MATERIAL_CODE") : "",
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSelect: function (rowModel, record, index, eOpts) {
    //검사항목명 선택시 나오는 대분류 중분류
    var me = this;

    me.rSelect = index;
    me.rSelectRecord = record;

    me.onView_02(record);
  },

  onMenu_Show: function (menu, item) {
    var me = this,
      btn = menu.up("button");

    if (!btn || !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this,
      btn = menu.up("button");

    if (!btn || !btn.ytype) {
      return;
    }

    if (item && item.xtype == "textfield") {
      me.rClickField = item;
    }
  },

  onMenu_MouseOver: function (menu, item) {
    var me = this,
      btn = menu.up("button");

    if (!btn || !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },

  onClick_Btn: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btn_Search": {
        // 검색
        me.onView_SearchField(btn);
        break;
      }
      case "btn_SearchReset": {
        // 초기화
        me.onReset_SearchField(btn);
        break;
      }
      case "btn_OptionApply": {
        me.onView_OptionField(btn); // 선택사항 적용
        break;
      }
      case "btn_OptionReset": {
        me.onReset_OptionField(btn); // 선택사항 초기화
        break;
      }
      case "btn_Move_WMA171": {
        me.onBtn_Move_WMA171(btn); // 품목별 후가공절차등록으로 이동
        break;
      }
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_Move_WMA104()
   * 내용설명 : 구매요청 확정으로 이동
   *-------------------------------------------------------------------------*/
  onBtn_Move_WMA171: function (btn) {
    var me = this;

    //		if (!me.rRecord) {
    //			Ext.Msg.alert('알림', '구매요청내역을 선택하세요.');
    //			return;
    //		}

    var tabPanel = Ext.getCmp("ContentPanel");

    var tree = Ext.ComponentQuery.query("Tree")[0];
    var store = tree.getStore();

    var childNode = store.findRecord("viewType", "WMA104_VW");
    if (!childNode) {
      var xtype = onCreateTap("WMA171", "품목별 후가공절차등록");
      tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      tabPanel.getActiveTab().getController().onView2(me.rRecord.get("MATERIAL_CODE"));
      return;
    }

    var parentNode = store.findRecord("id", childNode.get("MOCODE"));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP.getApplication().getController("Root").onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      tabPanel.getActiveTab().getController().onView2(me.rRecord.get("MATERIAL_CODE"));
    });
  },

  onKeyPress: function (field, event, options) {
    var me = this,
      btn = me.getView().down("#btn_Search");

    if (event.getKey() == event.ENTER) {
      var btn = me.getView().down("#btn_Search");
      this.onView_SearchField(btn);
    }
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down("#txtMaterialCode").getValue(),
      search2 = me.getView().down("#txtMaterialName").getValue(),
      search3 = me.getView().down("#txtMaterialSpec").getValue(),
      search4 = me.getView().down("#txtManuFactory").getValue(),
      search5 = me.getView().down("#txtPartNo").getValue();
    if (search1 || search2 || search3 || search4 || search5) {
      btn.up("button").setText("검색어 설정됨");
    } else {
      btn.up("button").setText("검색어");
    }

    var menu = btn.up("toolbar").ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    btn.up("button").setText("검색어");

    me.getView().down("#txtMaterialCode").setValue("");
    me.getView().down("#txtMaterialName").setValue("");
    me.getView().down("#txtMaterialSpec").setValue("");
    me.getView().down("#txtManuFactory").setValue("");
    me.getView().down("#txtPartNo").setValue("");
    me.getView().down("#cboPlant").setValue("");
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down("#cbo_Account").getValue();
    var opt2 = me.getView().down("#combo_01").getValue();
    var opt3 = me.getView().down("#combo_02").getValue();
    var opt4 = me.getView().down("#combo_03").getValue();
    var opt5 = me.getView().down("#cboPlant").getValue();

    if (opt1 || opt2 || opt3 || opt4 | opt5) {
      btn.up("button").setText("선택사항 설정됨");
    } else {
      btn.up("button").setText("선택사항");
    }

    var menu = btn.up("toolbar").ownerCt;
    menu.hide();

    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    btn.up("button").setText("선택사항");

    me.getView().down("#cbo_Account").setValue(gFactoryCode);
    me.getView().down("#combo_01").setValue(gFactoryCode);
    me.getView().down("#combo_02").setValue(gFactoryCode);
    me.getView().down("#combo_03").setValue(gFactoryCode);
  },

  onClearTrigger: function (field) {
    var me = this;

    field.setValue("");
  },
});
