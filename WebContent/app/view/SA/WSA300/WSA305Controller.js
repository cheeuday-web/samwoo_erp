/***************************************************************************
 * 프로그램명 : 영업관리 > 견적관리 > 견적서 작성
 * 파  일  명 : WSA305Controller.js
 * 작  성  자 : 김유진
 * 작  성  일 : 2023.09.26
 * 테  이  블 : TSA301, TSA302
 * 참조 테이블: TIN114, TCO403
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 견적서 작성 Controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.SA.WSA300.WSA305Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA305',

  rSelect: 0,
  rSelectRecord: false,
  rEstimateNo: false,

  init: function () {
    this.control({
      WSA305: {
        boxready: 'onBoxReady',
      },
      'WSA305 #gridEstimateInfor': {
        select: this.onSelect,
      },
      'WSA305 #gridMaterial': {
        edit: this.onEdit,
      },
      'WSA305 button': {
        click: this.onBtnClick,
      },
      'WSA305 textfield': {
        specialkey: 'onKeyPress',
      },
      'WSA305 checkboxfield': {
        change: this.onChange,
      },
    });
  },

  onBoxReady: function () {
    var me = this;
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rSelectRecord = record;
    me.rEstimateNo = record.get('ESTIMATE_NO');

    var form = me.getView().down('#formMain');

    if (me.rSelectRecord) {
      form.getForm().loadRecord(me.rSelectRecord);

      form.getForm().findField('ESTIMATE_NO').setReadOnly(true); // 견적번호
      me.onViewMaterial(); // 품목추가 grid 조회
    }
  },

  onPrint: function () {
    var me = this;

    var grid = me.getView().down('#gridMaterial'); // 품목추가 그리드
    const store = me.getViewModel().getStore('storeMaterial');

    if (!me.rSelectRecord) {
      Ext.Msg.alert(
        replaceLocale(TITLE_INFO),
        replaceLocale('해당 문서는 저장되지 않은 상태입니다.'),
      );
      return;
    }

    var form = document.getElementById('viewerForm_WSA305');

    if (me.rSelectRecord.get('ENG_VERSION') == '1') {
      form.action = Ext.manifest.reportUrl + 'SA/WSA300/EstimateReport_ENG.jsp';
    } else {
      form.action = Ext.manifest.reportUrl + 'SA/WSA300/EstimateReport.jsp';
    }
    form.target = 'viewerForm_WSA305';
    form.method = 'POST';

    form.FACTORY_CODE.value = gFactoryCode;
    form.ESTIMATE_DATE_FROM.value = Ext.util.Format.date(
      me.getView().down('#df_Search01_ToDate').getValue(),
      'Ymd',
    );
    form.ESTIMATE_DATE_TO.value = Ext.util.Format.date(
      me.getView().down('#df_Search01_FromDate').getValue(),
      'Ymd',
    );
    form.EST_APP_DATE_FROM.value = me
      .getView()
      .down('#df_Search02_ToDate')
      .getValue()
      ? Ext.util.Format.date(
          me.getView().down('#df_Search02_ToDate').getValue(),
          'Ymd',
        )
      : '';
    form.EST_APP_DATE_TO.value = me
      .getView()
      .down('#df_Search02_FromDate')
      .getValue()
      ? Ext.util.Format.date(
          me.getView().down('#df_Search02_FromDate').getValue(),
          'Ymd',
        )
      : '';
    form.CUSTOMER_NAME.value = me.getView().down('#serchCustName').getValue();
    form.ESTIMATE_NO.value = me.rSelectRecord.get('ESTIMATE_NO');
    form.ESTIMATE_HISTNO.value = me.rSelectRecord.get('ESTIMATE_HISTNO');

    form.CONFORM.value = me.getView().down('#cbfConform').getValue();
    form.VAT_INC_FLAG.value = me.getView().down('#cfVatIncFlag').getValue();
    form.ENG_VERSION.value = me.rSelectRecord.get('ENG_VERSION');
    form.TOTAL_AMT_FLAG.value = me.getView().down('#cfTotalAmtFlag').getValue();
    // form.TOTAL_AMT.value = grid.getStore().sum('ESTIMATE_AMOUNT') * 0.1 + grid.getStore().sum('ESTIMATE_AMOUNT');
    form.submit();
  },

  // 상세조건 => 거래처통합검색
  onKeyPress: function (textfield, event, options) {
    var me = this;

    switch (textfield.itemId) {
      case 'serchCustName': // 상세검색 => 거래처통합검색
        if (event.getKey() == event.ENTER) {
          me.onView();
        }
        break;
    }
  },

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 작성일 적용
        break;
      }
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn); // 제출일 적용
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
      case 'btn_OptionAllReset': {
        me.onReset_OptionAllField(btn); // 옵션 초기화
        break;
      }
    }
  },

  // 상세조건 => 작성일, 제출일
  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '작성일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '제출일', menu);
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

      if (btn.itemId == 'btn_SearchDate02') {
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

    // 옵션 초기화 중이면 조회 안 함
    if (skipSearch === true) {
      return;
    }

    me.onView();
  },

  // 상세조건 => 검색어
  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#serchCustName').getValue(); // 거래처통합검색

    if (search1) {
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

    me.getView().down('#serchCustName').setValue('');
  },

  // 옵션 전부 초기화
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

  // 신규
  onNew: function () {
    var me = this;

    var form = me.getView().down('#formMain');

    form.getForm().findField('SALE_CHARGE').setValue(gUserId);
    form.getForm().findField('SALE_CHARGE').originalValue = gUserId;
    form.getForm().findField('E_MAIL').setValue(gUserMail); // 메일 자동 세팅
    form.getForm().findField('E_MAIL').originalValue = gUserMail;
    form.getForm().findField('SALE_CHARGE_NAME').setValue(gBaseName);
    form.getForm().findField('SALE_CHARGE_NAME').originalValue = gBaseName;
    form.getForm().findField('PLANT_CODE').setValue(gPlantCode);
    form.getForm().findField('PLANT_CODE').originalValue = gPlantCode;

    form.reset(); // '견적서 등록 및 변경' 폼 초기화

    me.getView().down('#cfVatIncFlag').setValue(false); // 부가세 포함 기본세팅 체크
    me.getView().down('#ESTIMATE_AMT').setValue(0);
    me.getView().down('#VAT_AMT').setValue(0);
    me.getView().down('#TOTAL_AMT').setValue(0);
    me.getView().down('#gridMaterial').getStore().removeAll(); // '품목 추가' grid 초기화

    me.getView()
      .down('#gridEstimateInfor')
      .getSelectionModel()
      .deselect(me.rSelect);

    me.rSelect = 0;
    me.rSelectRecord = false;
    me.rEstimateNo = false;
  },

  // 조회
  onView: function () {
    var me = this;

    var grid = me.getView().down('#gridEstimateInfor');
    var form = me.getView().down('#formMain');
    const store = me.getViewModel().getStore('storeEstimateInfor');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        ESTIMATE_DATE_FROM: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd',
        ), // 작성일
        ESTIMATE_DATE_TO: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd',
        ),
        EST_APP_DATE_FROM: me.getView().down('#df_Search02_ToDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_ToDate').getValue(),
              'Ymd',
            )
          : '', // 제출일
        EST_APP_DATE_TO: me.getView().down('#df_Search02_FromDate').getValue()
          ? Ext.util.Format.date(
              me.getView().down('#df_Search02_FromDate').getValue(),
              'Ymd',
            )
          : '',
        CUSTOMER_NAME: me.getView().down('#serchCustName').getValue(), // 거래처통합검색
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          const findRecord = store.findRecord(
            'ESTIMATE_NO',
            me.rEstimateNo ? me.rEstimateNo : '',
            0,
            false,
            false,
            true,
          );

          me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

          grid.setSelection(me.rSelectRecord);
          grid.getView().focusRow(me.rSelectRecord, true);

          // form 셋팅
          form.getForm().loadRecord(me.rSelectRecord);
          form.getForm().findField('ESTIMATE_NO').setReadOnly(true);

          me.onViewMaterial(); // 수주품목 grid 조회

          me.getView().getEl().unmask();
        }
      },
    });
  },

  // form => win창
  onOpenWindow: function (field) {
    var me = this;

    if (field.itemId == 'SALE_CHARGE_NAME') {
      // 담당자
      const win = Ext.create('iPlusERP.view.common.window.AddUsers');

      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = true; // 단일여부
      win.getController().pOverapFlag = false; // 중복여부

      win.show();
      win.setTitle('담당자 추가');
    } else if (field.itemId == 'CUSTOMER_NAME') {
      // 거래처
      const win = Ext.create('iPlusERP.view.common.window.AddCustomer');
      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().rWinApplyFlag = true;
      win.show();
      win.setTitle('거래처 추가');
    }
  },
  // win => 담당자(1)
  onSetSingleUser: function (field, record) {
    var me = this;

    me.getView()
      .down('#SALE_CHARGE_NAME')
      .setValue(record.get('BASE_NAME').trim());
    me.getView()
      .down('#SALE_CHARGE')
      .setValue(record.get('EMPLOYEE_NO').trim());
    me.getView()
      .down('#SALE_CHARGE_HP')
      .setValue(record.get('HANDPHONE_NO').trim());
    me.getView().down('#E_MAIL').setValue(record.get('E_MAIL').trim());
  },
  // win => 거래처(1)
  onSetSingleCustomer: function (field, record) {
    var me = this;

    me.getView()
      .down('#CUSTOMER_NAME')
      .setValue(record.get('CUSTOMER_NAME').trim());
    me.getView()
      .down('#CUSTOMER_CODE')
      .setValue(record.get('CUSTOMER_CODE').trim());
  },

  // grid => 품목 추가 조회
  onViewMaterial: function () {
    var me = this;

    const store = me.getViewModel().getStore('storeMaterial');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        ESTIMATE_NO: me.rEstimateNo,
        ESTIMATE_HISTNO: me.rSelectRecord.get('ESTIMATE_HISTNO'),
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

  // 저장
  onReg: function () {
    var me = this;
    const form = me.getView().down('#formMain');

    if (!form.isValid()) {
      Ext.Msg.alert(TITLE_INFO, MESSAGE_FIELD_VALIDATION);
      return;
    }

    //그리드 유효성 체크!
    if (!me.onCheckTSA302()) {
      return;
    }

    Ext.MessageBox.show({
      title: replaceLocale('알림'),
      msg: replaceLocale('저장하시겠습니까?'),
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      fn: function (msg) {
        if (msg == 'yes') {
          me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

          Ext.Ajax.request({
            method: 'POST',
            url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA305_01_IUD',
            params: {
              TSA301VO: Ext.encode(me.onItemsTSA301(form)), // 메인 폼데이터
              TSA302VO: Ext.encode(me.onItemsTSA302()),
            },
            success: function (response) {
              var obj = response.responseText
                ? Ext.JSON.decode(response.responseText)
                : response.responseJson;
              if (obj && obj.success == 'false') {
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

  // 세부정보 저장 [params]
  onItemsTSA301: function (form) {
    var me = this;

    const values = form.getValues();

    values.IUD = 'IU';
    values.OPMAN_CODE = gUserId;
    values.FACTORY_CODE = gFactoryCode;
    values.OPMAN_CODE2 = gUserId;
    values.gPlantCode = gPlantCode;

    if (values.VAT_INC_FLAG) {
      values.VAT_INC_FLAG = '1';
    } else {
      values.VAT_INC_FLAG = '0';
    }

    if (values.FOR_FLAG) {
      values.FOR_FLAG = '1';
    } else {
      values.FOR_FLAG = '0';
    }
    if (values.ENG_VERSION) {
      values.ENG_VERSION = '1';
    } else {
      values.ENG_VERSION = '0';
    }

    return values;
  },

  // 품목추가 grid [parmas]
  onItemsTSA302: function () {
    var me = this;
    let items = [];

    const store = me.getViewModel().getStore('storeMaterial');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.dirty) {
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');
        record.set('ITEM_GBN', '1');
        items.push(record.data);
      }
    }
    return items;
  },

  // 품목 추가 grid 유효성 검사
  onCheckTSA302: function () {
    var me = this;
    let isThere = true;

    var grid = me.getView().down('#gridMaterial');
    const store = me.getViewModel().getStore('storeMaterial');

    for (i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);

      if (!record.get('ITEM_NAME')) {
        // 품목명
        onCellEditFocusAlert(i, 'ITEM_NAME', grid);
        return;
      }
      if (!record.get('ESTIMATE_QTY')) {
        // 견적수량
        onCellEditFocusAlert(i, 'ESTIMATE_QTY', grid);
        return;
      }
      if (!record.get('ESTIMATE_UPRICE')) {
        // 견적단가
        onCellEditFocusAlert(i, 'ESTIMATE_UPRICE', grid);
        return;
      }
      if (!record.get('ESTIMATE_AMOUNT')) {
        // 견적금액
        onCellEditFocusAlert(i, 'ESTIMATE_AMOUNT', grid);
        return;
      }
    }
    return isThere;
  },

  // 품목명(column) keyup
  onKeyUpMaterial: function (field, event) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      me.onSearchMaterial(field);
    }
  },

  // 품목추가 -> 다중 선택 및 동일 품목 중복 등록
  onSearchMaterial: function (field) {
    // 품목명 윈도우 팝업창 오픈
    var me = this;

    const win = Ext.create('iPlusERP.view.common.window.AddMaterial');

    win.getController().pCtrl = me;
    win.getController().pLocation = field;
    win.getController().pSingleFlag = false; // 단일여부
    win.getController().pOverapFlag = true; // 중복여부
    win.getController().pParam2 = '1120402'; // 품목계정을 제품으로 기본세팅
    //win.getController().pParam3 = field.getValue();

    win.show();
  },
  // 판매단가 grid => 품목명 win창(2) => single
  onSetMultiMaterial: function (grid, pStore) {
    var me = this;
    let items = [];

    var grid = me.getView().down('#gridMaterial');
    const store = me.getViewModel().getStore('storeMaterial');
    var sm = grid.getSelectionModel().getSelection()[0];
    var idx = store.indexOf(sm);

    me.onSet_cboStore_PriceUnit(); // 단가단위

    pStore.each(function (record) {
      const cpRecord = record.copy(null);

      cpRecord.set('ITEM_CODE', record.get('MATERIAL_CODE'));
      cpRecord.set('ITEM_NAME', record.get('MATERIAL_NAME'));
      cpRecord.set('ITEM_SPEC', record.get('MATERIAL_SPEC'));
      cpRecord.set('ITEM_UNIT', record.get('UNIT_NAME'));
      cpRecord.set('STANDARD_PRICE', record.get('STANDARD_PRICE'));

      items.push(cpRecord);
    });
    store.remove(sm);
    store.insert(idx, items); //선택한 행 부터 넣기
  },
  onSetSingleMaterial: function (field, record) {
    var me = this;

    var grid = field.up('grid'); // 품목추가 grid
    var store = grid.getStore();

    var sm = grid.getSelectionModel().getSelection()[0];
    const findRecord = store.findRecord(
      'ITEM_CODE',
      record.get('MATERIAL_CODE').trim(),
      0,
      false,
      false,
      true,
    );
    me.onSet_cboStore_PriceUnit(); // 단가단위

    if (!findRecord) {
      sm.set('ITEM_CODE', record.get('MATERIAL_CODE'));
      sm.set('ITEM_NAME', record.get('MATERIAL_NAME'));
      sm.set('ITEM_SPEC', record.get('MATERIAL_SPEC'));
      sm.set('ITEM_UNIT', record.get('UNIT_NAME'));
      sm.set('STANDARD_PRICE', record.get('STANDARD_PRICE'));
    } else {
      Ext.Msg.alert('알림', '품목코드가 존재합니다');
      sm.set('ITEM_CODE', '');
      sm.set('ITEM_NAME', '');
      sm.set('ITEM_SPEC', '');
      sm.set('ITEM_UNIT', '');
      sm.set('ESTIMATE_QTY', '');
      sm.set('STANDARD_PRICE', '');
      sm.set('ESTIMATE_UPRICE', '');
      sm.set('ESTIMATE_AMOUNT', '');
      sm.set('BIGO', '');
      return;
    }
  },

  onSet_cboStore_PriceUnit: function () {
    //단가단위
    var me = this;

    var store = this.getViewModel().getStore('cboStore_PriceUnit');
    store.load({
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
        }
      },
    });
  },
  // 픔목 추가 grid => 견적수량 * 견적단가 = 견적금액
  onEdit: function (editor, context, eOpts) {
    var me = this;

    if (editor.grid.itemId == 'gridMaterial') {
      // 견적수량, 견적단가 변경시
      if (
        context.field == 'ESTIMATE_QTY' ||
        context.field == 'ESTIMATE_UPRICE'
      ) {
        context.record.set(
          'ESTIMATE_AMOUNT',
          context.record.get('ESTIMATE_QTY') *
            context.record.get('ESTIMATE_UPRICE'),
        ); // 견적금액 - 견적수량 * 견적단가
        // 부가세 포함 (check) =>  공급가액, 부가세액, 견적총액
        me.onCheckVatFlag(editor);
      } else if (context.field == 'ESTIMATE_AMOUNT') {
        context.record.set(
          'ESTIMATE_UPRICE',
          context.record.get('ESTIMATE_AMOUNT') /
            context.record.get('ESTIMATE_QTY'),
        ); // 견적단가 = 견적금액 / 견적수량
        // 부가세 포함 (check) =>  공급가액, 부가세액, 견적총액
        me.onCheckVatFlag(editor);
      }
    }
  },

  // 부가세 포함 여부
  onCheckVatFlag: function (editor) {
    var me = this;

    // 부가세 포함 (check) =>  공급가액, 부가세액, 견적총액
    // 부가세 포함
    if (me.getView().down('#cfVatIncFlag').getValue()) {
      me.getView()
        .down('#VAT_AMT')
        .setValue(editor.grid.getStore().sum('ESTIMATE_AMOUNT') / 10);
      me.getView()
        .down('#TOTAL_AMT')
        .setValue(
          editor.grid.getStore().sum('ESTIMATE_AMOUNT') +
            editor.grid.getStore().sum('ESTIMATE_AMOUNT') / 10,
        );

      me.getView()
        .down('#ESTIMATE_AMT')
        .setValue(editor.grid.getStore().sum('ESTIMATE_AMOUNT'));
    }
    // 부가세 미포함
    else {
      me.getView()
        .down('#ESTIMATE_AMT')
        .setValue(editor.grid.getStore().sum('ESTIMATE_AMOUNT'));
      me.getView().down('#VAT_AMT').setValue(0);
      me.getView()
        .down('#TOTAL_AMT')
        .setValue(editor.grid.getStore().sum('ESTIMATE_AMOUNT'));
    }
  },

  // form => checkboxfield
  onChange: function (ch, newValue, oldValue, eOpts) {
    var me = this;

    switch (ch.itemId) {
      case 'cfVatIncFlag': // 부가세 포함
        me.onCheckVatFlag2(ch);
        break;
    }
  },

  // 견적서 에서 부가세 미포함시, 부가세 없음
  // 부가세 포함 선택시, 공급가액 그대로  + 부가세액 추가
  // 부가세 포함 여부 (checkboxfield)
  onCheckVatFlag2: function (ch) {
    var me = this;

    var grid = me.getView().down('#gridMaterial');
    const store = me.getViewModel().getStore('storeMaterial');

    // 부가세 포함시, 공급가액은 그대로 + 부가세액 추가 (2025.04.03 변경)
    if (ch.checked == true) {
      me.getView().down('#ESTIMATE_AMT').setValue(store.sum('ESTIMATE_AMOUNT'));
      me.getView()
        .down('#VAT_AMT')
        .setValue(store.sum('ESTIMATE_AMOUNT') / 10);
      me.getView()
        .down('#TOTAL_AMT')
        .setValue(
          store.sum('ESTIMATE_AMOUNT') + store.sum('ESTIMATE_AMOUNT') / 10,
        );
    }
    // 부가세 미포함
    else if (ch.checked == false) {
      me.getView().down('#ESTIMATE_AMT').setValue(store.sum('ESTIMATE_AMOUNT'));
      me.getView().down('#VAT_AMT').setValue(0);
      me.getView().down('#TOTAL_AMT').setValue(store.sum('ESTIMATE_AMOUNT'));
    }
  },

  // 품목 추가 grid => 행추가
  onAddMaterial: function (btn) {
    var me = this;

    var store = me.getViewModel().getStore('storeMaterial');

    var record = {
      ESTIMATE_SEQNO: '0',
      ITEM_CODE: '',
      ITEM_NAME: '',
      ITEM_GBN: '1',
      ITEM_QUOTE: '',
      ITEM_SPEC: '',
      ITEM_UNIT: '',
      ESTIMATE_QTY: '',
      STANDARD_PRICE: '',
      ESTIMATE_UPRICE: '',
      ESTIMATE_AMOUNT: '',
      BIGO: '',
      FOR_UPRICE: '',
      OPMAN_CODE: gUserId,
      IUD: 'IU',
    };
    store.add(record);
  },

  // 삭제
  onDelete: function (btn) {
    var me = this;

    let isThere = false;

    const store = me.getViewModel().getStore('storeMaterial');

    store.each(function (record) {
      if (record.get('SELECT')) {
        isThere = true;

        record.set('FACTORY_CODE', gFactoryCode);
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'D');
        record.set('ITEM_GBN', '1');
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
        if (mag === 'yes') {
          me.onTSA302_DELETE();
        }
      },
    });
  },
  // 삭제 기능
  onTSA302_DELETE: function () {
    var me = this;

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA305_02_IUD',
      params: {
        TSA302VO: Ext.encode(me.onItemsTSA302_D()),
      },
      success: function (response) {
        me.getView().getEl().unmask();

        var obj = response.responseText
          ? Ext.JSON.decode(response.responseText)
          : response.responseJson;
        if (obj && obj.success === 'false') {
          Ext.MessageBox.show({
            title: TITLE_ERROR,
            msg: obj.message,
            icon: Ext.MessageBox.ERROR,
            buttons: Ext.Msg.OK,
          });
          return;
        }

        // showToast(TITLE_INFO, MESSAGE_DELETE);
        // me.onView();
        me.onReg_Del(); // 삭제후, form 공급가액, 부가세액, 견적총액 변경
      },
      failure: function () {
        me.getView().getEl().unmask();
      },
    });
  },
  onItemsTSA302_D: function () {
    var me = this;

    let items = [];

    const store = me.getViewModel().getStore('storeMaterial');

    for (var i = 0; i < store.getCount(); i++) {
      const record = store.getAt(i);

      if (record.get('SELECT')) {
        items.push(record.data);
      }
    }
    return items;
  },
  // 저장
  onReg_Del: function () {
    var me = this;
    const form = me.getView().down('#formMain');

    me.getView().getEl().mask(replaceLocale('데이터 처리중..'));

    Ext.Ajax.request({
      method: 'POST',
      url: Ext.manifest.api_url + '/com/SA/WSA300/jvWSA305_01_IUD',
      params: {
        TSA301VO: Ext.encode(me.onItemsTSA301Del(form)), // 메인 폼데이터
      },
      success: function (response) {
        me.getView().getEl().unmask();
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

  // 삭제후, 공급가액,부가세액,견적총액 변경
  onItemsTSA301Del: function (form) {
    var me = this;
    var AmountSum = null;
    const values = form.getValues();
    const store = me.getViewModel().getStore('storeMaterial');

    for (var i = 0; i < store.getCount(); i++) {
      var record = store.getAt(i);
      if (record.get('SELECT')) {
        AmountSum += record.get('ESTIMATE_AMOUNT');
      }
    }

    if (me.getView().down('#cfVatIncFlag').getValue()) {
      form
        .getForm()
        .findField('ESTIMATE_AMT')
        .setValue(store.sum('ESTIMATE_AMOUNT') - AmountSum);
      form
        .getForm()
        .findField('VAT_AMT')
        .setValue((store.sum('ESTIMATE_AMOUNT') - AmountSum) / 10);
      form
        .getForm()
        .findField('TOTAL_AMT')
        .setValue(
          store.sum('ESTIMATE_AMOUNT') -
            AmountSum +
            (store.sum('ESTIMATE_AMOUNT') - AmountSum) / 10,
        );

      // 부가세포함
      // values.ESTIMATE_AMT =
      //   ((store.sum('ESTIMATE_AMOUNT') - AmountSum) / 11) * 10;
      // values.VAT_AMT =
      //   store.sum('ESTIMATE_AMOUNT') -
      //   AmountSum -
      //   ((store.sum('ESTIMATE_AMOUNT') - AmountSum) / 11) * 10;
      // values.TOTAL_AMT = store.sum('ESTIMATE_AMOUNT') - AmountSum;
    } else {
      // 부가세 미포함
      form
        .getForm()
        .findField('ESTIMATE_AMT')
        .setValue(store.sum('ESTIMATE_AMOUNT') - AmountSum);
      form.getForm().findField('VAT_AMT').setValue(0);
      form
        .getForm()
        .findField('TOTAL_AMT')
        .setValue(store.sum('ESTIMATE_AMOUNT') - AmountSum);

      // values.ESTIMATE_AMT = store.sum('ESTIMATE_AMOUNT') - AmountSum;
      // values.VAT_AMT = 0;
      // values.TOTAL_AMT = store.sum('ESTIMATE_AMOUNT') - AmountSum;
    }

    values.IUD = 'UD';
    values.OPMAN_CODE = gUserId;
    values.FACTORY_CODE = gFactoryCode;
    values.OPMAN_CODE2 = gUserId;
    values.gPlantCode = gPlantCode;
    if (values.VAT_INC_FLAG) {
      values.VAT_INC_FLAG = '1';
    } else {
      values.VAT_INC_FLAG = '0';
    }

    if (values.FOR_FLAG) {
      values.FOR_FLAG = '1';
    } else {
      values.FOR_FLAG = '0';
    }
    if (values.ENG_VERSION) {
      values.ENG_VERSION = '1';
    } else {
      values.ENG_VERSION = '0';
    }

    if (me.getView().down('#cfVatIncFlag').getValue()) {
      // 부가세포함
      values.ESTIMATE_AMT =
        ((store.sum('ESTIMATE_AMOUNT') - AmountSum) / 11) * 10;
      values.VAT_AMT =
        store.sum('ESTIMATE_AMOUNT') -
        AmountSum -
        ((store.sum('ESTIMATE_AMOUNT') - AmountSum) / 11) * 10;
      values.TOTAL_AMT = store.sum('ESTIMATE_AMOUNT') - AmountSum;
    } else {
      // 부가세 미포함
      values.ESTIMATE_AMT = store.sum('ESTIMATE_AMOUNT') - AmountSum;
      values.VAT_AMT = 0;
      values.TOTAL_AMT = store.sum('ESTIMATE_AMOUNT') - AmountSum;
    }

    return values;
  },

  // grid => 구분 (renderer)
  onRenderer_ORDER_GBN: function (value, meta, record) {
    var me = this;
    s;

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

  // 단위 컬럼 renderer
  onRenderer_ItemUnit: function (value, meta, rec) {
    var me = this;

    var store = me.getViewModel().getStore('cboStoreItemUnit');
    if (value) {
      var findRecord = store.findRecord('CODE_ID', value);
      if (findRecord) {
        return findRecord.get('CODE_NAME');
      }
    }
  },

  // 견적현황 => 견적서작성
  onView2: function (ESTIMATE_NO, ESTIMATE_DATE, EST_APP_DATE) {
    var me = this;

    var grid = me.getView().down('#gridEstimateInfor');
    var form = me.getView().down('#formMain');
    const store = me.getViewModel().getStore('storeEstimateInfor');

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        ESTIMATE_DATE_FROM: Ext.util.Format.date(ESTIMATE_DATE, 'Ymd'), // 작성일
        ESTIMATE_DATE_TO: Ext.util.Format.date(ESTIMATE_DATE, 'Ymd'),
        EST_APP_DATE_FROM: Ext.util.Format.date(EST_APP_DATE, 'Ymd'), // 제출일
        EST_APP_DATE_TO: Ext.util.Format.date(EST_APP_DATE, 'Ymd'),
        CUSTOMER_NAME: me.getView().down('#serchCustName').getValue(), // 거래처통합검색
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          const findRecord = store.findRecord(
            'ESTIMATE_NO',
            ESTIMATE_NO,
            0,
            false,
            false,
            true,
          );

          me.rSelectRecord = findRecord ? findRecord : store.getAt(0);

          grid.setSelection(me.rSelectRecord);
          grid.getView().focusRow(me.rSelectRecord, true);

          // form 셋팅
          form.getForm().loadRecord(me.rSelectRecord);
          form.getForm().findField('ESTIMATE_NO').setReadOnly(true);

          me.onViewMaterial(); // 수주품목 grid 조회
        }
      },
    });
  },
});
