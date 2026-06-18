Ext.define("iPlusERP.controller.MA.WMA100.WMA126_CT", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA126_CT",
  init: function () {
    this.control({
      WMA126_VW: {},
      "WMA126_VW grid": {
        // selectionchange : this.onCheckCopyPaste
      },
      //				'WMA126_VW radiogroup' : {
      //					change: this.onView
      //				},
      "WMA126_VW fieldset textfield": {
        specialkey: this.onKeyPress,
      },
      "WMA126_VW button": {
        click: this.onButtonClick,
      },
      "WMA126_VW checkbox": {
        change: this.onView,
      },
    });

    this.onSetCombo01(); // 품목계정
    this.onSetCombo03(); // 구분
    this.onSetCombo05(); // 사용구분

    /////////////////////////////////////////////////////
    ////		this.onSetCombo19(); // 재질
    ////		this.onSetCombo20(); // 동박

    //		this.onCboStore_Plant(); // 사업장
    //		onSetCommonCombo(this, 'storeCombo_05', '125'); // 사용구분
    //		onSetCommonCombo(this, 'cboStore_Plant', '132'); // 사업장

    this.onSet_FieldValue();
  },

  onchange_CheckBox: function () {
    var me = this;
  },
  onSet_FieldValue: function () {
    var me = this;
    me.getView().down("#combo_01").setValue("1120802");
    me.getView().down("#combo_05").setValue("0");
    me.getView().down("#cbf_PLANT").setValue(gPlantCode);
  },

  onSetCombo01: function () {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_01");
    store.load({
      params: {
        TAC_CODE: "A0402",
        DR_CR_FLAG: "0",
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSetCombo03: function () {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_03");
    store.load({
      params: {
        ITEM_KIND1: "001",
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSetCombo05: function () {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_05");
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem("sysId"),
        LANG_CD: window.localStorage.getItem("lang"),
        CODE_ID1: "125",
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  //	onSetCombo04: function(ITEM_KIND1, ITEM_KIND2) {
  //		var me = this;
  //
  //		var store = this.getViewModel().getStore('storeCombo_04');
  //		store.load({
  //			params: {
  //				ITEM_KIND1: ITEM_KIND1,
  //				ITEM_KIND2: ITEM_KIND2
  //			},
  //			callback: function(records, op, success) {
  //				if (success) {
  //
  //				}
  //			}
  //		});
  //	},

  //	onSetCombo19: function() {
  //		var me = this;
  //
  //		var store = this.getViewModel().getStore('storeCombo_19');
  //		store.load({
  //			params: {
  //				CODE_ID1: 'C016' // 재질
  //			},
  //			callback: function(records, op, success) {
  //				if (success) {
  //
  //				}
  //			}
  //		});
  //	},

  //	onSetCombo20: function() {
  //		var me = this;
  //
  //		var store = this.getViewModel().getStore('storeCombo_20');
  //		store.load({
  //			params: {
  //				CODE_ID1: 'C005' // 동박
  //			},
  //			callback: function(records, op, success) {
  //				if (success) {
  //
  //				}
  //			}
  //		});
  //	},
  onKeyPress: function (textfield, event, options) {
    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  onSetPanel: function () {
    // 품목계정 패널
    var me = this;

    var items = [];

    var store = this.getViewModel().getStore("panelStore_MaterialFlag");

    store.load({
      params: {
        TAC_CODE: "A0402", // 공통으로 품목계정 가져옴 (자재)
        DR_CR_FLAG: "0",
      },
      callback: function (records, op, success) {
        if (success) {
          store.each(function (record, index) {
            // 돌면서 배열 만듬
            items.push({
              boxLabel: record.get("CODE_NAME").trim(), // text 값
              name: "chk_01", // 체크된 값 가져올때 reference.name
              margin: "0 0 -9 0",
              inputValue: record.get("CODE_ID").trim(), //value 값
            });
          });

          me.getView().down("#plMaterialFlag").add({
            xtype: "checkboxgroup",
            reference: "cbg_01", // 체크된 값 가져올때 reference.name
            columns: 1,
            padding: "0 0 0 10",
            vertical: true,
            items: items,
          });
          //me.onView();
        }
      },
    });
  },
  onButtonClick: function (button) {
    var me = this;

    switch (button.itemId) {
      case "": {
        //행추가
      }
      case "": {
        // 행삭제
        this.viewDelete();
        break;
      }
      case "btn_Move_WMA103_VW": {
        // 구매요청등록
        me.onBtn_Move_WMA103_VW(button);
        break;
      }
      case "btn_OptionApply": {
        me.onView_OptionField(button); // 선택사항 적용
        break;
      }
      case "btn_OptionReset": {
        me.onReset_OptionField(button); // 선택사항 초기화
        break;
      }
    }
  },
  onReset_OptionField: function (btn) {
    var me = this;

    btn.up("button").setText("선택사항");

    me.getView().down("#combo_01").setValue("1120802");
    me.getView().down("#combo_05").setValue("0");
    me.getView().down("#cbf_PLANT").setValue(gPlantCode);
  },
  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down("#combo_01").getValue(),
      opt5 = me.getView().down("#combo_05").getValue(),
      opt6 = me.getView().down("#cbf_PLANT").getValue();

    if (opt1 || opt5 || opt6) {
      btn.up("button").setText("선택사항 설정됨");
    } else {
      btn.up("button").setText("선택사항");
    }

    var menu = btn.up("toolbar").ownerCt;
    menu.hide();

    me.onView();
  },
  // 구매요청등록(WMA103_VW) 이동하기
  onBtn_Move_WMA103_VW: function (button) {
    var me = this;
    var isThere = false;
    var store = me.getView().down("#grid_01").getStore();
    var arrayRecords = [];
    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);
      var cRec = rec.copy(null); //rec,cRec 동기화
      if (rec.get("CHECK_FLAG")) {
        isThere = true;
        cRec.set("CHECK_FLAG", false);
        cRec.set("DELIVERY_DATE", getServerDateSync());
        cRec.set("USE_CODE", "003");
        cRec.set("USE_NAME", "C/S");
        if (cRec.get("NEED_QTY") >= 0) {
          cRec.set("REQ_QTY", "0");
        } else if (cRec.get("NEED_QTY") < 0) {
          cRec.set("REQ_QTY", Math.abs(cRec.get("NEED_QTY")));
        }
        cRec.set("DELETE_FLAG", "0");
        cRec.set("REFERENCE", "");
        cRec.set("ESTIMATE_COMPANY", "");
        cRec.set("PLANT_CODE", gPlantCode);
        cRec.set("EMERGENCY_FLAG", false);
        cRec.set("PURCHASE_SEQNO", 0);
        cRec.set("SAVE_TIME_STOCK_QTY", 0);
        arrayRecords.push(cRec);
      }
    }
    if (!isThere) {
      Ext.Msg.alert("알림", "품목을 선택하세요.");
      return;
    }
    var tabPanel = Ext.getCmp("ContentPanel");
    var tree = Ext.ComponentQuery.query("Tree")[0];
    var store = tree.getStore();
    var childNode = store.findRecord("viewType", "WMA103_VW");
    if (!childNode) {
      var xtype = onCreateTap("WMA103_VW", "구매요청 등록");
      tabPanel.getActiveTab().getController().onSet_Store(arrayRecords);

      return;
    }
    var parentNode = store.findRecord("id", childNode.get("MOCODE"));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP.getApplication().getController("Root").onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().onSet_Store(arrayRecords);
    });
  },
  onView: function () {
    var me = this;

    var MATERIAL_NAME = me.getView().down("#tf_Search").getValue();
    var store = me.getViewModel().getStore("store_01");
    var val = getServerDateSync();
    var nowDate = Ext.util.Format.date(val, "Ymd");
    var grid = me.getView().down("#grid_01");
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        NOW_DATE: nowDate,
        MATERIAL_FLAG: me.getView().down("#combo_01").getValue().toString(),
        MATERIAL_CODE: "",
        MATERIAL_NAME: MATERIAL_NAME,
        MATERIAL_SPEC: "",
        ITEM_GBN: "B",
        ITEM_KIND1: "",
        ITEM_KIND2: "",
        QUILITY_C001: "",
        DB_TYPE_C005: "",
        DELETE_FLAG: me.getView().down("#combo_05").getValue() ? me.getView().down("#combo_05").getValue() : "",
        SAFE_INVOICE_FLAG: me.getView().down("#ckb_SafeInvoiceFlag").getValue() ? "1" : "0",
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          store.sorters.clear();

          var record = store.findRecord("MATERIAL_CODE", me.rSelectMaterial);
          if (record) {
            me.rSelect = store.indexOf(record);
          } else {
            me.rSelect = 0;
          }

          grid.getView().refresh();
          grid.lockedGrid.bufferedRenderer.scrollTo(me.rSelect, false);
          // grid.getView().focusRow(me.rSelect);
          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },
  onReg: function () {
    var me = this;

    var isThare = false;

    var grid = this.getView().down("#grid_01");
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    if (modifiedRecords.length == 0) {
      showToast("알림", "수정내역이 없습니다.");
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.dirty) {
        record.set("IUD", "IU");
      }
    }

    store.sync({
      success: function () { },
      callback: function () {
        showToast("알림", "저장되었습니다.");
        store.reload();
      },
    });
  },

  onOpenWindow: function () {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create("iPlusERP.view.common.window.WMA126_Window");
    }
    win.show();
  },

  onView_PlanStock: function (grid, rowIndex, colIndex) {
    var me = this;
    var win;
    var rec = grid.getStore().getAt(rowIndex);

    console.log(rec);

    if (!win) {
      win = Ext.create("iPlusERP.view.MA.common.InfoPlanStock");
      win.getController().pCtrl = me;
      win.getController().pRecord = rec;
    }
    win.show();
  },
});
