Ext.define('iPlusERP.view.QC.WQC400.WQC402Controller', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WQC402',

  rRecord: false,

  init: function () {
    this.control({
      WQC402: {},
      'WQC402 button': {
        click: this.onBtn_Click,
      },
      'WQC402 textfield': {
        keyup: this.onKeyUp,
      },
      menu: {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
      },
      'menu datefield': {
        focusenter: this.onFocusEnter,
      },
      'menu textfield': {
        focusenter: this.onFocusEnter,
      },
    });
  },

  onView: function () {
    var me = this;

    var tabpanel = me.getView().down('tabpanel');
    var tabIndex = tabpanel.items.indexOf(tabpanel.getActiveTab());

    me.onViewChart_01();
    me.onViewGrid_01();
    me.onViewChart_02();
    me.onViewGrid_02();

    // if (tabIndex == 0) {
    //     me.onViewChart_01();
    //     me.onViewGrid_01();
    // } else if (tabIndex == 1) {
    //     me.onViewChart_02();
    //     me.onViewGrid_02();
    // }
  },

  onViewChart_01: function () {
    var me = this;

    const chart = me.getView().down('#chartCorrectiveGbn');
    const store = me.getViewModel().getStore('chartStoreCorrectiveGbn');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        TARGET_YEAR: Ext.util.Format.date(
          me.getView().down('#df_year').getValue(),
          'Y'
        ),
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          chart.legend.sprites.forEach((element) => {
            const record = element._record;
            record.set('disabled', true);
          });

          if (records.length == 0) {
            return;
          }

          chart.legend.sprites[0]._record.set('disabled', false);

          var maxValue = 0;
          store.each(function (record) {
            if (parseFloat(record.get('TOTAL')) > maxValue) {
              maxValue = parseFloat(record.get('TOTAL'));
            }

            for (var i = 1; i < 8; i++) {
              if (record.get('GBN' + i) > 0) {
                chart.legend.sprites[i]._record.set('disabled', false);
              }
            }
          });

          var axes = chart.getAxes();
          var ValuesAxis = axes[0];

          ValuesAxis.setMaximum(maxValue * 1.2);

          chart.redraw();
        }
      },
    });
  },

  onViewGrid_01: function () {
    var me = this;

    const grid = me.getView().down('#gridCorrectiveGbn');
    const store = me.getViewModel().getStore('gridStoreCorrectiveGbn');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        TARGET_YEAR: Ext.util.Format.date(
          me.getView().down('#df_year').getValue(),
          'Y'
        ),
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          let mItems = [];

          mItems.push(
            {
              text: replaceLocale('공정명'),
              width: 200,
              dataIndex: 'GBN_NAME',
              renderer: function (value, meta, record) {
                meta.tdCls = 'WQC402_RowClass' + Number(record.get('GBN_CODE'));
                return value;
              },
              summaryRenderer: function (value, summaryData, dataIndex, meta) {
                return '합계';
              },
            },
            {
              text: replaceLocale('합계'),
              flex: 1,
              columns: [
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('輕'),
                  summaryType: 'sum',
                  flex: 1,
                  dataIndex: 'TOTAL_R_QTY',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('重'),
                  summaryType: 'sum',
                  flex: 1,
                  dataIndex: 'TOTAL_W_QTY',
                },
              ],
            }
          );

          for (var i = 1; i < 13; i++) {
            mItems.push({
              text: i + replaceLocale('월'),
              flex: 1,
              columns: [
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('輕'),
                  summaryType: 'sum',
                  flex: 1,
                  dataIndex: 'MM' + pad(i, 2) + '_R_QTY',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('重'),
                  summaryType: 'sum',
                  flex: 1,
                  dataIndex: 'MM' + pad(i, 2) + '_W_QTY',
                },
              ],
            });
          }

          grid.reconfigure(store, mItems);
        }
      },
    });
  },

  onViewChart_02: function () {
    var me = this;

    const chart = me.getView().down('#chartCorrectiveCust');
    const store = me.getViewModel().getStore('chartStoreCorrectiveCust');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        TARGET_YEAR: Ext.util.Format.date(
          me.getView().down('#df_year').getValue(),
          'Y'
        ),
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          var maxValue = 0;
          store.each(function (record) {
            if (parseFloat(record.get('CNT')) > maxValue) {
              maxValue = parseFloat(record.get('CNT'));
            }
          });

          var axes = chart.getAxes();
          var ValuesAxis = axes[0];

          ValuesAxis.setMaximum(maxValue * 1.2);
          chart.redraw();
        }
      },
    });
  },

  onViewGrid_02: function () {
    var me = this;

    const grid = me.getView().down('#gridCorrectiveCust');
    const store = me.getViewModel().getStore('gridStoreCorrectiveCust');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        TARGET_YEAR: Ext.util.Format.date(
          me.getView().down('#df_year').getValue(),
          'Y'
        ),
        PLANT_CODE: me.getView().down('#cboPlant').getValue()
          ? me.getView().down('#cboPlant').getValue().toString()
          : '',
        USR_ID: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          let mItems = [];

          mItems.push(
            {
              text: replaceLocale('거래처명'),
              width: 200,
              dataIndex: 'CUSTOMER_NAME',
              summaryRenderer: function () {
                return '합계';
              },
            },
            {
              text: replaceLocale('합계'),
              flex: 1,
              columns: [
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('輕'),
                  summaryType: 'sum',
                  flex: 1,
                  dataIndex: 'TOTAL_R_QTY',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('重'),
                  summaryType: 'sum',
                  flex: 1,
                  dataIndex: 'TOTAL_W_QTY',
                },
              ],
            }
          );

          for (var i = 1; i < 13; i++) {
            mItems.push({
              text: i + replaceLocale('월'),
              flex: 1,
              columns: [
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('輕'),
                  summaryType: 'sum',
                  flex: 1,
                  dataIndex: 'MM' + pad(i, 2) + '_R_QTY',
                },
                {
                  xtype: 'numbercolumn',
                  text: replaceLocale('重'),
                  summaryType: 'sum',
                  flex: 1,
                  dataIndex: 'MM' + pad(i, 2) + '_W_QTY',
                },
              ],
            });
          }

          grid.reconfigure(store, mItems);
        }
      },
    });
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn); // 도착일 적용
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

  onArrowLeft: function (btn) {
    var me = this;

    me.onSet_FinishDT_DATE('l');
  },

  onArrowRight: function (btn) {
    var me = this;

    me.onSet_FinishDT_DATE('r');
  },

  onSet_FinishDT_DATE: function (inr) {
    var me = this;

    var YEAR = me.getView().down('#df_year').getValue();
    if (inr == 'l') {
      YEAR.setFullYear(YEAR.getFullYear() - 1);
    } else if (inr == 'r') {
      YEAR.setFullYear(YEAR.getFullYear() + 1);
    }
    me.getView().down('#df_year').setValue(YEAR);
    me.onView();
  },

  onKeyUp: function (field, event, options) {
    var me = this;

    switch (field.itemId) {
      case 'txtSearch1':
      case 'txtSearch2':
      case 'txtSearch3':
      case 'txtSearch4': {
        if (event.getKey() == event.ENTER) {
          var btn = me.getView().down('#btn_Search');
          this.onView_SearchField(btn);
        }
      }
    }
  },

  onBtn_Menu_Click: function (menu) {
    var me = this;

    var btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '작성일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '발생일', menu);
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

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue() && field.getValue().length > 0) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('검색어 설정됨') : replaceLocale('검색어')
      );

    menu.hide();
    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('검색어'));
  },

  onView_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    let isThere = false;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        if (field.getValue() && field.getValue().length > 0) {
          isThere = true;
        }
      }
    });

    btn
      .up('button')
      .setText(
        isThere ? replaceLocale('선택사항 설정됨') : replaceLocale('선택사항')
      );

    menu.hide();
    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    const menu = btn.up('toolbar').ownerCt;
    Ext.each(menu.items.items, function (field) {
      if (
        field.xtype == 'textfield' ||
        field.xtype == 'combo' ||
        field.xtype == 'tagfield'
      ) {
        field.setValue(field.originalValue);
      }
    });

    btn.up('button').setText(replaceLocale('선택사항'));
  },

  onMenu_Show: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    me.rClickField = false;
  },

  onMenu_Click: function (menu, item) {
    var me = this;

    var btn = menu.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    if (item && (item.xtype == 'textfield' || item.xtype == 'datefield')) {
      me.rClickField = item;
      me.rClickField.focus(true);
    }
  },

  onFocusEnter: function (field) {
    var me = this;

    var btn = field.up('button');
    if (btn && !btn.ytype) {
      return;
    }

    if (me.rClickField) {
      me.rClickField.focus();
      return;
    }
  },
});
