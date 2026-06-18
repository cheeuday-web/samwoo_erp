Ext.define("iPlusERP.controller.CO.WCO100.WCO101_WIN01_CT", {
  extend: "Ext.app.ViewController",

  alias: "controller.WCO101_WIN01_CT",

  pCtrl: false, // 호출한 부모 컨트롤
  pLocation: false, // 호출한 부모에서 뿌려줄 곳
  pParam1: false, // 파라미터1
  pParam2: false, // 파라미터2

  init: function () {
    this.control({
      WCO101_WIN01: {
        show: this.onShow,
      },
      "WCO101_WIN01 textfield": {
        keypress: this.onkeypress,
      },
    });
  },

  onShow: function () {
    var me = this;

    me.getView().down("textfield").focus();

    if (me.pParam1 != "000") {
      me.getView().down("combo").setHidden(true);
      me.getView().down("combo").setValue("0");
    } else {
      me.getView().down("combo").setValue("1");
    }

    me.onView();
  },

  onkeypress: function (textfield, event, options) {
    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  onchange: function (combo, newValue, oldValue, eOpts) {
    var me = this;

    me.onView();
  },

  onView: function () {
    var me = this;

    var store = this.getViewModel().getStore("store_01");
    store.load({
      params: {
        CODE_ID1: me.pParam1,
        CODE_ID2: me.getView().down("combo").getValue(),
        MY_CODE: me.pParam2,
        CODE_NAME_FULL: me.getView().down("#tfield_01").getValue(),
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  onitemdblclick: function (grid, record, item, index, e, eOpts) {
    var me = this;

    me.pCtrl.onSetUpLevelCode(me.pLocation, record);

    this.getView().close();
  },
});
