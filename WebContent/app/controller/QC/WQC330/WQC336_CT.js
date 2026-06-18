Ext.define('iPlusERP.controller.QC.WQC330.WQC336_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WQC336_CT',
  rSelect: 0,
  isThere: true,

  init: function () {
    this.control({
      //현황
      WQC336_VW: {},
      'WQC336_VW button': {
        click: this.onBtnClick,
      },
      'WQC336_VW #grid_01': {
        select: this.onSelect,
      },
      'WQC336_VW #tf_Search': {
        keyup: this.onKeyUp,
      },

      //Window (등록화면에서 사용됨)
      WQC335_WIN02: {
        show: this.onShow,
      },
      'WQC335_WIN02 button': {
        click: this.onBtnClick,
      },
      'WQC335_WIN02 #grid_01': {
        select: this.onSelect,
        cellkeydown: this.onCellKeyDown,
        itemdblclick: this.onitemdblclick,
      },
      'WQC335_WIN02 #tf_Search': {
        keyup: this.onKeyUp,
      },
    });
  },

  onShow: function () {
    var me = this;

    me.getView().down('#tf_Search').focus();
    me.onView();
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rRecord = record;
  },

  onKeyUp: function (field, event, eOpts) {
    var me = this;
    if (event.getKey() == event.ENTER) {
      switch (field.itemId) {
        case 'searchItem':
        case 'searchPurchaseReqNo':
          me.onView();
          break;
      }
    }
  },

  onExcel: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();
    var val = getServerDateSync();
    var sDuymd = Ext.util.Format.date(val, 'Ymd');

    if (store.getCount() > 0) {
      grid.saveDocumentAs({
        type: 'xlsx',
        title: '부적합접수/처리등록 현황_' + sDuymd,
        fileName: sDuymd + '_부적합접수/처리등록 현황.xlsx',
        includeSummary: true,
      });
    } else {
      showToast('알림', '조회된 내용이 없습니다.');
      return;
    }
  },

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply':
      case 'btn_Apply2':
      case 'btn_Apply3':
      case 'btn_Apply4': {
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

      case 'btn_Move_WQC335': {
        me.onBtn_Move_WQC335(btn);
        break;
      }
      case 'btn_Excel': {
        Ext.Ajax.request({
          url: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC336_EXCEL_TEST',
          method: 'POST',
          async: false,
          params: {
            data: Ext.util.JSON.encode({
              fileName: '통합 문서1',
              fileType: 'xlsx',
            }),
          },
          success: function (response) {},
          failure: function () {
            Ext.Msg.alert(
              '알림',
              '열람이력을 저장하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
            );
            return;
          },
        });
      }
    }
  },

  onReset_SearchField: function (btn) {
    var me = this;

    btn.up('button').setText('검색어');

    me.getView().down('#searchIncongruityReqNo').setValue('');
    me.getView().down('#searchItem').setValue('');
  },

  onView_SearchField: function (btn) {
    var me = this;

    var search1 = me.getView().down('#searchIncongruityReqNo').getValue(),
      search2 = me.getView().down('#searchItem').getValue();
    if (search1 || search2) {
      btn.up('button').setText('검색어 설정됨');
    } else {
      btn.up('button').setText('검색어');
    }

    var menu = btn.up('toolbar').ownerCt;
    menu.hide();

    me.onView();
  },
  onBtn_Move_WQC335: function (btn) {
    var me = this;

    if (!me.rRecord) {
      Ext.Msg.alert('알림', '부적합접수 내역을 선택하세요.');
      return;
    }

    var tabPanel = Ext.getCmp('GroupWare');

    var tree = Ext.ComponentQuery.query('Tree')[0];
    var store = tree.getStore();

    var childNode = store.findRecord('viewType', 'WQC335_VW');
    if (!childNode) {
      var xtype = onCreateTap('WQC335_VW', '부적합접수/처리등록');
      tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      tabPanel
        .getActiveTab()
        .getController()
        .onView_InconGruityReqNo(
          me.rRecord.get('INCONGRUITY_REQ_NO'),
          '1234',
          'IU'
        );
      return;
    }

    var parentNode = store.findRecord('id', childNode.get('MOCODE'));
    parentNode.expand(false, function (aoChildren) {
      tree.getSelectionModel().select(childNode);
      iPlusERP
        .getApplication()
        .getController('Root')
        .onCallTreeDoublClick(childNode);
      tabPanel.getActiveTab().getController().rRecord = me.rRecord;
      tabPanel
        .getActiveTab()
        .getController()
        .onView_InconGruityReqNo(
          me.rRecord.get('INCONGRUITY_REQ_NO'),
          '1234',
          'IU'
        );
    });
  },
  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      //발생일
      me.onSet_BtnText(btn, '발생일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      // 납기일 검색
      me.onSet_BtnText(btn, '납기일', menu);
    }
  },

  onSet_BtnText: function (btn, defaultText, menu) {
    var me = this;

    var settingDate = getServerDateSync(),
      fromDate = getServerDateSync(),
      toDate = getServerDateSync(),
      gubun = menu.gubun;

    console.log(gubun);
    if (gubun == '00') {
      settingText = defaultText;
      fromDate.setMonth(fromDate.getMonth() - 1);

      if (
        btn.itemId == 'btn_SearchDate02' ||
        btn.itemId == 'btn_SearchDate03'
      ) {
        fromDate = null;
        toDate = null;
      }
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

  /*-------------------------------------------------------------------------
   * 이벤트명 : onView()
   * 내용설명 : 조회
   *-------------------------------------------------------------------------*/
  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = this.getViewModel().getStore('store_01');

    var REQ_TIME_FROM = Ext.util.Format.date(
      me.getView().down('#df_Search01_FromDate').getValue(),
      'Ymd'
    );
    var REQ_TIME_TO = Ext.util.Format.date(
      me.getView().down('#df_Search01_ToDate').getValue(),
      'Ymd'
    );

    var SEARCH_INCONGRUITY_REQ_NO = me
      .getView()
      .down('#searchIncongruityReqNo')
      .getValue();
    var SEARCH_ITEM = me.getView().down('#searchItem').getValue();
    var SEARCH_TOTAL = me.getView().down('#tf_Search').getValue();

    store.load({
      params: {
        REQ_TIME_FROM: REQ_TIME_FROM,
        REQ_TIME_TO: REQ_TIME_TO,
        SEARCH_INCONGRUITY_REQ_NO: SEARCH_INCONGRUITY_REQ_NO,
        SEARCH_ITEM: SEARCH_ITEM,
        SEARCH_TOTAL: SEARCH_TOTAL,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          grid.getView().refresh();
          grid.getSelectionModel().select(0);
        } else {
          console.log('조회실패');
        }
      },
    });
  },

  onKeyUp: function (field, e, eOpts) {
    var me = this;

    if (e.getKey() == e.ENTER) {
      me.onView();
    }
  },

  onitemdblclick: function (view, record, item, index, e, eOpts) {
    var me = this;

    if (me.pSingleFlag == '1') {
      me.pCtrl.onSet_INCONGRUITY_REQ_NO(me.pLocation, record);
      me.getView().close();
      return;
    }
  },

  onCellKeyDown: function (
    grid,
    td,
    cellIndex,
    record,
    tr,
    rowIndex,
    e,
    eOpts
  ) {
    var me = this;

    if (e.getKey() == e.ENTER || e.getKey() == 32) {
      me.onitemdblclick(grid, record, td, rowIndex);
    }
  },

  onRenderer_Filter: function (value, meta, record, rowIdx, colIdx) {
    var me = this;

    var searchString = me.getView().down('#tf_Search').getValue();

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }
    return value;
  },

  strMarkRedPlus: function (search, subject) {
    return subject.replace(
      new RegExp('(' + search + ')', 'gi'),
      "<span style='color:red;'><b>$1</b></span>"
    );
  },
});
