/***************************************************************************
 * 프로그램명 : 인사급여>근태관리>연차현황
 * 파  일  명 : WHR329_CT
 * 작  성  자 : 안재홍
 * 작  성  일 : 2020.03.13
 * 수정이력 
 *    1. 2020.03.13
 *       - 수정자   : 안재홍
 *       - 수정내역 : 

 * 설      명 : 연차현황 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.HR.WHR300.WHR329_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WHR329_CT',

  vSelect: null,

  /*-------------------------------------------------------------------------
   * 이벤트명 : init()
   * 내용설명 : 최초 화면 로드 처리(이벤트 선언 / 화면로드시 기본셋팅)
   *-------------------------------------------------------------------------*/
  init: function () {
    this.control({
      WHR329_VW: {
        boxready: 'onBoxReady'
      },
      'WHR329_VW combo': {
        change: this.onComboChange,
      },
      'WHR329_VW textfield': {
        keypress: this.onKeyPress,
      },
      'WHR329_VW checkboxfield': {
        change: this.onComboChange,
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBoxReady()
   * 내용설명 : 
   *-------------------------------------------------------------------------*/
  onBoxReady: function () {
    var me = this;
    me.getView().down('#WHR329_VW_cboFactory').setValue(gFactoryCode);
  },

  onKeyPress: function (field, event, options) {
    var me = this;

    switch (field.itemId) {
      case 'WHR329_VW_tfTotalSearch': {
        if (event.getKey() == event.ENTER) {
          me.onView();
        }
        break;
      }
    }
  },

  onchange: function (field, nValue, oValue) {
    var me = this;

    switch (field.itemId) {
      case 'WHR329_VW_tfTotalSearch': {
        var grid = me.getView().down('#WHR329_VW_grid_01');
        var store = grid.getStore();
        var fValue = field.getValue();

        if (fValue == '') {
          field.getTrigger('clear').hide();
          me.filterStore(field, fValue, store);
          lastFilterValue = fValue;
        } else if (fValue && fValue !== lastFilterValue) {
          field.getTrigger('clear')[fValue.length > 0 ? 'show' : 'hide']();
          me.filterStore(field, fValue, store);
          lastFilterValue = fValue;
        }
        break;
      }
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onComboChange()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onComboChange: function (dv, newValue, oldValue, eOpts) {
    var me = this;

    switch (dv.itemId) {
      case 'WHR329_VW_cboFactory': {
        me.onView();
        break;
      }

      case 'WHR329_VW_EXP_FLAG': {
        me.onView();
        break;
      }
      case 'WHR329_VW_cboJiGroup': {
        dv.getTrigger('clear')[dv.getValue() ? 'show' : 'hide']();
        break;
      }
      case 'WHR329_VW_cboPayType': {
        dv.getTrigger('clear')[dv.getValue() ? 'show' : 'hide']();
        break;
      }
      case 'WHR329_VW_cboWG': {
        dv.getTrigger('clear')[(dv.getValue()) ? 'show' : 'hide']();
        break;
      }
    }
  },

  onClearTrigger: function (dv) {
    var me = this;
    var grid = dv.up('grid');

    switch (dv.itemId) {
      case 'WHR329_VW_cboJiGroup': {
        dv.setValue('');
        break;
      }
      case 'WHR329_VW_cboPayType': {
        dv.setValue('');
        break;
      }
      case 'WHR329_VW_cboWG': {
        dv.setValue('');
        break;
      }
      case 'WHR329_VW_tfTotalSearch': {
        dv.setValue('');
        break;
      }
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onView(obj)
   * 내용설명 : 근무조별 근태설정 조회
   *-------------------------------------------------------------------------*/
  onView: function () {
    var me = this;

    var grid = me.getView().down('#WHR329_VW_grid_01');
    grid.store.sorters.clear();
    var store = this.getViewModel().getStore('store_01');

    store.load({
      params: {
        FACTORY_CODE: me.getView().down('#WHR329_VW_cboFactory').getValue(),
        JOIN_DATE: Ext.util.Format.date(
          me.getView().down('#WHR329_VW_ST_DATE').getValue(),
          'Ymd'
        ),
        JIGROUP_CODE: me.getView().down('#WHR329_VW_cboJiGroup').getValue(),
        PAY_TYPE_CODE: me.getView().down('#WHR329_VW_cboPayType').getValue(),
        SEARCH_ITEM_NAME: me
          .getView()
          .down('#WHR329_VW_tfTotalSearch')
          .getValue(),
        EXP_FLAG: me.getView().down('#WHR329_VW_EXP_FLAG').getValue()
          ? '1'
          : '0',
        RETIRE_FLAG: me.getView().down('#cboRetire').getValue(),
        WG_CODE: me.getView().down('#WHR329_VW_cboWG').getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onExcel: function () {
    var me = this;

    var grid = me.getView().down('#WHR329_VW_grid_01');
    var store = grid.getStore();

    var date = new Date();
    var year = date.getFullYear();
    var month = date.getMonth() + 1;
    var day = date.getDate();
    if (month < 10) {
      month = '0' + month;
    }
    if (day < 10) {
      day = '0' + day;
    }
    var today = year + '-' + month + '-' + day;

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '연차현황',
        fileName: '연차현황(' + today + ').xlsx',
        includeSummary: true,
      });
    } else {
      showToast('알림', '조회된 내용이 없습니다.');
      return;
    }
  },

  onRenderer_APPLY_DATE: function (value, meta, record) {
    var me = this;
    var grid = me.getView().down('#WHR329_VW_grid_01');

    var EXP_MONTH = record.get('EXP_MONTH');

    if (EXP_MONTH == '0') {
      value = "<span style='color:red;font-weight:bold;' >" + value + '</span>';
      return value;
    } else {
      return value;
    }
  },
});
