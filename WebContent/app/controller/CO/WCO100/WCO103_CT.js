Ext.define("iPlusERP.controller.CO.WCO100.WCO103_CT", {
  extend: "Ext.app.ViewController",

  alias: "controller.WCO103_CT",

  init: function () {
    this.control({
      WCO103_VW: {},
      "WCO103_VW grid": {
        beforeedit: this.onBeforeEdit,
        edit: this.onEdit,
      },
      "WCO103_VW grid textfield": {
        focus: this.onFocus_Grid,
        keydown: this.onKeydown_Grid,
      },
      "WCO103_VW button": {
        click: this.onBtnClick,
      },
    });

    this.onStoreCombo_02();
  },

  onStoreCombo_02: function () {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_02");
    store.load({
      params: {
        CODE_ID1: "132",
      },
      callback: function (records, operation, success) {
        if (success) {
          me.onView();
        }
      },
    });
  },

  onNew: function (btn) {
    var me = this;

    var grid = btn.up("grid");
    var store = grid.getStore();

    var record = {
      FACTORY_CODE: gFactoryCode,
      WAREHOUSE_CODE: "",
      WAREHOUSE_NAME: "",
      TELEPHONE_NO: "",
      FACSIMILIE_NO: "",
      CHARGER_CODE: "",
      CHARGER_NAME: "",
      CHARGER_DEPT_CODE: "",
      CHARGER_DEPT_NAME: "",
      ADDRESS: "",
      ETC: "",
      TYPE_FLAG: "",
      VIEW_SEQ: 0,
      DONT_DELETE_FLAG: false,
      NOT_USE_FLAG: false,
      NOW_QTY_FLAG: false,
      SUBUL_FLAG: false,
      SAFE_INVOICE_CALL_FLAG: false,
      DEFAULT_CHK: false,
      PLANT_CODE: "",
    };

    store.add(record);

    onCellEditFocus2(store.getCount() - 1, "WAREHOUSE_NAME", grid);
  },

  onView: function () {
    var me = this;

    var store = me.getViewModel().getStore("store_01");
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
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

  onReg: function () {
    var me = this;

    var grid = me.getView().down("grid");
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert("알림", "변경된 내역이 없습니다.");
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.dirty) {
        if (!rec.get("WAREHOUSE_NAME")) {
          onCellEditFocus2(i, "WAREHOUSE_NAME", grid);
          return;
        }

        if (!rec.get("TYPE_FLAG")) {
          onCellEditFocus2(i, "TYPE_FLAG", grid);
          return;
        }

        if (rec.get("PLANT_CODE").trim() == "") {
          onCellEditFocus2(i, "PLANT_CODE", grid);
          return;
        }

        if (rec.get("CHARGER_NAME").trim() == "") {
          onCellEditFocus2(i, "CHARGER_NAME", grid);
          return;
        }
      }

      if (rec.dirty) {
        rec.set("EMPLOYEE_NO", gUserId);
        rec.set("IUD", "IU");
      }
    }

    store.sync({
      success: function () {
        showToast("알림", "저장 하였습니다.");
        me.onView();
      },
      callback: function () {},
    });
  },

  onDelete: function (btn) {
    var me = this;

    var isThare = false;

    var grid = me.getView().down("grid");
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    store.each(function (record) {
      if (record.get("DELETE")) {
        isThare = true;
      }
    });

    if (!isThare) {
      Ext.Msg.alert("알림", "삭제할 대상을 선택하세요.");
      return;
    }

    Ext.MessageBox.show({
      title: "알림",
      msg: "선택하신 창고를 삭제하시겠습니까?",
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WARNING,
      fn: function (btn) {
        if (btn == "yes") {
          store.each(function (record) {
            if (record.get("DELETE")) {
              record.set("EMPLOYEE_NO", gUserId);
              record.set("IUD", "D");
              store.remove(record);
            }
          });

          //				    store.sync({
          //				    	success: function() {
          //				    		showToast('알림', '삭제 하였습니다.');
          //				    	},
          //				    	callback: function() {
          //				    		me.onView();
          //				    	}
          //				    });
        }
      },
    });
  },

  onRenderer_01: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_01");
    if (value) {
      var record = store.findRecord("CODE_ID", value);
      if (record) {
        return record.get("CODE_NAME");
      }
    }
  },

  onRenderer_02: function (value, meta, record) {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_02");
    if (value) {
      var record = store.findRecord("CODE_ID", value);
      if (record) {
        return record.get("CODE_NAME");
      }
    }
  },

  onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
    var me = this;

    var grid = checkcolumn.view;
    var store = grid.getStore();
    var record = store.getAt(rowIndex);

    grid.getSelectionModel().select(rowIndex);

    if (checkcolumn.dataIndex == "DELETE") {
      if (record.get("DONT_DELETE_FLAG")) {
        return false;
      }
    } else if (checkcolumn.dataIndex == "SAFE_INVOICE_CALL_FLAG") {
      if (record.get("TYPE_FLAG") != "3") {
        return false;
      }
    }
  },

  onHeaderCheckChange: function (column, checked, e, eOpts) {
    var me = this;

    var grid = column.up("grid");
    var store = grid.getStore();

    store.each(function (record) {
      if (record.get("DONT_DELETE_FLAG")) {
        record.set("DELETE", false);
      }
    });
  },

  onOpenWindow: function (field) {
    var me = this;

    if (field.dataIndex == "CHARGER_NAME") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.common.window.AddUsers");
        win.getController().pCtrl = me;
        win.getController().pLocation = field.up("grid");
        win.getController().pSingleFlag = true;
        // win.getController().onSetView(me, field.up('grid'), '');
      }
      win.show();
    }
  },

  onOpenWindow_Grid: function (field) {
    var me = this;

    var grid = field.up("grid");
    var sm = grid.getSelectionModel().getSelection()[0];

    switch (field.dataIndex) {
      case "CUSTOMER_NAME": {
        var win;
        if (!win) {
          win = Ext.create("iPlusERP.view.common.window.AddCustomer");
          win.getController().pCtrl = me;
          win.getController().pLocation = grid;
          win.getController().pParam1 = "";
          win.getController().pParam2 = "";
          win.getController().onView();
        }
        win.show();
        break;
      }
    }
  },

  onFocus_Grid: function (field) {
    var me = this;

    switch (field.dataIndex) {
      case "CUSTOMER_NAME": {
        if (field.getValue().length > 0) {
          field.getTrigger("search").hide();
          field.getTrigger("clear").show();
        } else {
          field.getTrigger("search").show();
          field.getTrigger("clear").hide();
        }
        break;
      }
    }
  },

  onKeydown_Grid: function (field, event) {
    var me = this;

    var grid = field.up("grid");
    var sm = grid.getSelectionModel().getSelection()[0];

    switch (field.dataIndex) {
      case "CUSTOMER_NAME": {
        if (event.getKey() == "13" && field.getValue().length > 0) {
          var win;
          if (!win) {
            win = Ext.create("iPlusERP.view.common.window.AddCustomer");
            win.getController().pCtrl = me;
            win.getController().pLocation = grid;
            win.getController().pParam1 = field.getValue();
            win.getController().pParam2 = "";
            win.getController().onView();
            win.on("close", function () {
              if (win.getController().rCloseFlag != "1") {
                me.onClearTrigger_Grid(field);
              }
            });
          }
          win.show();
        }
        break;
      }
    }
  },

  onClearTrigger_Grid: function (field) {
    var me = this;

    var grid = field.up("grid");
    var sm = grid.getSelectionModel().getSelection()[0];

    switch (field.dataIndex) {
      case "CUSTOMER_NAME": {
        field.setValue("");
        sm.set("CUSTOMER_CODE", "");
        sm.set("CUSTOMER_NAME", "");
        break;
      }
    }
  },

  onSetSingleCustomer: function (location, record) {
    var me = this;

    if (location.xtype == "gridpanel") {
      var sm = location.getSelectionModel().getSelection()[0];
      if (sm) {
        sm.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE").trim());
        sm.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME").trim());
      }
    } else if (location.xtype == "textfield") {
      me.getView()
        .down("#" + location.itemId.substring(0, 11) + "_CODE")
        .setValue(record.get("CUSTOMER_CODE").trim());
      me.getView()
        .down("#" + location.itemId.substring(0, 11) + "_NAME")
        .setValue(record.get("CUSTOMER_NAME").trim());
    }
  },

  onSetSingleUser: function (cGrid, record) {
    var me = this;

    var grid = cGrid;
    var sm = grid.getSelectionModel().getSelection()[0];

    if (sm) {
      sm.set("CHARGER_CODE", record.get("EMPLOYEE_NO"));
      sm.set("CHARGER_NAME", record.get("BASE_NAME"));

      sm.set("CHARGER_DEPT_CODE", record.get("DEPARTMENT_CODE"));
      sm.set("CHARGER_DEPT_NAME", record.get("DEPARTMENT_NAME"));
    }
  },

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "onBtnNew": {
        me.onNew(btn);
        break;
      }
      case "onBtnDelete": {
        me.onDelete(btn);
        break;
      }
    }
  },

  onBeforeEdit: function (editor, context, eOpts) {
    var me = this;

    if (context.field == "CUSTOMER_NAME") {
      if (context.record.get("TYPE_FLAG") != "4") {
        return false;
      }
    }
  },

  onEdit: function (editor, context, eOpts) {
    var me = this;

    if (context.field == "TYPE_FLAG") {
      if (context.value != "4") {
        context.record.set("CUSTOMER_CODE", "");
        context.record.set("CUSTOMER_NAME", "");
      }
    }
  },
});
