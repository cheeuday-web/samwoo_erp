Ext.define('iPlusERP.controller.EIS.WEIS310.WEIS313Controller', {
  extend: 'Ext.app.ViewController',
  alias: 'controller.WEIS313',
  init: function () {
    this.control({
      WEIS313: {
        //					show: this.onView
      },
      'WEIS313 button': {
        click: this.onBtn_Click,
      },
      'WEIS313 combo': {
        select: this.onSelect_Combo,
      },
    });
    this.onSetCombo_FactoryCode(); // 사업장 콤보
  },

  onView: function () {
    var me = this;

    me.onView_ChartMonth();
    me.onView_GridMonth();
  },

  onView_ChartMonth: function () {
    var me = this;
    var chart = me.getView().down('#chart_All');
    var store = me.getViewModel().getStore('chartStore_Month');
    var gYear = Ext.util.Format.date(
      me.getView().down('#df_Search_Month').getValue(),
      'Y'
    );
    //		var SEARCH_GBN = me.getView().down('#search_Gbn').getValue();

    //		if(SEARCH_GBN){
    //			SEARCH_GBN = '1';
    //		}else {
    //			SEARCH_GBN = '0';
    //		}

    chart.series[0].setTitle([String(Number(gYear) - 1) + '년', gYear + '년']);

    store.load({
      params: {
        FACTORY_CODE: me.getView().down('#cbo_FactoryInfo').getValue()
          ? me.getView().down('#cbo_FactoryInfo').getValue()
          : '',
        G_YEAR: gYear,
        SESS_GBN: me.getView().down('#cbo_SessionGbn').getValue(),
        SESS1: me.getView().down('#cbo_Session1').getValue(),
        SESS2: me.getView().down('#cbo_Session2').getValue(),
        UNIT_GBN: me.getView().down('#cbo_UnitGbn').getValue(),
        SEARCH_GBN: '0',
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

  onView_GridMonth: function () {
    var me = this;
    //		console.log('onView_GridMonth()');
    var grid = me.getView().down('#grid_All');
    var store = me.getViewModel().getStore('gridStore_Month');
    var gYear = Ext.util.Format.date(
      me.getView().down('#df_Search_Month').getValue(),
      'Y'
    );
    //		var SEARCH_GBN = me.getView().down('#search_Gbn').getValue();

    //		if(SEARCH_GBN){
    //			SEARCH_GBN = '1';
    //		}else {
    //			SEARCH_GBN = '0';
    //		}

    var FACTORY_CODE = me.getView().down('#cbo_FactoryInfo').getValue();
    //		console.log('grid : ' + FACTORY_CODE);
    store.load({
      params: {
        FACTORY_CODE: me.getView().down('#cbo_FactoryInfo').getValue()
          ? me.getView().down('#cbo_FactoryInfo').getValue()
          : '',
        G_YEAR: gYear,
        SESS_GBN: me.getView().down('#cbo_SessionGbn').getValue(),
        SESS1: me.getView().down('#cbo_Session1').getValue(),
        SESS2: me.getView().down('#cbo_Session2').getValue(),
        UNIT_GBN: me.getView().down('#cbo_UnitGbn').getValue(),
        SEARCH_GBN: '0',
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

  onBtn_Click: function (btn) {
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
        var WORKDT_DATE = me.getView().down('#df_Search_Month').getValue();

        if (inr == 'l') {
          WORKDT_DATE.setFullYear(WORKDT_DATE.getFullYear() - 1);
        } else if (inr == 'r') {
          WORKDT_DATE.setFullYear(WORKDT_DATE.getFullYear() + 1);
        }
        me.getView().down('#df_Search_Month').setValue(WORKDT_DATE);
        me.onView();
        break;
      }
    }
  },

  onAxisLabelRender: function (axis, label, layoutContext) {
    var me = this;

    return Ext.util.Format.number(label, '0,000.0');
  },

  onBarTipRender_Month: function (tooltip, record, item) {
    var me = this;

    var fieldIndex = Ext.Array.indexOf(item.series.getYField(), item.field),
      title = item.series.getTitle()[fieldIndex];

    tooltip.setHtml(
      title +
        ' ' +
        record.get('IMONTH') +
        '<br>' +
        Ext.util.Format.number(record.get(item.field), '0,000.00')
    );
  },

  /*onBarTipRender_Equip: function(tooltip, record, item) {
		var me = this;
		
		var fieldIndex = Ext.Array.indexOf(item.series.getYField(), item.field),
		title = item.series.getTitle()[fieldIndex];
		
		tooltip.setHtml(title + ' ' +
				record.get('EQUIP_NM') + '<br>' +
				Ext.util.Format.number(record.get(item.field), '0,000.00'));
	},*/

  /*	onAxisBottomRenderer: function(axis, label, layoutContext) {
		var me = this;
		var store = me.getViewModel().getStore('chartStore_EquipQty');
		
		var rec = store.findRecord('PACKING_EQUIP_CD', label)
		
		if (!rec) {
			return '기타';
		}
		
		return rec.get('EQUIP_NM');
	},*/

  /*	onLineTipRender_QtyRatio: function(tooltip, record, item) {
		var me = this;
		
        var fieldIndex = Ext.Array.indexOf(item.series.getYField(), item.field),
        	title = item.series.getTitle()[0];

        tooltip.setHtml(record.get('G_YEAR') + ' ' +
        		title + '<br>' +
                Ext.util.Format.number(record.get(item.field), '0,000.00'));
	},	*/

  onSetCombo_FactoryCode: function () {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_FactoryInfo');
    store.load({
      params: {
        EMPLOYEE_NO: '',
      },
      callback: function (records, op, success) {
        if (success) {
          me.getView().down('#cbo_FactoryInfo').setValue(gFactoryCode);
        }
      },
    });
  },

  onSelect_Combo: function (field, record) {
    var me = this;
    var cbo_SessionGbn = me.getView().down('#cbo_SessionGbn'),
      cbo_Session1 = me.getView().down('#cbo_Session1'),
      cbo_Session2 = me.getView().down('#cbo_Session2');
    var store_temp = me.getViewModel().getStore('cboStore_Session_Temp'),
      store = me.getViewModel().getStore('cboStore_Session');

    switch (field.itemId) {
      case 'cbo_SessionGbn': {
        // 기간분류
        if (field.getValue() == 'GBN_Y') {
          cbo_Session1.setDisabled(true);
          cbo_Session2.setDisabled(true);
        } else {
          cbo_Session1.setDisabled(false);
          cbo_Session2.setDisabled(false);

          var gbnFlag = '';
          if (field.getValue() == 'GBN_H') {
            gbnFlag = 'H';
          } else if (field.getValue() == 'GBN_Q') {
            gbnFlag = 'Q';
          } else if (field.getValue() == 'GBN_M') {
            gbnFlag = 'M';
          }

          //직전과 기간구분이 같아서 이미 설정되어있다면, 그대로 종료. (하단의 combo.serValue()에서 이미 설정된값을 다시 set하면 선택된 값이 해제됨..;)
          if (gbnFlag == cbo_Session1.getValue().substring(0, 1)) {
            break;
          }

          //삭제 후 기간구분에 맞는 항목을 가져옴
          store_temp.removeAll();
          for (var i = 0; i < store.getCount(); i++) {
            var rec = store.getAt(i);

            if (rec.get('SESS').substring(0, 1) == gbnFlag) {
              store_temp.add(rec);
            }
          }

          cbo_Session1.setValue(gbnFlag + '1');
          cbo_Session2.setValue(gbnFlag + '1');
        }

        break;
      }
      case 'cbo_Session1': {
        // 기간1

        if (
          Number(cbo_Session1.getValue().substring(1, 3)) >
          Number(cbo_Session2.getValue().substring(1, 3))
        ) {
          cbo_Session2.setValue(cbo_Session1.getValue());
        }
        break;
      }
      case 'cbo_Session2': {
        // 기간2

        if (
          Number(cbo_Session1.getValue().substring(1, 3)) >
          Number(cbo_Session2.getValue().substring(1, 3))
        ) {
          cbo_Session1.setValue(cbo_Session2.getValue());
        }
        break;
      }
    }

    me.onView();
  },

  onChange_GridFontColor: function (
    value,
    meta,
    record,
    rowIndex,
    colIndex,
    store
  ) {
    if (value < 0) {
      meta.tdStyle = 'font-weight:bold;color:red;';
    }
    return Ext.util.Format.number(value, '0,000.0');
  },

  /*onView_GridEquipQty: function () {
		var me = this;
		
		var grid = me.getView().down('#grid_EquipQty');
		var store = me.getViewModel().getStore('gridStore_EquipQty');
		var gYear = Ext.util.Format.date(me.getView().down('#df_Search_Month').getValue(), 'Y');
		
		store.removeAll();
		
		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
				}
			}
		});
	},*/

  /*onView_GridEquipRatio: function () {
		var me = this;
		
		var grid = me.getView().down('#grid_EquipRatio');
		var store = me.getViewModel().getStore('gridStore_EquipRatio');
		var gYear = Ext.util.Format.date(me.getView().down('#df_Search_Month').getValue(), 'Y');
		
		store.removeAll();
		
		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
				}
			}
		});
	},*/

  /*onView_GridEquipWeight: function () {
		var me = this;
		
		var grid = me.getView().down('#grid_EquipWeight');
		var store = me.getViewModel().getStore('gridStore_EquipWeight');
		var gYear = Ext.util.Format.date(me.getView().down('#df_Search_Month').getValue(), 'Y');
		
		store.removeAll();
		
		store.load({
			params: {
				G_YEAR			: gYear,
				SESS_GBN		: me.getView().down('#cbo_SessionGbn').getValue(),
				SESS1			: me.getView().down('#cbo_Session1').getValue(),
				SESS2			: me.getView().down('#cbo_Session2').getValue(),
				PROD_DEPT_CODE	: me.getView().down('#cbo_ProdDept').getValue()
			},
			callback: function (records, op, success) {
				if (success) {
					if (records.length == 0) {
						return;
					}
					
				}
			}
		});
	}	*/
});
