/***************************************************************************
 * 프로그램명 : 영업관리 > 수주관리 > 수주등록
 * 파  일  명 : WSA311Controller.js
 * 작  성  자 : 최종윤
 * 작  성  일 : 2018.12.28
 * 수정이력 
 *    1. 2018.12.04
 *       - 수정자   : 박선희
 *       - 수정내역 : 
 *    2. 2019.09.06
 *       - 수정자   : 김기형
 *       - 수정내역 : 화면 UI 변경
 *    3. 2019.09.24
 *       - 수정자   : 김기형
 *       - 수정내역 : 조회조건 인터페이스 변경

 * 설      명 : 수주등록 화면 controller
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA310.WSA311Controller', {
    extend: 'Ext.app.ViewController',

    alias: 'controller.WSA311',
    rSelect: 0,
    rSelectRecord: false,
    rClickRecord: false,
    NAMES: [],
    SIZES: [],
    TYPES: [],
    array_: [],
    arrayDocu: '',
    isThere: true,
    LS_GROUP: false,
    roomID: false,
    rClickField: false,

    init: function () {
        this.control({
            WSA311_VW: {
                boxready: 'onBoxReady',
            },
            'WSA311_VW menu': {
                show: this.onMenu_Show,
                click: this.onMenu_Click,
                mouseover: this.onMenu_MouseOver,
            },
            'WSA311_VW #mainGrid': {
                select: this.onSelect,
            },
            'WSA311_VW #detailGrid': {
                cellclick: 'onCellClickDetail',
                beforeedit: this.onBeforeEdit,
                edit: this.onEdit,
            },
            'WSA311_VW #grid_TaxPlan': {
                beforeedit: this.onBeforeEditTaxbillNo,
            },
            'WSA311_VW checkbox': {
                change: this.onDetailView_Data,
            },
            // 'WSA311_VW #cboCurrency': {
            // 	select : this.onSelect_Combo
            // },
            'WSA311_VW textfield': {
                keypress: this.onKeyPress,
            },
            'WSA311_VW button': {
                click: this.onBtnClick,
            },
            'WSA311_VW form textfield': {
                keydown: this.onKeyDown,
                change: this.onChange_tf,
            },
            'WSA311_VW form combo': {
                change: this.onChange_tf,
                select: this.onSelect_Combo,
            },
            'WSA311_VW #detailGrid textfield': {
                keydown: this.onKeyDown,
            },
            'WSA311_VW checkboxfield': {
                change: this.onChange,
            },
            'WSA311_VW #df_SHIPPING_PLAN_DATE': {
                select: this.onSelect_Combo,
            },
        });
    },

    onBoxReady: function () {
        var me = this;
        me.onNew();
    },

    onSet_LocalStorage: function () {
        var me = this;

        me.LS_GROUP = window.localStorage.getItem('WSA311_VW');
    },

    onLoad_WCO109_Win: function () {
        var me = this;

        var store = me.getViewModel().getStore('EmptyStore');

        var LS_val;
        if (me.LS_GROUP != null) {
            //로컬스토리지
            LS_val = me.LS_GROUP;
        } else {
            LS_val = '';
        }

        store.load({
            params: {
                SYSTEM_GBN: 'B',
                DUTY_GBN_CODE: '001',
                DUTY_GBN_SEQ: LS_val,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }

                    me.roomID = records[0].get('ROOMID');
                }
            },
        });
    },

    onForGridCol: function () {
        var me = this;

        var grid = me.getView().down('#detailGrid');

        for (var i = 0; i < grid.columns.length; i++) {
            me.array_.push(grid.getColumnManager().headerCt.gridDataColumns[i].initialConfig);
        }
    },

    onSetCommonCallback: function (tLocation, records, action) {
        // 콜백시 value값 셋팅
        var me = this;

        me.getView()
            .down('#' + tLocation)
            .setValue(records[0].get('CODE_ID2'));
        me.getView().down('#' + tLocation).originalValue = records[0].get('CODE_ID2');

        if (action == '01') {
            onSetCommonCombo(this, 'storeCombo_OrderMethod', '506', '2', 'cboOrderMethod', '02'); //
        } else if (action == '02') {
            onSetCommonCombo(this, 'storeCombo_VatFlag', '537', '2', 'cboVatFlag', '03'); //
        } else if (action == '03') {
            onSetCommonCombo(this, 'storeCombo_VatGbn', '534', '2', 'cboVatGbn', '04'); //
        } else if (action == '04') {
            onSetCommonCombo(this, 'storeCombo_VatInFlag', '531', '2', 'cboVatInFlag', '05'); //
        } else if (action == '05') {
            me.onSet_BeginValue();
        } else if (action == '06') {
        }
    },

    onSet_BeginValue: function () {
        var me = this;

        var form = me.getView().down('#formMain');

        form.getForm().findField('PLANT_CODE').setValue(gPlantCode);
        form.getForm().findField('PLANT_CODE').originalValue = gPlantCode;
        form.getForm().findField('OPMAN_NAME').setValue(gBaseName);
        form.getForm().findField('OPMAN_NAME').originalValue = gBaseName;
        form.getForm().findField('M_SALE_CHARGE').setValue(gUserId);
        form.getForm().findField('M_SALE_CHARGE').originalValue = gUserId;
        form.getForm().findField('M_SALE_CHARGE').tagfield = gDeptCode;
        form.getForm().findField('M_SALE_CHARGE_NAME').setValue(gBaseName);
        form.getForm().findField('M_SALE_CHARGE_NAME').originalValue = gBaseName;

        // 폼의 최초 세팅값을 다시 설정함.
        var fields = form.getForm().getFields().items;
        Ext.each(fields, function (field) {
            field.beginValue = field.originalValue;
            field.dirtyCls = 'fieldDirtyCls01';
        });

        me.getView().down('#cboPlant').setValue(gPlantCode);

        /*		me.getView().down('#image_User').setSrc(Ext.manifest.imageUrl + 'userImage/'  + gUserId);
		
				var panel = me.getView().down('#panel_UserInfo');
				panel.removeAll();
				panel.add(
					{
						xtype: 'label',
						padding: '0 0 3 0',
						html: '<span style="font-weight:bold;color:#3867E8;">[영업담당]</span><br>'
							+ gLevelName + ' ' + gBaseName + '<br>'
							+ gDeptName + ' / ' + gPlantName
					}
				);*/
    },

    onSetCombo_SHIP_GBN: function () {
        var me = this;

        var store = me.getViewModel().getStore('storeCombo_ShipGbn');
        store.load({
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    uLSetSalesCharge: function () {
        var me = this;
        var store = me.getViewModel().getStore('SalesChargeStore');
        var nCustomerCode = me.getView().down('#regCustCode').getValue();

        store.load({
            params: {
                CUSTOMER_CODE: nCustomerCode,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length !== 0) {
                        me.getView().down('#regChargeName').setValue(records[0].get('CHARGE_EMP_ANME')); //담당자 이름
                        me.getView().down('#regChargeCode').setValue(records[0].get('CHARGE_EMP_CODE')); //담당자코드
                    } else {
                        me.getView().down('#regChargeName').setValue(gBaseName); //담당자 이름
                        me.getView().down('#regChargeCode').setValue(gUserId); //담당자코드
                    }
                }
            },
        });
    },
    onNew: function () {
        var me = this;

        var form = me.getView().down('#formMain');

        form.getForm().findField('OPMAN_NAME').setValue(gBaseName);
        form.getForm().findField('OPMAN_NAME').originalValue = gBaseName;
        form.getForm().findField('M_SALE_CHARGE_NAME').setValue(gBaseName);
        form.getForm().findField('M_SALE_CHARGE_NAME').originalValue = gBaseName;

        form.reset(); // 세부정보 폼 초기화

        var tabpanel = me.getView().down('tabpanel');
        tabpanel.setActiveTab(0);
        for (var i = 0; i < tabpanel.items.length; i++) {
            var tabs = tabpanel.items.items[i];
            tabs.setDisabled(i > 0 ? true : false);
        }

        //me.onSet_SalesMan3();

        me.getView().down('#detailGrid').getStore().removeAll(); // 수주별 품목정보 초기화
        me.getView().down('#historyGrid').getStore().removeAll(); // 수주이력 초기화
        me.getView().down('#fileMethodGrid').getStore().removeAll(); // 접수방법 초기화
        me.getView().down('#grid_TaxPlan').getStore().removeAll(); // 계산서발행예정 초기화

        // 영업담당
        form.getForm().findField('M_SALE_CHARGE_NAME').getTrigger('search').hideOnReadOnly = false;
        form.getForm().findField('M_SALE_CHARGE_NAME').getTrigger('clear').hideOnReadOnly = false;
        form.getForm().findField('M_SALE_CHARGE_NAME').setReadOnly(false);

        // 사업장
        form.getForm().findField('PLANT_CODE').setReadOnly(false);

        // 수주 구분
        form.getForm().findField('M_ORDER_GBN').setReadOnly(false);
        form.getForm().findField('ORDER_GUBUN1').setReadOnly(false);
        form.getForm().findField('ORDER_GUBUN2').setReadOnly(false);
        form.getForm().findField('ORDER_GUBUN3').setReadOnly(false);

        // 수주일
        form.getForm().findField('M_ORDER_DATE').setReadOnly(false);
        // PO일자
        form.getForm().findField('PO_DATE').setReadOnly(false);
        // PO/No
        form.getForm().findField('M_CUST_ORDER_NO').setReadOnly(false);

        // 거래처
        form.getForm().findField('M_CUSTOMER_NAME').getTrigger('search').hideOnReadOnly = false;
        form.getForm().findField('M_CUSTOMER_NAME').getTrigger('clear').hideOnReadOnly = false;
        form.getForm().findField('M_CUSTOMER_NAME').setReadOnly(false);

        // 납품처 hidden이긴함
        form.getForm().findField('M_DEL_CUST_NAME').getTrigger('search').hideOnReadOnly = false;
        form.getForm().findField('M_DEL_CUST_NAME').getTrigger('clear').hideOnReadOnly = false;
        form.getForm().findField('M_DEL_CUST_NAME').setReadOnly(false);

        // 출하처 hidden이긴함
        form.getForm().findField('M_OUTPUT_CUST_NAME').getTrigger('search').hideOnReadOnly = false;
        form.getForm().findField('M_OUTPUT_CUST_NAME').getTrigger('clear').hideOnReadOnly = false;
        form.getForm().findField('M_OUTPUT_CUST_NAME').setReadOnly(false);

        // 매출처 hidden이긴함
        form.getForm().findField('M_SAL_CUST_NAME').getTrigger('search').hideOnReadOnly = false;
        form.getForm().findField('M_SAL_CUST_NAME').getTrigger('clear').hideOnReadOnly = false;
        form.getForm().findField('M_SAL_CUST_NAME').setReadOnly(false);

        // 담당자명
        form.getForm().findField('M_CUST_CHARGE_NAME').setReadOnly(false);
        // 전화번호
        form.getForm().findField('M_CUST_CHARGE_TEL_NO').setReadOnly(false);
        // 핸드폰
        form.getForm().findField('M_CUST_CHARGE_MP_NO').setReadOnly(false);
        // 메모
        form.getForm().findField('M_CUST_CHARGE_MEMO').setReadOnly(false);

        // 배송방법
        form.getForm().findField('M_SHIP_GBN').setReadOnly(false);
        // 접수방법
        form.getForm().findField('ORDER_FILE_TYPE').setReadOnly(false);

        // 비고
        form.getForm().findField('M_BIGO').setReadOnly(false);

        // 계산서 구분
        form.getForm().findField('M_VAT_GBN').setReadOnly(false);
        form.getForm().findField('M_VAT_INC_FLAG').setReadOnly(false);
        form.getForm().findField('M_VAT_FLAG').setReadOnly(false);
        form.getForm().findField('CUST_ITEM_CODE').setReadOnly(false);

        me.getView().down('#txtCustItemCode').setValue(''); // 거래처품목코드 초기화

        // 기본 셋팅 (작성자, 작성일시, 영업담당)
        form.getForm().findField('OPMAN_NAME').setValue(gBaseName);
        form.getForm().findField('OPTIME').setValue(getServerDateSync());
        form.getForm().findField('M_SALE_CHARGE_NAME').setValue(gBaseName);
        form.getForm().findField('M_SALE_CHARGE').setValue(gUserId);
        form.getForm().findField('M_SALE_CHARGE_DEPT').setValue(gDeptCode);

        me.getView().down('#mainGrid').getSelectionModel().deselect(me.rSelect);

        me.rSelect = 0;
        me.rSelectRecord = false;
    },
    //
    onRenderer_OrderMethod: function (value, meta, rec) {
        //발주구분 스프레드 콤보 설정.
        var me = this;

        var store = this.getViewModel().getStore('storeCombo_OrderMethod');
        var record = store.findRecord('CODE_ID2', value);
        if (record) {
            value = record.get('CODE_NAME_FULL');
        }

        if (value == null || value == 'null') {
            value = '';
        }
        return value;
    },
    onSumAmt: function () {
        var me = this;

        var store = me.getViewModel().getStore('gridStore_DetailList');
        var orderAmt = 0;
        var orderTaxAmt = 0;
        var orderTotalAmt = 0;
        var form = me.getView().down('#formMain').getForm();
        var MisuAmt = form.findField('MISU_AMT').getValue();

        for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);

            orderAmt = orderAmt + record.get('ORDER_AMOUNT');
            orderTaxAmt = orderTaxAmt + record.get('VAT_AMOUNT');
        }

        form.findField('M_ORDER_AMOUNT').setValue(orderAmt);
        form.findField('M_VAT_AMOUNT').setValue(orderTaxAmt);
        form.findField('M_TOTAL_AMOUNT').setValue(orderTaxAmt + orderAmt);
        if (MisuAmt != 0) {
            form.findField('MISU_AMT').setValue(MisuAmt - orderTaxAmt - orderAmt);
        }
    },
    onLastSumAmt: function () {
        var me = this;
        //부가세합계금액 필드 수장시 합계금액 다시계산;
        var form = me.getView().down('#formMain').getForm();
        var MisuAmt = form.findField('MISU_AMT').getValue();

        var orderAmt = form.findField('M_ORDER_AMOUNT').getValue();
        var orderTaxAmt = form.findField('M_VAT_AMOUNT').getValue();
        var MisuAmt = form.findField('MISU_AMT').getValue();
        form.findField('M_TOTAL_AMOUNT').setValue(orderTaxAmt + orderAmt);

        if (MisuAmt != 0) {
            form.findField('MISU_AMT').setValue(MisuAmt - orderTaxAmt - orderAmt);
        }
    },

    onChange_ORDER_UNIT_QTY: function (field, value, oldValue) {
        var me = this;

        var grid = field.up('grid');
        var sm = grid.getSelectionModel().getSelection()[0];

        var MAX_ORDER_QTY = sm.get('MAX_ORDER_QTY');
        var MIN_ORDER_QTY = sm.get('MIN_ORDER_QTY');
        if (MAX_ORDER_QTY > 0 && MIN_ORDER_QTY > 0) {
            if (value < MIN_ORDER_QTY) {
                Ext.Msg.alert('알림', '등록된 최소수량보다 작습니다.');
                return;
            } else if (value > MAX_ORDER_QTY) {
                Ext.Msg.alert('알림', '등록된 최대수량보다 큽니다.');
                return;
            }
        }
    },

    onBeforeEditTaxbillNo: function (editor, context, eOpts) {
        var me = this;
        var record = context.record;

        // 수주등록은 해당 영업담당자만 수정이 가능!!!
        if (gUserId != me.getView().down('#regChargeCode').getValue()) {
            showToast('알림', '해당 수주 정보는 영업담당자만 수정가능합니다.');
            return false;
        }
    },

    onBeforeEdit: function (editor, context, eOpts) {
        var me = this;
        var record = context.record;

        // 수주등록은 해당 영업담당자만 수정이 가능!!!
        if (gUserId != me.getView().down('#regChargeCode').getValue()) {
            showToast('알림', '해당 수주 정보는 영업담당자만 수정가능합니다.');
            return false;
        }

        var vOrderGubun1 = me.getView().down('#cbo_ORDER_GUBUN1').getValue();
        var vCurrency = me.getView().down('#cboCurrency').getValue();

        if (vCurrency || vOrderGubun1 == '002') {
            if (me.getView().down('#nf_CURRENCY_RATE').getValue() == 0) {
                Ext.Msg.alert('알림', '환율을 입력하세요.');
                return false;
            }

            if (
                context.field == 'ESTIMATE_PRICE' ||
                context.field == 'ORDER_PRICE' ||
                context.field == 'NEGO_AMOUNT' ||
                context.field == 'ORDER_AMOUNT' ||
                context.field == 'VAT_AMOUNT' ||
                context.field == 'TOTAL_AMOUNT'
            ) {
                return false;
            }
        } else {
            if (context.field == 'ORDER_FOR_PRICE' || context.field == 'ORDER_FOR_AMOUNT') {
                return false;
            }
        }

        if (context.record.get('TAXBILL_FLAG')) {
            return false;
        }
    },

    onEdit: function (editor, context, eOpts) {
        var me = this;

        if (editor.grid.itemId == 'detailGrid') {
            // 수량, 수주단가 변경시
            if (context.field == 'ORDER_UNIT_QTY' || context.field == 'ORDER_PRICE') {
                var me = this;

                if (me.getView().down('#cboCurrency').getValue()) {
                    var currencyRate = me.getView().down('#nf_CURRENCY_RATE').getValue();

                    context.record.set(
                        'ORDER_FOR_AMOUNT',
                        context.record.get('ORDER_FOR_PRICE') * context.record.get('ORDER_UNIT_QTY'),
                    );

                    context.record.set('ORDER_AMOUNT', context.record.get('ORDER_FOR_AMOUNT') * currencyRate);
                    context.record.set('TOTAL_AMOUNT', context.record.get('ORDER_FOR_AMOUNT') * currencyRate);

                    context.record.set(
                        'ORDER_PRICE',
                        context.record.get('ORDER_AMOUNT') / context.record.get('ORDER_UNIT_QTY'),
                    );
                } else {
                    context.record.set('ORDER_UPRICE_QTY', context.record.get('ORDER_UNIT_QTY'));

                    var qty = context.record.get('ORDER_UPRICE_QTY');
                    var uprice = context.record.get('ORDER_PRICE');

                    if (context.record.get('VAT_FLAG') == '1' && context.record.get('VAT_INC_FLAG') == '0') {
                        var orderAmount = Math.round(
                            ((context.record.get('ORDER_PRICE') * context.record.get('ORDER_UPRICE_QTY')) / 11) * 10,
                        );
                        context.record.set('ORDER_AMOUNT', orderAmount);
                        context.record.set(
                            'VAT_AMOUNT',
                            context.record.get('ORDER_PRICE') * context.record.get('ORDER_UPRICE_QTY') - orderAmount,
                        );
                        context.record.set(
                            'TOTAL_AMOUNT',
                            context.record.get('ORDER_PRICE') * context.record.get('ORDER_UPRICE_QTY'),
                        );
                    } else if (context.record.get('VAT_FLAG') == '1' && context.record.get('VAT_INC_FLAG') == '1') {
                        context.record.set('ORDER_AMOUNT', Math.round(qty * uprice));
                        context.record.set('VAT_AMOUNT', Math.round(qty * uprice * 0.1));
                        context.record.set(
                            'TOTAL_AMOUNT',
                            context.record.get('ORDER_AMOUNT') + context.record.get('VAT_AMOUNT'),
                        );
                    } else {
                        context.record.set('ORDER_AMOUNT', Math.round(qty * uprice));
                        context.record.set('VAT_AMOUNT', 0);
                        context.record.set(
                            'TOTAL_AMOUNT',
                            context.record.get('ORDER_AMOUNT') + context.record.get('VAT_AMOUNT'),
                        );
                    }
                }
                me.onSumAmt();
            }

            // 네고금액 계산
            if (context.field == 'ESTIMATE_PRICE' || context.field == 'ORDER_PRICE') {
                context.record.set(
                    'NEGO_AMOUNT',
                    context.record.get('ESTIMATE_PRICE') - context.record.get('ORDER_PRICE') < 0
                        ? 0
                        : context.record.get('ESTIMATE_PRICE') - context.record.get('ORDER_PRICE'),
                );
            }

            // 원화금액, 외화금액 계산
            if (context.field == 'ORDER_FOR_PRICE') {
                var currencyRate = me.getView().down('#nf_CURRENCY_RATE').getValue();

                context.record.set('ORDER_FOR_AMOUNT', context.value * context.record.get('ORDER_UNIT_QTY'));

                context.record.set('ORDER_AMOUNT', context.record.get('ORDER_FOR_AMOUNT') * currencyRate);
                context.record.set('TOTAL_AMOUNT', context.record.get('ORDER_FOR_AMOUNT') * currencyRate);

                context.record.set(
                    'ORDER_PRICE',
                    context.record.get('ORDER_AMOUNT') / context.record.get('ORDER_UNIT_QTY'),
                );

                me.onSumAmt();
            }
        }
    },
    onRenderer_ShipGbn: function (value, meta, rec) {
        //배송구분 콤보 설정.
        var me = this;

        var store = me.getViewModel().getStore('storeCombo_ShipGbn');
        if (value) {
            var record = store.findRecord('CODE_ID2', value);
            if (record) {
                return record.get('CODE_NAME_FULL');
            }
        }
    },

    onRenderer_Unit: function (value, meta, rec) {
        //단위 콤보 설정.
        var me = this;

        var store = me.getViewModel().getStore('storeCombo_Unit');
        if (value) {
            var record = store.findRecord('CODE_ID2', value);
            if (record) {
                return record.get('CODE_NAME_FULL');
            }
        }
    },

    onRenderer_VatGbn: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('storeCombo_VatGbn');
        if (value) {
            var record = store.findRecord('CODE_ID2', value);
            if (record) {
                return record.get('CODE_NAME_FULL');
            }
        }
    },
    onRenderer_VatInFlag: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('storeCombo_VatInFlag');
        if (value) {
            var record = store.findRecord('CODE_ID2', value);
            if (record) {
                return record.get('CODE_NAME_FULL');
            }
        }
    },
    onRenderer_VatFlag: function (value, meta, rec) {
        var me = this;

        var store = me.getViewModel().getStore('storeCombo_VatFlag');
        if (value) {
            var record = store.findRecord('CODE_ID2', value);
            if (record) {
                return record.get('CODE_NAME_FULL');
            }
        }
    },

    onCellClick_item: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
        var me = this;

        var dataIndex = view.getGridColumns()[cellIndex].dataIndex;

        var grid = me.getView().down('#detailGrid');
        grid.getSelectionModel().select(rowIndex);

        //		if (dataIndex == 'SEARCH_ITEM_NAME') {
        //				var grid = me.getView().down('#detailGrid');
        //				grid.getSelectionModel().select(rowIndex);
        //		}
        //		if (dataIndex == 'ORDER_UNIT_QTY') {
        //			var grid = me.getView().down('#detailGrid');
        //			grid.getSelectionModel().select(rowIndex);
        //		}
        //		if (dataIndex == 'DEL_CUSTOMER_NAME') {
        //			var grid = me.getView().down('#detailGrid');
        //			grid.getSelectionModel().select(rowIndex);
        //		}
        //
        //		if (cellIndex == '23') {
        //			var grid = me.getView().down('#detailGrid');
        //			grid.getSelectionModel().select(rowIndex);
        //		}
    },

    onKeyPress: function (textfield, event, options) {
        var me = this;

        if (event.getKey() == event.ENTER) {
            if (
                textfield.itemId == 'serchCustName' ||
                textfield.itemId == 'serchOrderNo' ||
                textfield.itemId == 'serchSaleCustName'
            ) {
                var btn = me.getView().down('#btn_Search');
                this.onView_SearchField(btn);
            } else if (textfield.itemId == 'txtCustItemCode' && textfield.getValue().length > 0) {
                var customerCode = me.getView().down('#regCustCode').getValue();
                var DelCustCode = me.getView().down('#regDelCustCode').getValue();
                var SalCustCode = me.getView().down('#regSelCustCode').getValue();

                if (customerCode == '') {
                    Ext.Msg.alert('알림', '거래처를 선택하세요');
                    return;
                } else if (DelCustCode == '') {
                    showToast('알림', '납품처를 미리 선택하세요.');
                    return;
                } else if (SalCustCode == '') {
                    showToast('알림', '매출처를 미리 선택하세요.');
                    return;
                }

                var vatGbn = me.getView().down('#cboVatGbn').getValue();
                var VatInFlag = me.getView().down('#cboVatInFlag').getValue();
                var VatFlag = me.getView().down('#cboVatFlag').getValue();

                if (vatGbn == '') {
                    showToast('알림', '부가세 종류를 선택하세요.');
                    return;
                } else if (VatInFlag == '') {
                    showToast('알림', '부가세 포함여부를 선택하세요.');
                    return;
                } else if (VatFlag == '') {
                    showToast('알림', '부가세 여부를 선택하세요.');
                    return;
                }
                var custItemCode = textfield.getValue();

                me.onExchangeItemCode(customerCode, custItemCode);
            }
        }
    },

    onExcel: function () {
        var me = this;

        var grid = me.getView().down('#mainGrid');
        var sm = grid.getSelectionModel().getSelection()[0];

        if (!sm) {
            Ext.Msg.alert('알림', '수주품목를 선택하세요.');
            return;
        }

        var tabpanel = this.getView().down('tabpanel');
        for (var i = tabpanel.items.length; i > -1; i--) {
            var tabs = tabpanel.items.items[i];

            tabpanel.setActiveTab(tabs);
        }

        //		me.getView().down('#detailGrid').excelTitle =sm.data.M_ORDER_NO +'수주 세부현황'
        //		me.getView().down('#historyGrid').excelTitle = sm.data.M_CUSTOMER_NAME + ' 수주이력현황'

        var excelArray = [];
        excelArray.push(me.getView().down('#mainGrid')); // 메인현황
        excelArray.push(me.getView().down('#detailGrid')); // 세부현황
        // excelArray.push(me.getView().down('#fileMethodGrid')); // 접수방법
        // excelArray.push(me.getView().down('#historyGrid')); // 이력사항

        var win;
        if (!win) {
            win = Ext.create('iPlusERP.view.common.window.FrmSY112_Window');
            win.getController().pCtrl = me;
            win.getController().pLocation = '';
            win.getController().pParam1 = excelArray;
            win.getController().pParam2 = '';
            win.getController().onSetExcel();
        }
        win.show();
    },

    onView: function () {
        var me = this;

        var grid = me.getView().down('#mainGrid');
        var store = this.getViewModel().getStore('gridStore_MainList');

        store.load({
            params: {
                ORDER_DATE_FROM: Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd'),
                ORDER_DATE_TO: Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd'),
                DELIVERY_DATE_FROM: me.getView().down('#df_Search02_ToDate').getValue()
                    ? Ext.util.Format.date(me.getView().down('#df_Search02_ToDate').getValue(), 'Ymd')
                    : '',
                DELIVERY_DATE_TO: me.getView().down('#df_Search02_FromDate').getValue()
                    ? Ext.util.Format.date(me.getView().down('#df_Search02_FromDate').getValue(), 'Ymd')
                    : '',
                ORDER_NO: me.getView().down('#serchOrderNo').getValue(),
                CUST_NAME: me.getView().down('#serchCustName').getValue(),
                SALE_CUST_NAME: me.getView().down('#serchSaleCustName').getValue(),
                PLANT_CODE: me.getView().down('#cboPlant').getValue()
                    ? me.getView().down('#cboPlant').getValue().toString()
                    : '',
                ORDER_GUBUN: me.getView().down('#cboOrderGbn2').getValue()
                    ? me.getView().down('#cboOrderGbn2').getValue().toString()
                    : '',
                ORDER_GUBUN1: me.getView().down('#cbo_OrderGubun1').getValue().toString(),
                ORDER_GUBUN2: me.getView().down('#cbo_OrderGubun2').getValue().toString(),
                ORDER_GUBUN3: me.getView().down('#cbo_OrderGubun3').getValue().toString(),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        me.onNew();
                        return;
                    }

                    const findRecord = store.findRecord(
                        'M_ORDER_NO',
                        me.rSelectRecord ? me.rSelectRecord.get('M_ORDER_NO') : '',
                        0,
                        false,
                        false,
                        true,
                    );

                    me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

                    grid.setSelection(me.rSelectRecord);
                    grid.getView().focusRow(me.rSelectRecord, true);

                    me.onViewDetail();

                    me.getView().getEl().unmask();
                }
            },
        });
    },

    onView2: function (pOrderNo) {
        var me = this;

        var grid = me.getView().down('#mainGrid'); // 수주전체현황
        var store = this.getViewModel().getStore('gridStore_MainList');

        store.load({
            params: {
                ORDER_DATE_FROM: '',
                ORDER_DATE_TO: '',
                DELIVERY_DATE_FROM: '',
                DELIVERY_DATE_TO: '',
                ORDER_NO: pOrderNo,
                CUST_NAME: '',
                SALE_CUST_NAME: '',
                PLANT_CODE: '',
                ORDER_GUBUN: '',
                ORDER_GUBUN1: '',
                ORDER_GUBUN2: '',
                ORDER_GUBUN3: '',
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        return;
                    }

                    const findRecord = store.findRecord('ORDER_NO', pOrderNo ? pOrderNo : '', 0, false, false, true);
                    me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

                    grid.setSelection(me.rSelectRecord);
                    grid.getView().focusRow(me.rSelectRecord, true);
                }
            },
        });
    },

    onDetailView: function (value) {
        var me = this;

        var grid = me.getView().down('#detailGrid');
        var gridId = grid.itemId;

        var store = me.getViewModel().getStore('getGridColumns');

        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                //				MAIN_MENU: 'QC',
                //				SUB_MENU: '411',
                FORM_ID: 'WSA311_VW',
                DEPTH: 'TAB_1',
                GRID_ID: gridId,
                OPMAN_CODE: gUserId,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length > 0) {
                        var columns = records[0].data['COLUMN_INFO'];
                        //						var columns_ = columns.substring(1,145);
                        //						columns = columns.replace(columns_, "");
                        columns = columns.replace('""', '');

                        grid.reconfigure(undefined, JSON.parse(columns));
                    }

                    me.onDetailView_Data(value);
                }
            },
        });
    },

    onPrint: function () {
        var me = this;
        var store = me.getViewModel().getStore('gridStore_DetailList'); // TAB 수주별 품목정보
        var SUB_ASSY_FLAG = me.getView().down('#SUB_ASSY_FLAG').getValue() ? '1' : '0';

        if (!me.rSelectRecord) {
            Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('대상을 선택하세요'));
            return;
        }

        if (store.getCount() == 0) {
            Ext.Msg.alert(
                replaceLocale(TITLE_INFO),
                replaceLocale('선택한 수주정보의 품목정보가 등록되어 있지 않습니다.'),
            );
            return;
        }

        var form = document.getElementById('viewerForm_WSA311');

        if (me.getView().down('#checkPdf').getValue()) {
            form.action = Ext.manifest.reportUrl + 'SA/WSA300/WSA311_REPORT_PDF.jsp';
        } else {
            form.action = Ext.manifest.reportUrl + 'SA/WSA300/WSA311_REPORT.jsp';
        }

        form.target = 'viewerForm_WSA311';
        form.method = 'POST';

        form.ORDER_NO.value = me.rSelectRecord.get('M_ORDER_NO');
        form.SUB_ASSY_FLAG.value = SUB_ASSY_FLAG;
        form.submit();
    },

    onDetailView_Data: function (field, value) {
        var me = this;

        var ORDER_NO = me.getView().down('#regOrderNo').getValue();

        var grid = me.getView().down('#detailGrid');
        var store = me.getViewModel().getStore('gridStore_DetailList');

        if (me.rSelectRecord && field.itemId == 'SUB_ASSY_FLAG') {
            me.onViewDetail();
        }
    },

    onViewDetail: function () {
        var me = this;

        var ORDER_NO = me.getView().down('#regOrderNo').getValue();

        var grid = me.getView().down('#detailGrid');
        var store = me.getViewModel().getStore('gridStore_DetailList');

        if (me.rSelectRecord) {
            store.load({
                params: {
                    ORDER_NO: ORDER_NO,
                    SUB_ASSY_FLAG: me.getView().down('#SUB_ASSY_FLAG').getValue(),
                },
                callback: function (records, op, success) {
                    if (success) {
                        if (records.length == 0) {
                            return;
                        }

                        var isThere = false;
                        store.each(function (record) {
                            if (record.get('TAXBILL_FLAG')) {
                                isThere = true;
                            }
                        });

                        var form = me.getView().down('#formMain');
                        form.getForm().findField('SHIPMENT_DATE').setReadOnly(isThere); // 선적일
                        form.getForm().findField('CURRENCY_CODE').getTrigger('clear').hideOnReadOnly = isThere;
                        form.getForm().findField('CURRENCY_CODE').setReadOnly(isThere); // 외화통화
                        form.getForm().findField('CURRENCY_RATE').setReadOnly(isThere); // 환율
                        // form.getForm().findField('M_VAT_GBN').setReadOnly(isThere); // 계산서 구분
                        // form.getForm().findField('M_VAT_INC_FLAG').setReadOnly(isThere); // 부가세 여부
                        // form.getForm().findField('M_VAT_FLAG').setReadOnly(isThere); // 부가세구분
                    }
                },
            });
        }
    },
    onOrderHistory: function () {
        var me = this;
        var FROM_DATE = Ext.util.Format.date(me.getView().down('#dtFromdate2').getValue(), 'Ymd');
        var TO_DATE = Ext.util.Format.date(me.getView().down('#dtTodate2').getValue(), 'Ymd');
        var CUSTOMER_CODE = me.getView().down('#regCustCode').getValue();
        var MATERIAL_NAME = me.getView().down('#txt_itemName').getValue();

        var store = this.getViewModel().getStore('gridStore_OrderHistory');
        store.load({
            params: {
                FROM_DATE: FROM_DATE,
                TO_DATE: TO_DATE,
                CUSTOMER_CODE: CUSTOMER_CODE,
                MATERIAL_NAME: MATERIAL_NAME,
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

    onFileView: function (orderNo) {
        var me = this;
        var ORDER_NO = orderNo;

        var store = this.getViewModel().getStore('gridStore_FileList');
        store.load({
            params: {
                ORDER_NO: ORDER_NO,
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

    onSelect: function (grid, record, index, eOpts) {
        var me = this;

        me.rSelect = index;
        me.rSelectRecord = record;

        var tabpanel = me.getView().down('#tabpanel_Main');
        for (var i = 0; i < tabpanel.items.length; i++) {
            var tabs = tabpanel.items.items[i];
            tabs.setDisabled(false);
        }

        var form = me.getView().down('#formMain');
        form.getForm().loadRecord(record);
        form.getForm().findField('M_SALE_CHARGE').tagfield = record.get('M_SALE_CHARGE_DEPT');

        // 거래처 변경 금지
        form.getForm().findField('M_CUSTOMER_NAME').getTrigger('search').hideOnReadOnly = false;
        form.getForm().findField('M_CUSTOMER_NAME').getTrigger('clear').hideOnReadOnly = false;
        form.getForm().findField('M_CUSTOMER_NAME').setReadOnly(false);

        me.getView().down('#tf_TaxCustomerName').setValue(record.get('M_DEL_CUST_NAME')); // 계산서 발행예정 공급받는거래처 세팅

        const isCntBlocked = record.get('CNT') !== 0;
        const isUserMismatch = gUserId !== me.getView().down('#regChargeCode').getValue();
        const bothConditions = isCntBlocked && isUserMismatch;
        const formFields = form.getForm();

        // // CNT 조건에 해당되는 필드 목록
        // const cntBlockedFields = [
        //     'PLANT_CODE',
        //     'M_ORDER_DATE',
        //     'M_CUSTOMER_NAME',
        //     'M_DEL_CUST_NAME',
        //     'M_OUTPUT_CUST_NAME',
        //     'M_SAL_CUST_NAME',
        //     'M_ORDER_GBN',
        //     'M_SHIP_GBN',
        //     'ORDER_FILE_TYPE',
        //     'M_SALE_CHARGE_NAME',
        // ];
        //
        // // 사용자 불일치 조건에 해당되는 필드 목록
        // const userBlockedFields = [
        //     'PLANT_CODE',
        //     'M_ORDER_DATE',
        //     'M_CUSTOMER_NAME',
        //     'M_DEL_CUST_NAME',
        //     'M_OUTPUT_CUST_NAME',
        //     'M_SAL_CUST_NAME',
        //     'M_ORDER_GBN',
        //     'M_SHIP_GBN',
        //     'ORDER_FILE_TYPE',
        //     'M_SALE_CHARGE_NAME',
        //     'PO_DATE',
        //     'M_CUST_ORDER_NO',
        //     'M_CUST_CHARGE_NAME',
        //     'M_CUST_CHARGE_TEL_NO',
        //     'M_CUST_CHARGE_MP_NO',
        //     'M_CUST_CHARGE_MEMO',
        //     'M_BIGO',
        //     'M_VAT_GBN',
        //     'M_VAT_INC_FLAG',
        //     'M_VAT_FLAG',
        //     'CUST_ITEM_CODE',
        // ];
        //
        // const allFields = Ext.Array.unique(cntBlockedFields.concat(userBlockedFields));
        //
        // // 1. 전체 초기화
        // allFields.forEach(function (name) {
        //     const field = formFields.findField(name);
        //     if (!field) return;
        //     field.setReadOnly(false);
        //     me.applyTriggerReadOnly(field, false);
        // });
        //
        // // 2. 조건 적용
        // if (bothConditions) {
        //     userBlockedFields.forEach(lockField);
        // } else {
        //     if (isCntBlocked) cntBlockedFields.forEach(lockField);
        //     if (isUserMismatch) userBlockedFields.forEach(lockField);
        // }
        //
        //
        // function lockField(name) {
        //     const field = formFields.findField(name);
        //     if (!field) return;
        //     field.addCls('fieldReadOnlyCls');
        //     field.setReadOnly(true);
        //     me.applyTriggerReadOnly(field, true);
        // }

        // 세부정보 폼 초기화
        me.onDetailView_Data(record.get('M_ORDER_NO'));
        me.onViewDetail();
        me.onFileView(record.get('M_ORDER_NO'));
        me.onOrderHistory();
        me.onList_TaxPlan(record);
    },

    applyTriggerReadOnly: function (field, readOnly) {
        if (field.getTrigger) {
            const triggers = field.getTriggers ? field.getTriggers() : {};
            Object.keys(triggers).forEach(function (triggerKey) {
                const trigger = field.getTrigger(triggerKey);
                if (trigger) {
                    trigger.hideOnReadOnly = readOnly;
                }
            });
        }
    },
    // tab => grid 수주별 품목정보
    onCellClickDetail: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
        var me = this;
        me.rClickRecord = record;
        const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex; // 다시 열었을 경우 상태 유지 관련...???

        if (dataIndex == 'CNT') {
            me.onOpenWindowCNT(); // K/D 정보 win창 열기
        }

        // 표준단가 대비 제조원가현황으로 이동
        if (dataIndex == 'SUM_COST') {
            var tabPanel = Ext.getCmp('ContentPanel');

            var tree = Ext.ComponentQuery.query('Tree')[0];
            var store = tree.getStore();

            var childNode = store.findRecord('viewType', 'WSA423');
            if (!childNode) {
                onCreateTap('WSA423', '표준원가대비 제조원가');
                tabPanel.getActiveTab().getController().rSelectRecord = me.rClickRecord;
                tabPanel.getActiveTab().getController().onViewOne(me.rClickRecord.get('MATERIAL_CODE'));
                return;
            }

            var parentNode = store.findRecord('id', childNode.get('MOCODE'));
            parentNode.expand(false, function (aoChildren) {
                tree.getSelectionModel().select(childNode);
                iPlusERP.getApplication().getController('Root').onCallTreeDoublClick(childNode);
                tabPanel.getActiveTab().getController().rSelectRecord = me.rClickRecord;
                tabPanel.getActiveTab().getController().onViewOne(me.rClickRecord.get('MATERIAL_CODE'));
            });
        }
    },

    //   tab => grid 수주별 품목정보 => K/D 정보 (win)
    onOpenWindowCNT: function (btn) {
        var me = this;

        if (me.rClickRecord.get('DIVIDED') && me.rClickRecord.get('CNT') == undefined) {
            Ext.Msg.alert('알림', '품목을 저장한 후, K/D 정보 설정이 가능합니다.');
            return;
        } else if (me.rClickRecord.get('CNT') == '설정됨' || me.rClickRecord.get('DIVIDED')) {
            var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW');
            win.getController().pCtrl = me;
            win.getController().rSelectRecord = me.rSelectRecord; // 메인 화면의 레코드
            win.getController().rClickRecord = me.rClickRecord; // 디테일 화면의 레코드
            win.getController().rRegFlag = true;
            win.getController().rSearchFlag = true;

            win.show();
        }
    },

    onList_TaxPlan: function (record) {
        var me = this;

        var store = me.getViewModel().getStore('gridStore_TaxPlan');
        store.load({
            params: {
                FACTORY_CODE: gFactoryCode,
                ORDER_NO: record.get('M_ORDER_NO'),
                ORDER_HISTNO: record.get('M_ORDER_HISTNO'),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        me.onInit_TaxPlan();
                        return;
                    }
                }
            },
        });
    },

    onInit_TaxPlan: function () {
        var me = this;

        var grid = me.getView().down('#grid_TaxPlan');
        var store = me.getViewModel().getStore('gridStore_TaxPlan');

        var arrayRecords = [];
        for (var i = 0; i < 3; i++) {
            var record = {
                FACTORY_CODE: gFactoryCode,
                ORDER_NO: me.rSelectRecord.get('M_ORDER_NO'),
                ORDER_HISTNO: me.rSelectRecord.get('M_ORDER_HISTNO'),
                TAX_PLAN_SEQNO: 0,
                TAX_PLAN_DATE: '',
                TAX_PLAN_AMOUNT: 0,
                TAX_PLAN_BIGO: '',
            };
            arrayRecords.push(record);
        }

        store.add(arrayRecords);
        // grid.setStore()
    },

    onSet_SalesMan: function (record) {
        var me = this;

        /*		me.getView().down('#image_User').setSrc(Ext.manifest.imageUrl + 'userImage/'  + record.get('M_SALE_CHARGE'));
		
				var panel = me.getView().down('#panel_UserInfo');
				panel.removeAll();
				panel.add(
					{
						xtype: 'label',
						padding: '0 0 3 0',
						html: '<span style="font-weight:bold;color:#3867E8;">[영업담당]</span><br>'
							+ record.get('M_SALE_CHARGE_LEVEL_NAME') + ' ' + record.get('M_SALE_CHARGE_NAME') + '<br>'
							+ record.get('M_SALE_CHARGE_DEPARTMENT_NAME') + ' / ' + record.get('M_SALE_CHARGE_PLANT_NAME')
					}
				);*/
    },

    onSet_SalesMan2: function (record) {
        var me = this;

        me.getView()
            .down('#image_User')
            .setSrc(Ext.manifest.imageUrl + 'userImage/' + record.get('EMPLOYEE_NO'));

        var panel = me.getView().down('#panel_UserInfo');
        panel.removeAll();
        panel.add({
            xtype: 'label',
            padding: '0 0 3 0',
            html:
                '<span style="font-weight:bold;color:#3867E8;">[영업담당]</span><br>' +
                record.get('LEVEL_NAME') +
                ' ' +
                record.get('BASE_NAME') +
                '<br>' +
                record.get('DEPARTMENT_NAME') +
                ' / ' +
                record.get('PLANT_NAME'),
        });
    },

    onSet_SalesMan3: function (record) {
        var me = this;

        /*		me.getView().down('#image_User').setSrc(ftpUrl + gUserId);
		
				var panel = me.getView().down('#panel_UserInfo');
				panel.removeAll();
				panel.add(
					{
						xtype: 'label',
						padding: '0 0 3 0',
						html: '<span style="font-weight:bold;color:#3867E8;">[영업담당]</span><br>'
							+ gLevelName + ' ' + gBaseName + '<br>'
							+ gDeptName + ' / ' + gPlantName
					}
				);*/
    },

    onBtnClick: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case 'btn_HistoryView': {
                me.onOrderHistory();
                break;
            }
            case 'btn_AddMaterial': {
                var CustCode = me.getView().down('#regCustCode').getValue(); // 거래처 코드
                var DelCustCode = me.getView().down('#regDelCustCode').getValue(); // 납품처 코드
                var SalCustCode = me.getView().down('#regSelCustCode').getValue(); // 매출처 코드

                if (CustCode === '') {
                    showToast('알림', '거래처를 미리 선택하세요.');
                    return;
                }
                // else if (DelCustCode == '') {
                //     showToast('알림', '납품처를 미리 선택하세요.');
                //     return;
                // } else if (SalCustCode == '') {
                //     showToast('알림', '매출처를 미리 선택하세요.');
                //     return;
                // }

                var vatGbn = me.getView().down('#cboVatGbn').getValue();
                var VatInFlag = me.getView().down('#cboVatInFlag').getValue();
                var VatFlag = me.getView().down('#cboVatFlag').getValue();

                if (vatGbn === '') {
                    showToast('알림', '부가세 종류를 선택하세요.');
                    return;
                } else if (VatInFlag === '') {
                    showToast('알림', '부가세 포함여부를 선택하세요.');
                    return;
                } else if (VatFlag === '') {
                    showToast('알림', '부가세 여부를 선택하세요.');
                    return;
                }
                // me.Before_onBtn_AddMaterial(btn) // 품목추가 전 행추가
                me.onBtn_AddMaterial(btn); // 품목 추가
                break;
            }
            case 'btnCopy': {
                me.onBtn_CopyMaterial(btn); // 선택품목 수주복사
                break;
            }
            case 'filefield': {
                var OrderNo = me.getView().down('#regOrderNo').getValue();

                if (OrderNo === '') {
                    Ext.Msg.alert('알림', '수주를 먼저 등록하세요.');
                    return;
                }
                var fileType = me.getView().down('#cboFileType').getValue();

                if (fileType === '') {
                    Ext.Msg.alert('알림', '접수방법을 먼저 선택하세요.');
                    return;
                }
                break;
            }
            case 'btn_HisitemAdd': {
                me.onBtn_HisitemAdd(btn); // 선택품목 수주복사
                break;
            }
            case 'btn_Grid': {
                me.onSaveGridColumns(); // 그리드 양식저장
                break;
            }
            case 'btn_Grid_init': {
                me.onInitGridColumns(); // 그리드 양식초기화
                break;
            }
            case 'btn_StockInfor': {
                var grid = me.getView().down('#detailGrid');
                var sm = grid.getSelectionModel().getSelection()[0];

                if (!sm) {
                    Ext.Msg.alert('알림', '품목 클릭 후 조회하세요.');
                    return;
                }

                var ItemCode = sm.get('MATERIAL_CODE');
                var ItemName = sm.get('SEARCH_ITEM_NAME');

                var win;
                if (!win) {
                    win = Ext.create('iPlusERP.view.common.window.WSA311_Mat_Window');
                    win.getController().pCtrl = me;
                    win.getController().pItemCode = ItemCode;
                    win.getController().pParam1 = ItemName;
                }
                win.show();
                win.getController().onView();
                break;
            }
            case 'AL_SET': {
                if (me.getView().down('#regOrderNo').getValue() == '') {
                    showToast('알림', '수주정보를 조회하세요.');
                    return;
                }

                var LS_val;
                if (me.LS_GROUP != null) {
                    //로컬스토리지
                    LS_val = me.LS_GROUP;
                } else {
                    LS_val = '';
                }

                var win;
                if (!win) {
                    win = Ext.create('iPlusERP.view.common.window.WCO109_Window');
                    win.getController().pCtrl = me;
                    win.getController().pParam1 = 'B'; // 시스템
                    win.getController().pParam2 = '001'; // 통보업무
                    win.getController().pParam3 = LS_val; // 수신그룹명코드
                    win.on('close', function () {
                        me.onLoad_WCO109_Win();
                    });
                }
                win.show();
                //				win.getController().onView();

                break;
            }
            case 'ALARM': {
                if (me.getView().down('#regOrderNo').getValue() == '') {
                    showToast('알림', '수주정보를 조회하세요.');
                    return;
                }

                if (!me.LS_GROUP) {
                    showToast('알림', '통보설정을 하세요.');
                    return;
                }
                me.onOrderMSGSend();
                break;
            }

            case 'btn_Apply': {
                me.onBtn_Menu_Click(btn); // 접수일 적용
                break;
            }
            case 'btn_Apply2': {
                me.onBtn_Menu_Click(btn); // 반출일 적용
                break;
            }
            case 'btn_Apply3': {
                me.onBtn_Menu_Click(btn); // 반입일 적용
                break;
            }
            case 'btn_Apply4': {
                me.onBtn_Menu_Click(btn); // 반입일 적용
                break;
            }
            case 'btn_Search': {
                me.onView_SearchField(btn); // 검색어로 조회
                break;
            }
            case 'btn_SearchReset': {
                me.onReset_SearchField(btn); // 검색어 초기화
                break;
            }
            case 'btn_OptionApply': {
                me.onView_OptionField(btn); // 선택사항 적용
                break;
            }
            case 'btn_OptionReset': {
                me.onReset_OptionField(btn); // 선택사항 초기화
                break;
            }

            case 'btn_RegTax': {
                me.onBtn_RegTax(btn); // 계산서 발행예정 저장
                break;
            }

            case 'btn_DeliveryDate': {
                me.onSetDeliveryDate(btn); // 납기일 일괄적용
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

    // 납기일 일괄적용
    onSetDeliveryDate: function (btn) {
        var me = this;
        var isThere = false;

        var store = me.getViewModel().getStore('gridStore_DetailList');

        if (store.getCount() == 0) {
            showToast(replaceLocale(TITLE_INFO), replaceLocale('일괄 적용할 데이터가 없습니다.'));
            return;
        }

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.get('SELECT')) {
                isThere = true;
                if (
                    me.getView().down('#dfDeliveryDate').getValue() != null &&
                    me.getView().down('#dfDeliveryDate').getValue() != ''
                ) {
                    rec.set('DELIVERY_DATE', me.getView().down('#dfDeliveryDate').getValue());
                }
                if (me.getView().down('#tf_WareCode').getValue()) {
                    rec.set('WAREHOUSE_CODE', me.getView().down('#tf_WareCode').getCodeValue());
                    rec.set('WAREHOUSE_NAME', me.getView().down('#tf_WareCode').getValue());
                }
            }
        }

        if (!isThere) {
            Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('대상을 선택하세요.'));
            return;
        } else {
            showToast(replaceLocale(TITLE_INFO), replaceLocale('일괄 적용했습니다.'));
            return;
        }
    },

    onBtn_RegTax: function (btn) {
        var me = this;

        var grid = btn.up('grid');
        var store = grid.getStore();

        var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
        var removedRecords = store.getRemovedRecords(); //삭제여부 확인
        if (modifiedRecords.length == 0 && removedRecords.length == 0) {
            Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
            return;
        }

        for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.get('TAX_PLAN_DATE') || rec.get('TAX_PLAN_AMOUNT')) {
                if (rec.get('TAX_PLAN_DATE')) {
                    if (rec.get('TAX_PLAN_AMOUNT') == 0) {
                        onCellEditFocusAlert(i, 'TAX_PLAN_AMOUNT', grid);
                        return;
                    }
                }

                if (rec.get('TAX_PLAN_AMOUNT') > 0) {
                    if (!rec.get('TAX_PLAN_DATE')) {
                        onCellEditFocusAlert(i, 'TAX_PLAN_DATE', grid);
                        return;
                    }
                }
            }

            rec.set('OPMAN_CODE', gUserId);
            rec.set('IUD', 'IU');
        }

        store.sync({
            success: function () {
                showToast('알림', '저장 하였습니다.');
                store.reload();
            },
            callback: function () {},
        });
    },

    onBtn_Menu_Click: function (menu) {
        var me = this;

        var btn = menu.up('button');

        if (btn.itemId == 'btn_SearchDate01' || btn.itemId == 'btn_SearchDate04') {
            me.onSet_BtnText(btn, '수주일', menu);
        } else if (btn.itemId == 'btn_SearchDate02') {
            me.onSet_BtnText(btn, '납기일', menu);
        }
    },

    onSet_BtnText: function (btn, defaultText, menu, skipSearch) {
        var me = this;

        var settingDate = getServerDateSync(),
            toDate = getServerDateSync(),
            fromDate = getServerDateSync(),
            gubun = menu.gubun;

        if (gubun == '00') {
            settingText = defaultText;
            toDate.setMonth(toDate.getMonth() - 1);

            if (btn.itemId == 'btn_SearchDate02' || btn.itemId == 'btn_SearchDate03') {
                toDate = null;
                fromDate = null;
            }
            me.getView()
                .down('#' + btn.dfLink + '_ToDate')
                .setValue(toDate);
            me.getView()
                .down('#' + btn.dfLink + '_FromDate')
                .setValue(fromDate);
        } else {
            if (gubun == '01') {
                toDate.setDate(toDate.getDate());
            } else if (gubun == '02') {
                toDate.setDate(toDate.getDate() - 7);
            } else if (gubun == '03') {
                toDate.setMonth(toDate.getMonth() - 1);
            } else if (gubun == '04') {
                toDate.setFullYear(toDate.getFullYear() - 1);
            } else if (gubun == '05') {
                toDate = me
                    .getView()
                    .down('#' + btn.dfLink + '_ToDate')
                    .getValue();
                fromDate = me
                    .getView()
                    .down('#' + btn.dfLink + '_FromDate')
                    .getValue();
                menu.ownerCt.hide();
            }

            me.getView()
                .down('#' + btn.dfLink + '_ToDate')
                .setValue(toDate);
            me.getView()
                .down('#' + btn.dfLink + '_FromDate')
                .setValue(fromDate);

            toDate = me
                .getView()
                .down('#' + btn.dfLink + '_ToDate')
                .getValue();
            fromDate = me
                .getView()
                .down('#' + btn.dfLink + '_FromDate')
                .getValue();

            settingText =
                defaultText +
                ' ' +
                Ext.util.Format.date(toDate, 'Y/m/d') +
                '~' +
                Ext.util.Format.date(fromDate, 'Y/m/d');
        }

        btn.setText(settingText);

        if (btn.itemId == 'btn_SearchDate04') {
            if (me.rSelectRecord) {
                me.onView_TCS2();
            }
            return;
        }

        // 옵션 초기화 중이면 조회 안 함
        if (skipSearch === true) {
            return;
        }

        me.onView();
    },

    onView_SearchField: function (btn) {
        var me = this;

        var search1 = me.getView().down('#serchCustName').getValue(),
            search2 = me.getView().down('#serchSaleCustName').getValue(),
            search3 = me.getView().down('#serchOrderNo').getValue();

        if (search1 || search2 || search3) {
            btn.up('button').setText('검색어 설정됨');
        } else {
            btn.up('button').setText('검색어');
        }

        var menu = btn.up('toolbar').ownerCt;
        menu.hide();

        me.onView();
    },

    onReset_SearchField: function (btn) {
        var me = this;

        btn.up('button').setText('검색어');

        me.getView().down('#serchCustName').setValue('');
        me.getView().down('#serchSaleCustName').setValue('');
        me.getView().down('#serchOrderNo').setValue('');
    },

    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down('#cboPlant').getValue(),
            opt2 = me.getView().down('#cf_Expansion').getValue(),
            opt3 = me.getView().down('#cboOrderGbn2').getValue(),
            opt4 = me.getView().down('#cbo_OrderGubun1').getValue(),
            opt5 = me.getView().down('#cbo_OrderGubun2').getValue(),
            opt6 = me.getView().down('#cbo_OrderGubun3').getValue();

        if (opt1 || opt2 || opt3 || opt4 || opt5 || opt6) {
            btn.up('button').setText('선택사항 설정됨');
        } else {
            btn.up('button').setText('선택사항');
        }

        var menu = btn.up('toolbar').ownerCt;
        menu.hide();

        me.onView();
    },

    onReset_OptionField: function (btn) {
        var me = this;

        btn.up('button').setText('선택사항');

        me.getView().down('#cboPlant').setValue(null);
        me.getView().down('#cbo_OrderGubun1').setValue(null);
        me.getView().down('#cbo_OrderGubun2').setValue(null);
        me.getView().down('#cbo_OrderGubun3').setValue(null);
        me.getView().down('#cboOrderGbn2').setValue(null);
        me.getView().down('#cf_Expansion').setValue(false);
    },

    onInitGridColumns: function () {
        var me = this;

        var grid = me.getView().down('#detailGrid');
        var gridId = grid.itemId;

        Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/common/jvGrid_Columns_IUD',
            method: 'POST',
            params: {
                FACTORY_CODE: gFactoryCode,
                //				MAIN_MENU: 'QC',
                //				SUB_MENU: '411',
                FORM_ID: 'WSA311_VW',
                DEPTH: 'TAB_1',
                GRID_ID: gridId,
                COLUMN_INFO: JSON.stringify(me.array_).replace(/\\/gi, ''),
                OPMAN_CODE: gUserId,
            },
            success: function (response) {
                Ext.Msg.alert('알림', '그리드 양식을 초기화 하였습니다.');
            },
            failure: function () {
                Ext.Msg.alert(
                    '알림',
                    '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                );
                return;
            },
        });
    },

    // 그리드 양식 저장
    onSaveGridColumns: function () {
        var me = this;

        var grid = me.getView().down('#detailGrid');
        var gridId = grid.itemId;

        var array = [];
        for (var i = 0; i < grid.columns.length; i++) {
            if (i > 0) {
                array.push(grid.getColumnManager().headerCt.gridDataColumns[i].initialConfig);
            }
            //			array.push(grid.lockedGrid.getColumnManager().headerCt.gridDataColumns[i].initialConfig);
        }

        Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/common/jvGrid_Columns_IUD',
            method: 'POST',
            params: {
                FACTORY_CODE: gFactoryCode,
                //				MAIN_MENU: 'QC',
                //				SUB_MENU: '411',
                FORM_ID: 'WSA311_VW',
                DEPTH: 'TAB_1',
                GRID_ID: gridId,
                COLUMN_INFO: JSON.stringify(array).replace(/\\/gi, ''),
                OPMAN_CODE: gUserId,
            },
            success: function (response) {
                Ext.Msg.alert('알림', '그리드 양식을 저장 하였습니다.');
            },
            failure: function () {
                Ext.Msg.alert(
                    '알림',
                    '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                );
                return;
            },
        });
    },

    onBtn_HisitemAdd: function (btn) {
        var me = this;
        var date = getServerDateSync();
        var form = me.getView().down('#formMain');

        var storeHis = me.getView().down('#historyGrid').getStore();
        var storeDetail = me.getView().down('#detailGrid').getStore();

        storeHis.each(function (record) {
            if (record.get('CHECK_FLAG')) {
                record.set('SHIPPING_QTY', 0);
                record.set('OPMAN_NAME', '');
                record.set('OPMAN_CODE', '');
                record.set('OPTIME', '');
                record.set('CHECK_FLAG', false);
                record.set('ADD_ORDER_FLAG', false);
                record.set('CUST_ITEM_CODE', '');
                record.commit();
                record.set('DELIVERY_DATE', date);
                storeDetail.add(record);
            }
        });

        me.onSumAmt();
    },

    onBtn_CopyMaterial: function (btn) {
        var me = this;
        var date = getServerDateSync();
        var form = me.getView().down('#formMain');
        form.getForm().findField('PLANT_CODE').setReadOnly(false);
        form.getForm().findField('M_ORDER_DATE').setReadOnly(false);

        me.getView().down('#regOrderNo').setValue('');
        me.getView().down('#dtOrderDate').setValue(date);
        me.getView().down('#dtDeliveryDate').setValue(date);
        var store = me.getView().down('#detailGrid').getStore();

        store.each(function (record) {
            if (!record.get('CHECK_FLAG')) {
                store.remove(record);
            } else {
                record.set('DELIVERY_DATE', date);
                record.set('ADD_ORDER_FLAG', false);
            }
        });

        me.onSumAmt();
    },

    Before_onBtn_AddMaterial: function (btn) {
        var me = this;

        var store = me.getView().down('#detailGrid').getStore();

        var record = {
            FACTORY_CODE: gFactoryCode,
            MATERIAL_CODE: '',
            SEARCH_ITEM_NAME: '',
            DELIVERY_DATE: me.getView().down('#dtDeliveryDate').getValue(),
            DELETE_FLAG: '0',
            ORDER_SEQNO: 0,
            CUST_ITEM_CODE: '',
            SAVE_TIME_STOCK_QTY: 0,
            ESTIMATE_COMPANY: '',
            REMARK: '',
            DELIVERY_CUSTOMER: me.getView().down('#regDelCustCode').getValue(),
            DEL_CUSTOMER_NAME: me.getView().down('#regDelCustName').getValue(),
            SALES_CUSTOMER_CODE: me.getView().down('#regSelCustCode').getValue(),
            SAL_CUSTOMER_NAME: me.getView().down('#regSelCustName').getValue(),

            SHIP_GBN: me.getView().down('#cboShipGbn').getValue() ? me.getView().down('#cboShipGbn').getValue() : '',
            VAT_GBN: me.getView().down('#cboVatGbn').getValue(),
            PROD_FLAG: '0',

            ORDER_UNIT_QTY: 0,
            BOXCAN_QTY: 0,
            PALLETE_QTY: 0,
            KG_QTY: 0,
            ORDER_UPRICE_QTY: 0,

            ORDER_UNIT: '003',
            ORDER_UPRICE_UNIT: '003',
            ORDER_PRICE: 0,
            VAT_FLAG: me.getView().down('#cboVatFlag').getValue(),
            VAT_INC_FLAG: me.getView().down('#cboVatInFlag').getValue(),

            ORDER_FOR_PRICE: 0,
            ORDER_FOR_AMOUNT: 0,
            PR: '',
            ESTIMATE_AMOUNT: 0,
            NEGO_AMOUNT: 0,

            CHECK_FLAG: false,
            ADD_ORDER_FLAG: false,
        };

        store.add(record);
    },

    onBtn_AddMaterial: function (btn) {
        var me = this;

        var form = me.getView().down('#formMain').getForm(),
            values = form.getFieldValues();

        var materialFlag = '';
        if (values.M_ORDER_GBN === '1') {
            // 제품매출
            materialFlag = '1120402,1120502';
        } else if (values.M_ORDER_GBN === '2') {
            // 상품매출
            materialFlag = '1120202,1120802,1120808,1120902,1121802,1120404';
        }

        var win;
        if (!win) {
            win = Ext.create('iPlusERP.view.common.window.AddMaterial');
            win.getController().pCtrl = me;
            win.getController().pLocation = me.getView().down('#detailGrid');
            win.getController().pParam1 = '';
            win.getController().pParam2 = '1120402'; /// 품목계정을 제품으로 기본세
        }
        win.show();
        // win.getController().onView();

        // var win;
        // if (!win) {
        // 	win = Ext.create('iPlusERP.view.SA.WSA310.WSA311_WIN01');
        // 	win.getController().pCtrl = me;
        // 	win.getController().pLocation = me.getView().down('#detailGrid');
        // 	win.getController().pParam1 = 'B';
        // 	win.getController().pParam2 = '';
        // 	win.getController().pParam5 = me.getView().down('#regCustCode').getValue();
        // 	win.getController().pParam6 = me.getView().down('#regCustName').getValue();
        // 	win.getController().pParam7 = '1';
        // 	win.getController().pParam8 = me.getView().down('#regDelCustCode').getValue();
        // }
        // win.show();
        // win.down('#tf_Search').setValue();
        // win.getController().onView();
    },

    onSetMultiMaterial: function (grid, pStore) {
        var me = this;
        var store = me.getView().down('#detailGrid').getStore();
        var MaterialNames = '';
        var OrderDate = Ext.util.Format.date(me.getView().down('#dtOrderDate').getValue(), 'Ymd');

        var arrayRecords = [];
        pStore.each(function (record, index) {
            //단가단위 및 단가금액가져오기
            Ext.Ajax.request({
                url: Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_CustPriceUnit',
                async: false,
                params: {
                    ITEM_CODE: record.get('MATERIAL_CODE'),
                    CUSTOMER_CODE: me.getView().down('#regCustCode').getValue(),
                    //D_CUSTOMER_CODE: me.getView().down('#regDelCustCode').getValue(), //납품처 사용 안함.regCustCode
                    D_CUSTOMER_CODE: me.getView().down('#regCustCode').getValue(),
                    DATE: OrderDate,
                },
                success: function (response) {
                    var obj = JSON.parse(response.responseText);

                    var cRecord = {
                        FACTORY_CODE: gFactoryCode,
                        ITEM_KIND_NAME1: record.get('ITEM_KIND_NAME1'),
                        MATERIAL_CODE: record.get('MATERIAL_CODE'),
                        MATERIAL_NAME: record.get('MATERIAL_NAME'),
                        MATERIAL_SPEC: record.get('MATERIAL_SPEC'),
                        MANUFACTORY: record.get('MANUFACTORY'),
                        PART_NO: record.get('PART_NO'),
                        UNIT: record.get('UNIT'),
                        SEARCH_ITEM_NAME: record.get('SEARCH_ITEM_NAME'),
                        DELIVERY_DATE: me.getView().down('#dtDeliveryDate').getValue(),
                        DELETE_FLAG: '0',
                        ORDER_SEQNO: 0,
                        CUST_ITEM_CODE: '',
                        SAVE_TIME_STOCK_QTY: record.get('NOW_QTY'),
                        ESTIMATE_COMPANY: '',
                        REMARK: '',
                        // DELIVERY_CUSTOMER: me.getView().down('#regDelCustCode').getValue(),
                        // DEL_CUSTOMER_NAME: me.getView().down('#regDelCustName').getValue(),
                        DELIVERY_CUSTOMER: me.getView().down('#regCustCode').getValue(),
                        DEL_CUSTOMER_NAME: me.getView().down('#regCustName').getValue(),
                        // SALES_CUSTOMER_CODE: me.getView().down('#regSelCustCode').getValue(),
                        // SAL_CUSTOMER_NAME: me.getView().down('#regSelCustName').getValue(),
                        SALES_CUSTOMER_CODE: me.getView().down('#regCustCode').getValue(),
                        SAL_CUSTOMER_NAME: me.getView().down('#regCustName').getValue(),

                        SHIP_GBN: me.getView().down('#cboShipGbn').getValue()
                            ? me.getView().down('#cboShipGbn').getValue()
                            : '',
                        VAT_GBN: me.getView().down('#cboVatGbn').getValue(),
                        PROD_FLAG: '0',

                        ORDER_UNIT_QTY: 0,
                        BOXCAN_QTY: 0,
                        PALLETE_QTY: 0,
                        KG_QTY: 0,
                        ORDER_UPRICE_QTY: 0,

                        ORDER_UNIT: record.get('UNIT'),
                        //	         				 ORDER_UNIT: (Number(obj.length) > 0) ? obj[0].UPRICE_UNIT : '003',
                        ORDER_UPRICE_UNIT: Number(obj.length) > 0 ? obj[0].UPRICE_UNIT : '003',
                        ORDER_PRICE: Number(obj.length) > 0 ? obj[0].INPUT_UPRICE : 0,
                        VAT_FLAG: me.getView().down('#cboVatFlag').getValue(),
                        VAT_INC_FLAG: me.getView().down('#cboVatInFlag').getValue(),
                        MAX_ORDER_QTY: Number(obj.length) > 0 ? obj[0].MAX_ORDER_QTY : '',
                        MIN_ORDER_QTY: Number(obj.length) > 0 ? obj[0].MIN_ORDER_QTY : '',
                        STD_UPRICE: record.get('STANDARD_PRICE'), //표준단가
                        CHECK_FLAG: false,
                        ADD_ORDER_FLAG: false,
                        PROD_DEPT_NAME: '생산부', // 생산/개발부서 코드 : 기본세팅 (생산부)
                        PROD_DEPT: '000001', // 생산/개발부서 코드 : 기본세팅 (생산부)
                        SUM_COST: record.get('SUM_COST'), // 직접제조원가 합계
                        COST_RATE: record.get('COST_RATE'), // 직접제조원가 합계
                        LABOR_COST: record.get('LABOR_COST'), //직접제조원가 재료비
                        LABOR_COST1: record.get('LABOR_COST1'), // 직접제조원가 조립비
                        LABOR_COST2: record.get('LABOR_COST2'), // 직접제조원가 기타노무비
                        WAREHOUSE_NAME: record.get('WAREHOUSE_NAME'),
                        WAREHOUSE_CODE: record.get('WAREHOUSE_CODE'),
                        DIVIDED: Number(obj.length) > 0 ? obj[0].DIVIDED == '1' : false, // === -> ==

                        NOW_QTY1: Number(obj.length) > 0 ? obj[0].NOW_QTY1 : 0,
                        NOW_QTY2: Number(obj.length) > 0 ? obj[0].NOW_QTY2 : 0,
                        NOW_QTY3: Number(obj.length) > 0 ? obj[0].NOW_QTY3 : 0,
                    };
                    arrayRecords.push(cRecord);
                },
                failure: function () {
                    Ext.Msg.alert(
                        '알림',
                        '금액정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                    );
                    return;
                },
            });
        });
        store.add(arrayRecords);
        grid.getView().refresh();
    },
    onClearTrigger: function (field) {
        var me = this;

        var grid = field.up('grid');
        //    	var store = grid.getStore();

        switch (field.itemId) {
            case 'tf_WareCode': {
                field.setValue('');
                me.getView().down('#regCustCode').setValue('');
                field.getTrigger('clear').hide();
                //		    	store.clearFilter();

                break;
            }
            case 'regCustName': {
                field.setValue('');
                me.getView().down('#regCustCode').setValue('');
                field.getTrigger('clear').hide();
                //		    	store.clearFilter();

                break;
            }
            case 'regDelCustName': {
                field.setValue('');
                field.tagValue = '';
                //		    	me.getView().down('#regDelCustCode').setValue('');
                //		    	field.getTrigger('clear').hide();
                break;
            }
            case 'regOutputCustName': {
                field.setValue('');
                me.getView().down('#regOutputCustCode').setValue('');
                field.getTrigger('clear').hide();
                break;
            }
            case 'regSelCustName': {
                field.setValue('');
                me.getView().down('#regSelCustCode').setValue('');
                field.getTrigger('clear').hide();
                break;
            }
            case 'regChargeName': {
                field.setValue('');
                me.getView().down('#regChargeCode').setValue('');
                field.getTrigger('clear').hide();
                break;
            }
            case 'cboCurrency': {
                field.setValue('');
                field.up('form').getForm().findField('ORDER_GUBUN1').setValue('001');
                field.up('form').getForm().findField('M_VAT_INC_FLAG').setValue('1');
                field.up('form').getForm().findField('M_VAT_FLAG').setValue('1');
                field.up('form').getForm().findField('CURRENCY_RATE').setValue(0);

                var grid = me.getView().down('#detailGrid');
                var store = grid.getStore();

                store.each(function (record) {
                    record.set('VAT_INC_FLAG', field.up('form').getForm().findField('M_VAT_INC_FLAG').getValue()); // 부가세여부
                    record.set('VAT_FLAG', field.up('form').getForm().findField('M_VAT_FLAG').getValue()); // 부가세구분

                    record.set('ESTIMATE_PRICE', 0);
                    record.set('ORDER_PRICE', 0);
                    record.set('NEGO_AMOUNT', 0);
                    record.set('ORDER_AMOUNT', 0);
                    record.set('VAT_AMOUNT', 0);
                    record.set('TOTAL_AMOUNT', 0);

                    record.set('ORDER_FOR_PRICE', 0);
                    record.set('ORDER_FOR_AMOUNT', 0);
                });
                break;
            }
        }
    },

    onChange_tf: function (field, value) {
        var me = this;

        switch (field.name) {
            case 'M_DELIVERY_DATE': {
                var grid = me.getView().down('#detailGrid');
                var store = grid.getStore();
                for (var i = 0; i < store.getCount(); i++) {
                    var record = store.getAt(i);
                    record.set('DELIVERY_DATE', value);
                }
                break;
            }
            case 'M_CUSTOMER_NAME': {
                if (value.length > 0) {
                    field.getTrigger('search').hide();
                    field.getTrigger('clear').show();
                } else {
                    field.getTrigger('search').show();
                    field.getTrigger('clear').hide();

                    me.onRemove_FieldValue(field);
                }
                break;
            }
            case 'M_DEL_CUST_NAME': {
                if (value.length > 0) {
                    field.getTrigger('search').hide();
                    field.getTrigger('clear').show();
                } else {
                    field.getTrigger('search').show();
                    field.getTrigger('clear').hide();

                    me.onRemove_FieldValue(field);
                }
                break;
            }
            case 'M_OUTPUT_CUST_NAME': {
                if (value.length > 0) {
                    field.getTrigger('search').hide();
                    field.getTrigger('clear').show();
                } else {
                    field.getTrigger('search').show();
                    field.getTrigger('clear').hide();

                    me.onRemove_FieldValue(field);
                }
                break;
            }
            case 'M_SAL_CUST_NAME': {
                if (value.length > 0) {
                    field.getTrigger('search').hide();
                    field.getTrigger('clear').show();
                } else {
                    field.getTrigger('search').show();
                    field.getTrigger('clear').hide();

                    me.onRemove_FieldValue(field);
                }
                break;
            }
            case 'M_SALE_CHARGE_NAME': {
                if (value.length > 0) {
                    field.getTrigger('search').hide();
                    field.getTrigger('clear').show();
                } else {
                    field.getTrigger('search').show();
                    field.getTrigger('clear').hide();

                    me.onRemove_FieldValue(field);
                }
                break;
            }
            case 'M_VAT_AMOUNT': {
                me.onLastSumAmt();
                break;
            }
            case 'M_SHIP_GBN': {
                var grid = me.getView().down('#detailGrid');
                var store = grid.getStore();
                for (var i = 0; i < store.getCount(); i++) {
                    var record = store.getAt(i);
                    record.set('SHIP_GBN', value);
                    //
                }
                break;
            }
            case 'CURRENCY_CODE': {
                if (value && value.length > 0) {
                    field.getTrigger('clear').show();
                } else {
                    field.getTrigger('clear').hide();
                }

                me.getView().down('#df_Currency').setHidden(!value);
                break;
            }
        }
    },

    onSet_AutoEdit: function (dataIndex, value) {
        var me = this;

        var grid = me.getView().down('#detailGrid');
        var store = grid.getStore();

        store.each(function (record, index) {
            if (dataIndex == 'VAT_FLAG') {
                if (value == '2' || value == '3') {
                    record.set('VAT_INC_FLAG', '1');
                    record.set('VAT_AMOUNT', 0);
                    record.set('TOTAL_AMOUNT', record.get('ORDER_AMOUNT'));
                } else if (value == '1') {
                    record.set('VAT_INC_FLAG', '0');
                    record.set('VAT_AMOUNT', record.get('ORDER_AMOUNT') * 0.1);
                    record.set('TOTAL_AMOUNT', record.get('ORDER_AMOUNT') + record.get('ORDER_AMOUNT') * 0.1);
                }
                me.onSumAmt();
            }

            if (dataIndex == 'VAT_INC_FLAG') {
                if (value == '1') {
                    record.set('VAT_AMOUNT', 0);
                    record.set('TOTAL_AMOUNT', record.get('ORDER_AMOUNT'));
                } else if (value == '0') {
                    record.set('VAT_AMOUNT', record.get('ORDER_AMOUNT') * 0.1);
                    record.set('TOTAL_AMOUNT', record.get('ORDER_AMOUNT') + record.get('ORDER_AMOUNT') * 0.1);
                }
                me.onSumAmt();
            }
        });
    },

    onChange: function (field, value) {
        var me = this;

        var cf_Expansion = me.getView().down('#cf_Expansion').getValue();
        var treepanel = me.getView().down('#mainGrid');

        if (field.itemId == 'AL_COMPLETE') {
            if (treepanel.getStore().getCount() == 0) {
                return;
            }

            if (cf_Expansion) {
                treepanel.expandAll();
            } else {
                treepanel.collapseAll();
            }
        }
    },

    onRemove_FieldValue: function (field) {
        var me = this;

        var form = field.up('form').getForm();
        field.setValue('');

        if (field.name == 'M_SALE_CHARGE_NAME') {
            form.findField('M_SALE_CHARGE').setValue('');
            form.findField('M_SALE_CHARGE').tagfield = '';
        } else if (field.name == 'M_CUSTOMER_NAME') {
            form.findField('M_CUSTOMER_CODE').setValue('');
        } else if (field.name == 'M_SALE_CHARGE_NAME') {
            form.findField('M_SAL_CUST_CODE').setValue('');
        } else if (field.name == 'M_DEL_CUST_NAME') {
            form.findField('M_DEL_CUST_CODE').setValue('');
        } else if (field.name == 'M_OUTPUT_CUST_NAME') {
            form.findField('M_OUTPUT_CUST_CODE').setValue('');
        }
    },
    onOpenWindow: function (c) {
        var me = this;

        //console.log(c)
        if (c.itemId === 'regChargeName') {
            var win;
            if (!win) {
                const win = Ext.create('iPlusERP.view.common.window.AddUsers');

                win.getController().pCtrl = me;
                win.getController().pLocation = c;
                win.getController().pSingleFlag = true; // 단일여부
                win.getController().pOverapFlag = false; // 중복여부

                win.show();
                win.setTitle('영업 담당 추가');
            }
        } else if (c.itemId === 'regCustName') {
            // me.onSet_BeginValue();

            var win = Ext.create('iPlusERP.view.common.window.AddCustomer');
            win.getController().pCtrl = me;
            win.getController().pLocation = c; // field(=textfield전체)를 위치를 win창에 보내기
            win.getController().pParam1 = '';
            win.getController().pParam2 = '';
            win.getController().rWinApplyFlag = true;
            win.getController().onView();
            win.show();
        } else if (c.itemId === 'regDelCustName') {
            var custCode = me.getView().down('#regCustCode').getValue();

            if (custCode === '') {
                Ext.Msg.alert('알림', '거래처를 먼저 선택해야 합니다');
                return;
            }

            var win;
            if (!win) {
                win = Ext.create('iPlusERP.view.common.window.AddCustomer');
                win.getController().pCtrl = me;
                win.getController().pLocation = c; // field(=textfield전체)를 위치를 win창에 보내기
                win.getController().pParam1 = '';
                win.getController().pParam2 = '';
                win.getController().rWinApplyFlag = true;
                win.getController().onView();
            }
            win.show();
            // win.down('#cboViewFlag').setValue('1');
            win.getController().pCustCode = custCode;
            win.getController().pSingleFlag = '1';
            // win.down('#panel_BtnAll').setHidden(true);
            // win.down('#grid_02').setHidden(true);
            win.getController().onView();
        } else if (c.itemId === 'regOutputCustName') {
            var custCode = me.getView().down('#regCustCode').getValue();

            if (custCode === '') {
                Ext.Msg.alert('알림', '거래처를 먼저 선택해야 합니다');
                return;
            }

            var win;
            if (!win) {
                win = Ext.create('iPlusERP.view.common.window.AddCustomer');
                win.getController().pCtrl = me;
                win.getController().pLocation = c; // field(=textfield전체)를 위치를 win창에 보내기
                win.getController().pParam1 = '';
                win.getController().pParam2 = '';
                win.getController().onView();
            }
            win.show();
        } else if (c.itemId === 'regSelCustName') {
            var custCode = me.getView().down('#regCustCode').getValue();

            if (custCode === '') {
                Ext.Msg.alert('알림', '거래처를 먼저 선택해야 합니다');
                return;
            }
            var win;
            if (!win) {
                win = Ext.create('iPlusERP.view.common.window.AddCustomer');
                win.getController().pCtrl = me;
                win.getController().pLocation = c; // field(=textfield전체)를 위치를 win창에 보내기
                win.getController().pParam1 = '';
                win.getController().pParam2 = '';
                win.getController().onView();
            }
            win.show();
        } else if (c.itemId === 'col_srchitemName') {
            // 품목명 도움창
            var custCode = me.getView().down('#regCustCode').getValue();

            if (custCode === '') {
                Ext.Msg.alert('알림', '거래처를 먼저 선택해야 합니다');
                return;
            }

            var grid = c.up('grid');
            var sm = grid.getSelectionModel().getSelection()[0];
            var val = '';
            if (sm.get('DELIVERY_CUSTOMER') != me.getView().down('#regDelCustCode').getValue()) {
                val = sm.get('DELIVERY_CUSTOMER');
            } else {
                val = me.getView().down('#regDelCustCode').getValue();
            }

            var win;
            if (!win) {
                win = Ext.create('iPlusERP.view.SA.WSA310.WSA311_WIN01');
                win.getController().pCtrl = me;
                win.getController().pLocation = me.getView().down('#detailGrid');
                win.getController().pParam1 = 'B';
                win.getController().pParam2 = '';
                win.getController().pParam5 = me.getView().down('#regCustCode').getValue();
                win.getController().pParam6 = me.getView().down('#regCustName').getValue();
                win.getController().pParam7 = '1';
                win.getController().pParam8 = val;
                win.getController().onView();
            }
            win.show();
            //			win.down('#tf_Search').setValue(c.getValue());
        } else if (c.itemId == 'col_delcustName') {
            var custCode = me.getView().down('#regCustCode').getValue();

            if (custCode == '') {
                Ext.Msg.alert('알림', '거래처를 먼저 선택해야 합니다');
                return;
            }

            var win;
            if (!win) {
                win = Ext.create('iPlusERP.view.common.window.WSA311_Cust_Window');
                win.getController().pCtrl = me;
                win.getController().pLocation = c;
                win.getController().pParam1 = '';
                win.getController().pParam2 = '';
                win.getController().pViewFlag = '1';
            }
            win.show();
            win.setTitle('거래처 추가');
            win.down('#cboViewFlag').setValue('1');
            win.getController().pCustCode = custCode;
            win.getController().pSingleFlag = '1';
            // win.down('#panel_BtnAll').setHidden(true);
            // win.down('#grid_02').setHidden(true);
            win.getController().onView();
        } else if (c.itemId == 'col_salcustName') {
            var custCode = me.getView().down('#regCustCode').getValue();

            if (custCode == '') {
                Ext.Msg.alert('알림', '거래처를 먼저 선택해야 합니다');
                return;
            }
            var win;
            if (!win) {
                win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
                win.getController().pCtrl = me;
                win.getController().pLocation = c; // field(=textfield전체)를 위치를 win창에 보내기
                win.getController().pParam1 = '';
                win.getController().pParam2 = '';
                win.getController().onView();
            }
            win.show();
        } else if (c.itemId == 'PROD_DEPT_NAME') {
            // 수주품목 grid => 생산/개발부서
            const win = Ext.create('iPlusERP.view.common.window.AddProdDept');

            win.getController().pCtrl = me;
            win.getController().pLocation = c;
            win.show();
        } else if (c.itemId == 'WAREHOUSE_NAME' || c.itemId == 'tf_WareCode') {
            // 수주품목 grid => 생산/개발부서
            const win = Ext.create('iPlusERP.view.common.window.AddWareHouse');

            win.getController().pCtrl = me;
            win.getController().pLocation = c;
            win.getController().pTypeFlag = '1';
            win.show();
        }
    },

    onSet_Material_Single: function (grid, record) {
        var me = this;
        var OrderDate = Ext.util.Format.date(me.getView().down('#dtOrderDate').getValue(), 'Ymd');
        //단가단위 및 단가금액가져오기
        Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_CustPriceUnit',
            async: false,
            params: {
                ITEM_CODE: record.get('MATERIAL_CODE'),
                CUSTOMER_CODE: me.getView().down('#regCustCode').getValue(),
                D_CUSTOMER_CODE: me.getView().down('#regDelCustCode').getValue(),
                DATE: OrderDate,
            },
            success: function (response) {
                var obj = JSON.parse(response.responseText);

                sm = grid.getSelectionModel().getSelection()[0];

                sm.set('SEARCH_ITEM_NAME', record.get('SEARCH_ITEM_NAME'));
                sm.set('MATERIAL_CODE', record.get('MATERIAL_CODE'));
                sm.set('SAVE_TIME_STOCK_QTY', record.get('NOW_QTY'));
                if (Number(obj.length) > 0) {
                    sm.set('ORDER_UNIT', obj[0].UPRICE_UNIT);
                    sm.set('ORDER_UPRICE_UNIT', obj[0].UPRICE_UNIT);
                    sm.set('ORDER_PRICE', obj[0].INPUT_UPRICE);
                    sm.set('VAT_FLAG', obj[0].VAT_FLAG);
                    sm.set('VAT_INC_FLAG', obj[0].VAT_IN_FLAG);
                    sm.set('MAX_ORDER_QTY', obj[0].MAX_ORDER_QTY);
                    sm.set('MIN_ORDER_QTY', obj[0].MIN_ORDER_QTY);
                }
            },
            failure: function () {
                Ext.Msg.alert(
                    '알림',
                    '금액정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                );
                return;
            },
        });
    },

    onSet_Customer_Single: function (location, record) {
        var me = this;

        if (location.itemId == 'regDelCustName') {
            var form = location.up('form').getForm();

            form.findField('M_DEL_CUST_NAME').setValue(record.get('CUSTOMER_NAME'));
            form.findField('M_DEL_CUST_CODE').setValue(record.get('CUSTOMER_CODE'));

            var grid = me.getView().down('#detailGrid');
            var store = grid.getStore();
            for (var i = 0; i < store.getCount(); i++) {
                var pRecord = store.getAt(i);
                pRecord.set('DEL_CUSTOMER_NAME', record.get('CUSTOMER_NAME'));
                pRecord.set('DELIVERY_CUSTOMER', record.get('CUSTOMER_CODE'));
            }
        } else if (location.itemId == 'col_delcustName') {
            var sm = location.up('grid').getSelectionModel().getSelection()[0];
            sm.set('DELIVERY_CUSTOMER', record.get('CUSTOMER_CODE'));
            sm.set('DEL_CUSTOMER_NAME', record.get('CUSTOMER_NAME'));
        }
    },
    // win => 영업 담당 추가(2)
    onSetSingleUser: function (field, record) {
        var me = this;

        me.getView().down('#regChargeName').setValue(record.get('BASE_NAME').trim());
        me.getView().down('#regChargeCode').setValue(record.get('EMPLOYEE_NO').trim());
        me.getView().down('#regDeptCode').setValue(record.get('DEPARTMENT_CODE').trim());
    },
    /*	onSetAddrMan: function (field, cName, empCode, empName, deptCode, deptName, record) {
			var me = this;
	
			var form = field.up('form').getForm();
			if (field.name == 'M_SALE_CHARGE_NAME') {
				form.findField('M_SALE_CHARGE').setValue(empCode);
				form.findField('M_SALE_CHARGE').tagfield = deptCode;
				form.findField('M_SALE_CHARGE_NAME').setValue(empName);
	
				me.onSet_SalesMan2(record);
			}
		},*/

    onSetSingleCustomer: function (location, record) {
        // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
        var me = this;
        if (location.itemId === 'regCustName') {
            me.getView().down('#regCustCode').setValue(record.get('CUSTOMER_CODE').trim());
            me.getView().down('#regCustName').setValue(record.get('CUSTOMER_NAME').trim());

            /*			me.getView().down('#regCustChargeName').setValue(record.get('CUST_CHARGE_NAME').trim());
						me.getView().down('#regChargeTelNo').setValue(record.get('CUST_CHARGE_TEL').trim());
						me.getView().down('#regChargeMPNo').setValue(record.get('CUST_CHARGE_HP_TEL').trim());*/
            me.getView().down('#regDelCustCode').setValue(record.get('CUSTOMER_CODE').trim()); // 납품처
            me.getView().down('#regDelCustName').setValue(record.get('CUSTOMER_NAME').trim()); // 납품처
            me.getView().down('#regOutputCustCode').setValue(record.get('CUSTOMER_CODE').trim()); // 출하처
            me.getView().down('#regOutputCustName').setValue(record.get('CUSTOMER_NAME').trim()); // 출하처
            me.getView().down('#regSelCustCode').setValue(record.get('CUSTOMER_CODE').trim()); // 매출처
            me.getView().down('#regSelCustName').setValue(record.get('CUSTOMER_NAME').trim()); // 매출처
            me.getView().down('#cboCustItemCode').setValue(record.get('CUST_ITEM_CODE').trim()); // 영업정보

            // 납품처 셋팅
            Ext.Ajax.request({
                url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_11_LIST',
                method: 'GET',
                async: false,
                params: {
                    CUSTOMER_CODE: me.getView().down('#regCustCode').getValue()
                        ? me.getView().down('#regCustCode').getValue()
                        : '',
                    DELIVERY_CUST_SEQ: 0,
                },
                success: function (response) {
                    var obj = JSON.parse(response.responseText);
                    if (Number(obj.length) > 0) {
                        me.getView().down('#regDelCustName').setValue(obj[0].DELIVERY_CUST_NAME);
                        me.getView().down('#regDelCustCode').setValue(obj[0].DELIVERY_CUST_SEQ);
                    }
                },
                failure: function () {
                    Ext.Msg.alert(
                        '알림',
                        '납품처 정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                    );
                    return;
                },
            });

            // 미수잔액 셋팅
            Ext.Ajax.request({
                url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_12_LIST',
                method: 'GET',
                async: false,
                params: {
                    CUSTOMER_CODE: me.getView().down('#regCustCode').getValue()
                        ? me.getView().down('#regCustCode').getValue()
                        : '',
                },
                success: function (response) {
                    var obj = JSON.parse(response.responseText);
                    if (Number(obj.length) > 0) {
                        me.getView().down('#misuAmt').setValue(obj[0].REST_AMOUNT);
                    }
                },
                failure: function () {
                    Ext.Msg.alert(
                        '알림',
                        '미수잔액를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                    );
                    return;
                },
            });

            // 거래처담당자 셋팅
            Ext.Ajax.request({
                url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_07_LIST',
                method: 'GET',
                async: false,
                params: {
                    FACTORY_CODE: gFactoryCode,
                    CUSTOMER_CODE: me.getView().down('#regCustCode').getValue()
                        ? me.getView().down('#regCustCode').getValue()
                        : '',
                },
                success: function (response) {
                    var obj = JSON.parse(response.responseText);
                    if (Number(obj.length) > 0) {
                        me.getView().down('#regCustChargeName').setValue(obj[0].CUST_CHARGE_NAME);
                        me.getView().down('#regChargeTelNo').setValue(obj[0].CUST_CHARGE_TEL_NO);
                        me.getView().down('#regChargeMPNo').setValue(obj[0].CUST_CHARGE_MP_NO);
                        me.getView().down('#regChargeMemo').setValue(obj[0].CUST_CHARGE_MEMO);
                    }
                },
                failure: function () {
                    Ext.Msg.alert(
                        '알림',
                        '거래처 담당자 정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                    );
                    return;
                },
            });

            me.uLSetSalesCharge();
        } else if (location.itemId === 'regDelCustName') {
            me.getView().down('#regDelCustCode').setValue(record.get('CUSTOMER_CODE').trim());
            me.getView().down('#regDelCustName').setValue(record.get('CUSTOMER_NAME').trim());
        } else if (location.itemId === 'regOutputCustName') {
            me.getView().down('#regOutputCustCode').setValue(record.get('CUSTOMER_CODE').trim());
            me.getView().down('#regOutputCustName').setValue(record.get('CUSTOMER_NAME').trim());
        } else if (location.itemId === 'regSelCustName') {
            me.getView().down('#regSelCustCode').setValue(record.get('CUSTOMER_CODE').trim());
            me.getView().down('#regSelCustName').setValue(record.get('CUSTOMER_NAME').trim());
        } else if (location.itemId === 'col_salcustName') {
            var sm = location.up('grid').getSelectionModel().getSelection()[0];
            sm.set('SALES_CUSTOMER_CODE', record.get('CUSTOMER_CODE'));
            sm.set('SAL_CUSTOMER_NAME', record.get('CUSTOMER_NAME'));
        }
    },

    onKeyDown: function (field, event, options) {
        var me = this;

        switch (field.name) {
            case 'M_SALE_CHARGE_NAME': {
                if (event.getKey() == event.ENTER && field.getValue().length > 0) {
                    var win;
                    if (!win) {
                        win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
                        win.getController().onSetView(me, field, '');
                        win.lookup('tf_02').setValue(field.getValue());
                        win.getController().onView();
                    }
                    win.show();
                }
                break;
            }
            case 'M_CUSTOMER_NAME': {
                if (event.getKey() === event.ENTER && field.getValue().length > 0) {
                    var win;
                    if (!win) {
                        win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
                        win.getController().pCtrl = me;
                        win.getController().pLocation = field; // field(=textfield전체)를 위치를 win창에 보내기
                        win.getController().pParam1 = field.value;
                        win.getController().pParam2 = '';
                        //						win.getController().onView();
                    }
                    win.show();
                    win.down('#tf_Search').setValue(field.getValue());
                    win.getController().onView();
                }
                break;
            }
            case 'M_DEL_CUST_NAME': {
                if (event.getKey() == event.ENTER && field.getValue().length > 0) {
                    var custCode = me.getView().down('#regCustCode').getValue();

                    if (custCode == '') {
                        Ext.Msg.alert('알림', '거래처를 먼저 선택해야 합니다');
                        return;
                    }

                    var win;
                    if (!win) {
                        win = Ext.create('iPlusERP.view.common.window.WSA311_Cust_Window');
                        win.getController().pCtrl = me;
                        win.getController().pLocation = field;
                        win.getController().pParam1 = field.getValue();
                        win.getController().pParam2 = '';
                        win.getController().pViewFlag = '1';
                    }
                    win.show();
                    win.down('#cboViewFlag').setValue('1');
                    win.getController().pCustCode = custCode;
                    win.getController().pSingleFlag = '1';
                    win.down('#panel_BtnAll').setHidden(true);
                    win.down('#grid_02').setHidden(true);
                    win.getController().onView();
                }
                break;
            }
            case 'M_SAL_CUST_NAME': {
                if (event.getKey() == event.ENTER && field.getValue().length > 0) {
                    var custCode = me.getView().down('#regCustCode').getValue();

                    if (custCode == '') {
                        Ext.Msg.alert('알림', '거래처를 먼저 선택해야 합니다');
                        return;
                    }

                    var win;
                    if (!win) {
                        win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
                        win.getController().pCtrl = me;
                        win.getController().pLocation = field;
                        win.getController().pParam1 = field.getValue();
                        win.getController().pParam2 = '';
                        //						win.getController().onView();
                    }
                    win.show();
                    win.down('#tf_Search').setValue(field.getValue());
                    win.getController().onView();
                }
                break;
            }
            case 'M_OUTPUT_CUST_NAME': {
                if (event.getKey() == event.ENTER && field.getValue().length > 0) {
                    var custCode = me.getView().down('#regCustCode').getValue();

                    if (custCode == '') {
                        Ext.Msg.alert('알림', '거래처를 먼저 선택해야 합니다');
                        return;
                    }

                    var win;
                    if (!win) {
                        win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
                        win.getController().pCtrl = me;
                        win.getController().pLocation = field;
                        win.getController().pParam1 = field.getValue();
                        win.getController().pParam2 = '';
                        //						win.getController().onView();
                    }
                    win.show();
                    win.down('#tf_Search').setValue(field.getValue());
                    win.getController().onView();
                }
                break;
            }
            case 'col_srchitemName': {
                if (event.getKey() == event.ENTER && field.getValue().length > 0) {
                    var custCode = me.getView().down('#regCustCode').getValue();

                    if (custCode == '') {
                        Ext.Msg.alert('알림', '거래처를 먼저 선택해야 합니다');
                        return;
                    }

                    var grid = field.up('grid');
                    var sm = grid.getSelectionModel().getSelection()[0];
                    var val = '';
                    if (sm.get('DELIVERY_CUSTOMER') != me.getView().down('#regDelCustCode').getValue()) {
                        val = sm.get('DELIVERY_CUSTOMER');
                    } else {
                        val = me.getView().down('#regDelCustCode').getValue();
                    }

                    var win;
                    if (!win) {
                        win = Ext.create('iPlusERP.view.SA.WSA310.WSA311_WIN01');
                        win.getController().pCtrl = me;
                        win.getController().pLocation = me.getView().down('#detailGrid');
                        win.getController().pParam1 = 'B';
                        win.getController().pParam2 = '';
                        win.getController().pParam5 = me.getView().down('#regCustCode').getValue();
                        win.getController().pParam6 = me.getView().down('#regCustName').getValue();
                        win.getController().pParam7 = '1';
                        win.getController().pParam8 = val;
                        //						win.getController().onView();
                    }
                    win.show();
                    win.down('#tf_Search').setValue(field.getValue());
                    win.getController().onView();
                }
                break;
            }
            case 'col_delcustName': {
                if (event.getKey() == event.ENTER && field.getValue().length > 0) {
                    var custCode = me.getView().down('#regCustCode').getValue();

                    if (custCode == '') {
                        Ext.Msg.alert('알림', '거래처를 먼저 선택해야 합니다');
                        return;
                    }

                    var win;
                    if (!win) {
                        win = Ext.create('iPlusERP.view.common.window.WSA311_Cust_Window');
                        win.getController().pCtrl = me;
                        win.getController().pLocation = field;
                        win.getController().pParam1 = field.getValue();
                        win.getController().pParam2 = '';
                        win.getController().pViewFlag = '1';
                    }
                    win.show();
                    win.down('#cboViewFlag').setValue('1');
                    win.getController().pCustCode = custCode;
                    win.getController().pSingleFlag = '1';
                    win.down('#panel_BtnAll').setHidden(true);
                    win.down('#grid_02').setHidden(true);
                    win.getController().onView();
                }
                break;
            }
            case 'col_salcustName': {
                if (event.getKey() == event.ENTER && field.getValue().length > 0) {
                    var custCode = me.getView().down('#regCustCode').getValue();

                    if (custCode == '') {
                        Ext.Msg.alert('알림', '거래처를 먼저 선택해야 합니다');
                        return;
                    }

                    var win;
                    if (!win) {
                        win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
                        win.getController().pCtrl = me;
                        win.getController().pLocation = field; // field(=textfield전체)를 위치를 win창에 보내기
                        win.getController().pParam1 = field.getValue();
                        win.getController().pParam2 = '';
                        //						win.getController().onView();
                    }
                    win.show();
                    win.down('#tf_Search').setValue(field.getValue());
                    win.getController().onView();
                }
                break;
            }
        }
    },
    onExchangeItemCode: function (customerCode, custItemCode) {
        var me = this;
        var store = Ext.getStore('common.store_Function');

        store.load({
            url: Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_Exchange_ItemCode',
            params: {
                CUSTOMER_CODE: customerCode,
                CUST_ITEM_CODE: custItemCode,
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length != 0) {
                        me.onExchangeItemInfo(records);
                    } else {
                        Ext.Msg.alert(
                            '시스템',
                            '현 거래처에 해당 거래처품목코드로 등록된 이큐글로벌품목이 없습니다.<br>기초정보>거래처품목매칭등록 화면에서 확인하세요.',
                        );
                    }
                } else {
                    Ext.Msg.alert(
                        '시스템',
                        '거래처품목코드를 변환하지 못했습니다.<br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                    );
                    return;
                }
            },
        });
    },
    onExchangeItemInfo: function (records) {
        var me = this;
        var record = records[0];

        var store = me.getView().down('#detailGrid').getStore();
        var MaterialNames = '';
        var OrderDate = Ext.util.Format.date(me.getView().down('#dtOrderDate').getValue(), 'Ymd');

        record.set('FACTORY_CODE', gFactoryCode);
        record.set('CUST_ITEM_CODE', me.getView().down('#txtCustItemCode').getValue());
        record.set('DELIVERY_DATE', Ext.util.Format.date(me.getView().down('#dtDeliveryDate').getValue(), 'Y-m-d'));
        record.set('DELETE_FLAG', '0');
        record.set('ORDER_SEQNO', 0);

        record.set('ORDER_UPRICE_UNIT', '');
        record.set('SAVE_TIME_STOCK_QTY', record.get('NOW_QTY'));
        record.set('ESTIMATE_COMPANY', '');
        record.set('REMARK', '');

        record.set('DELIVERY_CUSTOMER', me.getView().down('#regDelCustCode').getValue());
        record.set('DEL_CUSTOMER_NAME', me.getView().down('#regDelCustName').getValue());
        record.set('SALES_CUSTOMER_CODE', me.getView().down('#regSelCustCode').getValue());
        record.set('SAL_CUSTOMER_NAME', me.getView().down('#regSelCustName').getValue());

        record.set(
            'SHIP_GBN',
            me.getView().down('#cboShipGbn').getValue() ? me.getView().down('#cboShipGbn').getValue() : '',
        );
        record.set('VAT_GBN', me.getView().down('#cboVatGbn').getValue());

        record.set('PROD_FLAG', '0');

        record.set('ORDER_UNIT_QTY', 0);
        record.set('BOXCAN_QTY', 0);
        record.set('PALLETE_QTY', 0);
        record.set('KG_QTY', 0);
        record.set('ORDER_UPRICE_QTY', 0);
        record.set('ORDER_PRICE', 0);
        record.set('ORDER_AMOUNT', 0);
        record.set('VAT_AMOUNT', 0);
        record.set('TOTAL_AMOUNT', 0);
        record.set('ORDER_UPRICE_QTY', 0);
        record.set('CHECK_FLAG', false);
        record.set('ADD_ORDER_FLAG', false);

        //단가단위 및 단가금액가져오기
        Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/common/jvStoreFunction_Get_CustPriceUnit',
            async: false,
            params: {
                ITEM_CODE: record.get('MATERIAL_CODE'),
                DATE: OrderDate,
                CUSTOMER_CODE: record.get('SALES_CUSTOMER_CODE'),
            },
            success: function (response) {
                var obj = JSON.parse(response.responseText);

                record.set('ORDER_UNIT', Number(obj.length) > 0 ? obj[0].UPRICE_UNIT : '003');
                record.set('ORDER_UPRICE_UNIT', Number(obj.length) > 0 ? obj[0].UPRICE_UNIT : '003');
                record.set('ORDER_PRICE', Number(obj.length) > 0 ? obj[0].INPUT_UPRICE : 0);
                record.set(
                    'VAT_FLAG',
                    Number(obj.length) > 0 ? obj[0].VAT_FLAG : me.getView().down('#cboVatFlag').getValue(),
                );
                record.set(
                    'VAT_INC_FLAG',
                    Number(obj.length) > 0 ? obj[0].VAT_IN_FLAG : me.getView().down('#cboVatInFlag').getValue(),
                );
                record.set('MAX_ORDER_QTY', Number(obj.length) > 0 ? obj[0].MAX_ORDER_QTY : '');
                record.set('MIN_ORDER_QTY', Number(obj.length) > 0 ? obj[0].MIN_ORDER_QTY : '');
            },
            failure: function () {
                Ext.Msg.alert(
                    '알림',
                    '금액정보를 가져오지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                );
                return;
            },
        });

        record.commit();
        store.add(record);
    },
    onCheckTSA307: function (mainStore, detailStore, ORDER_DATE) {
        //유효성 검사var record = store.findRecord('GBN_CODE', value);
        var me = this;

        for (var i = 0; i < detailStore.getCount(); i++) {
            var record = detailStore.getAt(i);
            var grid = me.getView().down('#detailGrid');

            if (record.get('ORDER_UNIT_QTY') == 0) {
                onCellEditFocusAlert(i, 'ORDER_UNIT_QTY', grid);
                showToast('알림', '수주단위수량은 필수입력 사안입니다');
                me.isThere = false;
                return;
            }

            if (!record.get('DELIVERY_DATE')) {
                // 납기일
                onCellEditFocusAlert(i, 'DELIVERY_DATE', grid);
                return;
            }

            if (!record.get('WAREHOUSE_NAME')) {
                // 창고
                onCellEditFocusAlert(i, 'WAREHOUSE_NAME', grid);
                return;
            }

            if (!record.get('PROD_DEPT_NAME')) {
                // 생산/개발부서
                onCellEditFocusAlert(i, 'PROD_DEPT_NAME', grid);
                return;
            }
            // if (!record.get('DEL_CUSTOMER_NAME')) {	// 납품처    (납품처 win창 추가시 주석해제하기)
            // 	onCellEditFocusAlert(i, 'DEL_CUSTOMER_NAME', grid);
            // 	return;
            // }
            // if (!record.get('SAL_CUSTOMER_NAME')) {
            //     //매출처
            //     onCellEditFocusAlert(i, 'SAL_CUSTOMER_NAME', grid);
            //     return;
            // }

            if (Ext.util.Format.date(record.get('DELIVERY_DATE'), 'Ymd') < ORDER_DATE) {
                showToast('알림', '납기일이 수주일보다 이전입니다.');
                //onCellEditFocusAlert(i, 'DELIVERY_DATE', grid);
                return;
            }

            // if (me.getView().down('#cboCurrency').getValue()) {
            //     if (
            //         me.getView().down('#cbo_ORDER_GUBUN3').value != '001' &&
            //         me.getView().down('#cbo_ORDER_GUBUN3').value != '003' &&
            //         me.getView().down('#cbo_ORDER_GUBUN3').value != '006' &&
            //         me.getView().down('#cbo_ORDER_GUBUN3').value != '007' &&
            //         record.get('ORDER_FOR_PRICE') == 0
            //     ) {
            //         showToast('알림', '단가는 필수입력 사안입니다');
            //         onCellEditFocusAlert(i, 'ORDER_FOR_PRICE', grid);
            //         me.isThere = false;
            //         return;
            //     }
            // } else {
            //     if (
            //         me.getView().down('#cbo_ORDER_GUBUN3').value != '001' &&
            //         me.getView().down('#cbo_ORDER_GUBUN3').value != '003' &&
            //         me.getView().down('#cbo_ORDER_GUBUN3').value != '006' &&
            //         me.getView().down('#cbo_ORDER_GUBUN3').value != '007' &&
            //         record.get('ORDER_PRICE') == 0
            //     ) {
            //         showToast('알림', '단가는 필수입력 사안입니다');
            //         onCellEditFocusAlert(i, 'ORDER_PRICE', grid);
            //         me.isThere = false;
            //         return;
            //     }
            // }

            // if (record.get('ORDER_UPRICE_QTY') == 0) {
            // 	onCellEditFocusAlert(i,'ORDER_UPRICE_QTY',grid);
            // 	showToast('알림','단가단위수량은 필수입력 사안입니다');
            // 	me.isThere = false;
            // 	return;
            // }

            // if (record.get('SAL_CUSTOMER_CODE') == '') {
            // 	showToast('알림','매출처는 필수입력 사안입니다');
            // 	onCellEditFocusAlert(i,'SAL_CUSTOMER_CODE',grid);
            // 	me.isThere = false;
            // 	return;
            // }
        }
        return true;
    },

    onReg: function () {
        var me = this;
        /*	if (me.rSelectRecord && me.rSelectRecord.get('CS_NO') != '') {
			Ext.Msg.alert('알림', 'C/S접수에서 생성된 수주건은 수정할 수 없습니다.');
			return;
		}*/
        var regOrderNo = me.getView().down('#regOrderNo').getValue();
        var ORDER_DATE = Ext.util.Format.date(me.getView().down('#dtOrderDate').getValue(), 'Ymd');

        //메인현황 스토어
        var gridMain = me.getView().down('#mainGrid');
        var storeMain = gridMain.getStore();
        //디테일 스토어
        var gridDetail = me.getView().down('#detailGrid');
        var storeDetail = gridDetail.getStore();

        // form (수주등록 및 변경, 부가정보)
        const form = me.getView().down('#formMain').getForm();

        if (!form.isValid()) {
            //form 유효성검사
            Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
            return;
        }

        //요청세부내역 있는지 없는지 유효성검사
        if (storeDetail.getCount() === 0 && regOrderNo === '') {
            showToast('알림', '하단에 수주내역을 추가해야 합니다');
            return;
        }

        // 그리드 유효성검사
        if (!me.onCheckTSA307(storeMain, storeDetail, ORDER_DATE)) {
            return;
        }

        Ext.MessageBox.show({
            title: replaceLocale(TITLE_INFO),
            msg: replaceLocale(MESSAGE_REG_QUESTION),
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.INFO,
            fn: function (msg) {
                if (msg === 'yes') {
                    // me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

                    //기존저장인 경우 바로 저장
                    if (regOrderNo !== '' && regOrderNo != null && regOrderNo != 'null') {
                        me.onDateReg(regOrderNo);
                        return;
                    }

                    //신규생성인 경우 신규번호 생성후 저장
                    //신규생성인 경우 선택인덱스는 제일 위쪽 최신행으로
                    rSelect = 0;
                    //신규번호를 생성한다. 함수로 따로 빼면 해당 서버오가는 동안 아래 저장함수가 실행되기 때문에
                    //여기에 직접선언

                    var store = Ext.create('Ext.data.Store', {
                        proxy: {
                            type: 'ajax',
                            url: Ext.manifest.api_url + '/com/common/jvStoreMax_MainNo',
                            extraParams: {
                                TABLE: 'TSA307',
                                MAIN_COLUMN: 'ORDER_NO',
                                DATE: ORDER_DATE,
                            },
                            reader: {
                                type: 'json',
                                rootProperty: 'data',
                            },
                        },
                        autoLoad: false,
                    });

                    store.load({
                        callback: function (records, op, success) {
                            if (success) {
                                var rec = store.getAt(0);
                                regOrderNo = records[0].get('ORDER_NO');
                                me.getView().down('#regOrderNo').setValue(regOrderNo);
                                rSelect = 0;
                                me.onDateReg(regOrderNo);
                            } else {
                                Ext.Msg.alert(
                                    '시스템',
                                    '수주등록 신규등록이 불가능합니다.<br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                                );
                                return;
                            }
                        },
                    });
                }
            },
        });
    },

    // 메인데이터 & 디테일 데이터 저장
    onDateReg: function (regOrderNo) {
        var me = this;

        var form = me.getView().down('#formMain').getForm(),
            values = form.getFieldValues();

        var M_ORDER_DATE = Ext.util.Format.date(values.M_ORDER_DATE, 'Ymd');
        var M_DELIVERY_DATE = Ext.util.Format.date(values.M_DELIVERY_DATE, 'Ymd');

        //메인현황 스토어
        var gridMain = me.getView().down('#mainGrid');
        var storeMain = gridMain.getStore();
        //디테일 스토어
        var gridDetail = me.getView().down('#detailGrid');
        var storeDetail = gridDetail.getStore();

        var isThere_2 = false;

        // 사용하지 않아서 주석처리
        // if (me.onRegCheck_2()) {
        //     // 동일한게 있다는거
        //     isThere_2 = true;
        // }

        me.getView().getEl().mask(replaceLocale('데이터 처리중..'));
        if (isThere_2) {
            Ext.MessageBox.show({
                title: '알림',
                msg: '동일한 품목에 대해 동일한 수량, 납기일, 납품처가 있습니다. 저장하시겠습니까?',
                buttons: Ext.Msg.YESNO,
                icon: Ext.MessageBox.INFO,
                buttonText: {
                    yes: '예(Y)',
                    no: '아니오(N)',
                },
                fn: function (btn) {
                    if (btn === 'yes') {
                        me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

                        if (form.isValid()) {
                            //메인저장의 경우
                            form.submit({
                                url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_01_IUD',
                                params: {
                                    FACTORY_CODE: gFactoryCode,
                                    PLANT_CODE: gPlantCode,
                                    DEPT_CODE: form.findField('M_SALE_CHARGE').tagfield,
                                    M_SALE_CHARGE_DEPT: form.findField('M_SALE_CHARGE_DEPT').getValue(),
                                    OPMAN_CODE: gUserId,
                                    M_ORDER_DATE: M_ORDER_DATE,
                                    M_DELIVERY_DATE: M_DELIVERY_DATE,
                                    IUD: 'IU',
                                },
                                // waitMsg: '수주 저장중...',
                                success: function (fp, res) {
                                    me.getView().getEl().unmask();
                                    //메인저장 성공후 디테일 저장하기

                                    var modifiedRecords = storeDetail.getModifiedRecords(); //수정여부 확인
                                    var removedRecords = storeDetail.getRemovedRecords(); //삭제여부 확인

                                    if (modifiedRecords.length === 0 && removedRecords.length === 0) {
                                        me.getView()
                                            .down('#cboPlant')
                                            .setValue(me.getView().down('#cboRegPlant').getValue());
                                        showToast(TITLE_INFO, MESSAGE_REG);
                                        storeMain.reload();
                                        return;
                                    }

                                    for (var i = 0; i < storeDetail.getCount(); i++) {
                                        var record = storeDetail.getAt(i);

                                        if (record.dirty) {
                                            record.set('FACTORY_CODE', gFactoryCode);
                                            //											record.set('DELIVERY_DATE',Ext.util.Format.date(record.get('DELIVERY_DATE'), 'Ymd'));
                                            record.set('ORDER_NO', regOrderNo);
                                            record.set('OPMAN_CODE', gUserId);
                                            record.set('ORDER_DATE', M_ORDER_DATE);
                                            record.set('PLANT_CODE', gPlantCode);
                                            record.set('IUD', record.get('IUD') ? 'IU2' : 'IU');
                                        }
                                    }

                                    storeDetail.sync({
                                        success: function () {
                                            me.getView()
                                                .down('#cboPlant')
                                                .setValue(me.getView().down('#cboRegPlant').getValue());
                                            me.getView().down('#btn_OptionAllReset').click(); // 옵션 초기화
                                            showToast('알림', '저장 하였습니다.');
                                        },
                                        callback: function () {
                                            me.getView().down('#btn_OptionAllReset').click(); // 옵션 초기화
                                            me.onView();
                                        },
                                    });
                                },
                                failure: function (response, request) {
                                    me.getView().getEl().unmask();
                                    Ext.Msg.alert(
                                        '알림',
                                        '수주를 등록하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                                    );
                                    return;
                                },
                            });
                        }
                    } else if (btn === 'no') {
                        return false;
                    }
                },
            });
        } else {
            if (form.isValid()) {
                me.getView().getEl().mask(replaceLocale('데이터 처리중..'));
                //메인저장의 경우
                form.submit({
                    url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_01_IUD',
                    params: {
                        FACTORY_CODE: gFactoryCode,
                        PLANT_CODE: gPlantCode,
                        DEPT_CODE: form.findField('M_SALE_CHARGE').tagfield,
                        M_SALE_CHARGE_DEPT: form.findField('M_SALE_CHARGE_DEPT').getValue(),
                        OPMAN_CODE: gUserId,
                        M_ORDER_DATE: M_ORDER_DATE,
                        M_DELIVERY_DATE: M_DELIVERY_DATE,
                        IUD: 'IU',
                    },
                    // waitMsg: '수주 저장중...',
                    success: function (fp, res) {
                        me.getView().getEl().unmask();


                        if (!res.result || res.result.success !== "true") {
                            Ext.Msg.alert('알림', res.result.message || '저장 실패');
                            return;
                        }

                        //메인저장 성공후 디테일 저장하기
                        var modifiedRecords = storeDetail.getModifiedRecords(); //수정여부 확인
                        var removedRecords = storeDetail.getRemovedRecords(); //삭제여부 확인

                        if (modifiedRecords.length === 0 && removedRecords.length === 0) {
                            me.getView().down('#cboPlant').setValue(me.getView().down('#cboRegPlant').getValue());
                            showToast(TITLE_INFO, MESSAGE_REG);
                            storeMain.reload();
                            return;
                        }

                        for (var i = 0; i < storeDetail.getCount(); i++) {
                            var record = storeDetail.getAt(i);
                            if (record.dirty) {
                                record.set('FACTORY_CODE', gFactoryCode);
                                record.set('PLANT_CODE', me.getView().down('#cboRegPlant').getValue())
                                //								record.set('DELIVERY_DATE',Ext.util.Format.date(record.get('DELIVERY_DATE'), 'Ymd'));
                                record.set('ORDER_NO', regOrderNo);
                                record.set('OPMAN_CODE', gUserId);
                                record.set('ORDER_DATE', M_ORDER_DATE);
                                record.set('IUD', record.get('IUD') ? 'IU2' : 'IU');
                            }
                        }

                        storeDetail.sync({
                            success: function () {
                                me.getView().down('#cboPlant').setValue(me.getView().down('#cboRegPlant').getValue());
                                me.getView().down('#btn_OptionAllReset').click(); // 옵션 초기화
                                showToast('알림', '저장하였습니다!');
                                me.onView();
                            },
                            callback: function () {
                            }
                        });
                    },
                    failure: function (response, request) {
                        me.getView().getEl().unmask();
                        Ext.Msg.alert(
                            '알림',
                            '수주를 등록하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                        );
                        return;
                    },
                });
            }
        }
    },

    onRegCheck_2: function () {
        var me = this;

        var gridDetail = me.getView().down('#detailGrid');
        var storeDetail = gridDetail.getStore();

        var isThere_3 = false;
        for (var i = 0; i < storeDetail.getCount(); i++) {
            var record = storeDetail.getAt(i);
            if (record.get('IUD') !== 'D') {
                findRecord = false;
                for (var j = 0; j < storeDetail.getCount(); j++) {
                    var pRecord = storeDetail.getAt(j);

                    if (i != j) {
                        if (pRecord.get('SEARCH_ITEM_NAME').trim() == record.get('SEARCH_ITEM_NAME').trim()) {
                            if (pRecord.get('ORDER_UNIT_QTY') == record.get('ORDER_UNIT_QTY')) {
                                if (
                                    Ext.util.Format.date(pRecord.get('DELIVERY_DATE'), 'Ymd') ==
                                    Ext.util.Format.date(record.get('DELIVERY_DATE'), 'Ymd')
                                ) {
                                    if (
                                        pRecord.get('DEL_CUSTOMER_NAME').trim() ==
                                        record.get('DEL_CUSTOMER_NAME').trim()
                                    ) {
                                        findRecord = true;
                                    }
                                }
                            }
                        }
                    }
                }

                if (findRecord) {
                    isThere_3 = true;
                    return isThere_3;
                }
            } else {
                return isThere_3;
            }
        }

        return isThere_3;
    },

    // onDelete: function () {
    // 	var me = this;

    // 	var isThare_1 = false;

    // 	var grid = me.getView().down('#detailGrid'); // 수주별 품목정보 grid
    // 	var store = grid.getStore();

    // 	isThare_1 = false;
    // 	store.each(function (record) {
    // 		if (record.get('CHECK_FLAG')) {
    // 			isThare_1 = true;
    // 			return;
    // 		}
    // 	});

    // 	if (!isThare_1) {
    // 		Ext.Msg.alert('알림', '삭제할 대상을 선택하세요.');
    // 		return;
    // 	}

    // 	var records = [];
    // 	//실제 DB에 삭제하진 않고 레코드를 지우는 것만 수행
    // 	store.each(function (record) {
    // 		if (record.get('CHECK_FLAG')) {
    // 			record.set('FACTORY_CODE', gFactoryCode);
    // 			record.set('EMPLOYEE_NO', gUserId);
    // 			record.set('IUD', 'D');
    // 			records.push(record);
    // 		}
    // 	});
    // 	store.remove(records);

    // 	me.onSumAmt();
    // 	Ext.Msg.alert('알림', '항목을 제거하였습니다.<br> 변경사항 반영하려면 [저장]을 해야합니다..');
    // },

    // 삭제 btn
    onDelete: function () {
        var me = this;

        var isThere = false;
        let delItems = [];
        let items = [];

        var grid = me.getView().down('#detailGrid'); // 수주별 품목정보 grid
        var store = grid.getStore();

        store.each(function (record) {
            if (record.get('CHECK_FLAG')) {
                isThere = true;

                record.set('FACTORY_CODE', gFactoryCode);
                record.set('EMPLOYEE_NO', gUserId);
                record.set('IUD', 'D');

                delItems.push(record);
                items.push(record.data);
            }
        });

        if (!isThere) {
            Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID); // 공통JS => 대상 선택 알림
            return;
        }

        Ext.MessageBox.show({
            title: replaceLocale(TITLE_INFO),
            msg: replaceLocale(MESSAGE_DELETE_GRID),
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.INFO,
            fn: function (mag) {
                if (mag == 'yes') {
                    me.onTSA308_DELETE();
                }
            },
        });
    },

    // 삭제 기능
    onTSA308_DELETE: function () {
        var me = this;

        me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

        Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_02_IUD',
            params: {
                data: Ext.encode(me.onItemsTSA308_D()),
            },
            success: function (response) {
                // me.getView().getEl().unmask();

                var obj = response.responseText ? Ext.JSON.decode(response.responseText) : response.responseJson;
                if (obj && obj.success == 'false') {
                    Ext.MessageBox.show({
                        title: TITLE_ERROR,
                        msg: obj.message,
                        icon: Ext.MessageBox.ERROR,
                        buttons: Ext.Msg.OK,
                    });
                    return;
                }
                me.onSumAmt();
                showToast(TITLE_INFO, MESSAGE_DELETE);

                me.onView();
                me.onDetailViewItem(); // 수주별 품목정보 grid 조회
            },
            failure: function () {
                me.getView().getEl().unmask();
            },
        });
    },

    // tab => 수주품목 grid [params]
    onItemsTSA308_D: function () {
        var me = this;

        let items = [];

        var grid = me.getView().down('#detailGrid'); // 수주별 품목정보 grid
        var store = grid.getStore();

        for (var i = 0; i < store.getCount(); i++) {
            const record = store.getAt(i);
            if (record.dirty) {
                record.set('FACTORY_CODE', gFactoryCode);
                record.set('EMPLOYEE_NO', gUserId);
                record.set('IUD', 'D');

                items.push(record.data);
            }
        }
        return items;
    },

    // 수주별 품목정보 grid 조회
    onDetailViewItem: function (value) {
        var me = this;

        var grid = me.getView().down('#detailGrid');
        var store = me.getViewModel().getStore('gridStore_DetailList');
        store.load({
            params: {
                ORDER_NO: me.getView().down('#regOrderNo').getValue(),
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

    uploadAfterrender: function (fileObj) {
        fileObj.fileInputEl.set({ multiple: 'multiple' });
    },

    uploadChange: function (btn, e, value) {
        var me = this;

        var OrderNo = me.getView().down('#regOrderNo').getValue();

        if (OrderNo == '') {
            Ext.Msg.alert('알림', '수주를 먼저 등록하세요.');
            return;
        }
        var fileType = me.getView().down('#cboFileType').getValue();

        if (fileType == '' || fileType == null || fileType == 'null') {
            Ext.Msg.alert('알림', '접수방법을 먼저 선택하세요.');
            return;
        }
        me.duringFileSelect = true;

        ((upload = btn.fileInputEl.dom), (files = upload.files));

        me.arrayDocu = '';
        me.NAMES = [];
        me.SIZES = [];
        me.TYPES = [];
        value = '';

        if (files) {
            for (var i = 0; i < files.length; i++) {
                me.NAMES.push(files[i].name);
                me.SIZES.push(files[i].size);
                me.TYPES.push(getFileType(files[i].name));
                value = me.NAMES.join(',');
            }
        }

        btn.fileInputEl = btn.button.fileInputEl;
        btn.inputEl.dom.value = value;

        delete this.duringFileSelect;

        me.onLfn_TSA307F_IUD(OrderNo);
    },

    onLfn_TSA307F_IUD: function (OrderNo) {
        var me = this;

        for (var i = 0; i < me.NAMES.length; i++) {
            Ext.Ajax.request({
                url: Ext.manifest.api_url + '/com/common/jvStoreMax_05',
                method: 'GET',
                async: false,
                params: {
                    DOCU_CODE: '',
                },
                success: function (response) {
                    var obj = JSON.parse(response.responseText);

                    var DOCU_CODE = obj[0].DOCU_CODE;

                    var myObj = {
                        FACTORY_CODE: gFactoryCode,
                        ORDER_NO: OrderNo,
                        ORDER_FILE_SEQ: '0',
                        DOCU_CODE: DOCU_CODE,
                        FILE_TYPE: me.getView().down('#cboFileType').getValue(),
                        ATTACH_FILE_NAME: me.NAMES[i],
                        FILE_EXTENTION: me.TYPES[i].toLowerCase(),
                        SAVE_PATH: '',
                        OPMAN_CODE: gUserId,
                        IUD: 'IU',
                    };

                    Ext.Ajax.request({
                        url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_05_IUD',
                        method: 'POST',
                        async: false,
                        params: {
                            data: Ext.util.JSON.encode(myObj),
                        },
                        success: function (response) {
                            if (i == 0) {
                                vDocCode = DOCU_CODE;
                            } else {
                                vDocCode += ',' + DOCU_CODE;
                            }

                            me.arrayDocu = vDocCode;

                            me.ftpSubmit(OrderNo);
                        },
                        failure: function () {
                            Ext.Msg.alert(
                                '알림',
                                '접수방법 등록에 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                            );
                            return;
                        },
                    });
                },
            });
        }
    },

    ftpSubmit: function (OrderNo) {
        var me = this;

        var form = this.getView().down('#form_Docu').getForm();
        form.submit({
            url: Ext.manifest.api_url + '/com/etc/jvFileUpload?DOCU_CODE=' + me.arrayDocu + '&GUBUN_CODE=03',
            waitMsg: '파일 업로드중..',
            success: function (fp, res) {
                showToast('알림', '파일을 업로드 하였습니다.');
                me.getView().down('filefield').fileInputEl.set({ multiple: 'multiple' });
                me.onFileView(OrderNo);
            },
            failure: function (response, request) {
                Ext.Msg.alert(
                    '알림',
                    '첨부파일을 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                );
                me.getView().down('filefield').fileInputEl.set({ multiple: 'multiple' });

                var vStr = me.arrayDocu.split(',');
                for (var i = 0; i < vStr.length; i++) {
                    var myObj = {
                        ORDER_NO: OrderNo,
                        FILE_TYPE: '',
                        ORDER_FILE_SEQ: 0,
                        DOCU_CODE: vStr[i],
                        ATTACH_FILE_NAME: '',
                        FILE_EXTENTION: '',
                        SAVE_PATH: '',
                        OPMAN_CODE: gUserId,
                        IUD: 'D',
                    };

                    Ext.Ajax.request({
                        url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA311_05_IUD',
                        method: 'POST',
                        async: false,
                        params: {
                            data: Ext.util.JSON.encode(myObj),
                        },
                        success: function (response) {
                            me.onFileView(OrderNo);
                        },
                        failure: function () {
                            Ext.Msg.alert(
                                '알림',
                                '접수방법을 삭제하는 중에 문제가 발생 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                            );
                            me.onFileView(OrderNo);
                            return;
                        },
                    });
                }

                me.arrayDocu = '';
            },
        });
    },

    onOpenDocu: function (grid, rowIndex, colIndex) {
        var me = this;

        grid.getSelectionModel().select(rowIndex);
        var sm = grid.getSelectionModel().getSelection()[0];

        var win;
        if (!win) {
            win = Ext.create('iPlusERP.view.common.window.FrmSY109_Window');
            win.getController().onSetView_04(this, sm.get('ORDER_NO').trim(), '', sm.get('DOCU_CODE').trim());
        }
        win.show();
    },

    onCellClick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
        var me = this;

        var dataIndex = view.getGridColumns()[cellIndex].dataIndex;

        if (dataIndex == 'ATTACH_FILE_NAME') {
            var DOCU_CODE = record.get('DOCU_CODE').trim();
            var DOCU_NAME = record.get('ATTACH_FILE_NAME').trim();

            var url =
                Ext.manifest.api_url +
                '/com/etc/jvFileDownload2?FileCode=' +
                DOCU_CODE +
                '&FileName=' +
                encodeURIComponent(DOCU_NAME) +
                '&GubunCode=03';

            window.open(url, '_self');
        }
    },

    //	onChange_g: function(field, newValue, oldValue, eOpts) {
    //		var me = this;
    //
    //		switch (field.itemId) {
    //			case 'ORDER_UNIT_QTY': {
    //				console.log(111);
    //				console.log(newValue);
    //				console.log(oldValue);
    //				if (newValue != oldValue) {
    //					alert(333);
    ////					var qty = Number(context.record.get('ORDER_UPRICE_QTY'));
    ////					var uprice =  Number(context.record.get('ORDER_PRICE'));
    ////
    ////					context.record.set('ORDER_AMOUNT',qty * uprice);
    ////
    ////					if (context.record.get('VAT_FLAG') == '2' || context.record.get('VAT_INC_FLAG') == '3' || context.record.get('VAT_INC_FLAG') == '1') {
    ////						context.record.set('VAT_AMOUNT', 0);
    ////					} else if (context.record.get('VAT_FLAG') == '1') {
    ////						context.record.set('VAT_AMOUNT', qty * uprice* 0.1);
    ////					}
    ////
    ////					context.record.set('TOTAL_AMOUNT',(context.record.get('ORDER_AMOUNT')) +(context.record.get('VAT_AMOUNT')));
    ////
    ////					me.onSumAmt();
    //				}
    //				break;
    //			}
    //		}
    //	},

    onDelDocu: function (grid, rowIndex, colIndex) {
        var me = this;

        grid.getSelectionModel().select(rowIndex);
        var sm = grid.getSelectionModel().getSelection()[0];
        var store = grid.getStore();

        if (sm) {
            Ext.MessageBox.show({
                title: '알림',
                msg:
                    '이 파일을 삭제하시겠습니까? <br><i class="fa fa-file-o" aria-hidden="true" style="padding:10px 0 0 0;font-size:14px;"></i>&nbsp' +
                    sm.get('DOCU_NAME'),
                buttons: Ext.Msg.YESNO,
                icon: Ext.MessageBox.WARNING,
                buttonText: {
                    yes: '예(Y)',
                    no: '아니요(N)',
                },
                fn: function (btn) {
                    if (btn == 'yes') {
                        sm.set('OPMAN_CODE', gUserId);
                        sm.set('IUD', 'D');
                        store.remove(sm);
                        store.sync({
                            success: function () {
                                showToast('알림', '삭제 하였습니다.');
                            },
                            callback: function () {
                                store.reload();
                            },
                        });
                    }
                },
            });
        }
    },

    onMenu_Show: function (menu, item) {
        var me = this;

        var btn = menu.up('button');
        if (!btn || !btn.ytype) {
            return;
        }

        me.rClickField = false;
    },

    onMenu_Click: function (menu, item) {
        var me = this;

        var btn = menu.up('button');
        if (!btn || !btn.ytype) {
            return;
        }

        if (item) {
            me.rClickField = item;
        }
    },

    onMenu_MouseOver: function (menu, item) {
        var me = this;

        var btn = menu.up('button');
        if (!btn || !btn.ytype) {
            return;
        }

        if (me.rClickField) {
            me.rClickField.focus();
            return;
        }
    },

    onSelect_Combo: function (field) {
        var me = this;

        switch (field.name) {
            case 'ORDER_GUBUN1': {
                // 수주구분(대)

                var form = field.up('form').getForm();
                var grid = me.getView().down('#detailGrid');
                var store = grid.getStore();

                if (field.getValue() == '001') {
                    // 국내
                    form.findField('M_VAT_INC_FLAG').setValue('1');
                    form.findField('M_VAT_FLAG').setValue('1');
                    form.findField('CURRENCY_CODE').setValue('');
                    form.findField('CURRENCY_RATE').setValue(0);
                } else {
                    // 해외
                    form.findField('M_VAT_INC_FLAG').setValue('1');
                    form.findField('M_VAT_FLAG').setValue('2');
                }

                store.each(function (record) {
                    record.set('VAT_INC_FLAG', form.findField('M_VAT_INC_FLAG').getValue()); // 부가세여부
                    record.set('VAT_FLAG', form.findField('M_VAT_FLAG').getValue()); // 부가세구분

                    record.set('ESTIMATE_PRICE', 0);
                    record.set('ORDER_PRICE', 0);
                    record.set('NEGO_AMOUNT', 0);
                    record.set('ORDER_AMOUNT', 0);
                    record.set('VAT_AMOUNT', 0);
                    record.set('TOTAL_AMOUNT', 0);

                    record.set('ORDER_FOR_PRICE', 0);
                    record.set('ORDER_FOR_AMOUNT', 0);
                });

                break;
            }
            case 'ORDER_GUBUN2': {
                // 수주구분(중)
                var form = field.up('form').getForm();
                if (field.value == '001') {
                    form.findField('M_ORDER_GBN').setValue('999');
                } else if (field.value == '002') {
                    form.findField('M_ORDER_GBN').setValue('1');
                } else if (field.value == '003') {
                    form.findField('M_ORDER_GBN').setValue('2');
                }
                break;
            }
            case 'CURRENCY_CODE': {
                // 외화통화
                var form = field.up('form').getForm();

                if (field.getValue()) {
                    //					form.findField('ORDER_GUBUN1').setValue('002');
                    form.findField('M_VAT_INC_FLAG').setValue('1');
                    form.findField('M_VAT_FLAG').setValue('2');

                    var grid = me.getView().down('#detailGrid');
                    var store = grid.getStore();

                    store.each(function (record) {
                        record.set('VAT_INC_FLAG', form.findField('M_VAT_INC_FLAG').getValue()); // 부가세여부
                        record.set('VAT_FLAG', form.findField('M_VAT_FLAG').getValue()); // 부가세구분

                        record.set('ESTIMATE_PRICE', 0);
                        record.set('ORDER_PRICE', 0);
                        record.set('NEGO_AMOUNT', 0);
                        record.set('ORDER_AMOUNT', 0);
                        record.set('VAT_AMOUNT', 0);
                        record.set('TOTAL_AMOUNT', 0);

                        record.set('ORDER_FOR_PRICE_COPY', record.get('ORDER_FOR_PRICE'));
                        record.set('ORDER_FOR_PRICE', 0);
                        record.set('ORDER_FOR_AMOUNT', 0);
                    });

                    me.onGetCurrencyRate(form, me.getView().down('#detailGrid').getStore());
                }
                break;
            }

            // 계산서구분, 부가세여부, 부가세구분 자동세팅
            // case 'M_VAT_GBN':{
            // 	me.onSet_AutoEdit('VAT_GBN', field.getValue());
            // 	break;
            // }
            // case 'M_VAT_INC_FLAG':{
            // 	me.onSet_AutoEdit('VAT_INC_FLAG', field.getValue());
            // 	break;
            // }
            case 'M_VAT_GBN':
            case 'M_VAT_INC_FLAG':
            case 'M_VAT_FLAG': {
                // me.onSet_AutoEdit('VAT_FLAG', field.getValue());

                var form = field.up('form').getForm();
                values = form.getFieldValues();

                var grid = me.getView().down('#detailGrid');
                var store = grid.getStore();

                store.each(function (record) {
                    if (!record.get('TAXBILL_FLAG')) {
                        record.set('VAT_GBN', values.M_VAT_GBN); // 계산서구분
                        record.set('VAT_INC_FLAG', values.M_VAT_INC_FLAG); // 부가세여부
                        record.set('VAT_FLAG', values.M_VAT_FLAG); // 부가세구분

                        record.set('ORDER_UPRICE_QTY', record.get('ORDER_UNIT_QTY'));

                        var qty = record.get('ORDER_UPRICE_QTY');
                        var uprice = record.get('ORDER_PRICE');

                        // 부가세구분이 과세 이면서 부가세 여부(VAT_INC_FLAG)가 미포함인 경우
                        if (record.get('VAT_FLAG') == '1' && record.get('VAT_INC_FLAG') == '0') {
                            record.set('ORDER_AMOUNT', qty * uprice);
                            record.set('VAT_AMOUNT', 0);
                            record.set('TOTAL_AMOUNT', qty * uprice);
                        }
                        // 부가세 구분이 과세이면서 부가세 여부가 포함인 경우
                        else if (record.get('VAT_FLAG') == '1' && record.get('VAT_FLAG') == '1') {
                            record.set('ORDER_AMOUNT', qty * uprice);
                            record.set('VAT_AMOUNT', Math.round(qty * uprice * 0.1));
                            record.set('TOTAL_AMOUNT', record.get('ORDER_AMOUNT') + record.get('VAT_AMOUNT'));
                        } else {
                            record.set('ORDER_AMOUNT', Math.round(qty * uprice));
                            record.set('VAT_AMOUNT', 0);
                            record.set('TOTAL_AMOUNT', record.get('ORDER_AMOUNT') + record.get('VAT_AMOUNT'));
                        }
                    }
                });

                me.onSumAmt(grid);

                break;
            }
            case 'SHIPPING_PLAN_DATE': {
                // 선적일
                var form = field.up('form').getForm();

                //				form.findField('ORDER_GUBUN1').setValue('002');
                form.findField('M_VAT_INC_FLAG').setValue('1');
                //				form.findField('M_VAT_FLAG').setValue('2');

                var grid = me.getView().down('#detailGrid');
                var store = grid.getStore();

                store.each(function (record) {
                    record.set('VAT_INC_FLAG', form.findField('M_VAT_INC_FLAG').getValue()); // 부가세여부
                    record.set('VAT_FLAG', form.findField('M_VAT_FLAG').getValue()); // 부가세구분

                    if (form.findField('CURRENCY_CODE').getValue()) {
                        record.set('ESTIMATE_PRICE', 0);
                        record.set('ORDER_PRICE', 0);
                        record.set('NEGO_AMOUNT', 0);
                        record.set('ORDER_AMOUNT', 0);
                        record.set('VAT_AMOUNT', 0);
                        record.set('TOTAL_AMOUNT', 0);

                        record.set('ORDER_FOR_PRICE_COPY', record.get('ORDER_FOR_PRICE'));
                        //						record.set('ORDER_FOR_PRICE', 0);
                        //						record.set('ORDER_FOR_AMOUNT', 0);
                    }
                });

                if (form.findField('CURRENCY_CODE').getValue()) {
                    me.onGetCurrencyRate(form, store);
                }
                break;
            }
        }
    },

    onGetCurrencyRate: function (form, itemStore) {
        var me = this;

        //		var dDate = Ext.util.Format.date(form.findField('SHIPMENT_DATE').getValue(), 'Ymd');
        var dDate = Ext.util.Format.date(form.findField('SHIPPING_PLAN_DATE').getValue(), 'Ymd');
        var currency = form.findField('CURRENCY_CODE').getDisplayValue();

        var store = me.getViewModel().getStore('store_Currency');
        store.load({
            params: {
                url: 'https://www.koreaexim.go.kr/site/program/financial/exchangeJSON',
                authkey: 'kSO82793NWr2QFVHUqRHhnhV5W2xsW1L',
                searchdate: dDate,
                data: 'AP01',
            },
            callback: function (records, op, success) {
                if (success) {
                    if (records.length == 0) {
                        Ext.Msg.alert('알림', '환율정보를 가져올 수 없습니다.');
                        form.findField('CURRENCY_RATE').setValue(0);
                        return;
                    }

                    store.each(function (record) {
                        if (record.get('cur_unit').substring(0, 3) == currency) {
                            form.findField('CURRENCY_RATE').setValue(record.get('deal_bas_r').replace(',', ''));
                        }
                    });

                    me.onSet_ForeignCurrency(form, itemStore);
                }
            },
        });
    },
    //환율 정보를 load를 끈낸 후에 재 계산을 진행한다.
    onSet_ForeignCurrency: function (form, store) {
        var me = this;

        //------------계산식: onEdit() 에서 가져옴 start------------------------------------------------------------------------
        var currencyRate = me.getView().down('#nf_CURRENCY_RATE').getValue();

        store.each(function (record, index) {
            record.set('ORDER_FOR_PRICE', record.get('ORDER_FOR_PRICE_COPY'));

            record.set('ORDER_FOR_AMOUNT', record.get('ORDER_FOR_PRICE') * record.get('ORDER_UNIT_QTY'));

            record.set('ORDER_AMOUNT', record.get('ORDER_FOR_AMOUNT') * currencyRate);
            record.set('TOTAL_AMOUNT', record.get('ORDER_FOR_AMOUNT') * currencyRate);

            record.set('ORDER_PRICE', record.get('ORDER_AMOUNT') / record.get('ORDER_UNIT_QTY'));
        });

        me.onSumAmt();
        //------------계산식: onEdit() 에서 가져옴 end--------------------------------------------------------------------------
    },

    // 세부정보 form => 생산 CAPA 버튼 (win)
    onOpenWindowCAPA: function (btn) {
        var me = this;

        var win = Ext.create('iPlusERP.view.SA.WSA320.WSA321_WIN01_VW');
        win.show();
    },

    // 영업정보-업종
    onBeforeQuery_CUST_ITEM_CODE: function (cbo) {
        var me = this;

        var customerCode = me.getView().down('#regCustCode').getValue(); // 거래처
        if (!customerCode || customerCode == '') {
            Ext.Msg.alert('알림', '거래처를 선택하세요.');
            Ext.defer(function () {
                me.getView().down('#regCustCode').focus();
            }, 100);
            return;
        }
        const store = cbo.getStore();

        store.load({
            params: {
                CUSTOMER_CODE: customerCode,
            },
            callback: function (records, op, success) {
                if (success) {
                }
            },
        });
    },

    // 영업정보-업종 Setting
    onSettingCustItem: function (btn) {
        var me = this;

        var customerCode = me.getView().down('#regCustCode').getValue(); //거래처

        if (customerCode) {
            var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN02');
            win.getController().rCustomerCode = customerCode;
            win.getController().pOverapFlag = false; // 중복가능
            win.show();
        } else {
            Ext.Msg.alert('알림', '거래처를 선택해주세요.');
            return;
        }
    },

    // win => 생산/개발부서 추가 (2)
    onSetSingleProdDept: function (field, pRecord) {
        var me = this;

        var grid = me.getView().down('#detailGrid'); // 수주품목 grid
        var record = grid.getSelectionModel().getSelection()[0];

        record.set('PROD_DEPT', pRecord.get('PROD_DEPT_CODE'));
        record.set('PROD_DEPT_NAME', pRecord.get('PROD_DEPT_NAME'));
    },

    onSetSingleWareHouse: function (field, pRecord) {
        var me = this;

        var grid = me.getView().down('#detailGrid'); // 수주품목 grid
        var record = grid.getSelectionModel().getSelection()[0];

        //일괄 적용  창고
        if (field.itemId == 'tf_WareCode') {
            me.getView().down('#tf_WareCode').setValue(pRecord.get('WAREHOUSE_NAME'));
            me.getView().down('#tf_WareCode').setCodeValue(pRecord.get('WAREHOUSE_CODE'));
        }
        // 그리드
        else {
            record.set('WAREHOUSE_CODE', pRecord.get('WAREHOUSE_CODE'));
            record.set('WAREHOUSE_NAME', pRecord.get('WAREHOUSE_NAME'));
        }
    },
});
