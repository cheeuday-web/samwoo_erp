Ext.define('iPlusERP.controller.EIS.WEIS410.WEIS414Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WEIS414',

  init: function () {
    this.control({
      WEIS414: {
        show: this.initForm,
      },

      'WEIS414 fieldset textfield': {
        keypress: this.onKeyDown,
        change: this.onChange,
      },
    });

    this.onInit();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : initForm()
   * 내용설명 : 단축키
   *-------------------------------------------------------------------------*/
  initForm: function () {
    var me = this;
    onSetKeyMap(me);
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onInit(obj)
   * 내용설명 : 초기값 설정
   *-------------------------------------------------------------------------*/
  onInit: function () {
    var me = this;

    me.onSetCombo_Factory();
    me.onSetCombo01(); // 계정
    me.getView().down('#cboFactory').setValue(gFactoryCode);
    me.onSetdtInputDate();
    me.onView();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onNew(obj)
   * 내용설명 : 신규
   *-------------------------------------------------------------------------*/
  onNew: function () {
    var me = this;
  },
  onKeyDown: function (field, event, eOpts) {
    var me = this;

    if (event.getKey() == event.ENTER) {
      switch (field.itemId) {
        case 'tfCustName':
          var win;
          if (!win) {
            win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
            win.getController().pCtrl = me;
            win.getController().pLocation = field; // field(=textfield전체)를 위치를 win창에 보내기
            win.getController().pParam1 = field.getValue();
            win.getController().pParam2 = '';
            win.getController().pParam3 = '';
            win.getController().onView();
          }
          win.show();
          //					me.onView();
          break;
        case 'tf_MATERIAL_NAME':
          var win;
          if (!win) {
            win = Ext.create('iPlusERP.view.SA.WSA300.WSA311_WIN01');
            win.getController().pCtrl = me;
            win.getController().pLocation = field;
            win.getController().pParam1 = 'A';
            win.getController().pParam2 = '';
            win.getController().pParam3 = field.getValue()
              ? field.getValue()
              : '';
            win.getController().pParam5 = me
              .getView()
              .down('#tfCustCode')
              .getValue(); //품목검색시 윈도우 화면 거래처코드 셋팅
            win.getController().pParam6 = me
              .getView()
              .down('#tfCustName')
              .getValue(); //품목검색시 윈도우 화면 거래처이름 셋팅
            win.getController().pParam7 = '1';
            win.getController().pParam8 = '';
            win.getController().pParam9 = '';
            //						win.getController().pParam9 = (dept_code) ? dept_code : '';
            win.getController().pSingleFlag = '1';
            win.getController().getView().down('#tf_AllSearch').setValue(true);
            win.down('#panel_BtnAll').setHidden(true);
            win.down('#grid_SelectMaterial').setHidden(true);
          }
          win.show();
          win.down('#tf_Search').setValue(field.getValue());
          win.getController().onView();
          break;
        //				case 'tf_Search':
        //					me.onView();
        //					break;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetCombo_Factory(obj)
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onSetCombo_Factory: function () {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_Factory');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        //				CODE_ID1: '301' // 사업장 코드
        CODE_ID1: '131',
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  onSetCombo01: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_01');
    store.load({
      params: {
        TAC_CODE: 'A0402',
        DR_CR_FLAG: '0',
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },
  onSetdtInputDate: function () {
    var me = this;

    var settingFromDate = getServerDateSync();
    var settingToDate = getServerDateSync();
    settingFromDate.setDate(1);
    var settingToDate = getServerDateSync();
    me.getView().down('#dtFromdate').setValue(settingFromDate);
    me.getView().down('#dtTodate').setValue(settingToDate);
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onChange()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onChange: function (field, value) {
    var me = this;
    switch (field.itemId) {
      case 'tf_MATERIAL_NAME': {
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
      case 'tfCustName': {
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
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onClearTrigger()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onClearTrigger: function (field) {
    var me = this;
    var grid = field.up('grid');

    switch (field.itemId) {
      case 'tfCustName': {
        field.setValue('');
        me.getView().down('#tfCustName').setValue('');
        me.getView().down('#tfCustCode').setValue('');
        field.getTrigger('clear').hide();

        break;
      }
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onOpenWindow()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onOpenWindow: function (c) {
    var me = this;

    if (c.itemId == 'tfCustName') {
      //거래처 조회조건
      var win;
      console.log(c.getValue());
      if (!win) {
        //				win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
        //				win.getController().pCtrl = me;
        //				win.getController().pLocation = c;	// field(=textfield전체)를 위치를 win창에 보내기
        //				win.getController().pParam1 = '';
        //				win.getController().pParam2 = '';
        //				win.getController().onView();
        win = Ext.create('iPlusERP.view.common.window.AddCustomer');
        win.getController().pCtrl = me;
        win.getController().pLocation = c; // field(=textfield전체)를 위치를 win창에 보내기
        win.getController().getView().down('#tf_Search').setValue(c.getValue());
        win.getController().onView();
      }
      win.show();
    } else if (c.itemId == 'tf_MATERIAL_NAME') {
      var win;
      if (!win) {
        win = Ext.create('iPlusERP.view.SA.WSA300.WSA311_WIN01');
        win.getController().pCtrl = me;
        win.getController().pLocation = c;
        win.getController().pParam1 = 'A';
        win.getController().pParam2 = '';
        win.getController().pParam3 = c.getValue() ? c.getValue() : '';
        win.getController().pParam5 = me
          .getView()
          .down('#tfCustCode')
          .getValue(); //품목검색시 윈도우 화면 거래처코드 셋팅
        win.getController().pParam6 = me
          .getView()
          .down('#tfCustName')
          .getValue(); //품목검색시 윈도우 화면 거래처이름 셋팅
        win.getController().pParam7 = '1';
        win.getController().pParam8 = '';
        win.getController().pParam9 = '';
        //				win.getController().pParam9 = (dept_code) ? dept_code : '';
        win.getController().pSingleFlag = '1';
        win.getController().getView().down('#tf_AllSearch').setValue(true);
        win.down('#panel_BtnAll').setHidden(true);
        win.down('#grid_SelectMaterial').setHidden(true);
      }
      win.show();
      win.down('#tf_Search').setValue(c.getValue());
      win.getController().onView();
    }

    if (c.dataIndex == 'CUSTOMER_NAME') {
      //GRID 거래처
      var win;
      if (!win) {
        win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
        win.getController().pCtrl = me;
        win.getController().pLocation = c.up('grid'); // field(=textfield전체)를 위치를 win창에 보내기
        win.getController().pParam1 = '';
        win.getController().pParam2 = '';
        win.getController().pParam3 = '009'; //거래처대분류 (공무업체)
        win.getController().onView();
      }
      win.show();
    }
  },
  onSet_Material_Single: function (field, record) {
    const me = this;

    me.getView()
      .down('#tf_MATERIAL_NAME')
      .setValue(record.get('MATERIAL_NAME'));
    me.getView()
      .down('#tf_MATERIAL_CODE')
      .setValue(record.get('MATERIAL_CODE'));
    me.onView();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_CUSTOMER()
   * 내용설명 : 구매처 선택후 세팅
   *-------------------------------------------------------------------------*/
  onSet_CUSTOMER: function (location, record) {
    // 더블클릭시 거래처명 및 코드 셋팅(FrmCO203_Window_CT.js  onItemdblclick에서 호출하는 함수)
    var me = this;

    if (location.xtype == 'textfield') {
      me.getView()
        .down('#tfCustCode')
        .setValue(record.get('CUSTOMER_CODE').trim());
      me.getView()
        .down('#tfCustName')
        .setValue(record.get('CUSTOMER_NAME').trim());
      me.onView();
    } else {
      var sm = location.getSelectionModel().getSelection()[0];
      sm.set('CUSTOMER_CODE', record.get('CUSTOMER_CODE'));
      sm.set('CUSTOMER_NAME', record.get('CUSTOMER_NAME'));
      sm.set('TELEPHONE_NO', record.get('TELEPHONE_NO'));
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onExcel()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onExcel: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '단가변동현황',
        fileName: '단가변동현황.xlsx',
        includeSummary: true,
      });
    } else {
      showToast('알림', '조회된 내용이 없습니다.');
      return;
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView()
   * 내용설명 : 조회
   *-------------------------------------------------------------------------*/
  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = this.getViewModel().getStore('store_01');

    var FACTORY_CODE = me.getView().down('#cboFactory').getValue();
    var MATERIAL_NAME = me.getView().down('#tf_MATERIAL_NAME').getValue();
    var MATERIAL_FLAG = me.getView().down('#combo_01').getValue();
    var FROM_DATE = Ext.util.Format.date(
      me.getView().down('#dtFromdate').getValue(),
      'Ymd'
    );
    var TO_DATE = Ext.util.Format.date(
      me.getView().down('#dtTodate').getValue(),
      'Ymd'
    );
    var CUSTOMER_CODE = me.getView().down('#tfCustCode').getValue();
    var OPMAN_CODE = gUserId;

    store.load({
      params: {
        FACTORY_CODE: FACTORY_CODE,
        MATERIAL_NAME: MATERIAL_NAME,
        MATERIAL_FLAG: MATERIAL_FLAG,
        FROM_DATE: FROM_DATE,
        TO_DATE: TO_DATE,
        CUSTOMER_CODE: CUSTOMER_CODE,
        OPMAN_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          } else {
          }
        } else {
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

    var grid = field.up('grid');

    switch (field.itemId) {
      case 'tfCustName': {
        me.onRemove_FieldValue(field);
        break;
      }
      case 'tf_MATERIAL_NAME': {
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

    if (field.itemId == 'tfCustName') {
      me.getView().down('#tfCustCode').setValue('');
      me.getView().down('#tfCustName').setValue('');
    }
    if (field.itemId == 'tf_MATERIAL_NAME') {
      me.getView().down('#tf_MATERIAL_CODE').setValue('');
      me.getView().down('#tf_MATERIAL_NAME').setValue('');
    }
    field.setValue('');
  },
});
