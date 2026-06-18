Ext.define("iPlusERP.view.common.window.AddLocationController", {
  extend: "Ext.app.ViewController",
  alias: "controller.AddLocation",

  rTreeRecord: false,
  rGridRecord: false,
  pCtrl: false, // 호출한 부모 컨트롤
  pLocation: false, // 호출한 부모에서 세틸할곳 메인
  pLocationSub: false, // 호출한 부모에서 세팅할곳 서브

  pWareHouseCode: false,
  pMaterialCode: false,
  pGubun: false,

  init: function () {
    this.control({
      AddLocation: {
        boxready: "onBoxReady",
      },
      "AddLocation #gridMain": {
        cellclick: "onCellClickLocation",
      },
    });
  },

  onBoxReady: function () {
    var me = this;
    console.log("**onBoxReady**");
    me.onView();
  },

  onSetSearchName: function (searchName) {
    var me = this;

    me.getView().down("#tf_Search").setValue(searchName);
  },

  onKeyUp_Search: function (field, event) {
    if (event.getKey() == event.ENTER) {
      this.onView();
    }
  },

  onView: function () {
    var me = this;

    const store = me.getViewModel().getStore("gridStoreMain");
    store.load({
      params: {
        WAREHOUSE_CODE: me.pWareHouseCode,
        MATERIAL_CODE: me.pMaterialCode,
        GUBUN: me.pGubun,
        SEARCH_ITEM_NAME: me.getView().down("#tf_Search").getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
          me.getView().down("#tf_Search").focus();
        }
      },
    });
  },

  onCellClickLocation: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == "WL_CODE") {
      me.pCtrl.onSetSingleLocation(me.pLocation, record, me.pLocationSub);
      me.getView().close();
    }
  },

  onClose: function () {
    var me = this;

    me.getView().close();
  },
});
