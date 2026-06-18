/***************************************************************************
 * 프로그램명 : 영업관리 > 출고관리 > 월/분기별 출고집계
 * 파  일  명 : WSA520
 * 작  성  자 : 최소연
 * 작  성  일 : 2025.06.03
 * 테  이  블 :
 * 참조 테이블:
 * 수정이력
 *    1.
 *       - 수정자   : 최소연
 *       - 수정내역 : 사업장, 수주구분 없으면 전체조회되도록 수정
 *
 * 설      명 : 월/분기별 출고집계 ViEW
 ***************************************************************************/
Ext.define('iPlusERP.view.SA.WSA520.WSA520_CT', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WSA520_CT',

  rSelectRecord: false,

  init: function () {
    this.control({
      'WSA520_VW button': {
        click: this.onClick_Btn,
      },
      'WSA520_VW textfield': {
        keydown: this.onKeyDown,
      },
      'WSA520_VW combo': {
        // render: this.onRender,
        change: this.onChange,
      },
    });

    this.onInit();
  },

  onClick_Btn: function (btn) {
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
    }
  },

  onChange: function (field, value) {
    var me = this;

    switch (field.itemId) {
      case 'cboPlant': {
        me.onView();
        break;
      }
    }
  },

  onKeyDown: function (field, event, options) {
    var me = this;

    if (event.getKey() != event.ENTER) {
      //Enter일 경우에만 동작
      return;
    }

    var tabpanel = me.getView().down('#tabpanel_Main');

    if (tabpanel.getActiveTab().getItemId() == 'tabpanel_02') {
      var grid = me.getView().down('#grid_02');
      var store = grid.getStore();

      store.clearFilter();
      if (!!field.getValue()) {
        var filters = [
          new Ext.util.Filter({
            filterFn: function (record) {
              return (
                record
                  .get('CUSTOMER_NAME')
                  .toLowerCase()
                  .indexOf(field.getValue().toLowerCase()) > -1
              );
            },
          }),
        ];
        store.filter(filters);
      }
    } else if (tabpanel.getActiveTab().getItemId() == 'tabpanel_03') {
      // me.onView();

      var grid = me.getView().down('#grid_03');
      var store = grid.getStore();

      store.clearFilter();
      if (!!field.getValue()) {
        var filters = [
          new Ext.util.Filter({
            filterFn: function (record) {
              return (
                record
                  .get('ITEM_CODE')
                  .toLowerCase()
                  .indexOf(field.getValue().toLowerCase()) > -1 ||
                record
                  .get('MATERIAL_NAME')
                  .toLowerCase()
                  .indexOf(field.getValue().toLowerCase()) > -1 ||
                record
                  .get('MATERIAL_SPEC')
                  .toLowerCase()
                  .indexOf(field.getValue().toLowerCase()) > -1
              );
            },
          }),
        ];
        store.filter(filters);
      }
    }
  },

  onInit: function () {
    var me = this;
    // me.onView();
  },

  strMarkRedPlus: function (search, subject) {
    return subject.replace(
      new RegExp('(' + search + ')', 'gi'),
      "<span style='color:red;'><b>$1</b></span>"
    );
  },

  // onRenderer_Search1: function (value, meta, record) {
  // 	var me = this;

  // 	var searchString = me.getView().down('#tf_Search1').getValue();

  // 	if (searchString.length > 0) {
  // 		return me.strMarkRedPlus(searchString, value);
  // 	}

  // 	return value;
  // },
  onRenderer_Search2: function (value, meta, record) {
    var me = this;

    var searchString = me.getView().down('#tf_Search2').getValue();

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }

    return value;
  },
  onRenderer_Search3: function (value, meta, record) {
    var me = this;

    var searchString = me.getView().down('#tf_Search3').getValue();

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }

    return value;
  },

  onView: function () {
    var me = this;

    var cboPlant = me.getView().down('#cboPlant').getValue();

    // if (cboPlant.length === 0) {
    // 	Ext.Msg.alert('알림', '사업장을 선택하세요.');
    // 	return;
    // }

    // var cboOrderGbn = me.getView().down('#cboOrderGbn').getValue();

    // if (cboOrderGbn.length === 0) {
    // 	Ext.Msg.alert('알림', '수주구분을 선택하세요.');
    // 	return;
    // }

    me.onView_tab01();
    me.onView_tab02();
    me.onView_tab03();
  },

  onView_tab01: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = me.getViewModel().getStore('gridStore_01');

    var cboPlant = me.getView().down('#cboPlant').getValue()
      ? me.getView().down('#cboPlant').getValue().toString()
      : '';
    var ORDER_GBN = me.getView().down('#cboOrderGbn').getValue()
      ? me.getView().down('#cboOrderGbn').getValue().toString()
      : '';
    var searchYear = Ext.util.Format.date(
      me.getView().down('#df_year').getValue(),
      'Y'
    );
    // var search_name = me.getView().down('#tf_Search1').getValue();

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode, //회사명
        PLANT_CODE: cboPlant, //사업장
        SEARCH_YEAR: searchYear, //조회년도
        ORDER_GBN: ORDER_GBN, //수주구분
        SEARCH_NAME: '', // 통합검색
        OPMAN_CODE: gUserId, //작업자 코드
      },
      callback: function (records, op, success) {
        if (success) {
          // console.log(records);
        }
      },
    });
  },

  onView_tab02: function () {
    var me = this;

    var grid = me.getView().down('#grid_02');
    var store = me.getViewModel().getStore('gridStore_02');

    var cboPlant = me.getView().down('#cboPlant').getValue()
      ? me.getView().down('#cboPlant').getValue().toString()
      : '';
    var ORDER_GBN = me.getView().down('#cboOrderGbn').getValue()
      ? me.getView().down('#cboOrderGbn').getValue().toString()
      : '';
    var searchYear = Ext.util.Format.date(
      me.getView().down('#df_year').getValue(),
      'Y'
    );
    var search_name = me.getView().down('#tf_Search2').getValue();

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode, //회사명
        PLANT_CODE: cboPlant,
        SEARCH_YEAR: searchYear, //조회년도
        ORDER_GBN: ORDER_GBN, //수주구분
        SEARCH_NAME: search_name, // 통합검색색
        OPMAN_CODE: gUserId, //작업자 코드
      },
      callback: function (records, op, success) {
        if (success) {
          // console.log(records);
        }
      },
    });
  },

  onView_tab03: function () {
    var me = this;

    var grid = me.getView().down('#grid_03');
    var store = me.getViewModel().getStore('gridStore_03');

    var cboPlant = me.getView().down('#cboPlant').getValue()
      ? me.getView().down('#cboPlant').getValue().toString()
      : '';
    var ORDER_GBN = me.getView().down('#cboOrderGbn').getValue()
      ? me.getView().down('#cboOrderGbn').getValue().toString()
      : '';
    var searchYear = Ext.util.Format.date(
      me.getView().down('#df_year').getValue(),
      'Y'
    );
    var search_name = me.getView().down('#tf_Search3').getValue();

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode, //회사명
        PLANT_CODE: cboPlant,
        SEARCH_YEAR: searchYear, //조회년도
        ORDER_GBN: ORDER_GBN, //수주구분
        SEARCH_NAME: search_name, // 통합검색색
        OPMAN_CODE: gUserId, //작업자 코드
      },
      callback: function (records, op, success) {
        if (success) {
          // console.log(records);
        }
      },
    });
  },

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
        var WORKDT_DATE = me.getView().down('#df_year').getValue();

        if (inr == 'l') {
          WORKDT_DATE.setYear(WORKDT_DATE.getFullYear() - 1);
        } else if (inr == 'r') {
          WORKDT_DATE.setYear(WORKDT_DATE.getFullYear() + 1);
        }
        me.getView().down('#df_year').setValue(WORKDT_DATE);
        me.onView();
        break;
      }
    }
  },
});
