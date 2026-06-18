Ext.define("iPlusERP.controller.MA.WMA100.WMA173Controller", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA173",
  init: function () {
    this.control({
      WMA173: {},
      "WMA173 grid": {
        beforedrop: "onBeforeDrop",
        drop: "onDrop",
      },
    });

    this.onInit();
  },

  onInit: function () {
    var me = this;
    me.onView();
  },
  onKeyPress: function (textfield, event, options) {
    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  onView: function () {
    var me = this;
    var store = this.getViewModel().getStore("gridStore_OrderGbn");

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
  /*
   * 저장
   */
  onReg: function () {
    var me = this;

    var isThare = false;

    var grid = this.getView().down("#grid_01");
    var store = grid.getStore();

    if (me.onItemWMA173() == null) {
      showToast(TITLE_INFO, MESSAGE_CHECK_STORE);
      return;
    }
    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));
    Ext.Ajax.request({
      method: "POST",
      url: Ext.manifest.api_url + "/com/MA/WMA100/jvWMA173_01_IUD",
      params: {
        data: Ext.encode(me.onItemWMA173()),
      },
      success: function (response) {
        var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
        if (obj && obj.success == "false") {
          me.getView().getEl().unmask();
          Ext.MessageBox.show({
            title: TITLE_ERROR,
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }
        showToast(TITLE_INFO, MESSAGE_REG);
        me.getView().getEl().unmask();
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },
  /*
   * *데이타 오브젝트 생성
   */
  onItemWMA173: function () {
    var me = this;
    var grid = me.getView().down("#grid_01");
    const store = grid.getStore();
    let items = [];
    console.log("*onItemWMA173*");
    var modifiedRecords = store.getModifiedRecords(); //수정여부확인
    var removedRecords = store.getRemovedRecords(); //삭제여부확인

    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      return items;
    }
    console.log("**onItemWMA173**");
    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      if (record.dirty) {
        record.set("IRU", "IU");
        record.set("OPMAN_CODE", gUserId);

        items.push(record.data);
      }
    }
    console.log("***onItemWMA173***");
    return items;
  },

  onDelRow: function () {
    var me = this;
    var isThare = false;

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    store.each(function (record) {
      if (record.get("DELETE_FLAG")) {
        isThare = true;
        return;
      }
    });

    if (!isThare) {
      Ext.Msg.alert("알림", "삭제할 대상을 선택하세요.");
      return;
    }

    store.each(function (record) {
      if (record.get("DELETE_FLAG")) {
        record.set("EMPLOYEE_NO", gUserId);
        record.set("IRU", "D");
        store.remove(record);
      }
    });

    store.sync({
      success: function () {
        showToast("알림", "삭제 하였습니다.");
      },
      callback: function () {
        me.onView();
      },
    });
  },
  onAddRow: function () {
    var me = this;
    var grid = me.getView().down("#grid_01");

    var store = grid.getStore();
    var record = {
      GBN_CODE: "",
      GBN_NAME: "",
      VIEW_SEQ: 0,
      TAC_CODE: "",
      TAC_CODE_EXP: "",
      DELETE_FLAG: "0",
      SUBUL_USE_FLAG: "0",
      VIEW_SEQ: store.getCount() + 1,
      OPTIME: new Date(),
    };
    store.add(record);
  },

  onBeforeDrop: function (node, data, overModel, dropPosition) {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var sm = grid.getSelectionModel().getSelection()[0];

    if (!sm) {
      return false;
    }

    if (Number(sm.get("VIEW_SEQ")) != Number(data.records[0].get("VIEW_SEQ"))) {
      return false;
    }
  },

  onDrop: function (node, data, overModel, dropPosition) {
    var me = this;

    var grid = data.view;
    var store = grid.getStore();

    store.each(function (record, index) {
      record.set("VIEW_SEQ", index + 1);
      record.set("OPMAN_CODE", gUserId);
      record.set("IUD", "IU");
    });
  },

  onOpenWindow: function (c) {
    var me = this;
    console.log(c.itemId);
    if (c.itemId == "TAC_NAME") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.MA.WMA100.WMA173Window");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid"); // field(=textfield전체)를 위치를 win창에 보내기
        win.getController().pParam1 = "";
        win.getController().pParam2 = "0";
        win.getController().onView();
      }
      win.show();
    } else if (c.itemId == "TAC_NAME_EXP") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.MA.WMA100.WMA173Window");
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up("grid"); // field(=textfield전체)를 위치를 win창에 보내기
        win.getController().pParam1 = "";
        win.getController().pParam2 = "1";
        win.getController().onView();
      }
      win.show();
    }
  },

  onClearTrigger: function (dv) {
    var me = this;

    var grid = dv.up("grid_01");

    switch (dv.itemId) {
      case "TAC_NAME": {
        dv.setValue("");
        me.getView().down("#TAC_NAME").setValue("");
        dv.getTrigger("clear").hide();

        break;
      }
      case "TAC_NAME_EXP": {
        dv.setValue("");
        me.getView().down("#TAC_NAME_EXP").setValue("");
        dv.getTrigger("clear").hide();

        break;
      }
    }
  },

  onSetUpTacName: function (grid, record, aaa) {
    var me = this;

    var sm = grid.getSelectionModel().getSelection()[0];

    if (aaa == "0") {
      sm.set("TAC_CODE", record.get("TAC_CODE").trim());
      sm.set("TAC_NAME", record.get("TAC_NAME").trim());
    } else if (aaa == "1") {
      sm.set("TAC_CODE_EXP", record.get("TAC_CODE").trim());
      sm.set("TAC_NAME_EXP", record.get("TAC_NAME").trim());
    }
  },
});
