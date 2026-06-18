/***************************************************************************
 * 프로그램명 : 구매자재>기준정보>구매단가 변동현황
 * 파  일  명 : WCO327_ST.js
 * 작  성  자 : 김정홍
 * 작  성  일 : 2025.01.23
 * 수정이력 
 *    1. 
 *       - 수정자   : 
 *       - 수정내역 :  
 
 * 설      명 : 구매단가 변동현황 조회 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.CO.WCO320.WCO327_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WCO327_CT',

  init: function () {
    //view 시작 컨트롤
    this.control({
      WCO327: {},
      'WCO327 textfield': {
        keypress: 'onKeyPress',
      },
      'WCO327 button': {
        click: this.onBtnClick,
      },
    });

    this.onInit();
  },
  onInit: function () {
    var me = this;
    me.onSetCombo01();
  },
  onSetCombo01: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_01');
    store.load({
      params: {
        TAC_CODE: 'A0403',
        DR_CR_FLAG: '0',
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '변동일', menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    if (gubun == '00') {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);
    } else {
      if (gubun == '01') {
        fromDate.setDate(fromDate.getDate() - 1);
      } else if (gubun == '02') {
        fromDate.setDate(fromDate.getDate() - 7);
      } else if (gubun == '03') {
        fromDate.setMonth(fromDate.getMonth() - 1);
      } else if (gubun == '04') {
        fromDate.setFullYear(fromDate.getFullYear() - 1);
      } else if (gubun == '05') {
        fromDate = me
          .getView()
          .down('#' + btn.dfLink + '_FromDate')
          .getValue();
        toDate = me
          .getView()
          .down('#' + btn.dfLink + '_ToDate')
          .getValue();
        menu.ownerCt.hide();
      }

      me.getView()
        .down('#' + btn.dfLink + '_FromDate')
        .setValue(fromDate);
      me.getView()
        .down('#' + btn.dfLink + '_ToDate')
        .setValue(toDate);

      fromDate = me
        .getView()
        .down('#' + btn.dfLink + '_FromDate')
        .getValue();
      toDate = me
        .getView()
        .down('#' + btn.dfLink + '_ToDate')
        .getValue();

      settingText =
        defaultText +
        ' ' +
        Ext.util.Format.date(fromDate, 'Y/m/d') +
        '~' +
        Ext.util.Format.date(toDate, 'Y/m/d');
    }

    btn.setText(settingText);

    me.onView();
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#tf_MaterialCode').getValue(),
      search2 = me.getView().down('#tf_MaterialName').getValue(),
      search3 = me.getView().down('#tf_MaterialSpec').getValue(),
      search4 = me.getView().down('#CUSTOMER_NAME').getValue(),
      search5 = me.getView().down('#MANUFACTORY').getValue(),
      search6 = me.getView().down('#PART_NO').getValue();
    if (search1 || search2 || search3 || search4 || search5 || search6) {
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

    me.getView().down('#tf_MaterialCode').setValue('');
    me.getView().down('#tf_MaterialName').setValue('');
    me.getView().down('#tf_MaterialSpec').setValue('');
    me.getView().down('#CUSTOMER_NAME').setValue('');
    me.getView().down('#MANUFACTORY').setValue('');
    me.getView().down('#PART_NO').setValue('');
  },
  onView_OptionField: function (btn) {
    var me = this;

    var opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#cboMatCataGbn').getValue(),
      opt3 = me.getView().down('#cboFluctuationsGbn').getValue();
    if (opt1 || opt2 || opt3) {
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
    me.getView().down('#cboMatCataGbn').setValue(null);
    me.getView().down('#cboFluctuationsGbn').setValue(null);
  },

  onKeyPress: function (textfield, event, options) {
    if (event.getKey() == event.ENTER) {
      //Key와 ENTER 가 같다
      this.onView(); //onView 함수 호출
    }
  },
  onView: function () {
    var me = this;
    var grid = me.getView().down('#grid_01');
    var store = me.getViewModel().getStore('store_01');

    store.load({
      params: {
        FROM_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_FromDate').getValue(),
          'Ymd'
        ),
        TO_DATE: Ext.util.Format.date(
          me.getView().down('#df_Search01_ToDate').getValue(),
          'Ymd'
        ),
        MATERIAL_CODE: me.getView().down('#tf_MaterialCode').getValue(), //tf_MaterialCode의 value 값을 파라미터로 보냄
        MATERIAL_NAME: me.getView().down('#tf_MaterialName').getValue(),
        MATERIAL_SPEC: me.getView().down('#tf_MaterialSpec').getValue(),
        CUSTOMER_NAME: me.getView().down('#CUSTOMER_NAME').getValue(),
        MANUFACTORY: me.getView().down('#MANUFACTORY').getValue(),
        PART_NO: me.getView().down('#PART_NO').getValue(),
        PLANT_CODE: me.getView().down('#cboPlant').getValue().toString(),
        MATCATAGBN: me.getView().down('#cboMatCataGbn').getValue(),
        FLUCTUATIONGBN: me.getView().down('#cboFluctuationsGbn').getValue(),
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

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 날짜 적용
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
    }
  },
});
