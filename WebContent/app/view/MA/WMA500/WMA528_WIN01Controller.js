Ext.define("iPlusERP.view.MA.WMA500.WMA528_WIN01Controller", {
  extend: "Ext.app.ViewController",
  alias: "controller.WMA528_WIN01",
  pCtrl: false, // 호출한 부모 컨트롤
  pLocation: false, // 호출한 부모에서 뿌려줄 곳
  pSingleFlag: false, // 싱글선택유무
  pParam1: false, // 파라미터1
  pParam2: false, // 파라미터2
  pParam3: false, // 파라미터2
  pParam4: false, // 파라미터2
  pParam5: 0,
  pSelectQty: 0,
  pOverFlag: false,

  init: function () {
    this.control({
      WMA528_WIN01: {},
      "WMA528_WIN01 combo": {
        change: this.onView,
      },
      "WMA528_WIN01 button": {
        click: this.onBtnClick,
      },
      "WMA528_WIN01 checkcolumn": {
        beforecheckchange: this.onBeforecheckchange,
      },
    });
  },
  onBeforecheckchange: function (CheckColumn, rowIndex, checked, record, e, eOpts) {
    var me = this;
    var selQty = 0;
    var std_Qty = 0;
    selQty = me.pSelectQty;
    std_Qty = me.pParam5;
    console.log("1. me.pOverFlag : ", me.pOverFlag);

    //요청량보다 많이 선택되었는지 확인한다.
    if (me.pOverFlag) {
      //수량 over된 상태에서 체크를 막는다
      //수량 over된 상태에서 체크해제는 통과
      if (checked) {
        return false;
      }
    }
    //요청량 > 선택량 경우
    if (!me.pOverFlag) {
      //선택량을 저장한다.
      selQty = me.pSelectQty;

      if (checked) {
        //선택량이 적고, 체크를 한경우 +
        selQty = selQty + record.get("STOCK_QTY");
      } else {
        //선택량이 적고, 체크를 해제한 경우 -
        selQty = selQty - record.get("STOCK_QTY");
      }
    } else {
      //오버 선택인경우
      //C체크해제만 혀용한다.
      if (!checked) {
        selQty = selQty - record.get("STOCK_QTY");
      }
    }
    // selQty = 지금 선택 또는 선택 해제된 수량이 포함된 숫자
    //  요청량과 선택량을 비교한다
    if (me.pParam5 >= selQty) {
      me.pOverFlag = false;
    } else {
      me.pOverFlag = true;
    }
    //선택량은 전역변수에 저장한다.
    me.pSelectQty = selQty;
    // 선택량을 표시한다.
    me.getView().down("#dpf_Info_02").setValue(me.pSelectQty);
  },

  onView: function () {
    var me = this;
    console.log("me.pParam5: ", me.pParam5);
    var grid = me.getView().down("#grid_01");
    var store = me.getViewModel().getStore("store_01");
    store.load({
      params: {
        SEARCH_ITEM_NAME: me.pParam1,
        WAREHOUSE_CODE: me.pParam2,
        PLANT_CODE: me.pParam3,
        TYPE_FLAG: me.pParam4,
        ZERO_FALG: "1",
      },
      callback: function (records, op, success) {
        if (success) {
          me.getView()
            .down("#dpf_Info_01")
            .setValue('<span style="font-weight:bold;">' + me.pParam5 + "</span>");
          if (records.length == 0) {
            return;
          }

          grid.getSelectionModel().select(0);
        }
      },
    });
  },

  onitemdblclick: function (view, record, item, index, e, eOpts) {
    var me = this;

    me.rSelect = index;

    if (me.pSingleFlag == "1") {
      me.pCtrl.onSet_Lot_Single(me.pLocation, record);
      me.getView().close();
      return;
    }
  },

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btn_Apply": {
        me.onBtn_Apply(btn);
        break;
      }
      case "btn_View": {
        me.onView(btn);
        break;
      }
      case "btn_Close": {
        me.onBtn_Close(btn);
        break;
      }
    }
  },

  onBtn_Apply: function (btn) {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    var isThare = false;
    store.each(function (record) {
      if (record.get("SELECT")) {
        isThare = true;
      }
    });

    if (!isThare) {
      Ext.Msg.alert("알림", "Lot를 선택해주세요.");
      return;
    }

    me.pCtrl.onSet_Lot(me.pLocation, store, me.pParam5);
    me.getView().close();
  },

  onKeyDown: function (field, event, options) {
    var me = this;

    var grid = field.up("grid");
    var sm = grid.getSelectionModel().getSelection()[0];
    var store = grid.getStore();

    if (event.getKey() == 38 || event.getKey() == 40) {
      grid.getView().focusRow(me.rSelect);
      grid.getSelectionModel().select(me.rSelect);
    } else if (event.getKey() == event.ENTER) {
      me.onView();
    }
  },

  onChange: function (field, value) {
    var me = this;

    var grid = field.up("grid");
    var store = grid.getStore();

    grid.getSelectionModel().deselect(me.rSelect);
    me.rSelect = 0;

    value = field.getValue();
  },

  filterStore: function (field, value, store) {
    var me = this;

    store.clearFilter();
    if (!!value) {
      var filters = [
        new Ext.util.Filter({
          filterFn: function (item) {
            return item.get("SEARCH_ITEM_NAME").toLowerCase().indexOf(value.toLowerCase()) > -1;
          },
        }),
      ];
      store.filter(filters);
    }
  },

  onRenderer: function (value, meta, record) {
    var me = this;

    var searchString = me.getView().down("#tf_Search").getValue();

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }
    return value;
  },

  strMarkRedPlus: function (search, subject) {
    if (regExp_escape(search)) {
      return subject;
    }

    return subject.replace(new RegExp("(" + search + ")", "gi"), "<span style='color:red;'><b>$1</b></span>");
  },

  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue("");

    me.onView();
  },

  onCellKeyDown: function (grid, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    if (e.getKey() == e.ENTER || e.getKey() == 32) {
      me.onitemdblclick(grid, record, td, rowIndex);
    }
  },

  onSelect_Check: function (grid, rowIndex, colIndex) {
    var me = this;

    me.rSelect = rowIndex;

    grid.getSelectionModel().select(me.rSelect);

    var store = grid.getStore();

    var record = store.getAt(me.rSelect);

    record.set("SELECT", !record.get("SELECT"));
  },

  onBtn_Close: function () {
    var me = this;

    me.getView().close();
  },
});
