/***************************************************************************
 * 프로그램명 : 생산관리 > 생산실적관리 > 생산실적 금액집계
 * 파  일  명 : WPR512Controller
 * 작  성  자 : 김유진
 * 작  성  일 : 2024.02.26
 * 테  이  블 : 
 * 참조 테이블:
 * 
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 : 

 * 설      명 : 생산실적 금액집계 controller
 ***************************************************************************/
Ext.define('iPlusERP.view.PR.WPR500.WPR512Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WPR512',

  rSelect: 0,
  rSelectRecord: false,

  init: function () {
    this.control({
      WPR512: {
        boxready: 'onBoxReady',
      },
      // 'WPR512 menu': {
      // 	show: this.onMenu_Show,
      // 	click: this.onMenu_Click,
      // 	mouseover: this.onMenu_MouseOver
      // },
      // 'WPR512 textfield': {
      // 	specialkey: this.onKeyPress
      // },
      // 'WPR512 #tf_Search': {
      // 	change: this.onChange
      // },
      // 'WPR512 button': {
      // 	click: this.onBtn_Click
      // }
    });
  },

  onBoxReady: function () {
    var me = this;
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

  // 상세조건
  onOpenWindow: function (field) {
    var me = this;
    var win;

    if (field.itemId == 'tfCustomerName') {
      //거래처
      win = Ext.create('iPlusERP.view.common.window.AddCustomer');
      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.show();
    } else if (
      field.itemId == 'tfPrdctMaterialCode' ||
      field.itemId == 'tfFairMaterialCode'
    ) {
      //품목
      win = Ext.create('iPlusERP.view.common.window.AddMaterial');
      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = true; // 단일여부
      win.getController().pOverapFlag = false; // 중복여부
      //win.getController().pParam3 = field.getValue();
      win.show();
    }
  },

  //상세조건 거래처 관련
  onSetSingleCustomer: function (location, record) {
    var me = this;

    me.getView().down('#tfCustomerName').setValue(record.get('CUSTOMER_NAME'));
    me.getView().down('#tfCustomerCode').setValue(record.get('CUSTOMER_CODE'));
  },

  //상세조건 품목코드
  onSetSingleMaterial: function (field, record) {
    var me = this;

    if ((field.itemId = 'tfPrdctMaterialCode')) {
      // 제품
      me.getView()
        .down('#tfPrdctMaterialCode')
        .setValue(record.get('MATERIAL_CODE')); // 품목코드
      me.getView()
        .down('#tfPrdctMaterialName')
        .setValue(record.get('MATERIAL_NAME')); // 품목명
      me.getView()
        .down('#tfPrdctMaterialSpec')
        .setValue(record.get('MATERIAL_SPEC')); // 규격
    } else if ((field.itemId = 'tfPrdctMaterialCode')) {
      // 공정품
      me.getView()
        .down('#tfFairMaterialCode')
        .setValue(record.get('MATERIAL_CODE')); // 품목코드
      me.getView()
        .down('#tfFairMaterialName')
        .setValue(record.get('MATERIAL_NAME')); // 품목명
      me.getView()
        .down('#tfFairMaterialSpec')
        .setValue(record.get('MATERIAL_SPEC')); // 규격
    }
  },

  // 조회
  onView: function () {
    var me = this;

    const grid = me.getView().down('#gridOrderItem');
    const store = me.getViewModel().getStore('storeOrderItem');

    if (
      me.getView().down('#checkProdPlanDate').getValue() == false &&
      me.getView().down('#checkProdDate').getValue() == false
    ) {
      Ext.Msg.alert('알림', '생산일 또는 작업일을 선택하세요!!');
      return;
    }
    store.load({
      params: {
        // 날짜 값 확인하기
        FACTORY_CODE: '000001',
        PROD_PLAN_DATE_START:
          me.getView().down('#checkProdPlanDate').getValue() == true
            ? Ext.util.Format.date(
                me.getView().down('#df_Search01_ToDate').getValue(),
                'Ymd'
              )
            : '',
        PROD_PLAN_DATE_END:
          me.getView().down('#checkProdPlanDate').getValue() == true
            ? Ext.util.Format.date(
                me.getView().down('#df_Search01_FromDate').getValue(),
                'Ymd'
              )
            : '',
        PROD_DATE_START:
          me.getView().down('#checkProdDate').getValue() == true
            ? Ext.util.Format.date(
                me.getView().down('#df_Search03_ToDate').getValue(),
                'Ymd'
              )
            : '',
        PROD_DATE_END:
          me.getView().down('#checkProdDate').getValue() == true
            ? Ext.util.Format.date(
                me.getView().down('#df_Search02_FromDate').getValue(),
                'Ymd'
              )
            : '',
		CNTASSY:
          me.getView().down('#chk_CNTAssy').getValue() == true
            ? "1" :  '0',
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
		 
        CUSTOMER: me.getView().down('#tfCustomerName').getValue(),

        ITEM_CODE: me.getView().down('#tfPrdctMaterialCode').getValue(),
        ITEM_NAME: me.getView().down('#tfPrdctMaterialName').getValue(),
        ITEM_SPEC: me.getView().down('#tfPrdctMaterialSpec').getValue(),

        ORDER_NO: me.getView().down('#tfOrderNo').getValue(),

        PROD_CODE: me.getView().down('#tfFairMaterialCode').getValue(),
        PROD_NAME: me.getView().down('#tfFairMaterialName').getValue(),
        PROD_SPEC: me.getView().down('#tfFairMaterialSpec').getValue(),
        WORK_GBN: me.getView().down('#cboWorkGbn').getValue(),
        OPMAN_CODE: '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          grid.getView().refresh();
        }
      },
    });
  },

  // 사업부별 표준/실행원가에서 점프한경우
  onView2: function (ptPlantCode, ptnYear) {
    var me = this;

    const grid = me.getView().down('#gridOrderItem');
    const store = me.getViewModel().getStore('storeOrderItem');

    var year  = ptnYear.substring(0, 4);
    var month = ptnYear.substring(4, 6);

    //  Date 객체 (화면용)
    var firstDateObj = new Date(year, month - 1, 1);
    var lastDateObj  = new Date(year, month, 0);

    // 서버 전송용 문자열 (yyyymmdd)
    var firstDateStr = Ext.Date.format(firstDateObj, 'Ymd');
    var lastDateStr  = Ext.Date.format(lastDateObj,  'Ymd');

    store.load({
      params: {
        // 날짜 값 확인하기
        FACTORY_CODE: '000001',
        PROD_PLAN_DATE_START: '',
        PROD_PLAN_DATE_END: '',
        PROD_DATE_START: firstDateStr,
        PROD_DATE_END: lastDateStr,
        CNTASSY: '0',
        PLANT_CODE: ptPlantCode, 

        CUSTOMER: '',

        ITEM_CODE: '',
        ITEM_NAME: '',
        ITEM_SPEC: '',

        ORDER_NO: '',

        PROD_CODE: '',
        PROD_NAME: '',
        PROD_SPEC: '',
        WORK_GBN: '0',
        OPMAN_CODE: '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length === 0) {
            return;
          }

          grid.getView().refresh();
        }
      },
    });



    me.getView().down('#cboPlant').setValue(ptPlantCode);
    me.getView().down('#df_Search03_ToDate').setValue(firstDateObj);
    me.getView().down('#df_Search02_FromDate').setValue(lastDateObj);
    me.getView().down('#cboWorkGbn').setValue('0');

    var fs = me.getView().down('#fs_DetailSearch');
    if (fs) {
      fs.setHidden(true);
    }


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
      case 'btn_Move_WSA312': {
        me.onBtn_Move_WSA312(btn); // Order 등록으로 이동
        break;
      }
    }
  },

  // oRDER 등록으로 이동
  onBtn_Move_WSA312: function (btn) {
    var me = this;

    if (!me.rSelectRecord) {
      Ext.Msg.alert('알림', '수주내역을 선택하세요.');
      return;
    }

    var tabPanel = Ext.getCmp('ContentPanel');
    onCreateTap('WSA312_VW', ' Order 등록');
    tabPanel
      .getActiveTab()
      .getController()
      .onView2(me.rSelectRecord.get('ORDER_NO'));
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

    var settingDate = getServerDateSync(),
      toDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      toDate.setMonth(toDate.getMonth() - 1);

      if (
        btn.itemId == 'btn_SearchDate02' ||
        btn.itemId == 'btn_SearchDate03'
      ) {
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
        toDate.setDate(toDate.getDate() - 1);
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

    if (
      search1 ||
      search2 ||
      search3 ||
      search4 ||
      search5 ||
      search6 ||
      search7 ||
      search8
    ) {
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
