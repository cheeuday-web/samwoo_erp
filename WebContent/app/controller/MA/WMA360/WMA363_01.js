Ext.define("iPlusERP.controller.MA.WMA360.WMA363_01", {
    extend: "Ext.app.ViewController",

    alias: "controller.WMA363_01",

    rSelect: 0,
    isThere: true,
    rSelectRecord: false,
    rCustCode: false,

    searchIndexArr: [], //계정명 검색에 사용되는 변수. index 배열
    searchStr: "", //검색한 문자열

    init: function () {
        this.control({
            WMA363_01: {
                boxready: "onBoxReady",
            },
            "WMA363_01 fieldset textfield": {
                change: this.onChange,
            },
            "WMA363_01 #grid_01": {
                cellclick: this.onCellClick_grid_01,
            },
            "WMA363_01 #grid_02": {
                edit: this.onEdit,
            },
            "WMA363_01 grid checkcolumn ": {
                beforecheckchange: this.onbeforecheckchange,
                checkchange: this.onCheckChange,
                headercheckchange: this.onHeaderCheckChange,
                beforeheadercheckchange: this.onBeforeHeaderCheckChange,
            },
            "WMA363_01 button": {
                click: "onBtn_Click",
            },
            "WMA363_01 grid textfield": {
                keydown: this.onKeydown_Grid,
            },
            "WMA363_01 textfield ": {
                keyup: this.onKeyUp,
            },
        });
    },

    // 거래처명(column) keyup
    onKeyUpCustomer: function (field, event) {
        var me = this;
        console.log("onKeyUpCustomer");
        if (event.getKey() == event.ENTER) {
            me.onOpenWindow(field);
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onBoxReady
     * 내용설명 : 초기값 설정
     *-------------------------------------------------------------------------*/
    onBoxReady: function () {
        var me = this;
        me.onSet_BeginValue();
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
    onCellClick_grid_01: function (table, td, cellIndex, record, tr, rowIndex, e, eOpts) {
        var me = this;

        me.getView().down("#form_Main").reset(); // 세부정보 폼 초기화
        var form = me.getView().down("#form_Main");
        me.rSelectRecord = record;
        var grid = me.getView().down("#grid_01"); // 그리드 참조
        var column = grid.getHeaderContainer().getHeaderAtIndex(cellIndex); // 클릭한 셀의 컬럼 정보
        var dataIndex = column.dataIndex;

        form.getForm().loadRecord(me.rSelectRecord);

        if (dataIndex == "INPUT_VC_NO") {
            me.rSelect = rowIndex;
            me.rCustCode = record.get("CUSTOMER_CODE");

            var input_vc_no = record.get("INPUT_VC_NO");
            me.onView_02(input_vc_no); // detail
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onEdit()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onEdit: function (editor, context, eOpts) {
        var me = this;
        var record = context.record;
        switch (context.field) {
            case "SETTLE_UNIT_QTY":
            case "INPUT_UPRICE":
                var settle_price = record.get("SETTLE_UNIT_QTY") * record.get("INPUT_UPRICE");
                var vat_price = settle_price * 0.1;
                record.set("SELECT_FLAG", true); // 체크박스를 선택 상태로 변경
                record.set("SETTLE_PRICE", settle_price);
                record.set("VAT_PRICE", vat_price);
                record.set("TOT_PRICE", settle_price + vat_price);
                break;
            case "VAT_PRICE":
                var settle_price = record.get("SETTLE_UNIT_QTY") * record.get("INPUT_UPRICE");
                record.set("TOT_PRICE", settle_price + record.get("VAT_PRICE"));
                break;
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onBeforeEdit()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onBeforeEdit: function (editor, context, eOpts) {
        var me = this;

        var grid = me.getView().down("#grid_02");
        var sm = grid.getSelectionModel().getSelection()[0];

        if (me.getView().down("#INPUT_VC_NO").getValue() == "") {
            showToast(
                replaceLocale("알림"),
                replaceLocale("수정할 수 없습니다") + "<br>" + replaceLocale("삭제후 등록하시기 바랍니다")
            );
            return false;
        } else {
            return true;
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onKeyUp()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onKeyUp: function (field, event, eOpts) {
        var me = this;

        if (event.getKey() == event.ENTER) {
            switch (field.itemId) {
                case "tfSallerName":
                    var win;
                    if (!win) {
                        // win = Ext.create("iPlusERP.view.common.window.AddCustomer");
                        // win.getController().pCtrl = me;
                        // win.getController().pLocation = field; // field(=textfield전체) 위치를 win창에 보내기
                        // win.getController().onSetSearchName(field.getValue());
                        // win.getController().pSingleFlag = true; //체크박스 추가
                        // win.getController().onView();
                        win = Ext.create("iPlusERP.view.common.window.AddCustomer");
                        win.getController().pCtrl = me;
                        win.getController().pLocation = field;
                        win.getController().onSetSearchName(field.getValue());
                        win.getController().rWinApplyFlag = true;
                        win.show();
                        win.setTitle("거래처 추가");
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

    onKeyup_SearchName: function (field, event, options) {
        var me = this;
        var grid = me.getView().down("#grid_01");
        var store = grid.getStore();

        if (event.getKey() != event.ENTER) {
            //Enter일 경우에만 동작
            return;
        }

        if (field.getValue() != me.searchStr) {
            //검색값이 변경되었다면 배열 초기화 및 검색값 재설정
            //change 이벤트의 반응속도가 느려서 별도의 searchStr 변수를 사용함.
            me.searchStr = field.getValue();
            me.searchIndexArr = [];

            grid.getView().bufferedRenderer.refreshView(0); //refresh 및 scroll 초기화
            grid.getView().bufferedRenderer.scrollTo(0);
        }

        if (me.searchIndexArr.length == 0) {
            //검색값이 변경되었을 경우 검색index를 생성한다.
            store.each(function (record) {
                var value = record.get("ACT_NAME");
                var result = me.strMarkRedPlus(field.getValue(), value);

                if (value != result) {
                    me.searchIndexArr.push(store.indexOf(record));
                }
            });

            if (me.searchIndexArr.length == 0) {
                //그래도 0이라면, 검색값을 찾지 못함. 종료.
                return;
            }
        } else {
            //첫번째 index를 맨 뒤로 보낸다. 그로인해 항상 0번째 인덱스를 이용해서 찾을 수 있음
            var tmp = me.searchIndexArr.shift();
            me.searchIndexArr.push(tmp);
        }

        grid.getView().bufferedRenderer.scrollTo(me.searchIndexArr[0]); //해당 위치로 스크롤 이동
        grid.getSelectionModel().select(me.searchIndexArr[0]); //선택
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
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSet_CUSTOMER()
     * 내용설명 : 구매처 선택후 세팅
     *-------------------------------------------------------------------------*/
    onSet_CUSTOMER: function (location, record) {
        // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
        var me = this;

        if (location.xtype == "textfield") {
            me.getView().down("#tfSallerCode").setValue(record.get("CUSTOMER_CODE").trim());
            me.getView().down("#tfSallerName").setValue(record.get("CUSTOMER_NAME").trim());
        } else {
            var sm = location.getSelectionModel().getSelection()[0];
            sm.set("CUSTOMER_CODE", record.get("CUSTOMER_CODE"));
            sm.set("CUSTOMER_NAME", record.get("CUSTOMER_NAME"));
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onClearTrigger_Grid()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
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
            case "WAREHOUSE_NAME": {
                field.setValue("");
                sm.set("WAREHOUSE_CODE", "");
                sm.set("WAREHOUSE_NAME", "");
                break;
            }
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onKeydown_Grid()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onKeydown_Grid: function (field, event) {
        var me = this;

        var grid = field.up("grid");
        var sm = grid.getSelectionModel().getSelection()[0];

        switch (field.dataIndex) {
            case "CUSTOMER_NAME": {
                if (event.getKey() == "13" && field.getValue().length > 0) {
                    var win;
                    if (!win) {
                        win = Ext.create("iPlusERP.view.common.window.FrmCO203_Window");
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
            case "WAREHOUSE_NAME": {
                if (event.getKey() == "13" && field.getValue().length > 0) {
                    var win;

                    if (!win) {
                        win = Ext.create("iPlusERP.view.CO.WCO100.WCO104_WIN01");
                        win.getController().pCtrl = me;
                        win.getController().pLocation = grid;
                        win.getController().pSingleFlag = "1";
                        win.getController().pParam1 = field.getValue();
                        win.getController().pParam2 = "";
                        win.getController().onView();
                    }
                    win.show();
                }
                break;
            }
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onBtn_Click()
     * 내용설명 :사용
     *-------------------------------------------------------------------------*/
    onBtn_Click: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case "btn_ArrowLeft": {
                me.onArrowLeft(btn);
                break;
            }
            case "btn_ArrowRight": {
                me.onArrowRight(btn);
                break;
            }
            case "btn_Apply": {
                me.onBtn_Menu_Click(btn); // 접수일 적용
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
            case "btnInputVcList": {
                // 매입마감대상조회
                var CustCode = me.getView().down("#CUSTOMER_CODE").getValue()
                    ? me.getView().down("#CUSTOMER_CODE").getValue()
                    : ""
                    ;

                //조회조건에서 거래처 삭제
                // if (CustCode == "") {
                //     Ext.Msg.alert(replaceLocale("알림"), replaceLocale("구매처를 선택하세요"));
                //     return;
                // }

                me.onView_InputVcList();
                break;
            }
        }
    },
    //사용
    onView_InputVcList: function () {
        var me = this;

        var store = me.getViewModel().getStore("store_03");
        var tempStore = me.getViewModel().getStore("store_02");
        me.getView().down("#INPUT_VC_NO").setValue("");
        me.getView().down("#REGMAN_NAME").setValue(gBaseName);
        me.getView().down("#REGMAN_CODE").setValue(gUserId);
        me.getView().down("#REGMAN_DEPT_CODE").setValue(gDeptCode);

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                INPUT_DATE_FR: Ext.util.Format.date(me.getView().down("#InputDate_From").getValue(), "Ymd"),
                INPUT_DATE_TO: Ext.util.Format.date(me.getView().down("#InputDate_To").getValue(), "Ymd"),
                PLANT_CODE: me.getView().down("#tf_Plant").getValue().toString(),
                CUSTOMER_CODE: me.getView().down("#CUSTOMER_CODE").getValue(),
                SEARCH_ITEM_NAME: me.getView().down("#tf_Search_01").getValue(),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        tempStore.removeAll();
                        tempStore.clearData();
                        Ext.Msg.alert(replaceLocale("알림"), replaceLocale("데이터가 없습니다."));
                        return;
                    }

                    if (tempStore.getCount() > 0) {
                        tempStore.removeAll();
                    }
                    tempStore.add(records);
                } else {
                }
            },
        });
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onView_OptionField()
     * 내용설명 : 사업장 적용
     *-------------------------------------------------------------------------*/
    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down("#cboFactory").getValue();
        var opt2 = me.getView().down("#cboFactory").getValue();

        if (opt1 || opt2) {
            btn.up("button").setText("선택사항 설정됨");
        } else {
            btn.up("button").setText("선택사항");
        }

        var menu = btn.up("toolbar").ownerCt;
        menu.hide();

        me.onView();
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onReset_OptionField()
     * 내용설명 : 선택사항 초기화
     *-------------------------------------------------------------------------*/
    onReset_OptionField: function (btn) {
        var me = this;

        btn.up("button").setText("선택사항");
    },

    onView_SearchField: function (btn) {
        var me = this;

        var search1 = me.getView().down("#SearchMaterialCode").getValue(),
            search2 = me.getView().down("#serchMaterialName").getValue(),
            search3 = me.getView().down("#serchMaterialSpec").getValue();

        if (search1 || search2 || search3) {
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

        me.getView().down("#SearchMaterialCode").setValue("");
        me.getView().down("#serchMaterialName").setValue("");
        me.getView().down("#serchMaterialSpec").setValue("");
    },

    onBtn_Menu_Click: function (menu) {
        var me = this;

        var btn = menu.up("button");

        if (btn.itemId == "btn_SearchDate01") {
            me.onSet_BtnText(btn, "입고일", menu);
        }
    },
    onSet_BtnText: function (btn, defaultText, menu) {
        var me = this;

        var settingDate = getServerDateSync(),
            fromDate = getServerDateSync(),
            toDate = getServerDateSync(),
            gubun = menu.gubun;

        if (gubun == "00") {
            settingText = defaultText;
            fromDate.setMonth(fromDate.getMonth() - 1);

            if (btn.itemId == "btn_SearchDate02" || btn.itemId == "btn_SearchDate03") {
                fromDate = null;
                toDate = null;
            }
            me.getView()
                .down("#" + btn.dfLink + "_FromDate")
                .setValue(fromDate);
            me.getView()
                .down("#" + btn.dfLink + "_ToDate")
                .setValue(toDate);
        } else {
            if (gubun == "01") {
                fromDate.setDate(fromDate.getDate());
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

        if (btn.itemId == "btn_SearchDate04") {
            if (me.rRecord) {
                me.onView_TCS2();
            }
            return;
        }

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
        var dataIndex = checkcolumn.dataIndex;

        if (record.get("INPUT_VC_FLAG") == true || record.get("INPUT_VC_NO")) {
            if (dataIndex == "SELECT_FLAG") {
                return false;
            }
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onCheckChange()
     * 내용설명 : grid_02 선택시 구매처 정보 세팅
     *-------------------------------------------------------------------------*/
    onCheckChange: function (checkcolumn, rowIndex, checked, record, e, eOpts) {
        var me = this;
        var grid = checkcolumn.view.up("grid");

        if (grid.itemId == "grid_02" && checkcolumn.dataIndex == "SELECT_FLAG") {
            var store = grid.getStore();
            if (checked) {
                var curCustCode = me.getView().down("#CUSTOMER_CODE").getValue();

                // 기존에 선택된 거래처가 있고, 현재 선택한 거래처와 다른 경우
                if (curCustCode && curCustCode !== record.get("CUSTOMER_CODE")) {
                    Ext.MessageBox.show({
                        title: "알림",
                        msg: "기존에 선택된 거래처와 다릅니다. 변경하시겠습니까?<br>(기존에 선택된 내역은 해제됩니다.)",
                        buttons: Ext.Msg.YESNO,
                        icon: Ext.MessageBox.QUESTION,
                        fn: function (btn) {
                            if (btn === "yes") {
                                // 선택시 구매처명과 구매처 코드를 세팅
                                me.getView().down("#CUSTOMER_NAME").setValue(record.get("CUSTOMER_NAME"));
                                me.getView().down("#CUSTOMER_CODE").setValue(record.get("CUSTOMER_CODE"));

                                // 기존에 선택된 row들의 체크를 해제 (현재 record 제외)
                                store.each(function (rec) {
                                    if (rec !== record && rec.get("SELECT_FLAG")) {
                                        rec.set("SELECT_FLAG", false);
                                    }
                                });
                            } else {
                                // 취소 시 현재 행의 체크를 해제
                                record.set("SELECT_FLAG", false);
                            }
                        }
                    });
                } else {
                    // 첫 선택이거나 동일한 거래처인 경우
                    me.getView().down("#CUSTOMER_NAME").setValue(record.get("CUSTOMER_NAME"));
                    me.getView().down("#CUSTOMER_CODE").setValue(record.get("CUSTOMER_CODE"));
                }
            } else {
                // 선택 해제시 전체 체크 여부 확인
                var anyChecked = false;
                store.each(function (rec) {
                    if (rec.get("SELECT_FLAG")) {
                        anyChecked = true;
                        return false; // break
                    }
                });

                if (!anyChecked) {
                    // 모두 해제시 구매처코드와 명을 빈값으로 만듦
                    me.getView().down("#CUSTOMER_NAME").setValue("");
                    me.getView().down("#CUSTOMER_CODE").setValue("");
                }
            }
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onHeaderCheckChange()
     * 내용설명 : grid_02 헤더 체크박스 선택시 구매처 정보 세팅
     *-------------------------------------------------------------------------*/
    onHeaderCheckChange: function (checkcolumn, checked, e, eOpts) {
        var me = this;
        var grid = checkcolumn.up("grid");

        if (grid.itemId == "grid_02" && checkcolumn.dataIndex == "SELECT_FLAG") {
            var store = grid.getStore();
            if (checked) {
                // 전체 선택시 첫 번째 행의 구매처 정보 세팅 (데이터가 있는 경우)
                if (store.getCount() > 0) {
                    var record = store.getAt(0);
                    me.getView().down("#CUSTOMER_NAME").setValue(record.get("CUSTOMER_NAME"));
                    me.getView().down("#CUSTOMER_CODE").setValue(record.get("CUSTOMER_CODE"));
                }

                // 매입처리번호가 있는 건들은 체크 해제
                store.each(function (rec) {
                    if (rec.get("INPUT_VC_FLAG") == true || rec.get("INPUT_VC_NO")) {
                        rec.set("SELECT_FLAG", false);
                    }
                });
            } else {
                // 전체 해제시 구매처코드와 명을 빈값으로 만듦
                me.getView().down("#CUSTOMER_NAME").setValue("");
                me.getView().down("#CUSTOMER_CODE").setValue("");
            }
        }
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onBeforeHeaderCheckChange()
     * 내용설명 : grid_02 헤더 체크박스 선택 전 유효성 검사 (단일 거래처 여부 확인)
     *-------------------------------------------------------------------------*/
    onBeforeHeaderCheckChange: function (checkcolumn, checked, e, eOpts) {
        var me = this;
        var grid = checkcolumn.up("grid");
        console.log("--onBeforeHeaderCheckChange");
        console.log(grid.itemId);

        if (grid.itemId == "grid_02" && checkcolumn.dataIndex == "SELECT_FLAG" && checked) {
            var store = grid.getStore();
            if (store.getCount() > 1) {
                var firstCustCode = store.getAt(0).get("CUSTOMER_CODE");
                var isMultiple = false;

                for (var i = 1; i < store.getCount(); i++) {
                    if (store.getAt(i).get("CUSTOMER_CODE") !== firstCustCode) {
                        isMultiple = true;
                        break;
                    }
                }

                if (isMultiple) {
                    Ext.Msg.alert("알림", "여러 거래처가 섞여 있어 전체 선택을 할 수 없습니다.<br>동일한 거래처만 선택하여 진행하시기 바랍니다.");
                    return false; // 체크 방지
                }
            }
        }
    },

    onRenderer_OrderGBN: function (value, meta, rec) {
        //발주구분 스프레드 콤보 설정.
        var me = this;

        var store = this.getViewModel().getStore("GridCboStore_OrderGBN");
        var record = store.findRecord("GBN_CODE", value);

        if (record) {
            value = record.get("GBN_NAME");
        }

        if (value == null || value == "null") {
            value = "";
        }
        return value;
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onNew(obj)
     * 내용설명 : 신규
     *-------------------------------------------------------------------------*/
    onNew: function () {
        var me = this;
        var store = me.getView().down("#grid_02").getStore();
        var form = me.getView().down("#form_Main");

        var fields = form.getForm().getFields().items;
        Ext.each(fields, function (field) {
            field.originalValue = field.beginValue;
        });
        me.getView().down("#form_Main").reset();

        store.removeAll();
        store.clearData();
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onOpenWindow()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onOpenWindow: function (field) {
        var me = this;
        console.log(field.name);

        switch (field.name) {
            case "CUSTOMER_NAME": {
                const win = Ext.create("iPlusERP.view.common.window.AddCustomer");

                win.getController().pCtrl = me;
                win.getController().pLocation = field;
                win.getController().onSetSearchName(field.getValue());
                win.getController().rWinApplyFlag = true;
                win.show();
                win.setTitle("거래처 추가");
                break;
            }
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSetValue()
     * 내용설명 : 공통코드 받는 방식
     *-------------------------------------------------------------------------*/
    onSetValue: function (ct, rec, Code, Location) {
        var me = this;
        switch (Location.itemId) {
            case "tfUseName":
                me.getView().down("#tfUseName").setValue(rec.get("CODE_NAME_FULL"));
                me.getView().down("#tfUseCode").setValue(rec.get("CODE_ID2"));
                break;
        }

        switch (Location.dataIndex) {
            case "USE_NAME":
                var sm = me.getView().down("#grid_01").getSelectionModel().getSelection()[0];
                sm.set("USE_CODE", rec.get("CODE_ID2"));
                sm.set("USE_NAME", rec.get("CODE_NAME_FULL"));
                break;
        }

        ct.getView().close();
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onSet_CUSTOMER()
     * 내용설명 : 구매처 선택후 세팅
     *-------------------------------------------------------------------------*/
    onSetSingleCustomer: function (field, record) {
        // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
        var me = this;
        console.log("aaaaaaaaaaaaaaaaaaaaa");
        console.log(field.itemId);
        switch (field.itemId) {
            case "tfSallerName":
                me.getView().down("#tfSallerName").setValue(record.get("CUSTOMER_NAME"));
                me.getView().down("#tfSallerCode").setValue(record.get("CUSTOMER_CODE"));
                break;
            case "CUSTOMER_NAME":
                var form = field.up("form").getForm();
                form.findField("CUSTOMER_NAME").setValue(record.get("CUSTOMER_NAME"));
                form.findField("CUSTOMER_CODE").setValue(record.get("CUSTOMER_CODE"));
                break;
        }
    },
    // /*-------------------------------------------------------------------------
    //  * 이벤트명 : onSet_Warehouse()
    //  * 내용설명 : 창고 팝업 후 세팅
    //  *-------------------------------------------------------------------------*/
    // onSet_WORK_Single: function (pRocation, record, Param) {
    //   var me = this;

    //   if (pRocation.xtype != "textfield") {
    //     if (Param == "Location") {
    //       var sm = pRocation.getSelectionModel().getSelection()[0];
    //       sm.set("WL_CODE", record.get("WL_CODE"));
    //       sm.set("WL_NAME", record.get("WL_NAME"));
    //     } else if (Param == "WareHouse") {
    //       var sm = pRocation.getSelectionModel().getSelection()[0];
    //       sm.set("WAREHOUSE_CODE", record.get("WAREHOUSE_CODE"));
    //       sm.set("WAREHOUSE_NAME", record.get("WAREHOUSE_NAME"));
    //     }
    //   } else {
    //     var store = me.getView().down("#gird_01").getStore();
    //     for (var i = 0; i < store.getCount(); i++) {
    //       var rec = store.getAt(i);
    //       rec.set("WAREHOUSE_CODE", record.get("WAREHOUSE_CODE").trim());
    //       rec.set("WAREHOUSE_NAME", record.get("WAREHOUSE_NAME").trim());
    //     }
    //   }
    // },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onView()
     * 내용설명 : 조회
     *-------------------------------------------------------------------------*/
    onView: function () {
        var me = this;

        me.onView_01();
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onView_01()
     * 내용설명 : 조회
     * yec
     *-------------------------------------------------------------------------*/
    onView_01: function () {
        var me = this;
        var grid = me.getView().down("#grid_01");
        var store = this.getViewModel().getStore("store_01");
        var store_01 = this.getViewModel().getStore("store_02");

        var FACTORY_CODE = gFactoryCode;
        var ACCOUNT_FRDATE = Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd");
        var ACCOUNT_TODATE = Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd");
        var PLANT_CODE = me.getView().down("#tf_Plant").getValue().toString();
        var CUSTOMER_CODE = me.getView().down("#tfSallerCode").getValue();
        store.load({
            params: {
                FACTORY_CODE: FACTORY_CODE,
                ACCOUNT_FRDATE: ACCOUNT_FRDATE,
                ACCOUNT_TODATE: ACCOUNT_TODATE,
                PLANT_CODE: PLANT_CODE,
                CUSTOMER_CODE: CUSTOMER_CODE,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        store_01.removeAll();
                        store_01.clearData();
                        return;
                    }

                    const findRecord = store.findRecord(
                        "INPUT_VC_NO",
                        me.rTaxBillNo ? me.rTaxBillNo : "",
                        0,
                        false,
                        false,
                        true
                    );
                    me.rSelectRecord = findRecord ? findRecord : store.getAt(0);
                    grid.setSelection(me.rSelectRecord);
                    grid.getView().focusRow(me.rSelectRecord, true);
                    me.getView().getEl().unmask();
                } else {
                }
            },
        });
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onView_02()
     * 내용설명 : 조회
     *-------------------------------------------------------------------------*/
    onView_02: function (input_vc_no) {
        var me = this;
        var store = this.getViewModel().getStore("store_02"); //디테일 그리드
        var tempStore = this.getViewModel().getStore("store_03"); //디테일 그리드
        store.removeAll();
        store.clearData();
        tempStore.removeAll();
        tempStore.clearData();
        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                INPUT_VC_NO: input_vc_no,
                INPUT_FRDATE: Ext.util.Format.date(me.getView().down("#df_Search01_FromDate").getValue(), "Ymd"),
                INPUT_TODATE: Ext.util.Format.date(me.getView().down("#df_Search01_ToDate").getValue(), "Ymd"),
                INPUT_VC_MONTH: Ext.util.Format.date(me.getView().down("#df_Search_Month").getValue(), "Ym"),

                OPMAN_CODE: gUserId,
                SEARCH_ITEM_NAME: me.getView().down("#tf_Search").getValue(),
                MATERIAL_CODE: me.getView().down("#SearchMaterialCode").getValue(),
                MATERIAL_NAME: me.getView().down("#serchMaterialName").getValue(),
                MATERIAL_SPEC: me.getView().down("#serchMaterialSpec").getValue(),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }
                    //store_02를 store_03dp 복사한다.
                    tempStore = store;
                }
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onRegCheck()
     * 내용설명 : 저장시 유효성 검사
     *-------------------------------------------------------------------------*/
    onRegCheck: function (grid) {
        //유효성 검사
        var me = this;
        var chkCnt = 0;

        var grid = me.getView().down("#grid_02");
        var store = grid.getStore();

        console.log(store.getCount());
        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);
            console.log(i + " : " + record.get("SELECT_FLAG"));
            if (record.get("SELECT_FLAG") == true) {
                if (record.get("SETTLE_UNIT_QTY") == 0) {
                    showToast(replaceLocale("알림"), replaceLocale("결제중량이 0입니다."));
                    onCellEditFocus2(i, "SETTLE_UNIT_QTY", grid);
                    isThere = false;
                    return;
                }
                if (record.get("SETTLE_QTY") == 0) {
                    showToast(replaceLocale("알림"), replaceLocale("결제수량이 0입니다."));
                    onCellEditFocus2(i, "SETTLE_QTY", grid);
                    isThere = false;
                    return;
                }
                if (record.get("INPUT_UPRICE") == 0) {
                    showToast(replaceLocale("알림"), replaceLocale("입고단가가 0입니다."));
                    onCellEditFocus2(i, "INPUT_UPRICE", grid);
                    isThere = false;
                    return;
                }
                chkCnt++;
            }
        }

        if (chkCnt == 0) {
            isThere = false;
            showToast(replaceLocale("알림"), replaceLocale("처리할 매입마감건을 선택하여 주십시요."));
            return;
        }

        var customerCode = me.getView().down("#CUSTOMER_CODE").getValue();
        var customerName = me.getView().down("#CUSTOMER_NAME").getValue();
        if (!customerCode || !customerName) {
            showToast(replaceLocale("알림"), replaceLocale("구매처를 선택하여 주십시요."));
            return;
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onReg()
     * 내용설명 : 저장
     *-------------------------------------------------------------------------*/
    onReg: function () {
        var me = this;

        var grid = me.getView().down("#grid_02");
        var store = grid.getStore();
        var form = me.getView().down("#form.Main");

        //유효성검사
        isThere = true;
        me.onRegCheck(grid);

        if (!isThere) {
            return;
        }
        Ext.MessageBox.show({
            title: "알림",
            msg: "저장 하시겠습니까?",
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.INFO,
            buttonText: {
                yes: "예(Y)",
                no: "아니요(N)",
            },
            fn: function (btn) {
                if (btn == "yes") {
                    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));
                    Ext.Ajax.request({
                        method: "POST",
                        url: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_IUD",
                        params: {
                            TMA601VO: Ext.encode(me.onItemWMA363_MAIN(form)),
                            TMA602VO: Ext.encode(me.onItemWMA363_DETAIL()),
                        },
                        success: function (response) {
                            var obj = response.responseText
                                ? Ext.JSON.decode(response.responseText)
                                : response.responseJson;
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
                            me.onView_02(obj.INPUT_VC_NO);
                            me.getView().down("#INPUT_VC_NO").setValue(obj.INPUT_VC_NO);
                        },
                        failure: function () {
                            me.getView().getEl().unmask();
                        },
                    });
                }
            },
        });
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onItemWMA103_MAIN()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onItemWMA363_MAIN: function (form) {
        var me = this;

        var form = me.getView().down("#form_Main").getForm(),
            values = form.getFieldValues();
        var ACCOUNT_DATE = Ext.util.Format.date(me.getView().down("#df_AccountDate").getValue(), "Ymd");
        var EXPDT_DATE = Ext.util.Format.date(me.getView().down("#df_EXPDT_DATE").getValue(), "Ymd");

        const record = form.getValues();
        record.FACTORY_CODE = gFactoryCode;
        record.ACCOUNT_DATE = ACCOUNT_DATE;
        record.EXPDT_DATE = EXPDT_DATE;
        record.ACNT_DEPT_FLAG = "0";
        record.CUSTOMER_CODE = me.getView().down("#CUSTOMER_CODE").getValue();
        record.DEPT_CODE = me.getView().down("#REGMAN_DEPT_CODE").getValue();
        record.OPMAN_CODE = gUserId;
        record.IRU = "IU";

        return record;
    },

    /*-------------------------------------------------------------------------
     * 이벤트명 : onItemWMA363_DETAIL()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onItemWMA363_DETAIL: function () {
        var me = this;

        let items = [];

        var form = me.getView().down("#form_Main").getForm(),
            values = form.getFieldValues();

        //디테일 스토어
        var grid = me.getView().down("#grid_02");
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);
            if (record.dirty) {
                record.set("FACTORY_CODE", gFactoryCode);
                record.set("OPMAN_CODE", gUserId);
                items.push(record.data);
            }
        }
        console.log(items);
        return items;
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onItemWMA363_DELETE()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onItemWMA363_DELETE: function () {
        var me = this;

        let items = [];

        var form = me.getView().down("#form_Main").getForm(),
            values = form.getFieldValues();

        //디테일 스토어
        var grid = me.getView().down("#grid_02");
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);

            if (record.get("DELETE_FLAG") == true) {
                record.set("FACTORY_CODE", gFactoryCode);
                record.set("OPMAN_CODE", gUserId);
                items.push(record.data);
            }
        }
        console.log(items);
        return items;
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onDelete()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onDelete: function () {
        var me = this;
        var isThare = false;

        var grid = me.getView().down("#grid_02");
        var store = grid.getStore();
        var form = me.getView().down("#form_Main").getForm();

        isThere = false;
        store.each(function (record) {
            if (record.get("DELETE_FLAG")) {
                isThere = true;
                return;
            }
        });

        if (!isThere) {
            showToast("알림", "삭제할 대상을 선택하세요.");
            return;
        }
        Ext.MessageBox.show({
            title: "알림",
            msg: "삭제 하시겠습니까?",
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.INFO,
            buttonText: {
                yes: "예(Y)",
                no: "아니요(N)",
            },
            fn: function (btn) {
                if (btn == "yes") {
                    me.getView().getEl().mask(replaceLocale("데이터 처리중.."));
                    Ext.Ajax.request({
                        method: "POST",
                        url: Ext.manifest.api_url + "/com/MA/WMA360/jvWMA363_IUD",
                        params: {
                            TAM602DEL: Ext.encode(me.onItemWMA363_DELETE()),
                        },
                        success: function (response) {
                            var obj = response.responseText
                                ? Ext.JSON.decode(response.responseText)
                                : response.responseJson;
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
                            store.removeAll();
                            store.clearData();

                            var fields = form.getFields().items;
                            Ext.each(fields, function (field) {
                                field.originalValue = field.beginValue;
                            });

                            me.getView().down("#form_Main").reset();
                        },
                        failure: function () {
                            me.getView().getEl().unmask();
                        },
                    });
                }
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
        console.log("--onClearTrigger");
        console.log(field.itemId);
        switch (field.itemId) {
            case "tfSallerName": {
                field.setValue("");
                me.getView().down("#tfSallerName").setValue("");
                me.getView().down("#tfSallerCode").setValue("");
                me.getView().down("#tfSallerName").setCodeValue("");
                field.getTrigger("clear").hide();
                break;
            }
            case "CUSTOMER_NAME": {
                field.setValue("");
                me.getView().down("#CUSTOMER_NAME").setValue("");
                me.getView().down("#CUSTOMER_CODE").setValue("");
                me.getView().down("#CUSTOMER_NAME").setCodeValue("");
                field.getTrigger("clear").hide();
                break;
            }
        }
    },
    /*-------------------------------------------------------------------------
     * 이벤트명 : onChange()
     * 내용설명 :
     *-------------------------------------------------------------------------*/
    onChange: function (field, value) {
        var me = this;
        console.log("--onChange");
        console.log(field.itemId);
        switch (field.itemId) {
            case "tfSallerName": {
                if (value.length > 0) {
                    field.getTrigger("search").hide();
                } else {
                    field.getTrigger("search").show();

                    me.onRemove_FieldValue(field);
                }
                break;
            }
            case "CUSTOMER_NAME": {
                if (value.length > 0) {
                    field.getTrigger("search").hide();
                } else {
                    field.getTrigger("search").show();

                    me.onRemove_FieldValue(field);
                }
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

        if (field.itemId == "tfSallerName") {
            me.getView().down("#tfSallerCode").setValue("");
            me.getView().down("#tfSallerName").setValue("");
            me.getView().down("#tfSallerName").setCodeValue("");
        } else if (field.itemId == "CUSTOMER_NAME") {
            me.getView().down("#CUSTOMER_CODE").setValue("");
            me.getView().down("#CUSTOMER_NAME").setValue("");
            me.getView().down("#CUSTOMER_NAME").setCodeValue("");
        }
        field.setValue("");
    },
});
