Ext.define("iPlusERP.view.MA.common.InfoPlanStockController", {
  extend: "Ext.app.ViewController",
  alias: "controller.InfoPlanStock",

  pCtrl: false, // 호출한 부모 컨트롤
  pLocation: false, // 호출한 부모에서 세틸할곳 메인
  pLocationSub: false, // 호출한 부모에서 세팅할곳 서브
  pRecord: "",
  gMaterialCode: "",
  gMaterialNmae: "",
  gMaterialSpec: "",

  init: function () {
    this.control({
      InfoPlanStock: {
        boxready: "onBoxReady",
      },
      "InfoPlanStock #grid_01": {
        // cellclick: "onCellClickProdDept",
      },
      "InfoPlanStock button": {
        click: this.onBtnClick,
      },
    });
  },
  onBoxReady: function () {
    var me = this;
    me.getView().down("#tf_MaterialCode").setValue(me.pRecord.get("MATERIAL_CODE"));
    me.getView().down("#tf_MaterialName").setValue(me.pRecord.get("MATERIAL_NAME"));
    me.getView().down("#tf_MaterialSpec").setValue(me.pRecord.get("MATERIAL_SPEC"));
  },
  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btn_Search": {
        me.onView();
      }
    }
  },
  onView: function () {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var store = this.getViewModel().getStore("store_01");

    store.load({
      params: {
        // Ext.Date.format(me.getView().down("#df_Search01").getValue(), 'Ymd'),
        FROM_DATE: Ext.Date.format(me.getView().down("#df_Search01").getValue(), "Ymd"),
        TO_DATE: Ext.Date.format(me.getView().down("#df_Search02").getValue(), "Ymd"),
        MATERIAL_CODE: me.pRecord.get("MATERIAL_CODE"),
        PLANT_CODE: gPlantCode,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          var value1 = records[0].get("NOW_QTY1");
          var value2 = records[0].get("NOW_QTY2");
          var value3 = records[0].get("NOW_QTY3");

          me.getView().down("#tf_NowQty1").setValue(value1);
          me.getView().down("#tf_NowQty2").setValue(value2);
          me.getView().down("#tf_NowQty3").setValue(value3);
        }
      },
    });
  },
  onCellClickProdDept: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

    if (dataIndex == "PROD_DEPT_CODE") {
      me.pCtrl.onSetSingleProdDept(me.pLocation, record);
      me.getView().close();
    }
  },

  onClose: function () {
    var me = this;

    me.getView().close();
  },
});
