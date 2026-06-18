/***************************************************************************
 * 프로그램명 : 영업관리 > 수주관리 > Order 현황 WIN
 * 파  일  명 : WSA327Controller_WIN
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.05
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : Order 현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA320.WSA327Controller_WIN', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.WSA327_WIN',

    rSelect: 0,
    rSelectRecord: false,
    pCtrl: false, // 호출한 부모 컨트롤
    pLocation: false, // 호출한 부모에서 세틸할곳 메인

    init: function () {
        this.control({
            WSA327_WIN: {
                boxready: 'onBoxReady',
            },
            'WSA327_WIN #gridOrderItem': {
                select: this.onSelect,
                cellclick: 'onCellClickOrder',
            },
            'WSA327_WIN menu': {
                show: this.onMenu_Show,
                click: this.onMenu_Click,
                mouseover: this.onMenu_MouseOver,
            },
            'WSA327_WIN textfield': {
                specialkey: this.onKeyPress,
            },
            'WSA327_WIN #tf_Search': {
                change: this.onChange,
            },
            'WSA327_WIN button': {
                click: this.onBtn_Click,
            },
        });
    },

    onBoxReady: function () {
        var me = this;
    },

    onCellClickOrder: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
        var me = this;

        me.rSelect = rowIndex;
        me.rSelectRecord = record;

        if (record.get('depth') == 0) {
            return;
        }

        const dataIndex = view.headerCt.getGridColumns()[cellIndex].dataIndex;
        if (dataIndex == 'id') {
            me.pCtrl.onSetSingleDept(me.pLocation, record);
            me.getView().close();
        }

        if (dataIndex == 'CNT') {
            me.onOpenWindowCNT(); // K/D 정보 win창 열기
        }
    },

    onKeyPress: function (textfield, event, options) {
        var me = this;
        if (event.getKey() == event.ENTER) {
            var btn = me.getView().down('#btn_Search');
            this.onView_SearchField(btn);
        }
    },

    onChange: function (field, value) {
        var me = this;

        //field.getTrigger('clear')[(value && value.length > 0) ? 'show' : 'hide']();
    },

    onSelect: function (grid, record, index, eOpts) {
        var me = this;

        me.rSelect = index;
        me.rSelectRecord = record;
    },

    // Order현황 grid => K/D 정보 (win)
    onOpenWindowCNT: function (btn) {
        var me = this;

        if (me.rSelectRecord.get('CNT') == '설정됨') {
            var win = Ext.create('iPlusERP.view.SA.WSA310.WSA312_WIN01_VW');
            win.getController().rSelectRecord = me.rSelectRecord;
            win.getController().rClickRecord = me.rSelectRecord;
            win.getController().rRegFlag = false;
            win.show();
        }
    },

    // 선택사항 > 영업담당 win
    onOpenWindow: function (field) {
        var me = this;

        if (field.itemId == 'tfSaleManName') {
            // 선택사항 > 영업담당
            const win = Ext.create('iPlusERP.view.common.window.AddUsers');

            win.getController().pCtrl = me;
            win.getController().pLocation = field;
            win.getController().pSingleFlag = true; // 단일여부
            win.getController().pOverapFlag = false; // 중복여부

            win.show();
            win.setTitle('영업 담당 추가');
        }
    },
    // 선택사항 > 영업담당 win(2)
    onSetSingleUser: function (field, record) {
        var me = this;
        var btn = me.getView().down('#btn_OptionApply');

        me.getView().down('#tfSaleManName').setValue(record.get('BASE_NAME').trim());
        me.getView().down('#tfSaleManCode').setValue(record.get('EMPLOYEE_NO').trim());

        me.onView_OptionField(btn);
    },

    // Order현황 조회
    onView: function () {
        var me = this;

        const grid = me.getView().down('#gridOrderItem');
        const store = me.getViewModel().getStore('storeOrderItem');

        store.load({
            params: {
                // 날짜 값 확인하기
                ORDER_DATE_FROM: Ext.util.Format.date(me.getView().down('#df_Search01_ToDate').getValue(), 'Ymd'),
                ORDER_DATE_TO: Ext.util.Format.date(me.getView().down('#df_Search01_FromDate').getValue(), 'Ymd'),
                DELIVERY_DATE_FROM: me.getView().down('#df_Search02_ToDate').getValue()
                    ? Ext.util.Format.date(me.getView().down('#df_Search02_ToDate').getValue(), 'Ymd')
                    : '', // 등록일
                DELIVERY_DATE_TO: me.getView().down('#df_Search02_FromDate').getValue()
                    ? Ext.util.Format.date(me.getView().down('#df_Search02_FromDate').getValue(), 'Ymd')
                    : '', // 등록일
                BUYER: me.getView().down('#serchBuyer').getValue(),
                CONSIGNEE: me.getView().down('#SearchConsignee').getValue(),
                MATERIAL_CODE: me.getView().down('#SearchMaterialCode').getValue(),
                MATERIAL_NAME: me.getView().down('#serchMaterialName').getValue(),
                MATERIAL_SPEC: me.getView().down('#serchMaterialSpec').getValue(),
                SALE_DEPT_NAME: me.getView().down('#serchSaleDeptName').getValue(),
                SALE_MAN_CODE: me.getView().down('#tfSaleManCode').getValue() ? me.getView().down('#tfSaleManCode').getValue() : '',
                CUST_ORDER_NO: me.getView().down('#serchCustOrderNo').getValue(),
                ORDER_NO: me.getView().down('#serchOrderNo').getValue() ? me.getView().down('#serchOrderNo').getValue() : '',
                STATUS_GBN: me.getView().down('#cboStatusGbn').getValue(),
                PLANT_CODE: me.getView().down('#cboPlant').getValue(),
                SEARCH_NAME: me.getView().down('#tf_Search').getValue() ? me.getView().down('#tf_Search').getValue() : '',
                ORDER_GBN: me.getView().down('#cboOrderGbn2').getValue(),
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

    // 조회
    onView2: function (pOrderNo) {
        var me = this;

        const grid = me.getView().down('#gridOrderItem');
        const store = me.getViewModel().getStore('storeOrderItem');

        me.getView().down('#serchOrderNo').setValue(pOrderNo);

        store.load({
            params: {
                ORDER_DATE_FROM: '',
                ORDER_DATE_TO: '',
                DELIVERY_DATE_FROM: '',
                DELIVERY_DATE_TO: '',
                ORDER_NO: pOrderNo,
                BUYER: '',
                CONSIGNEE: '',
                MATERIAL_CODE: '',
                MATERIAL_NAME: '',
                MATERIAL_SPEC: '',
                SALE_DEPT_NAME: '',
                SALE_MAN_NAME: '',
                CUST_ORDER_NO: '',
                STATUS_GBN: '',
                PLANT_CODE: '',
                ORDER_GBN: me.getView().down('#cboOrderGbn2').getValue(),
            },
            callback: function (records, op, success) {
                if (success) {
                    if (success) {
                        if (records.length == 0) {
                            return;
                        }

                        const findRecord = store.findRecord('ORDER_NO', pOrderNo ? pOrderNo : '', 0, false, false, true);
                        me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

                        grid.setSelection(me.rSelectRecord);
                        grid.getView().focusRow(me.rSelectRecord, true);
                    }
                }
            },
        });
    },

    onBtn_Click: function (btn) {
        var me = this;

        switch (btn.itemId) {
            case 'btn_Apply': {
                me.onBtn_Menu_Click(btn); // 수주일 적용
                break;
            }
            case 'btn_Apply2': {
                me.onBtn_Menu_Click(btn); // 납기일 적용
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
            case 'btn_SelectApply': {
                me.onBtn_Apply(btn); // 선택된 레코드 적용
                break;
            }
        }
    },

    //선택된 레코드 적용
    onBtn_Apply: function (btn) {
        var me = this;
        let isThere = false;
        var items = [];

        const store = me.getViewModel().getStore('storeOrderItem');

        store.each(function (record) {
            if (record.get('SELECT')) {
                isThere = true;
                items.push(record);
            }
        });

        if (!isThere) {
            Ext.Msg.alert(replaceLocale(TITLE_INFO), replaceLocale('대상을 선택하세요.'));
            return;
        }

        // 선택한 Order 내역에서 유효성검사
        if (!me.onCheckSelectItems(items)) {
            return;
        }

        me.pCtrl.onSetMultiOrderList(me.pLocation, store, items);
        me.getView().close();
    },

    onCheckSelectItems: function (items) {
        var me = this;
        var isThere = true;

        for (var j = 1; j < items.length; j++) {
            if (items[0].get('CUSTOMER_CODE') != items[j].get('CUSTOMER_CODE')) {
                // 고객발주번호가 다른 경우
                Ext.Msg.alert('알림', '2개 이상의 거래처를 선택할수 없습니다.' + '<br>거래처를 확인 후, 다시 선택해주세요');
                return;
            } else if (items[0].get('CURRENCY_CODE') != items[j].get('CURRENCY_CODE')) {
                Ext.Msg.alert('알림', '통화 정보(buyer)가 다릅니다' + '<br>거래처를 확인 후, 다시 선택해주세요');
                return;
            } else if (items[0].get('CURRENCY_RATE') != items[j].get('CURRENCY_RATE')) {
                Ext.Msg.alert('알림', '환율 정보(buyer)가 다릅니다' + '<br>거래처를 확인 후, 다시 선택해주세요');
                return;
            } else if (items[0].get('CURRENCY_CODE2') != items[j].get('CURRENCY_CODE2')) {
                Ext.Msg.alert('알림', '통화 정보(consignee)가 다릅니다' + '<br>거래처를 확인 후, 다시 선택해주세요');
                return;
            } else if (items[0].get('CURRENCY_RATE2') != items[j].get('CURRENCY_RATE2')) {
                Ext.Msg.alert('알림', '환율 정보(consignee)가 다릅니다' + '<br>거래처를 확인 후, 다시 선택해주세요');
                return;
            }
        }

        return isThere;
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

    onSet_BtnText: function (btn, defaultText, menu) {
        var me = this;

        var settingDate = new Date(),
            toDate = new Date(),
            fromDate = new Date(),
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

            settingText = defaultText + ' ' + Ext.util.Format.date(toDate, 'Y/m/d') + '~' + Ext.util.Format.date(fromDate, 'Y/m/d');
        }

        btn.setText(settingText);

        if (btn.itemId == 'btn_SearchDate04') {
            if (me.rSelectRecord) {
                me.onView_TCS2();
            }
            return;
        }

        me.onView();
    },

    onView_SearchField: function (btn) {
        var me = this;

        var search1 = me.getView().down('#serchBuyer').getValue(),
            search2 = me.getView().down('#SearchConsignee').getValue(),
            search3 = me.getView().down('#SearchMaterialCode').getValue(),
            search4 = me.getView().down('#serchMaterialName').getValue(),
            search5 = me.getView().down('#serchMaterialSpec').getValue(),
            search6 = me.getView().down('#serchSaleDeptName').getValue(),
            search7 = me.getView().down('#serchCustOrderNo').getValue(),
            search8 = me.getView().down('#serchOrderNo').getValue();

        if (search1 || search2 || search3 || search4 || search5 || search6 || search7 || search8) {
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

        me.getView().down('#serchBuyer').setValue('');
        me.getView().down('#SearchConsignee').setValue('');
        me.getView().down('#SearchMaterialCode').setValue('');
        me.getView().down('#serchMaterialName').setValue('');
        me.getView().down('#serchMaterialSpec').setValue('');
        me.getView().down('#serchSaleDeptName').setValue('');
        me.getView().down('#serchCustOrderNo').setValue('');
        me.getView().down('#serchOrderNo').setValue('');
    },

    onView_OptionField: function (btn) {
        var me = this;

        var opt1 = me.getView().down('#cboPlant').getValue(),
            opt2 = me.getView().down('#cboStatusGbn').getValue(),
            opt3 = me.getView().down('#cboOrderGbn2').getValue(),
            opt4 = me.getView().down('#tfSaleManName').getValue();

        if (opt1 || opt2 || opt3 || opt4) {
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

        me.getView().down('#cboPlant').setValue(null); // gPlantCode
        me.getView().down('#cboOrderGbn2').setValue('3');
        me.getView().down('#cboStatusGbn').setValue(null);
        me.getView().down('#tfSaleManName').setValue(null);
        me.getView().down('#tfSaleManCode').setValue(null);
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

    // grid => 구분 (renderer)
    onRenderer_ORDER_GBN: function (value, meta, record) {
        var me = this;

        const store = me.getViewModel().getStore('cboStoreOrderGbn');
        if (value) {
            var findRecord = store.findRecord('CODE_ID', value);
            if (findRecord) {
                return findRecord.get('CODE_NAME');
            }
        }
    },

    // grid => 상태 (renderer)
    onRenderer_STATUS_GBN: function (value, meta, record) {
        var me = this;

        const store = me.getViewModel().getStore('cboStoreOrderStatus');
        if (value) {
            var findRecord = store.findRecord('CODE_ID', value);
            if (findRecord) {
                return findRecord.get('CODE_NAME');
            }
        }
    },

    // grid => 사업장 (renderer)
    onRenderer_PLANT_CODE: function (value, meta, record) {
        var me = this;

        const store = me.getViewModel().getStore('cboStorePlantCode');
        if (value) {
            var findRecord = store.findRecord('CODE_ID', value);
            if (findRecord) {
                return findRecord.get('CODE_NAME');
            }
        }
    },
});
