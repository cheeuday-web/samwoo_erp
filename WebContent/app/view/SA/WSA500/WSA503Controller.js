/***************************************************************************
 * 프로그램명 : 영업관리 > 매출관리 > 매출마감처리
 * 파  일  명 : WSA503_CT
 * 작  성  자 : 박선희
 * 작  성  일 : 2019.02.21
 * 수정이력 
 *    1. 2020.08.06
 *       - 수정자   : 김남기
 *       - 수정내역 : 출하건 대신 수주건으로 저장하도록 전반적인 수정

 * 설      명 : 매출마감처리 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA500.WSA503Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA503',

  rSelectRecord: false,

  init: function () {
    this.control({
      WSA503_VW: {
        boxready: 'onBoxReady',
      },
      'WSA503_VW #gridSalesList': {
        select: this.onSelect,
      },
      'WSA503_VW #gridSalesInfo': {
        beforeedit: this.onBeforeEdit,
        edit: this.onEdit,
        // select: 'onSelectSaleInfo'
      },
      'WSA503_VW grid checkcolumn': {
        beforecheckchange: 'onbeforecheckchange',
        headercheckchange: 'onheadercheckchange',
      },
      'WSA503_VW grid combo': {
        select: 'onSelect_GridColumn',
      },
      'WSA503_VW grid datefield': {
        select: 'onSelect_GridColumn',
      },
      'WSA503_VW button': {
        click: 'onBtnClick',
      },
      'WSA503_VW textfield': {
        specialkey: this.onKeyPress,
        // change: this.onChange // 확인해보기
      },
      'WSA503_VW fieldcontainer datefield': {
        // change: this.onChange
      },
      // 'WSA503_VW combo': {
      //     select: 'onSelect'
      // },
      'WSA503_VW checkbox': {
        //change: 'onChange'
      },
    });
  },

  onBoxReady: function () {
    var me = this;

    me.onSetFactory(); // 회사 설정
    me.onSetcboFactory();
    me.onSetCombo_Currency();
  },

  onSetFactory: function () {
    var me = this;

    me.getView().down('#searchFactory').setValue(gFactoryCode);
  },

  onKeyPress: function (textfield, event, options) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      if (
        textfield.itemId == 'searchOrderCustomer' ||
        textfield.itemId == 'searchSalesCustomer' ||
        textfield.itemId == 'searchDeliveryCustomer'
      ) {
        var btn = me.getView().down('#btn_Search');
        this.onView_SearchField(btn);
      } else {
        me.onView();
      }
    }
  },

  // 거래처명(column) keyup
  onKeyUpCustomer: function (field, event) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onSearchCustomer(field);
    }
  },

  onSetcboFactory: function () {
    //사업장
    var me = this;

    var store = this.getViewModel().getStore('cboStoreFactory');
    store.load({
      params: {
        EMPLOYEE_NO: gUserId,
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
  onView: function () {
    var me = this;

    var grid = me.getView().down('#gridSalesList');
    var store = me.getViewModel().getStore('storeSalesList');
    var store02 = me.getViewModel().getStore('storeSalesInfo');

    store.load({
      params: {
        FACTORY: me.getView().down('#searchFactory').getValue()
          ? me.getView().down('#searchFactory').getValue()
          : '',
        FROM_ORDER_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        TO_ORDER_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        SALES_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search02_ToDate').getValue(),
          'Ymd'
        ),
        ORDER_CUSTOMER: me.getView().down('#searchOrderCustomer').getValue(),
        DELIVERY_CUSTOMER: me
          .getView()
          .down('#searchDeliveryCustomer')
          .getValue(),
        SALES_CUSTOMER: me.getView().down('#searchSalesCustomer').getValue(),
        SEARCH_ITEM_NAME: me.getView().down('#tf_Search').getValue(),
        REG_GBN: me.getView().down('#cboSearchRegFlag_D').getValue()
          ? me.getView().down('#cboSearchRegFlag_D').getValue()
          : '',
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            store02.removeAll();
            me.rSelectRecord = false;
            return;
          }
          const findRecord = store.findRecord(
            'ORDER_CUSTOMER_CODE',
            me.rSelectRecord ? me.rSelectRecord.get('ORDER_CUSTOMER_CODE') : '',
            0,
            false,
            false,
            true
          );

          me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

          grid.setSelection(me.rSelectRecord);
          grid.getView().focusRow(me.rSelectRecord, true);

          me.onViewSalesInfo(); // 디테일 조회
          me.getView().getEl().unmask();
        }
      },
    });
  },

  onViewSalesInfo: function () {
    var me = this;

    var grid = me.getView().down('#gridSalesInfo');
    var store = grid.getStore();

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        FROM_ORDER_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        TO_ORDER_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        CUSTOMER_CODE: me.rSelectRecord.get('ORDER_CUSTOMER_CODE'), // 수주처코드
        SALES_DATE: me.getView().down('#btn_SearchDate02').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#btn_SearchDate02').getValue(),
              'Ymd'
            )
          : '',
        REG_GBN: me.getView().down('#cboSearchRegFlag_D').getValue()
          ? me.getView().down('#cboSearchRegFlag_D').getValue()
          : '',
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          for (var i = 0; i < store.getCount(); i++) {
            var record = store.getAt(i);
            record.set('SELECT_CHECK', false);
            if (record.get('SALES_DATE') == null) {
              record.set(
                'SALES_DATE',
                me.getView().down('#btn_SearchDate02').getValue()
              );
              record.commit(); // store를 서버에 보낸상태와 동일하게 만듬(dirty 안먹음)
            }

            if (record.get('CURRENCY_APPLY_DATE') == null) {
              record.set(
                'CURRENCY_APPLY_DATE',
                me.getView().down('#btn_SearchDate02').getValue()
              );
              record.commit(); // store를 서버에 보낸상태와 동일하게 만듬(dirty 안먹음)
            }

            if (record.get('SALES_CUSTOMER_CODE') == '') {
              record.set(
                'SALES_CUSTOMER_CODE',
                me.rSelectRecord.get('CUSTOMER_CODE')
              );
              record.commit(); // store를 서버에 보낸상태와 동일하게 만듬(dirty 안먹음)
            }

            if (record.get('VAT_GBN') == '1' && record.get('VAT_FLAG') == '0') {
              // 부가세 포항 && 부가세구분(과세) 인 경우
              record.set(
                'SALES_SUP_AMOUNT',
                record.get('SALES_TOTAL_AMOUNT') -
                  record.get('SALES_VAT_AMOUNT')
              ); // 매출금액 = 합계금액 - 부가세 금액
            }
          }

          grid.view.refresh();
        }
      },
    });
  },

  // 저장
  onReg: function () {
    var me = this;
    var isThere = false;

    var store = me.getViewModel().getStore('storeSalesInfo');

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    //for문 돌면서 체크된게 1개라도 있는지 확인
    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get('SELECT_CHECK')) {
        isThere = true;
      }
    }

    if (!isThere) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_SELECT_COUNT_GRID); // 공통JS => 대상 선택 알림
      return;
    }

    //그리드 유효성 체크!
    if (!me.onCheckTSA408()) {
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale(TITLE_INFO),
      msg: replaceLocale(MESSAGE_REG_QUESTION),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA503_02_IUD',
            params: {
              data: Ext.encode(me.onItemsTSA408()),
            },
            success: function (response) {
              // me.getView().getEl().unmask();
              var obj = response.responseText
                ? Ext.JSON.decode(response.responseText)
                : response.responseJson;
              if (obj && obj.success == 'false') {
                Ext.MessageBox.show({
                  title: TITLE_ERROR,
                  msg: obj.message,
                  icon: Ext.MessageBox.ERROR,
                  buttons: Ext.Msg.OK,
                });
                return;
              }
              showToast(TITLE_INFO, MESSAGE_REG);
              me.onView();
            },
            failure: function () {
              me.getView().getEl().unmask();
            },
          });
        }
      },
    });
  },

  // 그리드 유효성 검사
  onCheckTSA408: function () {
    var me = this;
    let isThere = true;
    var grid = me.getView().down('#gridSalesInfo');
    const store = me.getViewModel().getStore('storeSalesInfo');

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get('SELECT_CHECK')) {
        if (!record.get('SALES_DATE')) {
          // 매출일
          onCellEditFocusAlert(i, 'SALES_DATE', grid);
          return;
        }
        if (!record.get('SALES_UNIT')) {
          // 매출단위
          onCellEditFocusAlert(i, 'SALES_UNIT', grid);
          return;
        }
        if (!record.get('SALES_UNIT_UPRICE')) {
          // 매출단위
          onCellEditFocusAlert(i, 'SALES_UNIT_UPRICE', grid);
          return;
        }
        if (!record.get('SALES_SUP_AMOUNT')) {
          // 매출금액
          onCellEditFocusAlert(i, 'SALES_SUP_AMOUNT', grid);
          return;
        }
        if (!record.get('VAT_GBN')) {
          // 부가세 구분
          onCellEditFocusAlert(i, 'VAT_GBN', grid);
          return;
        }
        if (!record.get('VAT_FLAG')) {
          // 부가세 포함 여부
          onCellEditFocusAlert(i, 'VAT_FLAG', grid);
          return;
        }
        if (!record.get('SALES_TOTAL_AMOUNT')) {
          // 합계금액
          onCellEditFocusAlert(i, 'SALES_TOTAL_AMOUNT', grid);
          return;
        }

        // 확인해보기
        // else if (record.dirty) {

        //     if (record.get(''))
        //         if (record.get('SALES_SEQ') == '') {
        //             record.set('SALES_SEQ', 0);
        //         }
        //     record.set('OPMAN_CODE', gUserId);
        //     record.set('IRU', 'IU');
        // }
      }
    }

    return isThere;
  },

  onItemsTSA408: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('storeSalesInfo');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.dirty && record.get('SELECT_CHECK')) {
        record.set('FACTORY_CODE', gFactoryCode);
        record.set(
          'SALES_SEQ',
          record.get('SALES_SEQ') ? record.get('SALES_SEQ') : 0
        );
        record.set(
          'SALES_DATE2',
          Ext.util.Format.date(record.get('SALES_DATE'), 'Ymd')
        );
        record.set(
          'CURRENCY_APPLY_DATE2',
          Ext.util.Format.date(record.get('CURRENCY_APPLY_DATE'), 'Ymd')
        );
        record.set('OPMAN_CODE', gUserId);
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');
        items.push(record.data);
      }
    }

    return items;
  },
  onReg_Main: function () {
    var me = this;

    var grid = me.getView().down('#gridSalesInfo');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); //수정여부 확인
    var removedRecords = store.getRemovedRecords(); //삭제여부 확인
    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
      return;
    }

    var sum = 0.0,
      SUM_SALES_QTY = 0,
      ORDER_NO = '',
      ORDER_HISTNO = '',
      ORDER_SEQNO = '',
      ITEM_CODE = '';
    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (record.get('SELECT_CHECK')) {
        if (!record.get('SALES_DATE')) {
          showToast('알림', '매출일을 입력하세요.');
          onCellEditFocusAlert(i, 'SALES_DATE', grid);
          return;
        } else if (!record.get('SALES_UNIT')) {
          showToast('알림', '매출단위를 선택하세요.');
          onCellEditFocusAlert(i, 'SALES_UNIT', grid);
          return;
        }
        //				else if (!record.get('SALES_QTY')) {
        //					onCellEditFocusAlert(i, 'SALES_QTY', grid);
        //					return;
        //				} else if (!record.get('SALES_UNIT_UPRICE')) {
        //					onCellEditFocusAlert(i, 'SALES_UNIT_UPRICE', grid);
        //					return;
        //				}
        else if (!record.get('SALES_SUP_AMOUNT')) {
          showToast('알림', '매출금액이 0원 이상이어야 합니다.');
          onCellEditFocusAlert(i, 'SALES_SUP_AMOUNT', grid);
          return;
        } else if (!record.get('VAT_GBN')) {
          showToast('알림', '부가세구분을 선택하세요.');
          onCellEditFocusAlert(i, 'VAT_GBN', grid);
          return;
        } else if (!record.get('VAT_FLAG')) {
          showToast('알림', '부가세 포함여부를 선택하세요.');
          onCellEditFocusAlert(i, 'VAT_FLAG', grid);
          return;
        } else if (!record.get('SALES_TOTAL_AMOUNT')) {
          showToast('알림', '합계금액이 0원 이상이여야 합니다.');
          onCellEditFocusAlert(i, 'SALES_TOTAL_AMOUNT', grid);
          return;
        } else if (record.dirty) {
          if (record.get(''))
            if (record.get('SALES_SEQ') == '') {
              record.set('SALES_SEQ', 0);
            }
          record.set('OPMAN_CODE', gUserId);
          record.set('IRU', 'IU');
        }
      } else {
        if (record.dirty) {
          record.commit();
        }
      }
    }

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
        me.onView();
      },
      callback: function () {},
    });
  },

  // 삭제
  onDelete: function () {
    var me = this;

    let isThere = false;
    let delItems = [];
    let items = [];

    const store = me.getViewModel().getStore('storeSalesInfo');

    store.each(function (record) {
      if (record.get('SELECT_CHECK')) {
        isThere = true;

        record.set('FACTORY_CODE', gFactoryCode);
        record.set('OPMAN_CODE', gUserId);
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
          me.onTSA408_DELETE();
        }
      },
    });
  },

  // 삭제 기능
  onTSA408_DELETE: function () {
    var me = this;

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/SA/WSA500/jvWSA503_02_IUD',
      params: {
        data: Ext.encode(me.onItemsTSA408_D()),
      },
      success: function (response) {
        // me.getView().getEl().unmask();

        var obj = response.responseText
          ? Ext.JSON.decode(response.responseText)
          : response.responseJson;
        if (obj && obj.success == 'false') {
          Ext.MessageBox.show({
            title: TITLE_ERROR,
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }

        showToast(TITLE_INFO, MESSAGE_DELETE);
        me.onView();
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },
  // 삭제 [params]
  onItemsTSA408_D: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('storeSalesInfo');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.dirty) {
        record.set('FACTORY_CODE', gFactoryCode);
        record.set('OPMAN_CODE', gUserId);
        record.set(
          'SALES_DATE2',
          Ext.util.Format.date(record.get('SALES_DATE'), 'Ymd')
        );
        record.set(
          'CURRENCY_APPLY_DATE2',
          Ext.util.Format.date(record.get('CURRENCY_APPLY_DATE'), 'Ymd')
        );
        record.set('IUD', 'D');
        items.push(record.data);
      }
    }
    return items;
  },

  onNew: function () {
    var me = this;
  },

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_ArrowLeft': {
        me.onArrowLeft(btn);
        break;
      }
      case 'btn_ArrowRight': {
        me.onArrowRight(btn);
        break;
      }
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 출하일 적용
        break;
      }
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn); // 등록일 적용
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
      case 'btn_SalesDate': {
        me.onSetSalesDate(btn); // 매출일 일괄적용
        break;
      }
      case 'btn_OptionAllReset': {
        me.onReset_OptionAllField(btn); // 옵션 초기화
        break;
      }
    }
  },

  // 옵션 초기화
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

  // 매출일 일괄적용
  onSetSalesDate: function (btn) {
    var me = this;

    var store = me.getViewModel().getStore('storeSalesInfo');

    for (var i = 0; i < store.getCount(); i++) {
      var rec = store.getAt(i);

      if (rec.get('SALES_DATE') == null || rec.get('SALES_DATE') == '') {
        rec.set('SALES_DATE', me.getView().down('#dfSalesDate').getValue());
      }
    }
  },

  // 출하일, 등록일
  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '출하일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '매출일', menu);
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

      if (btn.itemId == 'btn_SearchDate02') {
        settingText = defaultText + ' ' + Ext.util.Format.date(toDate, 'Y/m/d');
      } else {
        settingText =
          defaultText +
          ' ' +
          Ext.util.Format.date(toDate, 'Y/m/d') +
          '~' +
          Ext.util.Format.date(fromDate, 'Y/m/d');
      }
    }

    btn.setText(settingText);

    // 옵션 초기화 중이면 조회 안 함
    if (skipSearch === true) {
      return;
    }

    me.onView();
  },

  // 상세조건 => 검색어
  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#searchOrderCustomer').getValue(), // 수주처통합검색
      search2 = me.getView().down('#searchSalesCustomer').getValue(), // 매출처통합검색
      search3 = me.getView().down('#searchDeliveryCustomer').getValue(); // 납품처

    if (search1 || search2 || search3) {
      btn.up('button').setText('검색어 설정됨');
    } else {
      btn.up('button').setText('검색어');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  // 상세조건 => 검색어 초기화
  onReset_SearchField: function (btn) {
    var me = this;

    btn.up('button').setText('검색어');

    me.getView().down('#searchOrderCustomer').setValue('');
    me.getView().down('#searchSalesCustomer').setValue('');
    me.getView().down('#searchDeliveryCustomer').setValue('');
  },

  // 상세조건 => 선택사항 조회
  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#searchFactory').getValue(),
      opt2 = me.getView().down('#cboSearchRegFlag_D').getValue();

    if (opt1 || opt2) {
      btn.up('button').setText('선택사항 설정됨');
    } else {
      btn.up('button').setText('선택사항');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },

  // 상세조건 => 선택사항 초기화
  onReset_OptionField: function (btn) {
    var me = this;

    btn.up('button').setText('선택사항');

    me.getView().down('#searchFactory').setValue(gFactoryCode);
    me.getView().down('#cboSearchRegFlag_D').setValue(0);
  },

  // 검색필드 생산일자 화살표 시작
  onArrowLeft: function (btn) {
    var me = this;

    me.onSet_WorkDT_DATE(btn, 'l');
  },

  onArrowRight: function (btn) {
    var me = this;

    me.onSet_WorkDT_DATE(btn, 'r');
  },

  onSet_WorkDT_DATE: function (btn, inr) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_ArrowLeft':
      case 'btn_ArrowRight': {
        var WORKDT_DATE = me.getView().down('#btn_SearchDate02').getValue();

        if (inr == 'l') {
          WORKDT_DATE.setDate(WORKDT_DATE.getDate() - 1);
        } else if (inr == 'r') {
          WORKDT_DATE.setDate(WORKDT_DATE.getDate() + 1);
        }
        me.getView().down('#btn_SearchDate02').setValue(WORKDT_DATE);
        me.onView();
        break;
      }
    }
  },
  // 검색필드 생산일자 화살표 끝

  onRowCopy: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);

    var sm = grid.getSelectionModel().getSelection()[0];
    var store = grid.getStore();

    //마감 여부 체크
    var mainGrid = me.getView().down('#gridSalesList');
    var mainRec = mainGrid.getSelectionModel().getSelection()[0];
    //		if (mainRec) {
    //			if (mainRec.get('REST_QTY') == 0 && mainRec.get('REST_AMOUNT') == 0) {
    //				Ext.Msg.alert('알림', '잔여수량과 잔여금액이 없습니다.');
    //				return;
    //			}
    //
    //		} else {
    //			Ext.Msg.alert('알림', '좌측의 수주정보를 선택해주세요.');
    //			return;
    //		}
    if (mainRec) {
    } else {
      Ext.Msg.alert('알림', '좌측의 수주정보를 선택해주세요.');
      return;
    }

    var record = {
      FACTORY_CODE: sm.get('FACTORY_CODE'),
      ORDER_NO: sm.get('ORDER_NO'),
      ORDER_HISTNO: sm.get('ORDER_HISTNO'),
      SHIPPING_SEQNO: sm.get('SHIPPING_SEQNO'),
      SHIPPING_NO: sm.get('SHIPPING_NO'),
      ORDER_SEQNO: sm.get('ORDER_SEQNO'),
      CUSTOMER_CODE: sm.get('CUSTOMER_CODE'),
      CUSTOMER_NAME: sm.get('CUSTOMER_NAME'),
      DELIVERY_CUST_NAME: sm.get('DELIVERY_CUST_NAME'),
      SALES_CUSTOMER_CODE: sm.get('SALES_CUSTOMER_CODE'),
      SALES_CUSTOMER_NAME: sm.get('SALES_CUSTOMER_NAME'),
      ORDER_DATE: sm.get('ORDER_DATE'),
      ITEM_CODE: sm.get('ITEM_CODE'),
      SEARCH_ITEM_NAME: sm.get('SEARCH_ITEM_NAME'),
      MATERIAL_NAME: sm.get('MATERIAL_NAME'),
      MATERIAL_SPEC: sm.get('MATERIAL_SPEC'),

      SALES_DATE: sm.get('SALES_DATE'),
      SALES_UNIT: sm.get('SALES_UNIT'),
      SALES_QTY: 0,
      SALES_UNIT_UPRICE: sm.get('SALES_UNIT_UPRICE'),
      SALES_SUP_AMOUNT: 0,
      VAT_GBN: sm.get('VAT_GBN'),
      VAT_FLAG: sm.get('VAT_FLAG'),
      SALES_VAT_AMOUNT: 0,
      SALES_TOTAL_AMOUNT: 0,
      SALES_MEMO: '',

      //매출 환율관련
      CURRENCY_APPLY_DATE: sm.get('CURRENCY_APPLY_DATE'),
      SALES_CURRENCY_CODE: sm.get('SALES_CURRENCY_CODE'),
      SALES_CURRENCY_RATE: sm.get('SALES_CURRENCY_RATE'),
      SALES_FOR_PRICE: sm.get('SALES_FOR_PRICE'),
      SALES_FOR_AMOUNT: 0,

      ORDER_UNIT: sm.get('ORDER_UNIT'),
      ORDER_UNIT_NAME: sm.get('ORDER_UNIT_NAME'),
      ORDER_UNIT_QTY: sm.get('ORDER_UNIT_QTY'),
      ORDER_PRICE: sm.get('ORDER_PRICE'),
      ORDER_AMOUNT: sm.get('ORDER_AMOUNT'),
      VAT_AMOUNT: sm.get('VAT_AMOUNT'),
      TOTAL_AMOUNT: sm.get('TOTAL_AMOUNT'),
      BIGO: sm.get('BIGO'),

      //수주 환율관련
      SHIPMENT_DATE: sm.get('SHIPMENT_DATE'),
      CURRENCY_CODE: sm.get('CURRENCY_CODE'),
      CURRENCY_RATE: sm.get('CURRENCY_RATE'),
      ORDER_FOR_PRICE: sm.get('ORDER_FOR_PRICE'),
      ORDER_FOR_AMOUNT: sm.get('ORDER_FOR_AMOUNT'),

      END_CHECK: false,
      SALES_SEQ: 0,
      SELECT_CHECK: false,
      TAX_FLAG: false,
      OPMAN_CODE: gUserId,
      IRU: 'IU',
    };

    store.insert(rowIndex + 1, record);
    grid.getSelectionModel().select(rowIndex + 1);
    /*console.log(record);
        console.log(store);*/
    /*store.each(function(record, index) {
            record.set('DOCU_CODE', me.docu_code);
            record.set('DOCU_SEQ', index+1);
            record.set('OPMAN_CODE', gUserId);
            record.set('IRU', 'IU');
        });*/

    //		onCellEditFocusAlert(store.getCount()-1,'SALES_DATE', grid.ownerGrid);
  },

  onRowRemove: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);

    var sm = grid.getSelectionModel().getSelection()[0];
    var store = grid.getStore();

    if (sm) {
      sm.set('OPMAN_CODE', gUserId);
      sm.set('IRU', 'D');
      store.remove(sm);
    }
  },

  // 디테일 그리드 편집
  onEdit: function (editor, context, eOpts) {
    var me = this,
      record = context.record;
    var SALES_QTY = record.get('SALES_QTY'), // 매출단위수량
      SALES_UNIT_UPRICE = record.get('SALES_UNIT_UPRICE'), // 매출단위단가
      SALES_SUP_AMOUNT = record.get('SALES_SUP_AMOUNT'), // 매출금액
      SALES_VAT_AMOUNT = record.get('SALES_VAT_AMOUNT'), // 매출부가세
      SALES_TOTAL_AMOUNT = record.get('SALES_TOTAL_AMOUNT'); // 매출합계금액

    //부가세 포함여부 체크
    var vatFlag = context.record.get('VAT_FLAG'), // 부가세 포함여부(포함,미포함)
      vatGbn = context.record.get('VAT_GBN'); // 부가세 구분(과세,영세,면세)

    //이전값과 같을 경우 바로 종료
    if (context.originalValue == context.value) {
      return;
    }
    switch (context.field) {
      case 'SALES_SUP_AMOUNT': //매출금액
      case 'SALES_QTY': //,단위수량
      case 'SALES_UNIT_UPRICE': //,단위단가
      case 'VAT_FLAG': //,부가세 포함여부
      case 'VAT_GBN': {
        //,부가세구분 -> 변경시

        //if 매출단위수량 변경시 -> 외화단가 값이 있을 경우 외화금액 변경
        if (
          context.field == 'SALES_QTY' &&
          record.get('SALES_FOR_PRICE') != 0
        ) {
          record.set(
            'SALES_FOR_AMOUNT',
            record.get('SALES_FOR_PRICE') * SALES_QTY
          ); //외화금액 변경
        }

        //if 단위수량 변경 시-> 매출금액 재계산 후 사용.
        if (context.field == 'SALES_QTY') {
          SALES_SUP_AMOUNT = Math.round(SALES_UNIT_UPRICE * SALES_QTY); // 매출금액 = 매출단가 * 매출단위 수량
          context.record.set('SALES_SUP_AMOUNT', SALES_SUP_AMOUNT);
        } else if (context.field == 'SALES_UNIT_UPRICE') {
          //else if 단위단가 변경 시 -> 매출금액 재계산 후 사용.
          //                            매출단위단가         // 매출단위 수량
          SALES_SUP_AMOUNT = Math.round(
            SALES_UNIT_UPRICE * (SALES_QTY != 0 ? SALES_QTY : 1)
          ); //QTY가 0일 경우 단가를 그대로 넣어줌
          context.record.set('SALES_SUP_AMOUNT', SALES_SUP_AMOUNT);
        }

        //매출금액,부가세금액,합계금액 일괄 적용
        me.onCalc(vatFlag, vatGbn, context, SALES_SUP_AMOUNT);
        break;
      }
      //부가세 변경시
      case 'SALES_VAT_AMOUNT': {
        if (vatGbn == '1') {
          record.set(
            'SALES_TOTAL_AMOUNT',
            Math.ceil(SALES_SUP_AMOUNT + SALES_VAT_AMOUNT)
          );
        } else {
          record.set('SALES_TOTAL_AMOUNT', 0);
        }
        break;
      }
      case 'SALES_CURRENCY_RATE': //,환율
      case 'SALES_FOR_PRICE': {
        //외화단가 변경시
        record.set(
          'SALES_FOR_AMOUNT',
          record.get('SALES_FOR_PRICE') * (SALES_QTY != 0 ? SALES_QTY : 1)
        ); //QTY가 0일 경우 단가를 그대로 넣어줌	//외화금액 변경
        record.set(
          'SALES_UNIT_UPRICE',
          record.get('SALES_FOR_PRICE') * record.get('SALES_CURRENCY_RATE')
        ); //매출단가 변경
        record.set(
          'SALES_SUP_AMOUNT',
          record.get('SALES_FOR_PRICE') *
            record.get('SALES_CURRENCY_RATE') *
            (SALES_QTY != 0 ? SALES_QTY : 1)
        ); //매출금액 변경

        //매출금액,부가세금액,합계금액 일괄 적용
        me.onCalc(vatFlag, vatGbn, context, record.get('SALES_SUP_AMOUNT'));

        break;
      }
      case 'SALES_FOR_AMOUNT': {
        //외화금액 변경시
        SALES_SUP_AMOUNT = Math.round(
          record.get('SALES_FOR_AMOUNT') * record.get('SALES_CURRENCY_RATE')
        );
        record.set('SALES_SUP_AMOUNT', SALES_SUP_AMOUNT); //매출금액 변경

        //매출금액,부가세금액,합계금액 일괄 적용
        me.onCalc(vatFlag, vatGbn, context, SALES_SUP_AMOUNT);
        break;
      }
    }

    //자동 설정
    if (record.dirty) {
      record.set('SELECT_CHECK', true);
    }
  },

  /*
   * 매출금액,부가세금액,합계금액 일괄 적용
   */
  onCalc: function (vatFlag, vatGbn, context, SALES_SUP_AMOUNT) {
    var me = this; // 부가세포함, 부가세구분, , 매출금액

    //=============================================== [ 금액 계산 ] ===============================================
    if (vatFlag == '1') {
      //미포함

      if (vatGbn != '1') {
        //면세,영세
        context.record.set('SALES_VAT_AMOUNT', 0);
        context.record.set('SALES_TOTAL_AMOUNT', SALES_SUP_AMOUNT);
      } else {
        //과세
        context.record.set(
          'SALES_VAT_AMOUNT',
          Math.round(SALES_SUP_AMOUNT * 0.1)
        );
        context.record.set(
          'SALES_TOTAL_AMOUNT',
          Math.round(SALES_SUP_AMOUNT * 0.1) + SALES_SUP_AMOUNT
        );
      }
    } else if (vatFlag == '0') {
      //포함
      var salesAmount = Math.round((SALES_SUP_AMOUNT / 11) * 10);

      if (vatGbn != '1') {
        //면세,영세
        context.record.set('SALES_VAT_AMOUNT', 0);
        context.record.set('SALES_TOTAL_AMOUNT', SALES_SUP_AMOUNT);
      } else {
        //과세
        context.record.set('SALES_SUP_AMOUNT', salesAmount); // 매출금액
        context.record.set('SALES_VAT_AMOUNT', SALES_SUP_AMOUNT - salesAmount); // 부가세금액 = 매출금액 - salesAmount
        context.record.set('SALES_TOTAL_AMOUNT', SALES_SUP_AMOUNT); //합계 = 매출금액
      }
    }
    //===========================================================================================================
  },

  /*
   * 매출금액,부가세금액,합계금액 일괄 적용
   */
  onCalc_01: function (vatFlag, vatGbn, record, SALES_SUP_AMOUNT) {
    var me = this;

    //=============================================== [ 금액 계산 ] ===============================================
    if (vatFlag == '1') {
      //미포함

      if (vatGbn != '1') {
        //면세,영세
        record.set('SALES_VAT_AMOUNT', 0);
        record.set('SALES_TOTAL_AMOUNT', SALES_SUP_AMOUNT);
      } else {
        //과세
        record.set('SALES_VAT_AMOUNT', Math.round(SALES_SUP_AMOUNT * 0.1));
        record.set(
          'SALES_TOTAL_AMOUNT',
          Math.round(SALES_SUP_AMOUNT * 0.1) + SALES_SUP_AMOUNT
        );
      }
    } else if (vatFlag == '0') {
      //포함
      var salesAmount = Math.round((SALES_SUP_AMOUNT / 11) * 10);

      if (vatGbn != '1') {
        //면세,영세
        record.set('SALES_VAT_AMOUNT', 0);
        record.set('SALES_TOTAL_AMOUNT', SALES_SUP_AMOUNT);
      } else {
        //과세
        record.set('SALES_SUP_AMOUNT', salesAmount);
        record.set('SALES_VAT_AMOUNT', SALES_SUP_AMOUNT - salesAmount);
        record.set('SALES_TOTAL_AMOUNT', SALES_SUP_AMOUNT);
      }
    }
    //===========================================================================================================
  },

  // 부가세 구분
  onRenderer_cboStore_VAT_GBN: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStoreVatFlag');

    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },

  // 부가세포함 여부
  onRenderer_cboStore_VAT_FLAG: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStoreVatInFlag');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },

  onSearchCustomer: function (field) {
    var me = this;
    const win = Ext.create('iPlusERP.view.common.window.AddCustomer');

    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    // win.getController().onSetSearchName(field.getValue());
    win.show();
    win.setTitle('거래처 추가');
  },

  // win => 거래처 관련
  onSetSingleCustomer: function (field, record) {
    var me = this;

    var grid = me.getView().down('#gridSalesInfo');
    var store = grid.getStore();
    var sm = grid.getSelectionModel().getSelection()[0];

    sm.set('SALES_CUSTOMER_NAME', record.get('CUSTOMER_NAME'));
    sm.set('SALES_CUSTOMER_CODE', record.get('CUSTOMER_CODE'));
  },

  onSet_CUSTOMER: function (location, record) {
    var me = this;

    if (location.itemId == 'col_salcustName') {
      var sm = location.up('grid').getSelectionModel().getSelection()[0];
      sm.set('SALES_CUSTOMER_CODE', record.get('CUSTOMER_CODE'));
      sm.set('SALES_CUSTOMER_NAME', record.get('CUSTOMER_NAME'));
    }
  },

  onRenderer_Amount: function (value, meta, rec) {
    var me = this;
    return Ext.util.Format.number(value, '0,000.00');
  },

  onRenderer_cboStoreSalesUnit: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStoreSalesUnit');
    if (value) {
      var record = store.findRecord('CODE_ID', value);
      if (record) {
        return record.get('CODE_NAME');
      }
    }
  },

  onRenderer_cboStore_Currency: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('storeCombo_Currency');
    if (value) {
      var record = store.findRecord('CURRENCY_CODE', value);
      if (record) {
        return record.get('CURRENCY_NAME');
      }
    }
  },

  onbeforecheckchange: function (
    checkcolumn,
    rowIndex,
    checked,
    record,
    e,
    eOpts
  ) {
    // 화면에 체크되기전에 실행되는 함수 (return false 시, 체크가 안됨)
    var me = this;

    if (checkcolumn.dataIndex == 'SELECT_CHECK') {
      // 선택
      if (!record.get('END_CHECK')) {
        // 마감
        if (record.get('TAX_FLAG')) {
          // 꼐산서 발행여부
          return false;
        }
      }
      if (record.get('END_CHECK')) {
        if (record.get('TAX_FLAG')) {
          return false;
        }
      }
    }
  },

  onBeforeEdit: function (editor, context, eOpts) {
    var me = this,
      record = context.record;

    switch (context.field) {
      case 'SALES_UNIT_UPRICE': // 매출단위 단가
      case 'SALES_SUP_AMOUNT': {
        // 매출금액
        //			case 'SALES_VAT_AMOUNT':
        //			case 'SALES_TOTAL_AMOUNT': {
        if (record.get('SALES_CURRENCY_CODE') != '') {
          return false;
        }
        break;
      }
      case 'CURRENCY_APPLY_DATE':
      case 'SALES_CURRENCY_CODE':
      case 'SALES_CURRENCY_RATE':
      case 'SALES_FOR_PRICE':
      case 'SALES_FOR_AMOUNT': {
        if (record.get('SALES_CURRENCY_CODE') == '') {
          return false;
        }
        break;
      }
    }
  },

  onPrint: function (btn) {
    var me = this;

    var url = reportUrl + 'SA/WSA500/WSA503_01_REPORT.jsp?';
    var w = window.open('', 'viewer');

    (FACTORY = me.getView().down('#searchFactory').getValue()
      ? me.getView().down('#searchFactory').getValue()
      : ''),
      (DeliveryDate_From = Ext.util.Format.date(
        me.getView().down('#OrderDate_From').getValue(),
        'Ymd'
      )),
      (DeliveryDate_To = Ext.util.Format.date(
        me.getView().down('#OrderDate_To').getValue(),
        'Ymd'
      )),
      (SalesDate = Ext.util.Format.date(
        me.getView().down('#btn_SearchDate02').getValue(),
        'Ymd'
      )),
      (ORDER_CUSTOMER = me.getView().down('#searchOrderCustomer').getValue()),
      (SALES_CUSTOMER = me.getView().down('#searchOrderCustomer').getValue()),
      (REG_GBN = me.getView().down('#cboSearchRegFlag_D').getValue()
        ? me.getView().down('#cboSearchRegFlag_D').getValue()
        : '');

    var form = document.getElementById('printForm_WSA503_01');
    form.action = url;
    form.target = 'viewer';
    form.method = 'post';
    form.FACTORY_CODE.value = FACTORY;
    form.DELIVERY_DATE_FROM.value = DeliveryDate_From;
    form.DELIVERY_DATE_TO.value = DeliveryDate_To;
    form.SALES_DATE.value = SalesDate;
    form.ORDER_CUSTOMER.value = ORDER_CUSTOMER;
    form.SALES_CUSTOMER.value = SALES_CUSTOMER;
    form.REG_GBN.value = REG_GBN;
    form.OPMAN_CODE.value = gUserId;
    form.submit();
  },

  onheadercheckchange: function (column, checked, e, eOpts) {
    var me = this;

    var grid = column.up('grid');
    var store = grid.getStore();
    store.each(function (record, index) {
      if (record.get('TAX_FLAG')) {
        record.set('SELECT_CHECK', false);
      }
    });
  },

  // onSelect: function (field) {
  //     var me = this;

  //     switch (field.itemId) {
  //         case 'cboSearchRegFlag_D': {
  //             me.onView();
  //             break;
  //         }
  //     }
  // },

  onSelect_GridColumn: function (field) {
    var me = this;
    var grid = me.getView().down('#gridSalesInfo');
    var store = grid.getStore(),
      sm = grid.getSelectionModel().getSelection()[0],
      currencyStore = me.getViewModel().getStore('storeCombo_Currency');

    switch (field.dataIndex) {
      case 'CURRENCY_APPLY_DATE': {
        // 환율적용일
        var currencyRecord = currencyStore.findRecord(
          'CURRENCY_CODE',
          sm.get('SALES_CURRENCY_CODE')
        );

        if (currencyRecord) {
          me.onGetCurrencyRate(
            sm,
            currencyRecord.get('CURRENCY_NAME'),
            Ext.util.Format.date(field.getValue(), 'Ymd')
          );
        }
        break;
      }
      //			case 'SALES_CURRENCY_CODE': {
      //				me.onGetCurrencyRate(sm, field.getDisplayValue(), Ext.util.Format.date(sm.get('CURRENCY_APPLY_DATE'), 'Ymd'));
      //				break;
      //			}
    }
  },

  onSetCombo_Currency: function () {
    var me = this;

    var store = me.getViewModel().getStore('storeCombo_Currency');
    store.load({
      params: {
        CUR_FLAG: '1',
      },
    });
  },

  onGetCurrencyRate: function (sm, currency, salesShipmentDate) {
    var me = this;
    var dDate = salesShipmentDate;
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
            showToast('알림', '환율 정보를 가져올 수 없습니다.');
            sm.set('SALES_CURRENCY_RATE', 0);
            return;
          }

          store.each(function (record) {
            if (record.get('cur_unit').substring(0, 3) == currency) {
              sm.set(
                'SALES_CURRENCY_RATE',
                record.get('deal_bas_r').replace(',', '')
              );

              //환율적용일,외화통화 변경 시 매출단위단가와 매출금액 갱신
              var currencyRate = parseFloat(
                  record.get('deal_bas_r').replace(',', '')
                ),
                salesQty = sm.get('SALES_QTY'),
                forPrice = sm.get('SALES_FOR_PRICE');

              //							if (SALES_QTY == 0) { //수량이 0이면, [환율 * 외화금액 = 매출금액]
              //								SALES_SUP_AMOUNT = record.get('SALES_FOR_AMOUNT') * record.get('SALES_CURRENCY_RATE');
              //								record.set('SALES_SUP_AMOUNT', 	SALES_SUP_AMOUNT); //매출금액 변경
              //							}
              //							//매출금액,부가세금액,합계금액 일괄 적용
              //							me.onCalc(vatFlag, vatGbn, context, SALES_SUP_AMOUNT);

              sm.set('SALES_UNIT_UPRICE', currencyRate * forPrice);
              sm.set('SALES_SUP_AMOUNT', currencyRate * salesQty * forPrice);

              //매출금액,부가세금액,합계금액 일괄 적용
              me.onCalc_01(
                sm.get('VAT_FLAG'),
                sm.get('VAT_GBN'),
                sm,
                sm.get('SALES_SUP_AMOUNT')
              );
            }
          });
        }
      },
    });
  },

  onChange: function (field, value, oldValue) {
    var me = this;

    switch (field.itemId) {
      case 'OrderDate_From': {
        if (
          field.getValue().getTime() >
          me.getView().down('#OrderDate_To').getValue().getTime()
        ) {
          me.getView().down('#OrderDate_To').setValue(field.getValue());
        }
        me.onView();
        break;
      }
      case 'OrderDate_To': {
        if (
          field.getValue().getTime() <
          me.getView().down('#OrderDate_From').getValue().getTime()
        ) {
          me.getView().down('#OrderDate_From').setValue(field.getValue());
        }
        me.onView();
        break;
      }
      case 'ORDER_CUSTOMER':
      case 'DELIVERY_CUSTOMER':
      case 'SALES_CUSTOMER': {
        if (value.length > 0) {
          field.getTrigger('clear').show();
        } else {
          field.getTrigger('clear').hide();
        }
        break;
      }
      case 'ckb_SalesDateFlag': {
        me.onView();
        break;
      }
    }
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;
    me.rSelectRecord = record;

    if (me.rSelectRecord) {
      me.onViewSalesInfo(); // 디테일 그리드 조회
    }
  },

  onSelectSaleInfo: function (rowmodel, record, index, eOpts) {
    var me = this;
    var grid = me.getView().down('#gridSalesInfo');
    var store = grid.getStore();
    var salesDateFlag = me.getView().down('#btn_SearchDate02').getValue(); // 매출일

    if (rowmodel.view.grid.itemId == 'gridSalesList') {
      me.rSelectRecord = record;

      store.load({
        params: {
          FACTORY_CODE: record.get('FACTORY_CODE'),
          SHIPPING_NO: record.get('SHIPPING_NO'),
          SHIPPING_SEQNO: record.get('SHIPPING_SEQNO'),
          SALES_DATE: salesDateFlag
            ? Ext.util.Format.date(
                me.getView().down('#btn_SearchDate02').getValue(),
                'Ymd'
              )
            : '',
          REG_GBN: me.getView().down('#cboSearchRegFlag_D').getValue()
            ? me.getView().down('#cboSearchRegFlag_D').getValue()
            : '',
          OPMAN_CODE: gUserId,
        },
        callback: function (records, op, success) {
          if (success) {
            if (records.length == 0) {
              return;
            }

            for (var i = 0; i < store.getCount(); i++) {
              var record = store.getAt(i);
              if (record.get('SALES_DATE') == null) {
                record.set(
                  'SALES_DATE',
                  me.getView().down('#btn_SearchDate02').getValue()
                );
                record.commit(); // store를 서버에 보낸상태와 동일하게 만듬(dirty 안먹음)
              }

              if (record.get('CURRENCY_APPLY_DATE') == null) {
                record.set(
                  'CURRENCY_APPLY_DATE',
                  me.getView().down('#btn_SearchDate02').getValue()
                );
                record.commit(); // store를 서버에 보낸상태와 동일하게 만듬(dirty 안먹음)
              }
            }

            grid.view.refresh();
          }
        },
      });
    }
  },

  onClearTrigger: function (field) {
    var me = this;
    switch (field.itemId) {
      case 'ORDER_CUSTOMER':
      case 'DELIVERY_CUSTOMER':
      case 'SALES_CUSTOMER': {
        field.setValue('');
        field.getTrigger('clear').hide();
        me.onView();
        break;
      }
    }
  },

  onExcel: function (btn) {
    var me = this;

    var grid = me.getView().down('#gridSalesInfo');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '매출마감등록 리스트',
        fileName: '매출마감등록 리스트.xlsx',
        includeSummary: true,
      });
    }
  },
});
