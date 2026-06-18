/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 출하처리등록[거래명세서 발행]
 * 파  일  명 : WSA405_CT.js
 * 작  성  자 : 
 * 작  성  일 : 
 * 수정이력 
 *    1.
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 출고처리등록[거래명세서 발행] controller
 ***************************************************************************/
Ext.define("iPlusERP.controller.SA.WSA400.WSA405_CT", {
  extend: "Ext.app.ViewController",
  alias: "controller.WSA405_CT",

  rSelect: 0,
  rSelectRecord: false,
  rCustCode: true,
  rState: 0,
  rSelectKey: false,

  init: function () {
    this.control({
      WSA405_VW: {
        boxready: "onBoxReady",
      },
      "WSA405_VW menu": {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      "WSA405_VW #grid_OutExe1": {
        select: this.onSelect,
        cellclick: "onCellClickMain",
      },
      "WSA405_VW #grid_OutExe1 checkcolumn": {
        beforecheckchange: this.onBeforeCheckChange,
        checkchange: this.onCheckChange,
      },
      "WSA405_VW #grid_OutExe2": {
        beforeedit: this.onBeforeEdit,
        edit: this.onEdit,
        cellclick: "onCellClick_CNT",
      },
      "WSA405_VW textfield": {
        keypress: this.onKeyPress,
      },
      "WSA405_VW button": {
        click: this.onBtn_Click,
      },
    });

  },

  onBoxReady: function () {
    var me = this;
  },

  // 입출고 마감일 알림
  onSet_ClosingDate: function () {
    var me = this;
    var store = me.getViewModel().getStore("store_ClosingDate");

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode, // 사업장 코드
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down("#tf_ClosingDate").setValue(records[0].get("FINISH_DAY").replace(/-/gi, ""));
          me.getView()
            .down("#tf_Info")
            .setValue(
              "<i class='fa fa-info-circle' aria-hidden='true'></i> 입출고 마감일은 " +
                records[0].get("FINISH_DAY") +
                " 입니다."
            );
        }
      },
    });
  },
  onSet_Plant: function () {
    var me = this;

    me.getView().down("#cboPlant").setValue(gPlantCode);
    me.getView().down("#cboPlant").originalValue = gPlantCode;
  },

  onSet_BeginValue: function () {
    var me = this;

    var form = me.getView().down("#form_Main");

    // 폼의 최초 세팅값을 다시 설정함.
    var fields = form.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.beginValue = field.originalValue;
      field.dirtyCls = "fieldDirtyCls01";
    });
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;
    if (event.getKey() === event.ENTER) {
      var btn = me.getView().down("#btn_Search");
      this.onView_SearchField(btn);
    }
  },

  // 신규 기능
  onNew: function () {
    var me = this;

    me.rSelectKey = false;
    me.rSelectRecord = false;
    me.rState = 0;  // 신규 상태로 변경 

    var form = me.getView().down("#form_Main");

    // 폼의 최초 세팅값을 다시 설정함.
    var fields = form.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.originalValue = field.beginValue;
    });

    form.getForm().reset();
    // me.getView().down('#df_SHIPPING_DATE').setValue(new Date());
    // me.onSet_ClosingDate(); // 입출고 마감일 설정

    var outStore = me.getViewModel().getStore("gridStore_OutExe2");
    if (outStore.getCount() > 0) {
      outStore.removeAll();
      outStore.clearData();
    }
  },

  // 조회 기능
  onView: function (batch) {
    var me = this;

    me.rSelectRecord = false;

    me.onView_Out1(batch);
    // me.onView_Out3();
  },

  onView_Out1: function (batch) {
    var me = this;

    var grid = me.getView().down("#grid_OutExe1");
    var store = me.getViewModel().getStore("gridStore_OutExe1");

    store.load({
      params: {
        SHIPPING_DATE_FROM: Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd"),
        SHIPPING_DATE_TO: Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd"),
        DELIVERY_DATE_FROM: me.getView().down("#df_Search02_ToDate").getValue()
          ? Ext.util.Format.date(me.getView().down("#df_Search02_ToDate").getValue(), "Ymd")
          : "",
        DELIVERY_DATE_TO: me.getView().down("#df_Search02_FromDate").getValue()
          ? Ext.util.Format.date(me.getView().down("#df_Search02_FromDate").getValue(), "Ymd")
          : "",
        SEARCH_CUST_NAME: me.getView().down("#serchCustName").getValue(),
        ITEM_CODE: me.getView().down("#SearchItem").getValue(),
        ITEM_NAME: me.getView().down("#SearchItemName").getValue(),
        ITEM_SPEC: me.getView().down("#SearchItemSpec").getValue(),
        DEPT_NAME: me.getView().down("#SearchDeptName").getValue(),
        CUST_ORDER_NO: me.getView().down("#SearchCustomerOrderNo").getValue(),
        ORDER_NO: me.getView().down("#serchOrderNo").getValue(),
        SHIPPING_NO: me.getView().down("#serchShippingNo").getValue(),
        SHIP_ORDER_NO: me.getView().down("#serchShipOrderNo").getValue(),
        ORDER_GBN: me.getView().down("#cboOrderGbn2").getValue().toString()
          ? me.getView().down("#cboOrderGbn2").getValue().toString()
          : "",
        PLANT_CODE: me.getView().down("#cboPlant").getValue()
          ? me.getView().down("#cboPlant").getValue().toString()
          : "",
        SEARCH_NAME: me.getView().down("#tf_Search").getValue() ? me.getView().down("#tf_Search").getValue() : "",
        SALES_CHARGE: me.getView().down("#tfSaleManCode").getValue()
          ? me.getView().down("#tfSaleManCode").getValue()
          : "",
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            me.onNew();
            return;
          }

          const findRecord = store.findRecord(
            "SHIPPING_NO",
            me.rSelectRecord ? me.rSelectRecord.get("SHIPPING_NO") : "",
            0,
            false,
            false,
            true
          );

          me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

          grid.setSelection(me.rSelectRecord);
          grid.getView().focusRow(me.rSelectRecord, true);

          if (batch !== "batch") {
            me.onNew();
          }
        }
      },
    });
  },

  onView_Out3: function () {
    var me = this;

    var store = me.getViewModel().getStore("gridStore_OutExe3");
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SHIPPING_NO: "",
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }
        }
      },
    });
  },

  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;

    // me.onNew();

    me.rSelect = index;
    me.rSelectRecord = record;
    // me.rCustCode = record.get('M_CUSTOMER_CODE');
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case "btn_Apply": {
        me.onBtn_Menu_Click(btn); // 접수일 적용
        break;
      }
      case "btn_Apply2": {
        me.onBtn_Menu_Click(btn); // 납기일 적용
        break;
      }
      case "btn_Search": {
        me.onView_SearchField(btn); // 검색어로 조회
        break;
      }
      case "btn_SearchReset": {
        me.onReset_SearchField(btn); // 검색어 초기화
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
      case "btn_MoveOutPlan": {
        // 출하처리 대상 적용 (Lot 선택)
        me.onBtn_MoveOutPlan(btn);
        break;
      }
      case "btn_RegOutExe": {
        me.onBtn_RegOutExe(btn);
        break;
      }
      case "btn_MoveOutItem": {
        // 거래명세서 발행 적용
        me.onBtn_MoveOutItem(btn);
        break;
      }
      case "btn_onViewShippingNo": {
        me.onBtn_onViewShippingNo(btn);
        break;
      }
      case 'btn_Move_WSA501_VW': {
        me.onMove_WSA501_VW(btn);
        break;
      }
      case 'btn_OptionAllReset': {
        me.onReset_OptionAllField(btn); // 옵션 초기화
        break;
      }
    }
  },

  onReset_OptionAllField: function (btn) {
    var me = this;

    const toolbar = btn.up('toolbar');
    const menus = [];

    toolbar.query('button').forEach(function (button) {
      if (button.menu) {
        // 1. 날짜 메뉴라면 gubun을 '00'으로 세팅하고 onSet_BtnText 호출
        if (button.dfLink) {
          me.onSet_BtnText(
              button,
              replaceLocale(button.text.split(' ')[0]),
              button.menu.items.items[0],
              true,
          );
        } else {
          menus.push(button.menu);
        }
      }
    });

    menus.forEach(function (menu) {
      menu.items.each(function (item) {
        if (item.isFormField) {
          item.setValue(item.originalValue);
        }
      });
    });

    toolbar.query('button').forEach(function (button) {
      if (button.ytype) {
        button.setText(replaceLocale(button.text.replace('설정됨', '')));
      }
    });

    me.onView();
  },

  onMove_WSA501_VW: function (btn) {
    var me = this;

    const outstore = me.getViewModel().getStore("gridStore_OutExe2");

    // 데이터 자체 없음
    if (outstore.getCount() === 0) {
      Ext.Msg.alert('알림', '선택된 항목이 없습니다.<br>거래처를 직접 선택해주세요');
      // return false;
    }

    var firstRecord = outstore.getAt(0);

    var tabPanel = Ext.getCmp('ContentPanel');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WSA501_VW');
    if (!childNode) {
      var xtype = onCreateTap('WSA501_VW', '세금계산서발행');
      tabPanel.getActiveTab().getController().onView3(firstRecord);
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP.getApplication().getController('Root').onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().onView3(firstRecord);
    });
  },

  // 출하처리 대상 적용(btn)
  onBtn_MoveOutItem: function (btn) {
    var me = this;
    var baseCustCode = null;
    var isValidCust = true;
    var selectGrid = me.getView().down("#grid_OutExe1"); // 상단 grid
    var selectStore = selectGrid.getStore();

    var outGrid = me.getView().down("#grid_OutExe2"); // 하단 거래명세서 상세 grid
    var outStore = outGrid.getStore();
    var sRec = [];

    var form = me.getView().down("#form_Main").getForm();

    var isThere = false;

    selectStore.each(function (rec) {
      if (rec.get("PRINT") === true) {
        var custCode = rec.get("M_CUSTOMER_CODE");
        if (!baseCustCode) {
          baseCustCode = custCode;
        } else if (baseCustCode !== custCode) {
          isValidCust = false;
          return false;
        }
        isThere = true;
      }
    });

    if (!isValidCust) {
      Ext.Msg.alert("알림", "같은 거래처만 출하처리대상에 적용이 가능합니다.");
      return;
    }

    if (!isThere) {
      Ext.Msg.alert("알림", "출하처리대상을 선택하세요.");
      return;
    }

    // 출하번호가 빈 값이 아닐 경우
    if (outStore.getCount() > 0) {
      outStore.removeAll();
      outStore.clearData();
    }
    me.rSelectKey = false;

    var arrayRecords = [];

    for (var j = 0; j < selectStore.getCount(); j++) {
      var rec = selectStore.getAt(j);

      if (rec.get("PRINT")) [sRec.push(rec.copy(null))];
    }

    for (var i = 0; i < selectStore.getCount(); i++) {
      var record = selectStore.getAt(i);
      var cRecord = record.copy(null);

      var recordShippingNo = record.get("SHIPPING_NO");

      // sRec 배열에 동일한 SHIPPING_NO가 있는지 확인
      var isShippingNoMatch = sRec.some(function (rec) {
        return rec.get("SHIPPING_NO") === recordShippingNo;
      });

      if (isShippingNoMatch) {
        //  cRecord.set('SHIPPING_QTY', me.rSelectRecord.get('ORDER_QTY'));
        //cRecord.set('SHIPPING_UPRICE', record.get('ORDER_PRICE'));
        // cRecord.set('SHIPPING_AMOUNT', record.get('ORDER_AMOUNT'));
        //cRecord.set('SHIPPING_TAX_AMOUNT', record.get('VAT_AMOUNT'));
        // cRecord.set('SHIPPING_DATE', Ext.util.Format.date(me.getView().down('#df_SHIPPING_DATE').getValue(), 'Ymd'));
        cRecord.set("STOCK_QTY", 0);

        // cRecord.set('SHIP_UNIT_QTY', cRecord.get('SHIP_UNIT_QTY'));
        // cRecord.set('SHIP_UNIT_QTY', record.get('ORDER_UNIT_QTY') - record.get('KI_SHIPPING_QTY')); // 출하량 = 출하계획량 - 기출하량(상단그리드)
        //cRecord.set('SHIPPING_QTY', record.get('KI_SHIPPING_QTY')); // 기출하량 = 기출하량(상단그리드)
        cRecord.set("STOCK_QTY", "");

        cRecord.set("LOT_NO", "");
        cRecord.set("SERIAL_SEQNO", "");
        cRecord.set("SERIAL_NO", "");
        cRecord.set("PRODUCT_SERIAL_NO", "");
        cRecord.set("WAREHOUSE_CODE", "");
        cRecord.set("WAREHOUSE_NAME", "");
        cRecord.set("WL_CODE", "");
        cRecord.set("WL_NAME", "");
        cRecord.set("SHIP_UNIT_QTY", record.get("SHIP_ORDER_QTY"), { dirty: false }); // 출하량 = 출하계획량 - 기출하량(상단그리드)
        cRecord.set("ENABLE_QTY", record.get("SHIP_ORDER_QTY") - record.get("SHIPPING_QTY"), { dirty: false }); // 출하량 = 출하계획량 - 기출하량(상단그리드)
        arrayRecords.push(cRecord);
      }
    }
    outStore.add(arrayRecords);

    //   outStore.each(function (record, index) {
    //     if (record.get('VAT_FLAG') == '1' && record.get('VAT_GBN') == '0') {
    //       record.set(
    //         'ORDER_AMOUNT',
    //         Math.round(((context.record.get('ORDER_PRICE') * context.record.get('SHIP_UNIT_QTY')) / 11) * 10)
    //       );
    //       record.set('VAT_AMOUNT', record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY') - record.get('ORDER_AMOUNT'));
    //       record.set('TOTAL_AMOUNT', record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY'));
    //     } else if (record.get('VAT_FLAG') == '1' && record.get('VAT_GBN') == '1') {
    //       record.set('ORDER_AMOUNT', Math.round(record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY')));
    //       record.set('VAT_AMOUNT', Math.round(record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY') * 0.1));
    //       record.set('TOTAL_AMOUNT', record.get('ORDER_AMOUNT') + record.get('VAT_AMOUNT'));
    //     } else {
    //       record.set('ORDER_AMOUNT', Math.round(record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY')));
    //       record.set('VAT_AMOUNT', 0);
    //       record.set('TOTAL_AMOUNT', record.get('ORDER_AMOUNT') + record.get('VAT_AMOUNT'));
    //     }
    //   });
  },

  // 출하처리대상 적용(Lot 선택) 버튼
  onBtn_MoveOutPlan: function (btn) {
    var me = this;

    if (!me.rSelectRecord) {
      Ext.Msg.alert("알림", "출하처리대상을 선택하세요.");
      return;
    }
    me.onMoveOutPlan();
    /*===========================================================
     ** 2024.01.19
     ** 유은조
     ** 로직변경으로 인한 주석처리
     *===========================================================*/
    // var win;
    // if (!win) {
    //   win = Ext.create('iPlusERP.view.SA.WSA400.WSA405_WIN01');
    //   win.getController().pCtrl = me;
    //   win.getController().pLocation = btn.up('grid');
    //   win.getController().pParam1 = me.rSelectRecord.get('MATERIAL_CODE'); // 품목코드
    //   win.getController().pParam2 = ''; // 창고코드
    //   win.getController().pParam3 = ''; // 사업장
    //   win.getController().pParam4 = '1'; // 창고구분
    // }
    // win.show();
    // win.getController().onView();
  },
  /**=============================================================
   **
   **=============================================================*/
  onMoveOutPlan: function () {
    var me = this;

    var selectGrid = me.getView().down("#grid_OutExe1"); // 상단 grid
    var selectStore = selectGrid.getStore();

    var outGrid = me.getView().down("#grid_OutExe2"); // 하단 출하처리 grid
    var outStore = outGrid.getStore();

    var form = me.getView().down("#form_Main").getForm();

    // 출하번호가 빈 값이 아닐 경우
    if (outStore.getCount() > 0) {
      outStore.removeAll();
      outStore.clearData();
    }

    me.rSelectKey = false;

    form.loadRecord(me.rSelectRecord);

    var arrayRecords = [];

    for (var i = 0; i < selectStore.getCount(); i++) {
      var record = selectStore.getAt(i);
      var cRecord = record.copy(null);
      if (record.get("PRINT")) {
        cRecord.set("SHIPPING_QTY", me.rSelectRecord.get("ORDER_QTY"));
        cRecord.set("SHIPPING_UPRICE", me.rSelectRecord.get("ORDER_PRICE"));
        cRecord.set("SHIPPING_AMOUNT", me.rSelectRecord.get("ORDER_AMOUNT"));
        cRecord.set("SHIPPING_TAX_AMOUNT", me.rSelectRecord.get("VAT_AMOUNT"));
        cRecord.set("SHIPPING_DATE", Ext.util.Format.date(me.getView().down("#df_SHIPPING_DATE").getValue(), "Ymd"));
        cRecord.set("STOCK_QTY", 0);

        // cRecord.set('SHIP_UNIT_QTY', cRecord.get('SHIP_UNIT_QTY'));
        cRecord.set("STOCK_QTY", "");
        cRecord.set("LOT_NO", "");
        cRecord.set("SERIAL_SEQNO", "");
        cRecord.set("SERIAL_NO", "");
        cRecord.set("PRODUCT_SERIAL_NO", "");
        cRecord.set("WAREHOUSE_CODE", "");
        cRecord.set("WAREHOUSE_NAME", "");
        cRecord.set("WL_CODE", "");
        cRecord.set("WL_NAME", "");

        arrayRecords.push(cRecord);
      }
    }

    outStore.add(arrayRecords);

    outStore.each(function (record, index) {
      if (record.get("VAT_FLAG") === "1" && record.get("VAT_GBN") === "0") {
        record.set(
          "ORDER_AMOUNT",
          Math.round(((context.record.get("ORDER_PRICE") * context.record.get("SHIP_UNIT_QTY")) / 11) * 10)
        );
        record.set("VAT_AMOUNT", record.get("ORDER_PRICE") * record.get("SHIP_UNIT_QTY") - record.get("ORDER_AMOUNT"));
        record.set("TOTAL_AMOUNT", record.get("ORDER_PRICE") * record.get("SHIP_UNIT_QTY"));
      } else if (record.get("VAT_FLAG") === "1" && record.get("VAT_GBN") === "1") {
        record.set("ORDER_AMOUNT", Math.round(record.get("ORDER_PRICE") * record.get("SHIP_UNIT_QTY")));
        record.set("VAT_AMOUNT", Math.round(record.get("ORDER_PRICE") * record.get("SHIP_UNIT_QTY") * 0.1));
        record.set("TOTAL_AMOUNT", record.get("ORDER_AMOUNT") + record.get("VAT_AMOUNT"));
      } else {
        record.set("ORDER_AMOUNT", Math.round(record.get("ORDER_PRICE") * record.get("SHIP_UNIT_QTY")));
        record.set("VAT_AMOUNT", 0);
        record.set("TOTAL_AMOUNT", record.get("ORDER_AMOUNT") + record.get("VAT_AMOUNT"));
      }
    });
  },
  /**=============================================================
   ** 가용 Lot 적용
   **=============================================================*/
  onSet_Lot: function (grid, pStore) {
    var me = this;

    var selectGrid = me.getView().down("#grid_OutExe1"); // 상단 grid
    var selectStore = selectGrid.getStore();

    var outGrid = me.getView().down("#grid_OutExe2"); // 하단 출하처리 grid
    var outStore = outGrid.getStore();

    var form = me.getView().down("#form_Main").getForm();

    if (form.findField("SHIPPING_NO").getValue() !== "") {
      // 출하번호가 빈 값이 아닐 경우
      if (outStore.getCount() > 0) {
        outStore.removeAll();
        outStore.clearData();
      }
    }
    //
    me.rSelectKey = false;

    form.loadRecord(me.rSelectRecord);

    var arrayRecords = [];
    var sumQty = 0;
    outStore.each(function (record) {});
    for (var i = 0; i < pStore.getCount(); i++) {
      var cRecord = me.rSelectRecord.copy(null);
      var record = pStore.getAt(i);

      if (record.get("SELECT")) {
        if (cRecord.get("ORDER_UNIT_QTY") > sumQty) {
          var searchRecord = outStore.findRecord("LOT_NO", record.get("LOT_NO"));

          if (!searchRecord) {
            cRecord.set("SHIPPING_QTY", me.rSelectRecord.get("ORDER_QTY"));
            cRecord.set("SHIPPING_UPRICE", me.rSelectRecord.get("ORDER_PRICE"));
            cRecord.set("SHIPPING_AMOUNT", me.rSelectRecord.get("ORDER_AMOUNT"));
            cRecord.set("SHIPPING_TAX_AMOUNT", me.rSelectRecord.get("VAT_AMOUNT"));

            cRecord.set(
              "SHIPPING_DATE",
              Ext.util.Format.date(me.getView().down("#df_SHIPPING_DATE").getValue(), "Ymd")
            );
            cRecord.set("STOCK_QTY", record.get("STOCK_QTY"));
            //cRecord.set('SHIPPING_QTY', me.rSelectRecord.get('KI_SHIPPING_QTY'));
            cRecord.set(
              "SHIP_UNIT_QTY",
              cRecord.get("SHIP_UNIT_QTY") <= record.get("STOCK_QTY")
                ? cRecord.get("SHIP_UNIT_QTY")
                : record.get("STOCK_QTY")
            );
            cRecord.set("LOT_NO", record.get("LOT_NO"));
            cRecord.set("SERIAL_SEQNO", record.get("LOT_NO"));
            // cRecord.set('SERIAL_NO', record.get('LOT_NO'));
            cRecord.set("SERIAL_NO", "");
            cRecord.set("PRODUCT_SERIAL_NO", record.get("LOT_NO"));
            cRecord.set("WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
            cRecord.set("WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
            cRecord.set("WL_CODE", record.get("WL_CODE"));
            cRecord.set("WL_NAME", record.get("WL_NAME"));
            arrayRecords.push(cRecord);

            sumQty += cRecord.get("SHIP_UNIT_QTY");
          }
        }
      }
    }

    outStore.add(arrayRecords);

    outStore.each(function (record, index) {
      if (record.get("VAT_FLAG") === "1" && record.get("VAT_GBN") === "0") {
        record.set(
          "ORDER_AMOUNT",
          Math.round(((context.record.get("ORDER_PRICE") * context.record.get("SHIP_UNIT_QTY")) / 11) * 10)
        );
        record.set("VAT_AMOUNT", record.get("ORDER_PRICE") * record.get("SHIP_UNIT_QTY") - record.get("ORDER_AMOUNT"));
        record.set("TOTAL_AMOUNT", record.get("ORDER_PRICE") * record.get("SHIP_UNIT_QTY"));
      } else if (record.get("VAT_FLAG") === "1" && record.get("VAT_GBN") === "1") {
        record.set("ORDER_AMOUNT", Math.round(record.get("ORDER_PRICE") * record.get("SHIP_UNIT_QTY")));
        record.set("VAT_AMOUNT", Math.round(record.get("ORDER_PRICE") * record.get("SHIP_UNIT_QTY") * 0.1));
        record.set("TOTAL_AMOUNT", record.get("ORDER_AMOUNT") + record.get("VAT_AMOUNT"));
      } else {
        record.set("ORDER_AMOUNT", Math.round(record.get("ORDER_PRICE") * record.get("SHIP_UNIT_QTY")));
        record.set("VAT_AMOUNT", 0);
        record.set("TOTAL_AMOUNT", record.get("ORDER_AMOUNT") + record.get("VAT_AMOUNT"));
      }
    });
  },

  // 저장 기능
  onReg: function (batchFlag) {
    var me = this;
    var selectCount = false;
 
  
    if (me.getView().down("#df_leaveDate").getValue() == null) {
      Ext.Msg.alert("알림", "송장일을 입력해주세요.");
      return;
    }
    const store = me.getViewModel().getStore("gridStore_OutExe2");

    // 인쇄랑 저장이랑 분리로 인해 주석처리
    // for (var i = 0; i < store.getCount(); i++) {
    //   var rec = store.getAt(i);
    //
    //   if (rec.get("BATCH_FLAG")) { //일괄발행
    //     selectCount = true;
    //   }
    // }

    // 데이터 유효성 체크
    if (!me.onCheckTSA403()) {
      return;
    }

    Ext.Ajax.request({
      method: "POST",
      url: Ext.manifest.api_url + "/com/SA/WSA400/jvWSA404_01_IUD",
      params: {
        TSA402VO: Ext.encode(me.onItemsTSA402(selectCount)), //상단 폼의 값
        TSA403VO: Ext.encode(me.onItemsTSA403(selectCount)), //하단 그리드의 값 여기서 지금 단가 저장이 안되는 현상이 벌어지는겨
      },
      success: function (response) {
        me.getView().getEl().unmask();
        var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
        if (obj && obj.success === "false") {
          Ext.MessageBox.show({
            title: TITLE_ERROR,
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }
        me.rSelectKey = obj.SERIAL_KEY;
        if (batchFlag !== "batch") {
          showToast(TITLE_INFO, MESSAGE_REG); //  일괄발행 인쇄 할 경우에도 저장 함수호출하여 저장하였습니다. 알림창 숨김
        }
        me.onView();
        // 인쇄, 저장 분리로 인한 주석처리
        // me.onView(batchFlag === "batch" ? "batch" : ""); //상단 그리드 hidden 처리로 인해 주석 처리(2024/12/22)
        // me.onView_OutMain(me.rSelectKey.split('/')[0], me.rSelectKey.split('/')[1], form);
        // me.onView_OutDetail(me.rSelectKey.split('/')[0], me.rSelectKey.split('/')[1]);
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  onRegPrint: function () {
    var me = this;

    const store = me.getViewModel().getStore("gridStore_OutExe2");
    const hasBatch = store.findBy(function (rec) {
      return rec.get('BATCH_FLAG') === true;
    }) !== -1;

    if (!hasBatch) {
      Ext.Msg.alert("알림", "선택된 데이터가 없습니다.");
      return;
    }

    if (me.getView().down("#df_leaveDate").getValue() == null) {
      Ext.Msg.alert("알림", "송장일을 입력해주세요.");
      return;
    }

    Ext.Ajax.request({
      method: "POST",
      url: Ext.manifest.api_url + "/com/SA/WSA400/jvWSA404_PRINT_IUD",
      params: {
        TSA403PRINTVO: Ext.encode(me.onItemsPrint()),
      },
      success: function (response) {
        me.getView().getEl().unmask();
        var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
        if (obj && obj.success === "false") {
          Ext.MessageBox.show({
            title: TITLE_ERROR,
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });


  },

  onCheckTSA403: function () {
    var me = this;
    const store = me.getViewModel().getStore("gridStore_OutExe2");

    // 데이터 자체 없음
    if (store.getCount() === 0) {
      Ext.Msg.alert("알림", "저장할 데이터가 없습니다.");
      return false;
    }

    // 체크된 행 존재 여부 확인
    var checkedCount = 0;

    store.each(function (rec) {
      if (rec.get("SELECT_CHECK") === true) {
        checkedCount++;
        return false; // 하나라도 있으면 중단
      }
    });

    if (checkedCount === 0) {
      Ext.Msg.alert("알림", "선택된 데이터가 없습니다.");
      return false;
    }

    // for (var i = 0; i < store.getCount(); i++) {
    //   var rec = store.getAt(i);
    //
    //   // 단가만 편집되도록 변경돼서 이 조건은 필요없음 (2024/12/20)
    //   // if (rec.get('SHIP_UNIT_QTY') > rec.get('ORDER_UNIT_QTY') - rec.get('SHIPPING_QTY')) {
    //   //     Ext.Msg.alert(replaceLocale('알림'), replaceLocale('출하량은 출하계획량 - 기출하량의 차를 초과할 수 없습니다.'));
    //   //     return false;
    //   // }
    // }

    return true;
  },

  // 출하처리 form 저장 [params]
  onItemsTSA402: function (selectCount) {
    var me = this;
    // const values = form.getValues();
    // values.IUD = 'IU';
    // values.OPMAN_CODE = gUserId;
    // values.FACTORY_CODE = gFactoryCode;
    // return values;

    let items = [];

    const store = me.getViewModel().getStore("gridStore_OutExe2");
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get("BATCH_FLAG") === selectCount) {
        record.set("SHIPPING_DATE2", Ext.util.Format.date(record.get("SHIPPING_DATE"), "Ymd")); // 출하일
        record.set("LEAVE_DATE2", Ext.util.Format.date(me.getView().down("#df_leaveDate").getValue(), "Ymd")); // 송장일
        record.set("FACTORY_CODE", gFactoryCode);
        record.set("OPMAN_CODE", gUserId);
        record.set("IUD", "IU");
        items.push(record.data);
      }
    }
    return items;
  },

  // tab => 출하처리 grid [params]
  onItemsTSA403: function (selectCount) {
    var me = this;
    let items = [];

    const store = me.getViewModel().getStore("gridStore_OutExe2");
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      // 체크 안 된 행은 스킵
      if (record.get("SELECT_CHECK") !== true) continue;

      record.set("FACTORY_CODE", gFactoryCode);
      record.set("SHIPPING_DATE2", Ext.util.Format.date(record.get("SHIPPING_DATE"), "Ymd")); // 출하일
      record.set("LEAVE_DATE2", Ext.util.Format.date(me.getView().down("#df_leaveDate").getValue(), "Ymd")); // 송장일
      record.set("OPMAN_CODE", gUserId);
      record.set("IUD", "IU");

      items.push(record.data);
      
    }
    return items;
  },

  onItemsPrint: function (){
    var me = this;
    let items = [];
    const store = me.getViewModel().getStore("gridStore_OutExe2");
    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);
      if (record.get("BATCH_FLAG") === true){
        record.set("FACTORY_CODE", gFactoryCode);
        record.set("LEAVE_DATE", Ext.util.Format.date(me.getView().down("#df_leaveDate").getValue(), "Ymd")); // 송장일
        record.set("OPMAN_CODE", gUserId);
        record.set("IUD", "IU");
        items.push(record.data);
      }
    }
    return items;
  },

  // 출하처리 디테일 저장
  onReg_OutDetail: function (mainKey, form) {
    var me = this;

    var grid = me.getView().down("#grid_OutExe2"); // 출하처리 GRID
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      rec.set("FACTORY_CODE", mainKey.split("/")[0]);
      rec.set("SHIPPING_NO", mainKey.split("/")[1]);
      rec.set("SHIPPING_DATE", Ext.util.Format.date(me.getView().down("#df_SHIPPING_DATE").getValue(), "Ymd"));
      rec.set("OPMAN_CODE", gUserId);
      rec.set("IUD", !rec.get("IUD") ? "IU" : "D");
    }

    store.sync({
      success: function () {
        showToast("알림", "저장 하였습니다.");

        me.onView();

        me.onView_OutMain(mainKey.split("/")[0], mainKey.split("/")[1], form);
        me.onView_OutDetail(mainKey.split("/")[0], mainKey.split("/")[1]);
      },
      callback: function () {},
    });
  },

  onOveralp_StoreDetail1: function () {
    var me = this;

    var isThere = true,
      SERIAL_NO = "";

    var grid = me.getView().down("#grid_OutExe2");
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      Ext.Ajax.request({
        url: Ext.manifest.api_url + "/com/SA/WSA400/jvWSA404_02_OVERLAP_SERIAL_NO",
        method: "GET",
        async: false,
        params: {
          CUSTOMER_CODE: record.get("M_CUSTOMER_CODE"),
          ITEM_CODE: record.get("MATERIAL_CODE"),
          SERIAL_NO: record.get("SERIAL_NO"),
        },
        success: function (response) {
          var obj = JSON.parse(response.responseText);

          if (Number(obj[0].CNT) > 0) {
            isThere = false;
            SERIAL_NO = record.get("SERIAL_NO");
            onCellEditFocusAlert(i, "SERIAL_NO", grid);
            return;
          }
        },
        failure: function () {
          Ext.Msg.alert(
            "알림",
            "SERIAL_NO 중복체크하는 중에 문제가 발생하였습니다.<br>계속 문제가 발생할 경우 관리자에게 문의하세요."
          );
          return;
        },
      });
    }

    if (!isThere) {
      Ext.Msg.alert("알림", "이 S/No(" + SERIAL_NO + ")가 이미 등록되어 있습니다.");
    }

    return isThere;
  },

  onOveralp_StoreDetail2: function () {
    var me = this;

    var grid = me.getView().down("#grid_OutExe2"); // 출하처리 grid
    var store = grid.getStore();

    var serialNo = "";
    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (i === 0) {
        serialNo =
          rec.get("M_CUSTOMER_CODE").trim() + "/" + rec.get("MATERIAL_CODE").trim() + "/" + rec.get("SERIAL_NO").trim();
      } else {
        if (
          serialNo ===
          rec.get("M_CUSTOMER_CODE").trim() + "/" + rec.get("MATERIAL_CODE").trim() + "/" + rec.get("SERIAL_NO").trim()
        ) {
          Ext.Msg.alert("알림", "출하처리(생산)에서 S/No가 중복해서 등록할 수 없습니다.");
          onCellEditFocusAlert(i, "SERIAL_NO", grid);
          return;
        }

        serialNo = rec.get("SERIAL_NO").trim();
      }
    }
    return true;
  },

  onChk_StoreOutExe2: function () {
    var me = this;

    var grid = me.getView().down("#grid_OutExe2"); // 출하처리 GRID
    var store = grid.getStore();

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get("SERIAL_NO") === "") {
        onCellEditFocusAlert(i, "SERIAL_NO", grid);
        return;
      }

      if (rec.get("SHIP_UNIT_QTY") > rec.get("STOCK_QTY")) {
        // 출하량 > 가용재고량
        Ext.Msg.alert("알림", "가용Lot재고량을 초과할 수 없습니다.");
        return;
      }
    }
    return true;
  },

  // 삭제기능
  onDelete: function () {
    var me = this;

    let isThere = false;
    let delItems = [];
    let items = [];
    var sCnt = 0;

    const store = me.getViewModel().getStore("gridStore_OutExe2"); // 출하처리 store

    // var CLOSING_DATE = me.getView().down('#tf_ClosingDate').getValue();
    // var SHIPPING_DATE_ORIGIN = me.getView().down('#tf_ShippingDate_Origin').getValue();

    // if (SHIPPING_DATE_ORIGIN <= CLOSING_DATE) {
    //     Ext.Msg.alert('알림', '입출고 마감일 이전 데이타는 삭제할 수 없습니다.');
    //     return;
    // }

    store.each(function (record) {
      if (record.get("DELETE")) {
        isThere = true;
        sCnt += 1;

        record.set("FACTORY_CODE", gFactoryCode);
        record.set("OPMAN_CODE", gUserId);
        record.set("IUD", "D");

        delItems.push(record);
        items.push(record.data);
      }
    });

    if (!isThere) {
      Ext.Msg.alert("알림", "삭제 대상을 선택하세요.");
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(MESSAGE_DELETE_GRID),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (mag) {
        if (mag === "yes") {
          me.onTSA403_DELETE();
        }
      },
    });
  },

  // 삭제 기능
  onTSA403_DELETE: function () {
    var me = this;

    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));
    var form = me.getView().down("#form_Main").getForm();

    Ext.Ajax.request({
      method: "POST",
      url: Ext.manifest.api_url + "/com/SA/WSA400/jvWSA404_02_IUD",
      params: {
        data: Ext.encode(me.onItemsTSA403_D()),
      },
      success: function (response) {
        
        me.getView().getEl().unmask();

        var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
        if (obj && obj.success === "false") {
          Ext.MessageBox.show({
            title: TITLE_ERROR,
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }

        showToast(TITLE_INFO, MESSAGE_DELETE);
        // me.onView();
        me.onView_OutMain(me.rSelectKey.split("/")[0], me.rSelectKey.split("/")[1], form);
        me.onView_OutDetail(me.rSelectKey.split("/")[0], me.rSelectKey.split("/")[1]);
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },

  // 삭제 [param]
  onItemsTSA403_D: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore("gridStore_OutExe2");

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get("DELETE")) {
        record.set("FACTORY_CODE", gFactoryCode);
        record.set("OPMAN_CODE", gUserId);
        record.set("SHIPPING_DATE2", Ext.util.Format.date(record.get("SHIPPING_DATE"), "Ymd")); // 출하일
        record.set("IUD", "D");
        items.push(record.data);
      }
    }
    return items;
  },

  // 출고처리 form
  onView_OutMain: function (factoryCoode, shippingNo) {
    var me = this;

    var store = me.getViewModel().getStore("formStore_OutExe");
    store.load({
      params: {
        FACTORY_CODE: factoryCoode,
        SHIPPING_NO: shippingNo,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }
          var form = me.getView().down("#form_Main").getForm();
          form.loadRecord(records[0]);
        }
      },
    });
  },

  // 출고처리 grid
  onView_OutDetail: function (factoryCode, shippingNo) {
    var me = this;
   
    var store = me.getViewModel().getStore("storeShippingNo");
    var outStore = me.getViewModel().getStore("gridStore_OutExe2");

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SHIPPING_DATE_FROM: "", //출고일 FROM
        SHIPPING_DATE_TO: "", //출고일 TO
        DELIVERY_DATE_FROM: "", //납기일 FROM
        DELIVERY_DATE_TO: "", //납기일 TO

        CUSTOMER_SEARCH_NAME: "", // 거래처명
        CONSIGNEE_SEARCH_NAME: "", // Consignee 명
        ITEM_CODE: "", // 품목코드
        ITEM_NAME: "", // 품목명
        MATERIAL_SPEC: "", // 규격
        DEPT_NAME: "", // 실적부서
        SALE_MAN: "", // 영업담당
        ORDER_NO: "", // 수주번호
        CUST_ORDERNO: "", // 고객발주번호
        SHIP_ORDERNO: "", // 출고의뢰번호
        SHIPPINGNO: shippingNo, // 출고번호
        PLANT_CODE: "", // 사업장
        ORDER_GBN: "", // 수주구분
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }
          outStore.removeAll();
          outStore.add(records);
        }
      },
    });
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up("button");

    if (btn.itemId === "btn_SearchDate01") {
      me.onSet_BtnText(btn, "출고일", menu);
    } else if (btn.itemId === "btn_SearchDate02") {
      me.onSet_BtnText(btn, "납기일", menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu, skipSearch) {
    var me = this;

    var settingDate = new Date(),
      toDate = new Date(),
      fromDate = new Date(),
      gubun = menu.gubun;

    if (gubun === "00") {
      settingText = defaultText;
      toDate.setMonth(toDate.getMonth() - 1);
      fromDate.setMonth(fromDate.getMonth() + 1);

      if (btn.itemId === "btn_SearchDate02") {
        toDate = null;
        fromDate = null;
      }
      me.getView()
        .down("#" + btn.dfLink + "_ToDate")
        .setValue(toDate);
      me.getView()
        .down("#" + btn.dfLink + "_FromDate")
        .setValue(fromDate);
    } else {
      if (gubun === "01") {
        toDate.setDate(toDate.getDate());
      } else if (gubun === "02") {
        toDate.setDate(toDate.getDate() - 7);
      } else if (gubun === "03") {
        toDate.setMonth(toDate.getMonth() - 1);
      } else if (gubun === "04") {
        toDate.setFullYear(toDate.getFullYear() - 1);
      } else if (gubun === "05") {
        toDate = me
          .getView()
          .down("#" + btn.dfLink + "_ToDate")
          .getValue();
        fromDate = me
          .getView()
          .down("#" + btn.dfLink + "_FromDate")
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down("#" + btn.dfLink + "_ToDate")
        .setValue(toDate);
      me.getView()
        .down("#" + btn.dfLink + "_FromDate")
        .setValue(fromDate);

      toDate = me
        .getView()
        .down("#" + btn.dfLink + "_ToDate")
        .getValue();
      fromDate = me
        .getView()
        .down("#" + btn.dfLink + "_FromDate")
        .getValue();

      settingText =
        defaultText + " " + Ext.util.Format.date(toDate, "Y/m/d") + "~" + Ext.util.Format.date(fromDate, "Y/m/d");
    }

    btn.setText(settingText);

    // 옵션 초기화 중이면 조회 안 함
    if (skipSearch === true) {
      return;
    }

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down("#serchCustName").getValue(),
      search2 = me.getView().down("#SearchItem").getValue(),
      search3 = me.getView().down("#SearchItemName").getValue(),
      search4 = me.getView().down("#SearchItemSpec").getValue(),
      search5 = me.getView().down("#SearchDeptName").getValue(),
      search6 = me.getView().down("#SearchCustomerOrderNo").getValue(),
      search7 = me.getView().down("#serchOrderNo").getValue(),
      search8 = me.getView().down("#serchShipOrderNo").getValue(),
      search9 = me.getView().down("#serchShippingNo").getValue();

    if (search1 || search2 || search3 || search4 || search5 || search6 || search7 || search8 || search9) {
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

    me.getView().down("#serchCustName").setValue("");
    me.getView().down("#SearchItem").setValue("");
    me.getView().down("#SearchItemName").setValue("");
    me.getView().down("#SearchItemSpec").setValue("");
    me.getView().down("#SearchDeptName").setValue("");
    me.getView().down("#SearchCustomerOrderNo").setValue("");
    me.getView().down("#serchOrderNo").setValue("");
    me.getView().down("#serchShipOrderNo").setValue("");
    me.getView().down("#serchShippingNo").setValue("");
  },

  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down("#cboPlant").getValue();
    var opt2 = me.getView().down("#cboOrderGbn2").getValue();
    // 	, opt3 = me.getView().down('#PROD_DEPT').getValue()
    // 	, opt4 = me.getView().down('#cboOrderGbn').getValue()
    // 	, opt4 = me.getView().down('#cbo_OrderGubun1').getValue()
    // 	, opt5 = me.getView().down('#cbo_OrderGubun2').getValue()
    // 	, opt6 = me.getView().down('#cbo_OrderGubun3').getValue();
    var opt7 = me.getView().down("#tfSaleManName").getValue();

    if (opt1 || opt2 || opt7) {
      //opt1 || opt2 || opt3 || opt4 || opt5 || opt6 ||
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

    me.getView().down("#cboPlant").setValue(null);
    // me.getView().down('#DELIVERY_WAY').setValue(null);
    // me.getView().down('#PROD_DEPT').setValue(null);
    // me.getView().down('#cbo_OrderGubun1').setValue(null);
    // me.getView().down('#cbo_OrderGubun2').setValue(null);
    // me.getView().down('#cbo_OrderGubun3').setValue(null);
    // me.getView().down('#cboOrderGbn').setValue(null);
    me.getView().down("#tfSaleManName").setValue(null);
    me.getView().down("#tfSaleManCode").setValue(null);
    me.getView().down("#cboOrderGbn2").setValue(null);
  },

  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up("button");
    if (!btn || !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up("button");
    if (!btn || !btn.ytype) {
      return;
    }

    if (item) {
      me.rClickField = item;
    }
  },

  onMenu_MouseOver: function (menu, item) {
    var me = this;

    var btn = menu.up("button");
    if (!btn || !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },

  onRenderer_OrderGbn: function (value) {
    var me = this;

    var store = this.getViewModel().getStore("storeCombo_OrderGbn2");
    if (value) {
      var record = store.findRecord("CODE_ID", value);
      if (record) {
        return record.get("CODE_NAME");
      }
    }
  },

  onBeforeCheckChange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    var me = this;
    var currentRecord = record.get("M_CUSTOMER_CODE"); //현재 선택된 거래처
  //me.rState = 0; // 이 선택된 거래처가 없는 상태
  //me.rState = 1; // 이 선택된 거래처가 있는 상태  
   // console.log('콘솔6:',eOpts)


    if (me.rState !== 0) {
      if (me.rCustCode !== currentRecord) {
        Ext.MessageBox.show({
          title: "알림",
          msg: "여러 거래처를 선택할 수 없습니다. <br>선택하신 거래처로 변경할까요?",
          buttons: Ext.Msg.YESNO,
          icon: Ext.MessageBox.WARNING,
          buttonText: {
            yes: "예(Y)",
            no: "아니요(N)",
          },
          fn: function (btn) {
            if (btn === "yes") {
              var grid = checkcolumn.view;
              var store = grid.getStore();

              me.rCustCode = currentRecord;
              me.rState = 1;

              me.onNew(); // 기존 선택 초기화 함수 (초기화 코드 확인 필요)

              record.set("PRINT", true, { dirty: false }); // 선택 행만 true
              store.each(function (r, index) {
                if (rowIndex !== index) {
                  r.set("PRINT", false, { dirty: false });
                }
              });

              grid.getSelectionModel().select(rowIndex);

              var outStore = me.getViewModel().getStore("gridStore_OutExe2");
              if (outStore.getCount() > 0) {
                outStore.removeAll();
                outStore.clearData();
              }
            } else {
            }
          },
        });

        return false; // 체크 방지
        //   }
      }
    } else {
      me.rCustCode = currentRecord;
      me.rState = 1;
    }
  },
  onCheckChange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
    var me = this;

    var grid = checkcolumn.view;
    var store = grid.getStore();
    var record = store.getAt(rowIndex);

    grid.getSelectionModel().select(rowIndex);

    if (checked) {
      me.rCustCode = record.get("M_CUSTOMER_CODE");
    } else {
      // me.rCustCode = false;
    }
    //======================================================
    var store1 = me.getView().down("#grid_OutExe1").getStore();
    var cnt = 0;
    store1.each(function (record, index) {
      if (record.get("PRINT") || record.get("PRINT") === "1") {
        cnt++;
      }
    });

  
    if (cnt === 0) {
      me.rState = 0;
    }
  },

  onRemove_OutExe: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);

    var store = grid.getStore();

    var sm = grid.getSelectionModel().getSelection()[0];

    sm.set("OPMAN_CODE", gUserId);
    sm.set("IUD", "D");

    store.remove(sm);

    Ext.Msg.alert(
      "알림",
      "선택하신 출하처리내역을 제거하였습니다.<br>변경사항을 반영하려면 [출하처리 저장]버튼을 클릭하여 저장하세요."
    );
  },

  onPrint: function () {
    var me = this;
    var batchFlag = false;
    var firstShippingNo = null;
    var hasDifferentShippingNo = false;
    var shippingno = "";
    var shippingseqno = "";
    var shippan_seq = "";
    var order_no = "";
    var order_seqno = "";
    var store = me.getViewModel().getStore("gridStore_OutExe2");

    // var form = me.getView().down('#form_Main').getForm(),
    //     values = form.getFieldValues();

    // if (values.SHIPPING_NO === '') {
    //     Ext.Msg.alert('알림', '거래명세서 출력 대상이 없습니다.');
    //     return;
    // }

    if (store.getCount() === 0) {
      Ext.Msg.alert("알림", "거래명세서 출력 대상이 없습니다.");
      return;
    }

    const hasBatch = store.findBy(function (rec) {
      return rec.get("BATCH_FLAG") === true;
    }) !== -1;

    if (!hasBatch) {
      Ext.Msg.alert("알림", "선택된 데이터가 없습니다.");
      return;
    }


    store.each(function (record, index) {
      var shippingNo = record.get("SHIPPING_NO");

      if (record.get("BATCH_FLAG")) {
        batchFlag = true;
      } else {
        if (index === 0) {
          firstShippingNo = shippingNo; // 첫 번째 레코드의 출고번호 저장
        } else if (shippingNo !== firstShippingNo) {
          hasDifferentShippingNo = true; // 다르면 플래그 true
        }
      }
    });

    store.each(function (rec) {
      // if (batchFlag === false || (batchFlag === true && rec.get("BATCH_FLAG") === batchFlag)) {
      if (rec.get("BATCH_FLAG")) {
        shippingno += rec.get("SHIPPING_NO") + ",";
        shippingseqno += rec.get("SHIPPING_SEQNO") + ",";
        shippan_seq += rec.get("SHIPPLAN_SEQ") + ",";
        order_no += rec.get("ORDER_NO") + ",";
        order_seqno += rec.get("ORDER_SEQNO") + ",";
      }
    });

    var form = document.getElementById("viewerForm_WSA405");

    Ext.MessageBox.show({
      title: replaceLocale("거래명세서 일괄발행"),
      msg: replaceLocale("선택한 항목을 일괄발행 하시겠습니까?"),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (btn) {
        if (btn === "yes") {
          // 일괄발행한 데이터 저장
          me.onRegPrint();
          me.onSetPrint(form, shippingno, shippan_seq, order_no, order_seqno, shippingseqno);
        }
      },
    });

    // if (batchFlag) {
    //   Ext.MessageBox.show({
    //     title: replaceLocale("거래명세서 일괄발행"),
    //     msg: replaceLocale("거래명세서 일괄발행 하시겠습니까?"),
    //     buttons: Ext.Msg.YESNO,
    //     icon: Ext.MessageBox.INFO,
    //     fn: function (btn) {
    //       if (btn === "yes") {
    //         // 일괄발행한 데이터 저장
    //         me.onRegPrint();
    //         // me.onSetPrint(form, shippingno, shippan_seq, order_no, order_seqno, shippingseqno);
    //       }
    //     },
    //   });
    // } else {
    //   // if (!hasDifferentShippingNo) {
    //   //     Ext.Msg.alert('알림', '하나의 출고번호만 인쇄할 수 있습니다.<br>대상을 다시 확인해주세요.');
    //   //     return;
    //   // }
    //   me.onSetPrint(form, shippingno, shippan_seq, order_no, order_seqno, shippingseqno);
    //   // }
    // }
  },

  //Print 설정 함수로 분리
  onSetPrint: function (form, shippingno, shippan_seq, order_no, order_seqno, shippingseqno) {
    var me = this;

    if (me.getView().down("#checkPdf").getValue()) {
      form.action = Ext.manifest.reportUrl + "SA/WSA400/WSA405_REPORT_PDF.jsp";
    } else {
      form.action = Ext.manifest.reportUrl + "SA/WSA400/WSA405_REPORT.jsp";
    }

    form.target = "viewerForm_WSA405";
    form.method = "POST";
    form.FACTORY_CODE.value = gFactoryCode;
    form.SHIPPING_NO.value = shippingno;
    form.SHIPPING_SEQNO.value = shippingseqno ? shippingseqno : "";
    form.SHIPPLAN_SEQ.value = shippan_seq ? shippan_seq : "";
    form.ORDER_NO.value = order_no ? order_no : "";
    form.ORDER_SEQNO.value = order_seqno ? order_seqno : "";
    form.submit();
  },

  onBtn_onViewShippingNo: function (btn) {
    var me = this;

    var win = Ext.create("iPlusERP.view.SA.SA400.WSA405_WIN02");
    win.getController().pCtrl = me;
    win.getController().pLocation = btn.up("grid");
    win.show();
    win.getController().onView();
  },

  onSetShippingNo: function (field, record) {
    var me = this;

    var store = me.getViewModel().getStore("storeShippingNo");
    var outStore = me.getViewModel().getStore("gridStore_OutExe2");

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        SHIPPING_DATE_FROM: "", //출고일 FROM
        SHIPPING_DATE_TO: "", //출고일 TO
        DELIVERY_DATE_FROM: "", //납기일 FROM
        DELIVERY_DATE_TO: "", //납기일 TO

        CUSTOMER_SEARCH_NAME: "", // 거래처명
        CONSIGNEE_SEARCH_NAME: "", // Consignee 명
        ITEM_CODE: "", // 품목코드
        ITEM_NAME: "", // 품목명
        MATERIAL_SPEC: "", // 규격
        DEPT_NAME: "", // 실적부서
        SALE_MAN: "", // 영업담당
        ORDER_NO: "", // 수주번호
        CUST_ORDERNO: "", // 고객발주번호
        SHIP_ORDERNO: "", // 출고의뢰번호
        SHIPPINGNO: record.get("SHIPPING_NO"), // 출고번호
        PLANT_CODE: "", // 사업장
        ORDER_GBN: "", // 수주구분
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }
          outStore.removeAll();
          outStore.add(records);
        }
      },
    });
  },

  onEdit: function (editor, context, eOpts) {
    var me = this;
    var record = context.record;

    // if (context.field == 'SHIP_UNIT_QTY') {
    //     if (record.get('VAT_FLAG') == '1' && record.get('VAT_GBN') == '0') {
    //         record.set('ORDER_AMOUNT', Math.round(((context.record.get('ORDER_PRICE') * context.record.get('SHIP_UNIT_QTY')) / 11) * 10));
    //         record.set('VAT_AMOUNT', record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY') - record.get('ORDER_AMOUNT'));
    //         record.set('TOTAL_AMOUNT', record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY'));
    //     } else if (record.get('VAT_FLAG') == '1' && record.get('VAT_GBN') == '1') {
    //         record.set('ORDER_AMOUNT', Math.round(record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY')));
    //         record.set('VAT_AMOUNT', Math.round(record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY') * 0.1));
    //         record.set('TOTAL_AMOUNT', record.get('ORDER_AMOUNT') + record.get('VAT_AMOUNT'));
    //     } else {
    //         record.set('ORDER_AMOUNT', Math.round(record.get('ORDER_PRICE') * record.get('SHIP_UNIT_QTY')));
    //         record.set('VAT_AMOUNT', 0);
    //         record.set('TOTAL_AMOUNT', record.get('ORDER_AMOUNT') + record.get('VAT_AMOUNT'));
    //     }
    // }
    // 단가를 편집할 경우
    if (context.field === "SHIPPING_UPRICE") {
      // 부가세가 없는 경우
      if (!record.get("VAT_INC_FLAG")) {
        record.set("SHIPPING_AMOUNT", record.get("SHIPPING_UPRICE") * record.get("SHIPPING_QTY")); // 공급가액
        record.set(
          "SHIPPING_TOTAMOUNT",
          parseInt(record.get("SHIPPING_AMOUNT")) + parseInt(record.get("SHIPPING_TAX_AMOUNT"))
        ); // 합계
      }
      // 부가세가 있는 경우
      else {
        record.set("SHIPPING_AMOUNT", record.get("SHIPPING_UPRICE") * record.get("SHIPPING_QTY")); // 공급가액
        record.set("SHIPPING_TAX_AMOUNT", record.get("SHIPPING_AMOUNT") * 0.1); // 세액
        record.set(
          "SHIPPING_TOTAMOUNT",
          parseInt(record.get("SHIPPING_AMOUNT")) + parseInt(record.get("SHIPPING_TAX_AMOUNT"))
        ); // 합계
      }
    }
  },

  onBeforeEdit: function (editor, context, eOpts) {
    // 그리드에서 출하등록(거래명세서)이 존재하면 그 row 수정 비활성화
    var me = this;

    var flag01 = context.record.get("TAX_FLAG");
    if (flag01 === "1") {
      return false;
    }
  },

  // grid_01  cellclick_CNT
  onCellClick_CNT: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    me.rSelectRecord = record;
    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

    if (dataIndex === "CNT") {
      me.onOpenWindowCNT(); // K/D 정보 win창 열기
    }
  },
  //
  // 수주출고진행현황 grid => K/D 정보 (win)
  onOpenWindowCNT: function (btn) {
    var me = this;

    if (me.rSelectRecord.get("CNT") === "설정됨") {
      // '설정됨'
      var win = Ext.create("iPlusERP.view.SA.WSA310.WSA312_WIN01_VW");
      win.getController().rSelectRecord = me.rSelectRecord;
      win.getController().rClickRecord = me.rSelectRecord;
      win.getController().rRegFlag = false;
      win.getController().rSearchFlag = false;
      win.show();
    }
  },
  // k/d 정보 조회
  // gridOrderList  cellclick_CNT
  onCellClickMain: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    me.rSelectRecord = record;
    const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;

    if (dataIndex == "CNT") {
      me.onOpenWindowCNT(); // K/D 정보 win창 열기
    }
  },

  // 수주현황 grid => K/D 정보 (win)
  onOpenWindowCNT: function (btn) {
    var me = this;

    if (me.rSelectRecord.get("CNT") === "설정됨" || me.rSelectRecord.get("DIVIDED")) {
      var win = Ext.create("iPlusERP.view.SA.WSA310.WSA312_WIN01_VW");
      win.getController().rSelectRecord = me.rSelectRecord;
      win.getController().rClickRecord = me.rSelectRecord;
      win.getController().rRegFlag = false;
      win.getController().rSearchFlag = false;

      win.show();
    }
  },
  // 선택사항 > 영업담당 win
  onOpenWindow: function (field) {
    var me = this;

    if (field.itemId === "tfSaleManName") {
      // 선택사항 > 영업담당
      const win = Ext.create("iPlusERP.view.common.window.AddUsers");

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = true; // 단일여부
      win.getController().pOverapFlag = false; // 중복여부

      win.show();
      win.setTitle("영업 담당 추가");
    }
  },
  // 선택사항 > 영업담당 win(2)
  onSetSingleUser: function (field, record) {
    var me = this;
    var btn = me.getView().down("#btn_OptionApply");

    me.getView().down("#tfSaleManName").setValue(record.get("BASE_NAME").trim());
    me.getView().down("#tfSaleManCode").setValue(record.get("EMPLOYEE_NO").trim());

    me.onView_OptionField(btn);
  },
  onKeyPress: function (field, event, options) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.getView().down("#btn_Search").click();
    }
  },
});
