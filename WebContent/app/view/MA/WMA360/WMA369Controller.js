Ext.define("iPlusERP.view.MA.WMA360.WMA369Controller", {
    extend: "Ext.app.ViewController",
    alias: "controller.WMA369Controller",
    rSelect: 0,
    isThere: true,

    init: function () {
        this.control({
            "WMA369 button": {
                click: "onBtnClick",
            },
            "WMA369 textfield": {
                keyup: this.onKeyPress,
            },
            "WMA369 #tf_Search": {
                change: this.onChange,
            },
            "WMA369 textfield ": {
                keyup: this.onKeyUp,
            },
        });

        this.onInit();
    },
    onClearTriggerClick: function (field) {
        var me = this;

        field.setValue();
        field.getTrigger("clear").hide();
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onKeyPress()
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
        console.log(btn.itemId);
        switch (btn.itemId) {
            case "btn_OptionApply": {
                me.onView_OptionField(btn);
                break;
            }
            case "btn_OptionReset": {
                me.onReset_OptionField(btn);
                break;
            }
            case "btn_Apply": {
                me.onBtn_Menu_Click(btn);
                break;
            }
            case "btn_Search": {
                me.onView_SearchField(btn);
                break;
            }
            case "btn_SearchReset": {
                me.onReset_SearchField(btn); // 검색어 초기화
                break;
            }
            case "btn_onView_grid03": {
                me.onView_03(btn);
                break;
            }
            case "btn_OptionApply01": {
                me.onView_OptionField(btn);
                break;
            }
            case "btn_OptionReset01": {
                me.onReset_OptionField01(btn);
                break;
            }
            case "btn_Apply01": {
                me.onBtn_Menu_Click(btn);
                break;
            }
            case "btn_onPrint_grid03": {
                // me.onView_03(btn);
                me.onPrint_grid03();
                break;
            }
        }
    },
    // 인쇄
    onPrint_grid03: function () {
        var me = this;

        var grid = me.getView().down('#grid_03'); // 출하내역 그리드
        const store = me.getViewModel().getStore('store_03');

        var form = document.getElementById('viewerForm_WMA369');
        var ACCOUNT_DATE_FR = Ext.util.Format.date(me.getView().down("#df_Search03_FromDate").getValue(), "Ymd");
        var ACCOUNT_DATE_TO = Ext.util.Format.date(me.getView().down("#df_Search03_ToDate").getValue(), "Ymd");
        var INPUT_DATE_FR = Ext.util.Format.date(me.getView().down("#df_Search04_FromDate").getValue(), "Ymd");
        var INPUT_DATE_TO = Ext.util.Format.date(me.getView().down("#df_Search04_ToDate").getValue(), "Ymd");
        var INPUT_GBN = me.getView().down("#cbo_InputGbn01").getValue();
        var grid02 = me.getView().down("#grid_02");
        var store02 = grid02.getStore();
        var customer = "";

        for (var i = 0; i < store02.getCount(); i++) {
            var rec = store02.getAt(i);
            if (rec.get("SELECT")) {
                customer = customer + "," + rec.get("CUSTOMER_CODE");
            }
        }

        // var custName = '';
        // var selectedCount = 0;


        // store02.each(function (rec) {
        //     if (rec.get("SELECT")) {
        //         if (custName === '') custName = rec.get("CUSTOMER_NAME");
        //         selectedCount++;
        //     }
        // });

        // if (selectedCount > 1) {
        //     custName += ' 외 ' + (selectedCount - 1) + '건';
        // }

        form.action = Ext.manifest.reportUrl + 'MA/WMA300/WMA369_REPORT.jsp';
        form.target = 'viewerForm_WMA369';
        form.method = 'POST';
        form.FACTORY_CODE.value = gFactoryCode;
        form.ACCOUNT_DATE_FR.value = ACCOUNT_DATE_FR;
        form.ACCOUNT_DATE_TO.value = ACCOUNT_DATE_TO;
        form.INPUT_DATE_FR.value = INPUT_DATE_FR;
        form.INPUT_DATE_TO.value = INPUT_DATE_TO;
        form.CUSTOMER_CODE.value = customer;
        form.PLANT_CODE.value = '';
        form.WAREHOUSE_CODE.value = '';
        form.INPUT_GBN.value = INPUT_GBN;

        // form.CUSTOMER_NAME.value = custName;
        form.submit();
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onReset_SearchField()
     * 내용설명 : 검색어 초기화
     *-------------------------------------------------------------------------*/
    onReset_SearchField: function (btn) {
        var me = this;

        btn.up("button").setText("검색어");
        me.getView().down("#searchCustName").setValue("");
        me.getView().down("#searchCustName").setCodeValue("");
        me.getView().down("#searchItemCode").setValue("");
        me.getView().down("#searchItemName").setValue("");
        me.getView().down("#searchItemSpec").setValue("");
        me.getView().down("#searchOrderNo").setValue("");
        me.getView().down("#searchInputNo").setValue("");
        me.getView().down("#searchInputVcNo").setValue("");
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onView_SearchField()
     * 내용설명 : 검색어 적용
     *-------------------------------------------------------------------------*/
    onView_SearchField: function (btn) {
        var me = this;

        var search1 = me.getView().down("#searchCustName").getValue(),
            search2 = me.getView().down("#searchItemCode").getValue(),
            search3 = me.getView().down("#searchItemName").getValue(),
            search4 = me.getView().down("#searchItemSpec").getValue(),
            search5 = me.getView().down("#searchOrderNo").getValue(),
            search6 = me.getView().down("#searchInputNo").getValue(),
            search6 = me.getView().down("#searchInputVcNo").getValue();
        if (search1 || search2 || search3 || search4 || search5 || search6) {
            btn.up("button").setText("검색어 설정됨");
        } else {
            btn.up("button").setText("검색어");
        }

        var menu = btn.up("toolbar").ownerCt;
        menu.hide();

        me.onView();
    },
    onBtn_Menu_Click: function (menu) {
        var me = this;

        var btn = menu.up("button");

        if (btn.itemId == "btn_SearchDate01") {
            me.onSet_BtnText(btn, "회계일", menu);
        } else if (btn.itemId == "btn_SearchDate02") {
            me.onSet_BtnText(btn, "입고일", menu);
        } else if (btn.itemId == "btn_SearchDate03") {
            me.onSet_BtnText(btn, "회계일", menu);
        } else if (btn.itemId == "btn_SearchDate04") {
            me.onSet_BtnText(btn, "입고일", menu);
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSet_BtnText()
     * 내용설명 : 요청일 세팅
     *-------------------------------------------------------------------------*/
    onSet_BtnText: function (btn, defaultText, menu) {
        var me = this;

        var settingDate = new Date(),
            fromDate = new Date(),
            toDate = new Date(),
            gubun = menu.gubun;

        if (gubun == "00") {
            settingText = defaultText;
            fromDate.setMonth(fromDate.getMonth() - 1);

            if (btn.itemId == "btn_SearchDate02" || btn.itemId == "btn_SearchDate03") {
                fromDate = null;
                toDate = null;
            }
        } else {
            if (gubun == "01") {
                fromDate.setDate(fromDate.getDate() - 1);
            } else if (gubun == "02") {
                fromDate.setDate(fromDate.getDate() - 7);
            } else if (gubun == "03") {
                fromDate.setMonth(fromDate.getMonth() - 1);
            } else if (gubun == "04") {
                fromDate.setFullYear(fromDate.getFullYear() - 1);
            } else if (gubun == "05") {
                fromDate = me
                    .getView()
                    .down("#" + btn.dfLink + "_FromDate")
                    .getValue();
                toDate = me
                    .getView()
                    .down("#" + btn.dfLink + "_ToDate")
                    .getValue();
                menu.ownerCt.hide();
            }

            me.getView()
                .down("#" + btn.dfLink + "_FromDate")
                .setValue(fromDate);
            me.getView()
                .down("#" + btn.dfLink + "_ToDate")
                .setValue(toDate);

            fromDate = me
                .getView()
                .down("#" + btn.dfLink + "_FromDate")
                .getValue();
            toDate = me
                .getView()
                .down("#" + btn.dfLink + "_ToDate")
                .getValue();

            settingText =
                defaultText +
                " " +
                Ext.util.Format.date(fromDate, "Y/m/d") +
                "~" +
                Ext.util.Format.date(toDate, "Y/m/d");
        }

        btn.setText(settingText);

        me.onView();
    },
    onView_OptionField: function (btn) {
        var me = this;

        //		var opt1 = me.getView().down('#cbo_MaterialFlag').getValue()
        var opt1 = me.getView().down("#cbo_Plant").getValue(),
            opt2 = me.getView().down("#cbo_WareHouse").getValue(),
            opt3 = me.getView().down("#cbo_MaterialFlag").getValue(),
            opt4 = me.getView().down("#cbo_InputGbn").getValue();

        if (opt1 || opt2 || opt3 || opt4) {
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
        me.getView().down("#cbo_Plant").setValue(null);
        me.getView().down("#cbo_WareHouse").setValue(null);
        me.getView().down("#cbo_MaterialFlag").setValue(null);
        me.getView().down("#cbo_InputGbn").setValue(2);
    },
    onReset_OptionField01: function (btn) {
        var me = this;
        btn.up("button").setText("선택사항");
        me.getView().down("#cbo_Plant01").setValue(null);
        me.getView().down("#cbo_WareHouse01").setValue(null);
        me.getView().down("#cbo_InputGbn01").setValue(2);
    },
    onView_OptionField01: function (btn) {
        var me = this;

        //		var opt1 = me.getView().down('#cbo_MaterialFlag').getValue()
        var opt1 = me.getView().down("#cbo_Plant01").getValue(),
            opt2 = me.getView().down("#cbo_WareHouse01").getValue(),
            opt3 = me.getView().down("#cbo_InputGbn01").getValue();

        if (opt1 || opt2 || opt3) {
            btn.up("button").setText("선택사항 설정됨");
        } else {
            btn.up("button").setText("선택사항");
        }

        var menu = btn.up("toolbar").ownerCt;
        menu.hide();

        me.onView();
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
            console.log("INPUT_FLAG true");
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
     * 이벤트명 : onBeforeEdit()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onBeforeEdit: function (editor, context, eOpts) {
        var me = this;

        var grid = me.getView().down("#grid_01");
        var sm = grid.getSelectionModel().getSelection()[0];

        console.log("onBeforeEdit");
        console.log(sm.get("INPUT_FLAG"));

        if (sm.get("INPUT_FLAG") == "1") {
            console.log("INPUT_FLAG true");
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
     * 이벤트명 : onInit(obj)
     * 내용설명 : 초기값 설정
     *-------------------------------------------------------------------------*/
    onInit: function () {
        var me = this;

        // me.onSetCombo_Factory();
        me.onSetPanel_MaterialFlag();
        me.onSetPanel_Warehouse();
        me.onSetPanel_Warehouse01();
        me.getView().down("#cbo_Plant").setValue(null);
        me.getView().down("#cbo_Plant01").setValue(null);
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
    // onSetCombo_Factory: function () {
    //     var me = this;

    //     var store = this.getViewModel().getStore("cboStore_Factory");
    //     store.load({
    //         params: {
    //             CODE_ID1: "301", // 사업장 코드
    //         },
    //         callback: function (records, operation, success) {
    //             if (success) {
    //                 me.getView().down("#cboFactory").setValue(gFactoryCode);
    //             }
    //         },
    //     });
    // },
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
                // field.getTrigger("clear")[value && value.length > 0 ? "show" : "hide"]();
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
    //    	console.log(field.itemId);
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

        console.log(c.itemId);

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
        } else if (c.itemId == "searchCustName") {
            var win;
            if (!win) {
                win = Ext.create("iPlusERP.view.common.window.AddCustomer");
                win.getController().pCtrl = me;
                win.getController().pLocation = c; // field(=textfield전체) 위치를 win창에 보내기
                win.getController().onSetSearchName(c.getValue());
                win.getController().pSingleFlag = true; //체크박스 추가
                win.getController().onView();
            }
            win.show();
        }
    },
    onKeyUp: function (field, event, eOpts) {
        var me = this;

        if (event.getKey() == event.ENTER) {
            switch (field.itemId) {
                case "searchCustName":
                    var win;
                    if (!win) {
                        win = Ext.create("iPlusERP.view.common.window.AddCustomer");
                        win.getController().pCtrl = me;
                        win.getController().pLocation = field; // field(=textfield전체) 위치를 win창에 보내기
                        win.getController().onSetSearchName(field.getValue());
                        win.getController().pSingleFlag = true; //체크박스 추가
                        win.getController().onView();
                    }
                    win.show();

                    break;
                case "tf_Search":
                    me.onView();
                    //					me.onKeyup_SearchActName(field, event, eOpts);
                    break;
            }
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
    onSetSingleCustomer: function (location, record) {
        // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
        var me = this;

        if (location.xtype == "textfield") {
            if (location.itemId == "searchCustName") {
                me.getView().down("#searchCustName").setCodeValue(record.get("CUSTOMER_CODE").trim());
                me.getView().down("#searchCustName").setValue(record.get("CUSTOMER_NAME").trim());

                me.onView_OptionField(me.getView().down("#btn_OptionApply"));
            }
        } else if (location.xtype == "gridpanel") {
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
        var tab = me.getView().down("#tabpanel_01").getActiveTab();

        switch (tab.itemId) {
            case "tab_01":
                me.onView_01();
                break;
            case "tab_02":
                me.onView_02();
                break;
        }
    },

    /*-------------------------------------------------------------------------
 * 이벤트명 : onView2(ptPlantCode,ptnYear)
 * 내용설명 : 사업부별 표준/실행원가에서 넘어온 경우
 *-------------------------------------------------------------------------*/
    onView2: function (ptPlantCode, ptnYear) {
        var me = this;

        var tab = me.getView().down("#tabpanel_01").getActiveTab();

        var year = ptnYear.substring(0, 4);
        var month = ptnYear.substring(4, 6);

        // Date 객체 (화면용)
        var firstDateObj = new Date(year, month - 1, 1);
        var lastDateObj = new Date(year, month, 0);

        var view = me.getView();
        var btn = view.down("#btn_SearchDate01");
        // 메뉴 인스턴스 강제 생성
        btn.showMenu();   // 핵심
        btn.hideMenu();
        var menu = btn.getMenu();   // 여기서 menu 인스턴스 생성됨

        menu.down("#df_Search01_FromDate").setValue(firstDateObj);
        menu.down("#df_Search01_ToDate").setValue(lastDateObj);


        view.down("#df_Search03_FromDate").setValue(firstDateObj);
        view.down("#df_Search03_ToDate").setValue(lastDateObj);
        view.down("#cbo_Plant").setValue(ptPlantCode);
        view.down("#cbo_Plant01").setValue(ptPlantCode);

        var fs1 = me.getView().down('#fs_DetailSearch01');
        var fs2 = me.getView().down('#fs_DetailSearch02');
        if (fs1) {
            fs1.setHidden(true);
        }
        if (fs2) {
            fs2.setHidden(true);
        }

        switch (tab.itemId) {
            case "tab_01":
                me.onView_01_2();
                break;
            case "tab_02":
                me.onView_02_2();
                break;
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onView_01()
     * 내용설명 : LOT별 재고현황
     *-------------------------------------------------------------------------*/
    onView_01: function () {
        var me = this;

        var grid = me.getView().down("#grid_01");
        var store = grid.getStore();

        var INPUT_DATE_FR = Ext.util.Format.date(me.getView().down("#df_Search02_FromDate").getValue(), "Ymd");
        var INPUT_DATE_TO = Ext.util.Format.date(me.getView().down("#df_Search02_ToDate").getValue(), "Ymd");

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                ACCOUNT_DATE_FR: Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd"),
                ACCOUNT_DATE_TO: Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd"),
                INPUT_DATE_FR: INPUT_DATE_FR,
                INPUT_DATE_TO: INPUT_DATE_TO,
                CUSTOMER_CODE: me.getView().down("#searchCustName").getCodeValue(),
                MATERIAL_CODE: me.getView().down("#searchItemCode").getValue(),
                MATERIAL_NAME: me.getView().down("#searchItemName").getValue(),
                MATERIAL_SPEC: me.getView().down("#searchItemSpec").getValue(),
                INPUT_VC_NO: me.getView().down("#searchInputVcNo").getValue(),
                INPUT_NO: me.getView().down("#searchInputNo").getValue(),
                ORDER_NO: me.getView().down("#searchOrderNo").getValue(),
                PLANT_CODE: me.getView().down("#cbo_Plant").getValue().toString(),
                MATERIAL_FLAG: me.getView().down("#cbo_MaterialFlag").getValue().toString(),
                WAREHOUSE_CODE: me.getView().down("#cbo_WareHouse").getValue().toString(),
                REGMAN_NAME: "",
                INPUT_GBN: me.getView().down("#cbo_InputGbn").getValue(),
                SEARCH_NAME: "",
                _dc: new Date().getTime(),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length === 0) {
                        return;
                    } else {
                    }
                } else {

                }
            },
        });
    },

    onView_01_2: function () {
        var me = this;

        var grid = me.getView().down("#grid_01");
        var store = me.getViewModel().getStore("store_01");

        var INPUT_DATE_FR = Ext.util.Format.date(me.getView().down("#df_Search02_FromDate").getValue(), "Ymd");
        var INPUT_DATE_TO = Ext.util.Format.date(me.getView().down("#df_Search02_ToDate").getValue(), "Ymd");

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                ACCOUNT_DATE_FR: Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd"),
                ACCOUNT_DATE_TO: Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd"),
                INPUT_DATE_FR: INPUT_DATE_FR,
                INPUT_DATE_TO: INPUT_DATE_TO,
                CUSTOMER_CODE: me.getView().down("#searchCustName").getCodeValue(),
                MATERIAL_CODE: me.getView().down("#searchItemCode").getValue(),
                MATERIAL_NAME: me.getView().down("#searchItemName").getValue(),
                MATERIAL_SPEC: me.getView().down("#searchItemSpec").getValue(),
                INPUT_VC_NO: me.getView().down("#searchInputVcNo").getValue(),
                INPUT_NO: me.getView().down("#searchInputNo").getValue(),
                ORDER_NO: me.getView().down("#searchOrderNo").getValue(),
                PLANT_CODE: me.getView().down("#cbo_Plant").getValue().toString(),
                MATERIAL_FLAG: me.getView().down("#cbo_MaterialFlag").getValue().toString(),
                WAREHOUSE_CODE: me.getView().down("#cbo_WareHouse").getValue().toString(),
                REGMAN_NAME: "",
                INPUT_GBN: me.getView().down("#cbo_InputGbn").getValue(),
                SEARCH_NAME: "",
                _dc: new Date().getTime(),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length === 0) {
                        console.log("자료없음");
                        return;
                    } else {
                        console.log("성공");
                    }
                } else {
                    console.log("조회실패");
                }
            },
        });
    },

    onView_02: function () {
        var me = this,
            grid = me.getView().down("#grid_02"),
            store = grid.getStore();
        var grid_01 = me.getView().down("#grid_03");
        var store_01 = grid_01.getStore();

        var INPUT_DATE_FR = Ext.util.Format.date(me.getView().down("#df_Search04_FromDate").getValue(), "Ymd");
        var INPUT_DATE_TO = Ext.util.Format.date(me.getView().down("#df_Search04_ToDate").getValue(), "Ymd");

        store_01.removeAll();
        store_01.clearData();

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                ACCOUNT_DATE_FR: Ext.util.Format.date(me.getView().down("#df_Search03_FromDate").getValue(), "Ymd"),
                ACCOUNT_DATE_TO: Ext.util.Format.date(me.getView().down("#df_Search03_ToDate").getValue(), "Ymd"),
                INPUT_DATE_FR: INPUT_DATE_FR,
                INPUT_DATE_TO: INPUT_DATE_TO,
                CUSTOMER_CODE: "",
                PLANT_CODE: me.getView().down("#cbo_Plant01").getValue().toString(),
                WAREHOUSE_CODE: me.getView().down("#cbo_WareHouse01").getValue().toString(),
                INPUT_GBN: me.getView().down("#cbo_InputGbn01").getValue(),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length === 0) {
                        return;
                    } else {
                        grid.getView().refresh();
                    }
                }
            },
        });
    },

    onView_02_2: function () {
        var me = this;
        var grid = me.getView().down("#grid_02");
        var store = me.getViewModel().getStore("store_02");

        var INPUT_DATE_FR = Ext.util.Format.date(me.getView().down("#df_Search04_FromDate").getValue(), "Ymd");
        var INPUT_DATE_TO = Ext.util.Format.date(me.getView().down("#df_Search04_ToDate").getValue(), "Ymd");

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                ACCOUNT_DATE_FR: Ext.util.Format.date(me.getView().down("#df_Search03_FromDate").getValue(), "Ymd"),
                ACCOUNT_DATE_TO: Ext.util.Format.date(me.getView().down("#df_Search03_ToDate").getValue(), "Ymd"),
                INPUT_DATE_FR: INPUT_DATE_FR,
                INPUT_DATE_TO: INPUT_DATE_TO,
                CUSTOMER_CODE: "",
                PLANT_CODE: me.getView().down("#cbo_Plant01").getValue().toString(),
                WAREHOUSE_CODE: me.getView().down("#cbo_WareHouse01").getValue().toString(),
                INPUT_GBN: me.getView().down("#cbo_InputGbn01").getValue(),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length === 0) {
                        return;
                    } else {
                        grid.getView().refresh();
                    }
                }
            },
        });
    },
    onView_03: function () {
        var me = this,
            grid = me.getView().down("#grid_03"),
            store = grid.getStore();
        var store01 = me.getView().down("#grid_02").getStore();
        var customer = "";

        for (var i = 0; i < store01.getCount(); i++) {
            var rec = store01.getAt(i);
            if (rec.get("SELECT")) {
                console.log(rec.get("SELECT"));
                customer = customer + "," + rec.get("CUSTOMER_CODE");
            }
        }
        if (customer == "") {
            Ext.Msg.alert(replaceLocale("알림"), replaceLocale("고객사를 선택해주세요."));
            return;

        }
        var ACCOUNT_DATE_FR = Ext.util.Format.date(me.getView().down("#df_Search03_FromDate").getValue(), "Ymd");
        var ACCOUNT_DATE_TO = Ext.util.Format.date(me.getView().down("#df_Search03_ToDate").getValue(), "Ymd");
        var INPUT_DATE_FR = Ext.util.Format.date(me.getView().down("#df_Search04_FromDate").getValue(), "Ymd");
        var INPUT_DATE_TO = Ext.util.Format.date(me.getView().down("#df_Search04_ToDate").getValue(), "Ymd");

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                ACCOUNT_DATE_FR: ACCOUNT_DATE_FR,
                ACCOUNT_DATE_TO: ACCOUNT_DATE_TO,
                INPUT_DATE_FR: INPUT_DATE_FR,
                INPUT_DATE_TO: INPUT_DATE_TO,
                CUSTOMER_CODE: customer,
                PLANT_CODE: me.getView().down("#cbo_Plant01").getValue().toString(),
                WAREHOUSE_CODE: me.getView().down("#cbo_WareHouse01").getValue().toString(),
                INPUT_GBN: me.getView().down("#cbo_InputGbn01").getValue(),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length === 0) {
                        return;
                    } else {
                        grid.getView().refresh();
                    }
                }
            },
        });
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSetPanel_MaterialFlag()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onSetPanel_MaterialFlag: function () {
        var me = this;

        var store = this.getViewModel().getStore("panelStore_MaterialFlag");
        store.load({
            params: {
                TAC_CODE: "A0403",
                DR_CR_FLAG: "0",
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSetPanel_Warehouse()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onSetPanel_Warehouse: function () {
        var me = this;

        var store = this.getViewModel().getStore("panelStore_WareHouse");
        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                TYPE_FLAG: "1,3",
                NOT_USE_FLAG: "0",
                SEARCH_NAME: "",
                NOW_QTY_FLAG: "1",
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
    onSetPanel_Warehouse01: function () {
        var me = this;

        var store = this.getViewModel().getStore("panelStore_WareHouse01");
        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                TYPE_FLAG: "1,3",
                NOT_USE_FLAG: "0",
                SEARCH_NAME: "",
                NOW_QTY_FLAG: "1",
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
     * 이벤트명 : onEdit()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onEdit: function (editor, context, eOpts) {
        var me = this;
        console.log(context.grid.itemId);

        if (context.grid.itemId == "grid_01") {
            console.log("aaa : " + context.record.get("INSPECT_CONF_FLAG"));
            console.log("bbb : " + context.record.get("INSPECT_FLAG"));
            if (context.record.get("INSPECT_FLAG") == false && context.record.get("INSPECT_CONF_FLAG") == false) {
                if (context.field == "FAKE_INPUT_QTY" || context.field == "FAKE_INPUT_UPRICE") {
                    var qty = context.record.get("FAKE_INPUT_QTY");
                    var uprice = context.record.get("FAKE_INPUT_UPRICE");

                    console.log(qty);
                    console.log(uprice);
                    context.record.set("FAKE_INPUT_AMOUNT", qty * uprice);

                    context.record.set("CHECK_FLAG", true);
                }
            } else {
                if (context.record.get("INSPECT_FLAG") == true) {
                    showToast("알림", "수입검사가 진행된 건입니다.");
                    return;
                }
                if (context.record.get("INPUT_CONF_FLAG") == true) {
                    showToast("알림", "입고검사가 진행된 건입니다.");
                    return;
                }
            }
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onRegCheck()
     * 내용설명 : 저장시 유효성 검사
     *-------------------------------------------------------------------------*/
    onRegCheck: function (grid) {
        //유효성 검사
        var me = this;
        var chkCnt = 0;

        var grid = me.getView().down("#grid_01");
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            if (record.get("CHECK_FLAG") == "1") {
                if (record.get("FAKE_INPUT_QTY") == 0) {
                    showToast("알림", "가입고 수량이 0입니다.");
                    isThere = false;
                    return;
                }

                chkCnt++;
            }
        }

        if (chkCnt == 0) {
            isThere = false;
            showToast("알림", "처리할 가입고건을 선택하여 주십시요.");
            return;
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onReg()
     * 내용설명 : 저장
     *-------------------------------------------------------------------------*/
    onReg: function () {
        var me = this;

        //		var FAKE_INPUT_DATE = Ext.util.Format.date(me.getView().down('#dtFakeInpupDate').getValue(), 'Ymd');
        //		var store_01 = Ext.getStore('common.store_Function');
        //		store.load({
        //			url: Ext.manifest.api_url + '/com/common/jvStoreMax_MainNo',
        //			params: {
        //				TABLE : 'TLT101',
        //	        	 MAIN_COLUMN : 'SYSTEM_LOT_NO',
        //	        	 DATE : FAKE_INPUT_DATE
        //			},
        //			callback: function(records, op, success) {
        //				if (success) {
        //
        //				}else{
        //					return
        //				}
        //			}
        //		});

        var grid = me.getView().down("#grid_01");
        var store = grid.getStore();

        //유효성검사
        isThere = true;
        me.onRegCheck(grid);
        if (!isThere) {
            return;
        }

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);
            if (record.dirty) {
                console.log(i);
                record.set(
                    "FAKE_INPUT_DATE",
                    Ext.util.Format.date(me.getView().down("#dtFakeInpupDate").getValue(), "Ymd")
                );
                record.set("OPMAN_CODE", gUserId);
                record.set("EMP_CODE", gUserId);
                record.set("DEPT_CODE", gDeptCode);
                record.set("IRU", "IU");
            }
        }

        store.sync({
            success: function () {
                showToast("알림", "저장이 완료 되었습니다");
                console.log("store.sync");
                return;
            },
            callback: function () {
                store.reload();
                return;
            },
        });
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
        var grid = null,
            store = null,
            excel = { type: "xlsx", includeSummary: true };
        var subTitle = "";

        var itemId = me.getView().down("tabpanel").getActiveTab().itemId;

        if (itemId == "panel_01") {
            grid = me.getView().down("#grid_01");

            excel.title = "창고별 재고현황";
            excel.fileName = "창고별 재고현황.xlsx";
        } else if (itemId == "panel_02") {
            grid = me.getView().down("#grid_02");

            excel.title = "LOT별 재고현황" + subTitle;
            excel.fileName = "LOT별 재고현황" + subTitle + ".xlsx";
        } else if (itemId == "panel_03") {
            grid = me.getView().down("#grid_03");

            excel.title = "LOCATION 재고현황" + subTitle;
            excel.fileName = "LOCATION 재고현황" + subTitle + ".xlsx";
        }

        store = grid.getStore();

        if (store.getCount() > 0) {
            grid.saveDocumentAs(excel);
        } else {
            Ext.Msg.alert("알림", "데이터가 없습니다.");
        }
    },
});
