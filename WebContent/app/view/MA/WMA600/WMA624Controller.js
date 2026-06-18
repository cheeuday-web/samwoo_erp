Ext.define("iPlusERP.controller.MA.WMA620.WMA624Controller", {
  extend: "Ext.app.ViewController",

  alias: "controller.WMA624",
  rSelect: 0,
  isThere: true,
  rTopRecord: false,
  flag: false,
  falg2: false,
  init: function () {
    this.control({
      WMA624: {
        show: this.onShow,
      },
      "WMA624 checkbox": {
        change: this.oncheckChangeEvents,
      },
      "WMA624 #grid_01": {
        edit: this.onEdit,
        beforeedit: this.onBeforeEdit,
      },
      "WMA624 fieldset textfield": {},
      "WMA624 button": {
        click: "onBtnClick",
      },
      "WMA624 textfield": {
        keypress: this.onKeyPress,
      },
      "WMA624 #tf_Search": {
        change: this.onChange,
      },
      "WMA624 #cbo_Warehouse": {
        change: this.onChange,
      },
    });
    this.onSetPanel_MaterialFlag();
    this.onSetPanel_Warehouse();
  },
  onShow: function () {
    var me = this;

    me.getView().down("#cboPlant").setValue(gFactoryCode);
    me.getView().down("#cbo_Warehouse").setValue("003");
    me.getView().down("#cbo_MaterialFlag").setValue("");
    me.getView().down("#chk_ZERO_FLAG").setValue("0");
  },

  onRowCopy: function (grid, rowIndex, colIndex) {
    grid.getSelectionModel().select(rowIndex);

    var store = grid.getStore();
    var record = store.getAt(rowIndex);

    store.insert(rowIndex + 1, record.copy(null));

    grid.getSelectionModel().select(rowIndex + 1);
    record = store.getAt(rowIndex + 1);
    record.set("SYSTEM_LOT_NO", "");
    record.set("EXPIRE_DATE", "");
    record.set("MANUFACTURE_DATE", "");
    record.set("CUR_QTY", 0);
    record.set("INPUT_QTY", 0);
    record.set("OUTPUT_QTY", 0);
    record.set("REF_QTY", 0);
  },

  oncheckChangeEvents: function (field, newValue, oldValue, eOpts) {
    console.log("**oncheckChangeEvents**");
    var me = this;
    var grid = me.getView().down("#grid_01");
    var models = grid.getStore().getRange();
    switch (field.itemId) {
      case "tf_REF_FLAG": {
        if (newValue == true) {
          me.flag = true;
          me.flag2 = false;
          models[0].set("INPUT_QTY", 0);
          models[0].set("OUTPUT_QTY", 0);
          models[0].set("REF_QTY", 0);

          me.getView().down("#tf_IN_OUT_FLAG").setValue(false);
        } else {
          me.flag = false;
        }
        me.onChange_cellcolor(newValue);
        break;
      }
      case "tf_IN_OUT_FLAG": {
        if (newValue == true) {
          me.flag2 = true;
          me.flag = false;
          models[0].set("INPUT_QTY", 0);
          models[0].set("OUTPUT_QTY", 0);
          models[0].set("REF_QTY", 0);
          // models[0].set('NOW_QTY', oldValue);
          me.getView().down("#tf_REF_FLAG").setValue(false);
        } else {
          me.flag2 = false;
        }
        me.onChange_cellcolor2(newValue);
        break;
      }
    }
  },

  onChange_cellcolor: function (value) {
    var me = this;
    // console.log(value)
    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();
    var cnt = 0;
    console.log(store);
    store.each(function (record) {
      // cnt++;
      // console.log(cnt);
      record.set("CELL_FLAG", value ? "1" : "0");
    });
  },
  onChange_cellcolor2: function (value) {
    var me = this;
    // console.log(value)
    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();
    var cnt = 0;
    console.log(store);
    store.each(function (record) {
      // cnt++;
      // console.log(cnt);
      record.set("CELL_FLAG2", value ? "1" : "0");
    });
  },
  onChange: function (field, value) {
    var me = this;
    // console.log(me.getView().down('#tf_REF_FLAG').getValue())
    switch (field.itemId) {
      case "tf_Search": {
        field.getTrigger("clear")[value && value.length > 0 ? "show" : "hide"]();
        break;
      }
      case "tf_REF_FLAG": {
        // console.log(me.getView().down('#tf_REF_FLAG').getValue())
        break;
      }
    }
  },
  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue();
    field.getTrigger("clear").hide();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtnClick()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onKeyPress: function (field, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      switch (field.itemId) {
        case "tf_Search":
          if (event.getKey() == event.ENTER) {
            this.onView();
          }
          break;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtnClick()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btn_OptionApply": {
        me.onView_OptionField(btn); // 선택사항 적용
        break;
      }
      case "btn_OptionReset": {
        me.onReset_OptionField(btn); // 선택사항 초기화
        break;
      }
      case "btn_ExcelUpload": {
        var me = this;
        var grid = me.getView().down("#grid_01");
        var store = grid.getStore();
        if (!me.flag && !me.flag2) {
          Ext.Msg.alert("알림", "기준을 체크해주세요");
          return;
        }
        me.onBtnExcel(btn);
        break;
      }
    }
  },
  onSet_Material_View: function (record) {
    var me = this;

    me.rTopRecord = record;
  },
  onBtnExcel: function (btn) {
    var me = this;

    const win = Ext.create("Ext.window.Window", {
      title: "재고조정" + "Excel Upload",
      width: "60%",
      height: "60%",
      layout: "fit",
      bodyPadding: 5,
      items: [
        {
          xtype: "form",
          itemId: "formFile",
          layout: "fit",
          items: [
            {
              xtype: "grid",
              flex: 1,
              store: Ext.create("Ext.data.Store", {
                data: [],
              }),
              tbar: [
                "->",
                {
                  xtype: "filefield",
                  itemId: "btn_01",
                  name: "uploadFile",
                  buttonText: "엑셀업로드",
                  buttonConfig: {
                    ui: "default-small",
                  },
                  margin: "0 30",
                  width: 70,
                  buttonOnly: true,
                  hideLabel: true,
                  listeners: {
                    change: function (btn) {
                      var upload = btn.fileInputEl.dom;
                      var files = upload.files;
                      if (files) {
                      }
                      var grid = btn.up("grid");
                      var store = grid.getStore();
                      const form = btn.up("form").getForm();

                      form.submit({
                        url: Ext.manifest.api_url + "/com/MA/WMA620/jvWMA624_01_EXCEL_LIST",
                        waitMsg: "엑셀 업로드중..",
                        success: function (fp, res) {
                          var obj = JSON.parse(res.response.responseText);
                          store.removeAll();

                          store.add(obj.data);

                          if (me.flag) {
                            if (
                              parseInt(store.data.items[0].data.NEED_INQTY) +
                              parseInt(store.data.items[0].data.NEED_OUT_QTY) !=
                              0
                            ) {
                              Ext.Msg.alert(
                                "알림",
                                "엑셀 양식이 반영재고 기준입니다. <br> 메인창의 기준을 체크해주세요."
                              );
                              store.removeAll();
                              return;
                            }
                          } else {
                            if (parseInt(store.data.items[0].data.NEED_QUNTINITY) != 0) {
                              Ext.Msg.alert(
                                "알림",
                                "엑셀 양식이 입출수량 기준입니다. <br> 메인창의 기준을 체크해주세요."
                              );
                              store.removeAll();
                              return;
                            }
                          }
                        },
                        failure: function (form, action) {
                          Ext.Msg.alert(
                            "알림",
                            "엑셀 업로드중에 문제가 발생하였습니다." +
                            "<br>" +
                            "계속 문제가 발생할 경우 관리자에게 문의하세요."
                          );
                        },
                      });
                    },
                  },
                },
                {
                  xtype: "button",
                  text: "검증",
                  margin: "0 5 0 0",
                  ui: "default-small",
                  listeners: {
                    click: function (btn) {
                      var grid = btn.up("grid");
                      var store = grid.getStore();
                      var arrays = [];
                      var level = 0;
                      var storeRecord = [];
                      var j = 0;
                      var k = 0;
                      var Delete = "";

                      win.mask("검증 중입니다!...<br>잠시만 기다려주세요."); //로딩 알림 표시

                      var task = new Ext.util.DelayedTask(function () {
                        for (var i = 0; i < store.getCount(); i++) {
                          var record = store.getAt(i);
                          Ext.Ajax.request({
                            url: Ext.manifest.api_url + "/com/MA/WMA620/jvWMA624_02_LIST",
                            params: {
                              ITEM_CODE: record.get("ITEM_CODE").toString(),
                              WAREHOUSE_CODE: record.get("WAREHOUSE_CODE").toString(),
                            },
                            timeout: 600000,
                            async: false,
                            success: function (response) {
                              var obj = JSON.parse(response.responseText);
                              var lengthOfObject;
                              var record2 = obj[0];

                              if (record2 == undefined) {
                                // 없으면 입고
                                Ext.Ajax.request({
                                  url: Ext.manifest.api_url + "/com/MA/WMA620/jvWMA624_03_LIST",
                                  params: {
                                    ITEM_CODE: record.get("ITEM_CODE").toString(),
                                    WAREHOUSE_CODE: record.get("WAREHOUSE_CODE").toString(),
                                  },
                                  timeout: 600000,
                                  async: false,
                                  success: function (response) {
                                    //				                                            grid.columns[8].setHidden(true)
                                    var obj = JSON.parse(response.responseText);
                                    var record3 = obj[0];

                                    if (record3 == undefined) {
                                      //				                                            	Ext.Msg.alert('알림', '존재하는 품목코드가 아닙니다.');
                                      //				                                            	store.removeAt(store.find('ITEM_CODE',record.get('ITEM_CODE')))
                                      Delete = record.get("ITEM_CODE");
                                      record.set("ITEM_CODE", record.get("ITEM_CODE"));
                                      record.set("MATERIAL_NAME", "");
                                      record.set("MATERIAL_SPEC", "");
                                      record.set("WAREHOUSE_NAME", "");
                                    }
                                    if (record3) {
                                      record.set("ITEM_CODE", record.get("ITEM_CODE"));
                                      record.set(
                                        "MATERIAL_FLAG_NAME",
                                        record3.MATERIAL_FLAG_NAME ? record3.MATERIAL_FLAG_NAME : ""
                                      );
                                      record.set("VIEW_SEQ", 0);
                                      record.set("MATERIAL_NAME", record3.MATERIAL_NAME ? record3.MATERIAL_NAME : "");
                                      record.set("MATERIAL_SPEC", record3.MATERIAL_SPEC ? record3.MATERIAL_SPEC : "");
                                      record.set(
                                        "WAREHOUSE_NAME",
                                        record3.WAREHOUSE_NAME ? record3.WAREHOUSE_NAME : ""
                                      );
                                      record.set(
                                        "NEED_INQTY",
                                        record.get("NEED_QUNTINITY") ? record.get("NEED_QUNTINITY") : 0
                                      );
                                      record.set("NEED_OUT_QTY", 0);
                                      record.set("NEED_QUNTINITY", record.get("NEED_QUNTINITY"));
                                      record.set("QTY", 0);
                                      record.set("FACTORY_CODE", gFactoryCode);
                                      record.set("IO_NO", "");
                                      record.set("IO_FLAG", "405");
                                      record.set("ACC_FLAG", "001");
                                      record.set("MATERIAL_CODE", "");
                                      record.set("ALTER_MATERIAL_CODE", record.get("ITEM_CODE"));
                                      record.set("IO_CHARGE", gUserId);
                                      record.set("IO_QTY", record.get("NEED_QUNTINITY"));
                                      record.set("OUT_WAREHOUSE_CODE", "");
                                      record.set("OUT_LOCATION_CODE", "");
                                      record.set("IN_LOCATION_CODE", "000000");
                                      record.set("IN_WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
                                      record.set("REMARK", "");
                                      record.set("OPMAN_CODE", gUserId);
                                      record.set(
                                        "IO_DATE",
                                        Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ymd")
                                      );
                                      record.set("SYSTEM_LOT_NO", "");
                                      record.set("ALTER_SYSTEM_LOT_NO", record3.SYSTEM_LOT_NO);
                                      record.set("EXPIRE_DATE", record.get("EXPIRE_DATE"));
                                      record.set("NOW_QTY", 0);
                                      record.set("MANUFACTURE_DATE", record.get("MANUFACTURE_DATE"));
                                      record.set("IRU", "IU");
                                    }
                                  },
                                });
                              } else {
                                record.set("ITEM_CODE", record.get("ITEM_CODE"));
                                record.set(
                                  "MATERIAL_FLAG_NAME",
                                  record2.MATERIAL_FLAG_NAME ? record2.MATERIAL_FLAG_NAME : ""
                                );
                                record.set("VIEW_SEQ", 0);
                                record.set("MATERIAL_NAME", record2.MATERIAL_NAME ? record2.MATERIAL_NAME : "");
                                record.set("MATERIAL_SPEC", record2.MATERIAL_SPEC ? record2.MATERIAL_SPEC : "");
                                record.set("WAREHOUSE_NAME", record2.WAREHOUSE_NAME ? record2.WAREHOUSE_NAME : "");
                                record.set(
                                  "NEED_QUNTINITY",
                                  record.get("NEED_QUNTINITY") ? record.get("NEED_QUNTINITY") : 0
                                );
                                record.set("NOW_QTY", record2.NOW_QTY ? record2.NOW_QTY : 0);
                                record.set("NOW_QTY2", record2.NOW_QTY2 ? record2.NOW_QTY2 : 0);
                                record.set("QTY", record.get("QTY"));
                                record.set("EXPIRE_DATE", record2.EXPIRE_DATE);
                                record.set("MANUFACTURE_DATE", record2.MANUFACTURE_DATE);
                                if (me.flag) {
                                  var io_falg = "0";

                                  if (
                                    parseFloat(record.get("QTY")) > parseFloat(record.get("NEED_QUNTINITY")) &&
                                    parseFloat(record.get("NEED_QUNTINITY")) != 0
                                  ) {
                                    io_falg = "406"; // 출고
                                    record.set("NEED_OUT_QTY", record.get("QTY") - record.get("NEED_QUNTINITY"));
                                    record.set(
                                      "NOW_QTY",
                                      record.get("NOW_QTY2") - (record.get("QTY") - record.get("NEED_QUNTINITY"))
                                    );
                                  } else if (
                                    parseFloat(record.get("QTY")) < parseFloat(record.get("NEED_QUNTINITY")) &&
                                    record.get("NEED_QUNTINITY") != 0
                                  ) {
                                    io_falg = "405"; // 입고
                                    record.set("NEED_INQTY", record.get("NEED_QUNTINITY") - record.get("QTY"));
                                    record.set(
                                      "NOW_QTY",
                                      parseFloat(record.get("NOW_QTY2")) +
                                      (record.get("NEED_QUNTINITY") - record.get("QTY"))
                                    );
                                  }

                                  if (parseFloat(record.get("REF_QTY")) < 0) {
                                    Ext.MessageBox.show({
                                      title: "알림",
                                      msg: "반영재고 중 마이너스인 수량이 있습니다. <br> 확인 후 저장하세요.",
                                      buttons: Ext.Msg.YES,
                                      icon: Ext.MessageBox.INFO,
                                      buttonText: {
                                        yes: "예(Y)",
                                        //	no: '아니요(N)'
                                      },
                                      fn: function (btn) {
                                        if (btn == "yes") {
                                          record.set("ITEM_CODE", record.get("ITEM_CODE"));
                                          record.set("OPMAN_CODE", gUserId);
                                          record.set("IRU", "IU");
                                          //		records.push(record.data);
                                          //	me.onSave_Excel(store)
                                        }
                                      },
                                    });
                                  }

                                  record.set("FACTORY_CODE", gFactoryCode);
                                  record.set("IO_NO", "");
                                  record.set("IO_FLAG", io_falg);
                                  record.set("ACC_FLAG", "001");
                                  record.set("MATERIAL_CODE", io_falg == "405" ? "" : record.get("ITEM_CODE"));
                                  record.set("ALTER_MATERIAL_CODE", io_falg == "406" ? "" : record.get("ITEM_CODE"));
                                  record.set("IO_CHARGE", gUserId);

                                  record.set(
                                    "IO_QTY",
                                    io_falg == "406"
                                      ? record.get("QTY") - record.get("NEED_QUNTINITY")
                                      : record.get("NEED_QUNTINITY") - record.get("QTY")
                                  );
                                  record.set(
                                    "OUT_WAREHOUSE_CODE",
                                    io_falg == "405" ? "" : record.get("WAREHOUSE_CODE")
                                  );
                                  record.set("OUT_LOCATION_CODE", io_falg == "405" ? "" : "000000");
                                  record.set("IN_LOCATION_CODE", io_falg == "405" ? "000000" : "");
                                  record.set("IN_WAREHOUSE_CODE", io_falg == "406" ? "" : record.get("WAREHOUSE_CODE"));
                                  record.set("REMARK", "");
                                  record.set("OPMAN_CODE", gUserId);
                                  record.set(
                                    "IO_DATE",
                                    Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ymd")
                                  );
                                  record.set("SYSTEM_LOT_NO", io_falg == "405" ? "" : record2.SYSTEM_LOT_NO);
                                  record.set("ALTER_SYSTEM_LOT_NO", io_falg == "406" ? "" : record2.SYSTEM_LOT_NO);
                                  record.set("EXPIRE_DATE", record.get("EXPIRE_DATE"));
                                  record.set("MANUFACTURE_DATE", record.get("MANUFACTURE_DATE"));
                                  record.set("IRU", "IU");
                                  arrays.push(record.data);
                                } else if (me.flag2) {
                                  //입출 기준
                                  var io_falg = "0";
                                  if (parseFloat(record.get("REF_QTY")) < 0) {
                                    Ext.MessageBox.show({
                                      title: "알림",
                                      msg: "반영재고 중 마이너스인 수량이 있습니다. <br> 확인 후 저장하세요.",
                                      buttons: Ext.Msg.YES,
                                      icon: Ext.MessageBox.INFO,
                                      buttonText: {
                                        yes: "예(Y)",
                                        //	no: '아니요(N)'
                                      },
                                      fn: function (btn) {
                                        if (btn == "yes") {
                                          record.set("ITEM_CODE", record.get("ITEM_CODE"));
                                          record.set("OPMAN_CODE", gUserId);
                                          record.set("IRU", "IU");
                                          //		records.push(record.data);
                                          //	me.onSave_Excel(store)
                                        }
                                      },
                                    });
                                  }
                                  if (record.get("NEED_INQTY") != 0) {
                                    io_falg = "405";
                                    record.set("NEED_INQTY", record.get("NEED_INQTY"));
                                    record.set("NEED_QUNTINITY", record.get("NEED_INQTY") - record.get("QTY"));
                                    record.set("NOW_QTY", record.get("NEED_INQTY") - record.get("NOW_QTY2"));
                                  } else if (record.get("NEED_OUT_QTY") != 0) {
                                    io_falg = "406"; // 출고
                                    record.set("NEED_OUT_QTY", record.get("NEED_OUT_QTY"));
                                    record.set("NEED_QUNTINITY", record.get("QTY") - record.get("NEED_OUT_QTY"));
                                    record.set("NOW_QTY", record.get("NOW_QTY2") - record.get("NEED_OUT_QTY"));
                                  }
                                  record.set("FACTORY_CODE", gFactoryCode);
                                  record.set("IO_NO", "");
                                  record.set("IO_FLAG", io_falg);
                                  record.set("ACC_FLAG", "001");
                                  record.set("MATERIAL_CODE", io_falg == "405" ? "" : record.get("ITEM_CODE"));
                                  record.set("ALTER_MATERIAL_CODE", io_falg == "406" ? "" : record.get("ITEM_CODE"));
                                  record.set("IO_CHARGE", gUserId);
                                  record.set(
                                    "IO_QTY",
                                    io_falg == "405" ? record.get("NEED_INQTY") : record.get("NEED_OUT_QTY")
                                  );
                                  record.set(
                                    "OUT_WAREHOUSE_CODE",
                                    io_falg == "405" ? "" : record.get("WAREHOUSE_CODE")
                                  );
                                  record.set("OUT_LOCATION_CODE", io_falg == "406" ? "000000" : "");
                                  record.set("IN_LOCATION_CODE", io_falg == "405" ? "000000" : "");

                                  record.set(
                                    "NEED_QUNTINITY",
                                    io_falg == "405"
                                      ? parseFloat(record.get("QTY")) + parseFloat(record.get("NEED_INQTY"))
                                      : record.get("QTY") - record.get("NEED_OUT_QTY")
                                  );
                                  record.set("IN_WAREHOUSE_CODE", io_falg == "406" ? "" : record.get("WAREHOUSE_CODE"));
                                  record.set("REMARK", "");
                                  record.set("OPMAN_CODE", gUserId);
                                  record.set(
                                    "IO_DATE",
                                    Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ymd")
                                  );
                                  record.set("SYSTEM_LOT_NO", io_falg == "405" ? "" : record2.SYSTEM_LOT_NO);
                                  record.set("ALTER_SYSTEM_LOT_NO", io_falg == "406" ? "" : record2.SYSTEM_LOT_NO);
                                  record.set("EXPIRE_DATE", record.get("EXPIRE_DATE"));
                                  record.set("MANUFACTURE_DATE", record.get("MANUFACTURE_DATE"));
                                  record.set("IRU", "IU");
                                  arrays.push(record.data);
                                }
                              }

                              //var asd = record2.BOM_LEVEL  + '/' +record2.PARENT_CODE  + '/' + record2.ITEM_CODE + '/' + record2.CHILD_CODE;

                              // store.add(arrays);
                              //me.BomCheck(key,store);
                            },
                            failure: function () {
                              Ext.Msg.alert(
                                "알림",
                                "구성품 정보를 가져오는중에 문제가 발생하였습니다. <br>계속 문제가 발생할 경우 관리자에게 문의하세요."
                              );
                              return;
                            },
                          });
                        }

                        win.unmask(); //마지막에 로딩알림 숨김
                      });
                      task.delay(1500); //데이터 가져오는 부분에 딜레이를 주어 로딩알림이 먼저 표시될수 있게끔 함
                      const filteredElements = store.data.items.filter((val) => val.data.ITEM_CODE != Delete);

                      store.removeAll();
                      store.clearData();
                      store.add(filteredElements);
                    },
                  },
                },
                {
                  xtype: "button",
                  text: "저장",
                  margin: "0 5 0 0",
                  ui: "default-small",
                  listeners: {
                    click: function (btn) {
                      //	var me = this;
                      var grid = btn.up("grid");
                      var store = grid.getStore();
                      var records = [];

                      repeatData2 = function (i, callback) {
                        setTimeout(function () {
                          var record = store.getRange()[i];
                          if (!record.get("MATERIAL_FLAG_NAME")) {
                            Ext.Msg.alert("알림", "검증버튼을 눌러주세요.");
                            return;
                          }
                          //		                            			    console.log(i + '@@ i')
                          if (i >= store.getCount() - 1) {
                            callback();
                          } else {
                            repeatData2(i + 1, callback);
                          }
                        }, 100);
                      };

                      repeatData2(0, function () {
                        me.onSave_Excel(store);
                        showToast("알림", btn.text + "되었습니다.");
                        win.close();
                      });

                      //		                            		 showToast('알림', btn.text + '되었습니다.');
                      //	                            			 me.onView();
                      //		                                     win.close();
                    },
                  },
                },
                {
                  xtype: "button",
                  text: "닫기",
                  ui: "default-small",
                  listeners: {
                    click: function () {
                      win.close();
                    },
                  },
                },
              ],
              columns: [
                {
                  xtype: "rownumberer",
                },
                {
                  text: "품목코드",
                  style: "text-align:center;",
                  width: gColdWidth_MaterialCode,
                  dataIndex: "ITEM_CODE",
                  xtype: "gridcolumn",
                  locked: true,
                },
                {
                  text: "품목</br>계정",
                  style: "text-align:center;",
                  width: 70,
                  dataIndex: "MATERIAL_FLAG_NAME",
                  xtype: "gridcolumn",
                  locked: true,
                },
                {
                  xtype: "gridcolumn",
                  style: "text-align:center;",
                  dataIndex: "MATERIAL_NAME",
                  text: "품목명",
                  width: 230,
                  locked: true,
                },
                {
                  text: "규격",
                  style: "text-align:center;",
                  width: gColdWidth_MaterialSpec,
                  dataIndex: "MATERIAL_SPEC",
                  locked: true,
                },
                {
                  text: "창고코드",
                  style: "text-align:center;",
                  width: gColdWidth_MaterialSpec,
                  dataIndex: "WAREHOUSE_CODE",
                  width: 70,
                },
                {
                  text: "창고",
                  style: "text-align:center;",
                  width: gColdWidth_MaterialSpec,
                  dataIndex: "WAREHOUSE_NAME",
                  width: 85,
                },
                {
                  xtype: "gridcolumn",
                  style: "text-align:center;",
                  dataIndex: "WL_NAME",
                  text: "LOCATION",
                  exportStyle: {
                    width: 140,
                  },
                },
                {
                  xtype: "gridcolumn",
                  style: "text-align:center;",
                  dataIndex: "SYSTEM_LOT_NO",
                  align: "center",
                  text: "Lot No",
                  width: 100,
                  exportStyle: {
                    alignment: { horizontal: "center" },
                    width: 200,
                  },
                },
                {
                  xtype: "gridcolumn",
                  align: "center",
                  style: "text-align:center;",
                  dataIndex: "EXPIRE_DATE",
                  format: "Y-m-d",
                  menuDisabled: true,
                  sortable: false,
                  text: "소비기한",
                  width: gColdWidth_Date,
                  exportRenderer: true,
                },
                {
                  xtype: "gridcolumn",
                  align: "center",
                  style: "text-align:center;",
                  dataIndex: "MANUFACTURE_DATE",
                  format: "Y-m-d",
                  menuDisabled: true,
                  sortable: false,
                  text: "제조일자",
                  width: gColdWidth_Date,
                  exportRenderer: true,
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "QTY",
                  width: 80,
                  text: "현재수량",
                  editor: {
                    xtype: "numberfield",
                    selectOnFocus: true,
                    hideTrigger: true,
                    keyNavEnabled: false,
                    mouseWheelEnabled: false,
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "NEED_INQTY",
                  width: 80,
                  text: "입고수량",
                  sortable: false,
                  editor: {
                    xtype: "numberfield",
                    selectOnFocus: true,
                    hideTrigger: true,
                    keyNavEnabled: false,
                    mouseWheelEnabled: false,
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "NEED_OUT_QTY",
                  width: 80,
                  text: "출고수량",
                  sortable: false,
                  editor: {
                    xtype: "numberfield",
                    selectOnFocus: true,
                    hideTrigger: true,
                    keyNavEnabled: false,
                    mouseWheelEnabled: false,
                  },
                },
                {
                  xtype: "numbercolumn",
                  dataIndex: "NEED_QUNTINITY",
                  width: 80,
                  text: "반영재고",
                  sortable: false,
                  editor: {
                    xtype: "numberfield",
                    selectOnFocus: true,
                    hideTrigger: true,
                    keyNavEnabled: false,
                    mouseWheelEnabled: false,
                  },
                },
                {
                  xtype: "numbercolumn",
                  width: 100,
                  dataIndex: "NOW_QTY",
                  text: "현재고 예상",
                  exportRenderer: true,
                  exportStyle: {
                    alignment: { horizontal: "right" },
                    width: 140,
                  },
                  editor: {
                    xtype: "numberfield",
                  },
                },
                {
                  xtype: "numbercolumn",
                  width: 80,
                  dataIndex: "NOW_QTY2",
                  text: "현재고 예상",
                  hidden: true,
                  exportRenderer: true,
                  exportStyle: {
                    alignment: { horizontal: "right" },
                    width: 140,
                  },
                  editor: {
                    xtype: "numberfield",
                  },
                },
              ],
            },
          ],
        },
      ],
    });
    win.show();
  },
  onView_OptionField: function (btn) {
    var me = this;

    //		var opt1 = me.getView().down('#cbo_MaterialFlag').getValue()
    var opt1 = me.getView().down("#cboPlant").getValue(),
      opt2 = me.getView().down("#cbo_MaterialFlag").getValue(),
      opt3 = me.getView().down("#chk_ZERO_FLAG").getValue();
    if (opt1 || opt2 || opt3) {
      btn.up("button").setText("선택사항 설정됨");
    } else {
      btn.up("button").setText("선택사항");
    }

    var menu = btn.up("toolbar").ownerCt;
    menu.hide();

    me.onView();
  },
  //		onSet_Material_Excel: function() {
  //		var me = this;
  //
  //		var grid = me.getView().down('#grid_01');
  //		var store = grid.getStore();
  //		if(store.data.length > 1){
  //			 // console.log(store.data);
  //			for (var i=0; i<store.getCount(); i++) {
  //				var record = store.getAt(i);
  //				record.set('OPMAN_CODE', gUserId);
  //				record.set('IUD', 'D');
  //			}
  //
  //		    store.sync({
  //		    	success: function() {
  ////				    		me.onView();
  //		    	},
  //		    	callback: function() {
  //		    		return;
  //		    	}
  //		    });
  //		}
  //	},

  onReset_OptionField: function (btn) {
    var me = this;

    btn.up("button").setText("선택사항");
    me.getView().down("#cbo_MaterialFlag").setValue(null);
    me.getView().down("#cboPlant").setValue(null);
    me.getView().down("#chk_ZERO_FLAG").setValue("0");
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onArrowLeft()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onArrowLeft: function (btn) {
    var me = this;

    me.onSet_WorkDT_DATE("l");
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onArrowRight()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onArrowRight: function (btn) {
    var me = this;

    me.onSet_WorkDT_DATE("r");
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_WorkDT_DATE()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSet_WorkDT_DATE: function (inr) {
    var me = this;

    var WORKDT_DATE = me.getView().down("#df_Search_Month").getValue();
    if (inr == "l") {
      WORKDT_DATE.setDate(WORKDT_DATE.getDate() - 1);
    } else if (inr == "r") {
      WORKDT_DATE.setDate(WORKDT_DATE.getDate() + 1);
    }
    me.getView().down("#df_Search_Month").setValue(WORKDT_DATE);

    me.onView();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onBtn_AddMaterial()
   * 내용설명 : 품목추가
   *-------------------------------------------------------------------------*/
  onBtn_LabelPrint: function (btn) {
    var me = this;

    var grid = me.getView().down("#grid_01");
    var sm = grid.getSelectionModel().getSelection()[0];
    var store = grid.getStore();

    if (sm.get("FAKE_INPUT_NO") == "") {
      showToast("알림", "가입고 저장후, 출력할 수 있습니다.");
      return;
    }

    var url = reportUrl + "MA/WMA300/WMA301_REPORT.jsp?";

    var w = window.open("", "viewer");

    var form = document.getElementById("printForm_WMA301");
    form.action = url;
    form.target = "viewer";
    form.method = "post";

    // console.log(sm);
    form.FACTORY_CODE.value = gFactoryCode;
    form.FAKE_INPUT_NO.value = sm.get("FAKE_INPUT_NO");
    form.OPMAN_CODE.value = gUserId;

    form.submit();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onbeforecheckchange()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onbeforecheckchange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    var me = this;
    var grid = checkcolumn.view;
    grid.getSelectionModel().select(rowIndex);
    var grid = me.getView().down("#grid_01");
    var sm = grid.getSelectionModel().getSelection()[0];

    if (sm.get("INPUT_FLAG") == "1") {
      // console.log('INPUT_FLAG true');
      showToast("알림", "입고등록된 품목은 수정이 불가능합니다.");
      return false;
    } else if (sm.get("INSPECT_FLAG") == "1") {
      showToast("알림", "수입검사가 등록된 품목은 수정이 불가능합니다.");
      return false;
    } else {
      return true;
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onNew(obj)
   * 내용설명 : 신규
   *-------------------------------------------------------------------------*/
  onNew: function () {
    var me = this;
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetCombo_Factory(obj)
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  //	onSetCombo_Factory: function() {
  //		var me = this;
  //
  //		var store = this.getViewModel().getStore('storeCombo_Plant');
  //		store.load({
  //			params: {
  //				CODE_ID1: '301' // 사업장 코드
  //			},
  //			callback: function(records, operation, success) {
  //				if (success) {
  //					me.getView().down('#cboPlant').setValue(gFactoryCode)
  //				}
  //			}
  //		});
  //	},
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetCombo_Factory(obj)
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetCombo_FakeRegType: function () {
    var me = this;

    var store = this.getViewModel().getStore("cboStore_FakeRegType");
    store.load({
      params: {
        CODE_ID1: "126",
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down("#cboFakeRegType").setValue(records[0].get("CODE_ID2"));
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onChange()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onChange: function (field, value) {
    var me = this;

    switch (field.itemId) {
      case "tf_Search": {
        field.getTrigger("clear")[value && value.length > 0 ? "show" : "hide"]();
        break;
      }
      case "cbo_Warehouse": {
        // me.onView();
        break;
      }
    }
  },
  //	/*-------------------------------------------------------------------------
  //	 * 이벤트명 : onClearTrigger()
  //	 * 내용설명 :
  //	 *-------------------------------------------------------------------------*/
  //	onClearTrigger: function(field) {
  //    	var me = this;
  //    	// console.log(field.itemId);
  //    	var grid = field.up('grid');
  //
  //		switch (field.itemId) {
  //			case 'tfCustName': {
  //
  //		    	field.setValue('');
  //		    	me.getView().down('#tfCustName').setValue('');
  //		    	me.getView().down('#tfCustCode').setValue('');
  //		    	field.getTrigger('clear').hide();
  //
  //				break;
  //			}
  //		}
  //    },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onOpenWindow()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onOpenWindow: function (c) {
    var me = this;

    // console.log(c.itemId);

    if (c.itemId == "tfCustName") {
      var win;
      if (!win) {
        win = Ext.create("iPlusERP.view.common.window.FrmCO203_Window");
        win.getController().pCtrl = me;
        win.getController().pLocation = c; // field(=textfield전체)를 위치를 win창에 보내기
        win.getController().pParam1 = "";
        win.getController().pParam2 = "";
        win.getController().onView();
      }
      win.show();
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_CUSTOMER()
   * 내용설명 : 구매처 선택후 세팅
   *-------------------------------------------------------------------------*/
  onSet_CUSTOMER: function (location, record) {
    // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
    var me = this;

    if (location.xtype == "textfield") {
      me.getView().down("#tfCustCode").setValue(record.get("CUSTOMER_CODE").trim());
      me.getView().down("#tfCustName").setValue(record.get("CUSTOMER_NAME").trim());
    } else {
      var sm = location.getSelectionModel().getSelection()[0];
      sm.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE"));
      sm.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_CUSTOMER()
   * 내용설명 : 구매처 선택후 세팅
   *-------------------------------------------------------------------------*/
  onSet_Vendor: function (location, record) {
    var me = this;

    if (location.xtype == "textfield") {
      me.getView().down("#WMA202_tfVendor").setValue(record.get("GETSPOT").trim());
      me.getView().down("#WMA202_tfVendor_Addr").setValue(record.get("GETADD").trim());
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView()
   * 내용설명 : 조회
   *-------------------------------------------------------------------------*/
  onView: function () {
    var me = this;
    // console.log(me.getView().down('#cbo_Warehouse').getValue())
    var grid = me.getView().down("#grid_01");
    var store = this.getViewModel().getStore("store_01");
    var FACTORY_CODE = me.getView().down("#cboPlant").getValue();
    var DATE = Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ymd");
    var SEARCH_NAME = me.getView().down("#tf_Search").getValue();
    var MATERIAL_FLAG = me.getView().down("#cbo_MaterialFlag").getValue();
    var OPMAN_CODE = gUserId;
    var view_flag = me.getView().down("#chk_ZERO_FLAG").getValue();

    //		store.sorters.clear();

    store.load({
      params: {
        FACTORY_CODE: FACTORY_CODE,
        DATE: DATE,
        SEARCH_NAME: SEARCH_NAME,
        MATERIAL_FLAG: MATERIAL_FLAG,
        WAREHOUSE_CODE: me.getView().down("#cbo_Warehouse").getValue().toString(),
        VIEW_FLAG: view_flag,
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (me.getView().down("#tf_REF_FLAG").getValue()) {
            me.flag = true;
            me.flag2 = false;
            me.onChange_cellcolor(me.flag);
          } else if (me.getView().down("#tf_IN_OUT_FLAG").getValue()) {
            me.flag = false;
            me.flag2 = true;
            me.onChange_cellcolor2(me.flag2);
          }

          //					me.getView().down('#tf_REF_FLAG').setValue(false);
          //					me.getView().down('#tf_IN_OUT_FLAG').setValue(false);
          if (records.length == 0) {
            // console.log('자료없음');
            return;
          } else {
            // console.log(me.rTopRecord)
            // console.log('성공');
          }
        } else {
          // console.log('조회실패');
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView_03()
   * 내용설명 : LOCATION별 재고현황
   *-------------------------------------------------------------------------*/
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetPanel_MaterialFlag()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetPanel_MaterialFlag: function () {
    var me = this,
      store = me.getViewModel().getStore("cboStore_MaterialFlag");

    store.load({
      params: {
        TAC_CODE: "A0403",
        DR_CR_FLAG: "0",
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down("#cbo_MaterialFlag").setStore(store);
          me.getView().down("#cbo_MaterialFlag").setValue("");
          //				me.onView();
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetPanel_Warehouse()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetPanel_Warehouse: function () {
    // console.log('cboStore_Warehouse')
    var me = this,
      store = me.getViewModel().getStore("cboStore_Warehouse");

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down("#cbo_Warehouse").setStore(store);
          me.getView().down("#cbo_Warehouse").setValue(store.getAt(0));
          // console.log(records)
          //					me.onView();
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onEdit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onEdit: function (editor, context, eOpts) {
    var me = this;
    var grid = me.getView().down("#grid_01");

    //		if(me.getView().down('#tf_REF_FLAG').getValue()==true){
    //			context.record.set('INPUT_QTY', 0);
    //			context.record.set('OUTPUT_QTY', 0);
    //
    //		}else if (me.getView().down('#tf_IN_OUT_FLAG').getValue()==true){
    //			context.record.set('REF_QTY', 0);
    //		}

    //		console.log(context.record.get('IO_NO'));

    //		console.log(context.record.get('REF_QTY') + 'REF_QTY')
    //		console.log(context.record.get('NOW_QTY') + 'NOW_QTY')
    //		console.log(context.record.get('NOW_QTY2') + 'NOW_QTY2')
    //		console.log(context.record.get('INPUT_QTY') + 'INPUT_QTY')
    //		console.log(context.record.get('OUTPUT_QTY') + 'OUTPUT_QTY')

    if (context.field == "REF_QTY" && context.originalValue != context.record.get("REF_QTY")) {
      var qty = context.record.get("NOW_QTY2");
      var qty2 = context.record.get("CUR_QTY");
      context.record.set("SELECT", true);
      if (qty2 > context.record.get("REF_QTY")) {
        //context.record.set('NOW_QTY',parseFloat(qty) + parseFloat(context.record.get('REF_QTY')) - (parseFloat(qty2) + parseFloat(context.record.get('INPUT_QTY'))))
        //				console.log(parseFloat(qty)-(parseFloat(qty2) + parseFloat(context.record.get('INPUT_QTY'))- parseFloat(context.record.get('REF_QTY'))));

        context.record.set(
          "NOW_QTY",
          parseFloat(qty) -
          (parseFloat(qty2) + parseFloat(context.record.get("INPUT_QTY")) - parseFloat(context.record.get("REF_QTY")))
        );
        context.record.set(
          "OUTPUT_QTY",
          parseFloat(qty2) + parseFloat(context.record.get("INPUT_QTY")) - parseFloat(context.record.get("REF_QTY"))
        );
        context.record.set("INPUT_QTY", 0);
      } else {
        // console.log(context.record.get('REF_QTY') - (qty + context.record.get('INPUT_QTY')))
        //	context.record.set('NOW_QTY',  (parseFloat(context.record.get('REF_QTY')) - (parseFloat(qty2) + parseFloat(context.record.get('INPUT_QTY')))) + qty);
        context.record.set(
          "NOW_QTY",
          parseFloat(qty) +
          parseFloat(context.record.get("REF_QTY")) -
          (parseFloat(qty2) + parseFloat(context.record.get("INPUT_QTY")))
        );
        context.record.set(
          "INPUT_QTY",
          parseFloat(context.record.get("REF_QTY")) - (parseFloat(qty2) + parseFloat(context.record.get("INPUT_QTY")))
        );
        context.record.set("OUTPUT_QTY", 0);
      }
    }
    if (context.field == "INPUT_QTY" && context.originalValue != context.record.get("INPUT_QTY")) {
      var qty = context.record.get("NOW_QTY2");
      var qty2 = context.record.get("CUR_QTY");
      context.record.set("SELECT", true);
      context.record.set("OUTPUT_QTY", 0);
      // console.log(context.record.get('INPUT_QTY'))
      context.record.set("NOW_QTY", parseFloat(context.record.get("INPUT_QTY")) + parseFloat(qty));
      context.record.set("REF_QTY", parseFloat(context.record.get("INPUT_QTY")) + parseFloat(qty2));
    }

    if (context.field == "OUTPUT_QTY" && context.originalValue != context.record.get("OUTPUT_QTY")) {
      var qty = context.record.get("NOW_QTY2");
      var qty2 = context.record.get("CUR_QTY");

      console.log("---INPUT_QTY:", context.record.get("INPUT_QTY"));
      console.log("---NOW_QTY:", context.record.get("NOW_QTY"));
      console.log("---OUTPUT_QTY:", context.record.get("OUTPUT_QTY"));

      if (context.record.get("INPUT_QTY") + context.record.get("NOW_QTY") - context.record.get("OUTPUT_QTY") < 0) {
        Ext.MessageBox.show({
          title: "알림",
          msg: "현시점으로 재고가 마이너스인 품목이있습니다.<br> 계속 하시겠습니까?",
          buttons: Ext.Msg.YESNO,
          icon: Ext.MessageBox.INFO,
          buttonText: {
            yes: "예(Y)",
            no: "아니요(N)",
          },
          fn: function (btn) {
            if (btn == "yes") {
              context.record.set("SELECT", true);
              context.record.set("INPUT_QTY", 0);
              context.record.set("NOW_QTY", parseFloat(qty) - parseFloat(context.record.get("OUTPUT_QTY")));
              context.record.set("REF_QTY", parseFloat(qty2) - parseFloat(context.record.get("OUTPUT_QTY")));
            } else {
              isThere = false;
              context.record.set("SELECT", false);
              context.record.set("OUTPUT_QTY", 0);
            }
          },
        });
      } else {
        context.record.set("SELECT", true);
        context.record.set("INPUT_QTY", 0);
        context.record.set("NOW_QTY", parseFloat(qty) - parseFloat(context.record.get("OUTPUT_QTY")));
        context.record.set("REF_QTY", parseFloat(qty2) - parseFloat(context.record.get("OUTPUT_QTY")));
      }
    }
    if (
      (context.field == "EXPIRE_DATE" && context.originalValue != context.record.get("EXPIRE_DATE")) ||
      (context.field == "MANUFACTURE_DATE" && context.originalValue != context.record.get("MANUFACTURE_DATE"))
    ) {
      context.record.set("SELECT", true);
    }
  },

  onSave_Excel: function (store) {
    var me = this;
    var data = [];
    isThere = true;

    if (!isThere) {
      // console.log(isThere)
      return;
    }

    //		store.each(function (record, idx) {
    //			if(parseFloat(record.get('NEED_OUT_QTY')) + parseFloat(record.get('NEED_INQTY')) != 0){
    //				data.push(record.copy(null));
    //				console.log(record.get('IO_FLAG'))
    //			}
    //

    //		});
    //		console.log(data)

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      var io_falg = "0";
      var material = record.get("ITEM_CODE");
      // console.log(record.get('IO_QTY'))
      if (me.getView().down("#tf_REF_FLAG").getValue() == true) {
        if (record.get("NOW_QTY") > record.get("NEED_QUNTINITY")) {
          io_falg = "406"; // 출고
          record.set("NEED_OUT_QTY", parseFloat(record.get("QTY")) - parseFloat(record.get("NEED_QUNTINITY")));
        } else {
          io_falg = "405"; // 입고
          record.set("NEED_INQTY", parseFloat(record.get("NEED_QUNTINITY")) - parseFloat(record.get("QTY")));
        }
        //console.log(io_falg + 'io_falg')
      } else if (me.getView().down("#tf_IN_OUT_FLAG").getValue() == true) {
        if (record.get("NEED_INQTY") != 0) {
          io_falg = "405";
        } else if (record.get("NEED_OUT_QTY") != 0) {
          io_falg = "406"; // 출고
        }
      } else {
      }

      record.set("ACC_FLAG", "001");
      record.set("IO_FLAG", io_falg);
      record.set("MATERIAL_CODE", io_falg == "405" ? "" : material);
      record.set("ALTER_MATERIAL_CODE", io_falg == "406" ? "" : material);
      record.set("IO_DATE", Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ymd"));
      record.set("OUT_WAREHOUSE_CODE", io_falg == "405" ? "" : record.get("WAREHOUSE_CODE"));
      record.set("OUT_LOCATION_CODE", io_falg == "405" ? "" : "000000");
      record.set("IN_LOCATION_CODE", io_falg == "406" ? "" : "000000");
      record.set("SYSTEM_LOT_NO", record.get("SYSTEM_LOT_NO"));
      record.set("ALTER_SYSTEM_LOT_NO", record.get("SYSTEM_LOT_NO"));
      record.set("IN_WAREHOUSE_CODE", io_falg == "406" ? "" : record.get("WAREHOUSE_CODE"));
      record.set("IO_QTY", io_falg == "405" ? record.get("NEED_INQTY") : record.get("NEED_OUT_QTY"));
      record.set("REMARK", "");
      record.set("OPMAN_CODE", gUserId);
      record.set("IO_CHARGE", gUserId);
      record.set("IRU", "IU");
      data.push(record.data);
      //console.log(record.get('IO_FLAG') + ':ALTER_MATERIAL_CODE :' + record.get('ALTER_MATERIAL_CODE')+ ': MATERIAL_CODE :' + record.get('MATERIAL_CODE'));
      // console.log(records)
      // // console.log(record.dirty)
    }
    //		console.log('aa')
    Ext.Ajax.request({
      url: Ext.manifest.api_url + "/com/MA/WMA620/jvWMA624_01_IUD",
      params: {
        data: Ext.util.JSON.encode(data),
      },
      success: function (response) {
        me.onView();
        //console.log('제발')
      },
    });
    //		me.onView();
  },

  onSave: function () {
    var me = this;
    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();
    var records = [];

    isThere = true;

    if (!isThere) {
      console.log(isThere);
      return;
    }

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      var io_falg = "0";
      var material = record.get("MATERIAL_CODE");

      if (record.get("SELECT")) {
        //edit 할때 select true 로 주는거같음 그래서 수정하는것만 저장되도록 하는듯

        if (me.getView().down("#tf_REF_FLAG").getValue() == true) {
          if (parseFloat(record.get("CUR_QTY")) > parseFloat(record.get("REF_QTY"))) {
            io_falg = "406"; // 출고
            record.set("OUTPUT_QTY", parseFloat(record.get("CUR_QTY")) - parseFloat(record.get("REF_QTY")));
          } else {
            io_falg = "405"; // 입고
            record.set("INPUT_QTY", parseFloat(record.get("REF_QTY")) - parseFloat(record.get("CUR_QTY")));
          }
        }

        if (me.getView().down("#tf_IN_OUT_FLAG").getValue() == true) {
          if (record.get("INPUT_QTY") != 0) {
            io_falg = "405";
          } else if (record.get("OUTPUT_QTY") != 0) {
            io_falg = "406"; // 출고
          }
        }
        console.log(record.get("SYSTEM_LOT_NO"));
        console.log(io_falg);

        record.set("ACC_FLAG", "001");
        record.set("IO_FLAG", io_falg);
        record.set("MATERIAL_CODE", io_falg == "405" ? "" : material);
        record.set("ALTER_MATERIAL_CODE", io_falg == "406" ? "" : material);
        record.set("IO_DATE", Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ymd"));
        record.set("OUT_WAREHOUSE_CODE", io_falg == "405" ? "" : record.get("WAREHOUSE_CODE"));
        record.set("OUT_LOCATION_CODE", io_falg == "405" ? "" : "000000");
        record.set("IN_LOCATION_CODE", io_falg == "406" ? "" : "000000");
        record.set("IN_WAREHOUSE_CODE", io_falg == "406" ? "" : record.get("WAREHOUSE_CODE"));
        record.set("SYSTEM_LOT_NO", record.get("SYSTEM_LOT_NO"));
        record.set("ALTER_SYSTEM_LOT_NO", record.get("SYSTEM_LOT_NO"));
        record.set("IO_QTY", io_falg == "405" ? record.get("INPUT_QTY") : record.get("OUTPUT_QTY"));

        record.set("OPMAN_CODE", gUserId);
        record.set("IO_CHARGE", gUserId);
        record.set("IRU", "IU");
        record.set("SAVE_TIME_STOCK_QTY", record.get("CUR_QTY"));
        record.set("REMARK", "");
        records.push(record.data);
      }
    }
    console.log(records);
    me.getView().getEl().mask("재고 조정중입니다..");

    Ext.Ajax.request({
      url: Ext.manifest.api_url + "/com/MA/WMA620/jvWMA624_01_IUD",
      params: {
        data: Ext.util.JSON.encode(records),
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
        me.getView().getEl().unmask();
        me.onView();
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onReg()
   * 내용설명 : 저장
   *-------------------------------------------------------------------------*/
  onReg: function () {
    var me = this;
    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();
    var chkCnt = 0;

    me.onSave();
    showToast("알림", "저장 되었습니다.");
  },

  onBeforeEdit: function (editor, context, eOpts) {
    var me = this;

    var grid = me.getView().down("#grid_01");

    if (!me.getView().down("#tf_REF_FLAG").getValue() && !me.getView().down("#tf_IN_OUT_FLAG").getValue()) {
      showToast("알림", "기준을 체크해주세요.");
      //			console.log(context)
      return false;
    }

    if (me.getView().down("#tf_REF_FLAG").getValue()) {
      if (context.field == "INPUT_QTY" || context.field == "OUTPUT_QTY") {
        return false;
      } else {
        return true;
      }
    }
    if (me.getView().down("#tf_IN_OUT_FLAG").getValue()) {
      if (context.field == "REF_QTY") {
        return false;
      } else {
        return true;
      }
    }
  },

  onRenderer_GridColumn01: function (value, meta, rec) {
    var me = this;

    var INPUT_QTY = rec.get("INPUT_QTY");
    var OUTPUT_QTY = rec.get("OUTPUT_QTY");
    if (rec.get("CELL_FLAG") == "1") {
      meta.tdStyle = "background-color: #cccccc !important;";
    } else {
    }

    return Ext.util.Format.number(value, "0,000.00");
  },

  onRenderer_GridColumn02: function (value, meta, rec) {
    var me = this;

    var REF_QTY = rec.get("REF_QTY");
    if (rec.get("CELL_FLAG2") == "1") {
      meta.tdStyle = "background-color: #cccccc !important;";
    } else {
    }

    return Ext.util.Format.number(value, "0,000.00");
  },

  onRenderer_GridColumn03: function (value, meta, rec) {
    var me = this;
    var grid = me.getView().down("#grid_01");
    var models = grid.getStore().getRange();
    grid.columns[14].setText(
      "기준일자재고 <br> (" + Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Y-m-d") + ")"
    );
    grid.columns[17].setText(
      "반영재고 <br> (" + Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Y-m-d") + ")"
    );
    return Ext.util.Format.number(value, "0,000.00");
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onRowCopy()
   * 내용설명 : 분할
   *-------------------------------------------------------------------------*/
  onRowCopy: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);

    var data = grid.getSelectionModel().getSelection()[0];
    var store = grid.getStore();

    //		var form = me.getView().down('#form_Main').getForm();

    var grid_Material = me.getView().down("#grid_01");
    var sm = grid_Material.getSelectionModel().getSelection()[0];

    //		if (Number(data.get('REVISION_SEQ')) != Number(sm.get('REVISION_SEQ'))) {
    //			return;
    //		}
    var record = {
      //조회쿼리 기준으로 세팅함.
      FACTORY_CODE: sm.get("FACTORY_CODE"),
      ORDER_NO: sm.get("ORDER_NO"),
      ORDER_SEQNO: sm.get("ORDER_SEQNO"),
      CUSTOMER_CODE: sm.get("CUSTOMER_CODE"),
      ORDER_DATE: sm.get("ORDER_DATE"),
      ORDER_EMP_NAME: sm.get("ORDER_EMP_NAME"),
      STATUS_GBN: sm.get("STATUS_GBN"),
      CUSTOMER_NAME: sm.get("CUSTOMER_NAME"),
      MATERIAL_CODE: sm.get("MATERIAL_CODE"),
      MATERIAL_NAME: sm.get("MATERIAL_NAME"),
      MATERIAL_SPEC: sm.get("MATERIAL_SPEC"),
      MANUFACTORY: sm.get("MANUFACTORY"),
      PART_NO: sm.get("PART_NO"),
      LOT_FLAG: sm.get("LOT_FLAG"),
      UNIT_NAME: sm.get("UNIT_NAME"),
      ORDER_QTY: sm.get("ORDER_QTY"),
      UNIT_QTY: sm.get("UNIT_QTY"),
      DELIVERY_DATE: sm.get("DELIVERY_DATE"),
      FAKE_INPUT_QTY: Number(sm.get("FAKE_INPUT_QTY")) / 2,
      FAKE_INPUT_UPRICE: sm.get("FAKE_INPUT_UPRICE"),
      FAKE_INPUT_AMOUNT: Number(sm.get("FAKE_INPUT_AMOUNT")) / 2,
      ORDER_UPRICE: sm.get("ORDER_UPRICE"),
      ORDER_AMOUNT: sm.get("ORDER_AMOUNT"),
      WAREHOUSE_CODE: sm.get("WAREHOUSE_CODE"),
      WAREHOUSE_NAME: sm.get("WAREHOUSE_NAME"),
      USE_CODE: sm.get("USE_CODE"),
      USE_NAME: sm.get("USE_NAME"),
      ACDFNM: sm.get("ACDFNM"),
      T_ORDER_NO: sm.get("T_ORDER_NO"),
      T_ORDER_HISTNO: sm.get("T_ORDER_HISTNO"),
      T_ORDER_SEQNO: sm.get("T_ORDER_SEQNO"),
      T_ORDER_ORIGIN_FLAG: sm.get("T_ORDER_ORIGIN_FLAG"),
      T_ITEM_CODE: sm.get("T_ITEM_CODE"),
      T_ITEM_NAME: sm.get("T_ITEM_NAME"),
      CF_FLAG: sm.get("CF_FLAG"),
      DRAWING_NO: sm.get("DRAWING_NO"),
      ADV_PAY: sm.get("ADV_PAY"),
      PLANT_CODE: sm.get("PLANT_CODE"),
      PLANT_NAME: sm.get("PLANT_NAME"),
      PURCHASE_REQ_NO: sm.get("PURCHASE_REQ_NO"),
      NGD_QTY: sm.get("NGD_QTY"),
      OUT_MAT_CNT: sm.get("OUT_MAT_CNT"),
      INSPECTFLAG: sm.get("INSPECTFLAG"),
      CURRENCY_CODE: sm.get("CURRENCY_CODE"),
      CURRENCY_RATE: sm.get("CURRENCY_RATE"),
      CODE_NAME_FULL: sm.get("CODE_NAME_FULL"),
      ORDER_FUPRICE: sm.get("ORDER_FUPRICE"),
      REMARK: sm.get("REMARK"),
      FAKE_INPUT_NO: sm.get("FAKE_INPUT_NO"),
      FAKE_INPUT_SEQNO: sm.get("FAKE_INPUT_SEQNO"),
      FAKE_FLAG: sm.get("FAKE_FLAG"),
      INSPECT_CONF_FLAG: sm.get("INSPECT_CONF_FLAG"),
      INPUT_FLAG: sm.get("INPUT_FLAG"),

      EXPIRE_DATE: sm.get("EXPIRE_DATE"),
      MANUFACTURE_DATE: sm.get("MANUFACTURE_DATE"),
      SYSTEM_LOT_NO: "",
      VIEW_LOT_NO: "",
    };

    store.insert(rowIndex + 1, record);

    //		onCellEditFocus2(rowIndex+1, 6, grid.ownerGrid);

    //		store.each(function(record, index) {
    //
    //			record.set('OPMAN_CODE', gUserId);
    //			record.set('IUD', 'IU');
    //
    //		});
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onDelete()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onDelete: function () {
    var me = this;
    var isThare = false;

    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();

    isThere = false;
    isThere = false;
    store.each(function (record) {
      if (record.get("CHECK_FLAG")) {
        isThere = true;
        return;
      }
    });

    if (!isThere) {
      showToast("알림", "삭제할 대상을 선택하세요.");
      return;
    }

    //실제 DB에 삭제하진 않고 레코드를 지우는 것만 수행
    store.each(function (record) {
      if (record.get("CHECK_FLAG")) {
        record.set("FACTORY_CODE", gFactoryCode);
        record.set("IRU", "D");

        store.remove(record);
      }
    });

    store.sync({
      params: {
        IRU: "D",
      },
      success: function () {
        showToast("알림", "삭제가 완료 되었습니다.");
        return;
      },
      callback: function () {
        store.reload();
        return;
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onClearTrigger()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onClearTrigger: function (field) {
    var me = this;

    var grid = field.up("grid");

    switch (field.itemId) {
      case "tf_Search": {
        me.onRemove_FieldValue(field);
        break;
      }
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onRemove_FieldValue()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onRemove_FieldValue: function (field) {
    var me = this;

    if (field.itemId == "tfCustName") {
      me.getView().down("#tfCustCode").setValue("");
      me.getView().down("#tfCustName").setValue("");
    }
    field.setValue("");
  },

  onExcel: function () {
    var me = this;
    var grid = me.getView().down("#grid_01");
    var store = grid.getStore();
    var val = new Date();
    var sDuymd = Ext.util.Format.date(val, "Ymd");
    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: "xlsx",
        fileName: sDuymd + "_재고조정.xlsx",
        includeSummary: true,
      });
    } else {
      showToast("알림", "조회된 내용이 없습니다.");
      return;
    }
  },
});
