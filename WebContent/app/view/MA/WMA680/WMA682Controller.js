Ext.define("iPlusERP.controller.MA.WMA680.WMA682Controller", {
  extend: "Ext.app.ViewController",

  alias: "controller.WMA682Controller",

  pCtrl: false, // 호출한 부모 컨트롤
  pLocation: false, // 호출한 부모에서 뿌려줄 곳
  pSingleFlag: false, // 싱글선택유무
  pParam1: false, // 파라미터1
  pParam2: false, // 파라미터2
  rSelectRecord: false,

  init: function () {
    this.control({
      WMA682: {
        show: this.onShow,
      },
      "WMA682 grid checkcolumn": {
        beforecheckchange: "onbeforecheckchange",
      },
      "WMA682 button": {
        click: "onBtnClick",
      },
      "WMA682 textfield ": {
        keyup: this.onKeyUp,
      },
    });
  },
 onKeyUp: function (field, event, eOpts) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      switch (field.itemId) {
        case "tf_Search":
          var win;
          me.onView();
          break;
      }
    }
  },
  onShow: function () {
    var me = this;

    this.getView().down("#tf_Search").focus();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onView()
   * 내용설명 : 조회버튼 기능
   *-------------------------------------------------------------------------*/
  onView: function () {
    var me = this;
    var store = me.getViewModel().getStore("store_01");
    store.load({
      params: {
        FACTORY_CODE: "000001",
        INPUT_DATE_FROM: Ext.util.Format.date(me.getView().down("#dfIoFromDate").getValue(), "Ymd"),
        INPUT_DATE_TO: Ext.util.Format.date(me.getView().down("#dfIoToDate").getValue(), "Ymd"),
        SYSTEM_LOT_NO: me.getView().down("#tf_Search").getValue(),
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
  /*-------------------------------------------------------------------------
   * 이벤트명 : onbeforecheckchange()
   * 내용설명 : 체크박스 클릭시 특정값에 따라 기능조절
   *-------------------------------------------------------------------------*/
  onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
    var me = this;

    var grid = checkcolumn.view;

    grid.getSelectionModel().select(rowIndex);

    if (checkcolumn.dataIndex != "DELETE") {
      return true;
    }
  },
  onBtnClick: function (btn) {
    var me = this;

    switch (
      btn.itemId
    ) {
    }
  },
});
