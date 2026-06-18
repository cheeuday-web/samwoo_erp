/*******************************************************************************
 * 프로그램명 : 인사급여>근태관리>근무조별근태설정 파 일 명 : WHR327_CT.js 작 성 자 : 유은조 작 성 일 :
 * 2018.10.23 수정이력 1. 2018.10.23 - 수정자 : 유은조 - 수정내역 :
 *
 * 설 명 : 근무조별 근태등록하는 controller
 ******************************************************************************/
Ext.define('iPlusERP.controller.HR.WHR300.WHR327_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WHR327_CT',

  vSelect: null,

  /*-------------------------------------------------------------------------
   * 이벤트명 : init()
   * 내용설명 : 최초 화면 로드 처리(이벤트 선언 / 화면로드시 기본셋팅)
   *-------------------------------------------------------------------------*/
  init: function () {
    this.control({
      WHR327_VW: {
        boxready: 'onBoxReady'
      },
      'WHR327_VW button': {
        click: this.onBtnClick,
      },
      'WHR327_VW combo': {
        change: this.onComboChange,
      },
      'WHR327_VW #WHR327_VW_Previous': {
        click: 'onMonthPre',
      },
      'WHR327_VW #WHR327_VW_Next': {
        click: 'onMonthNext',
      },
      'WHR327_VW textfield': {
        specialkey: 'uLTextspecialkey',
      },
      'WHR327_VW grid': {
        edit: 'onGridCellChange',
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onBoxReady()
   * 내용설명 : 
   *-------------------------------------------------------------------------*/
  onBoxReady: function () {
    var me = this;
    me.getView().down('#WHR327_VW_cboFactory').setValue(gFactoryCode);
    me.getView().down('#YC_CAL_GBN2').setValue(true);
  },

  onResize: function (panel, width, height, oldWidth, oldHeight, eOpts) {
    var me = this;
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onAfterrender()
   * 내용설명 : 최초 화면 로드 처리
   *-------------------------------------------------------------------------*/
  onAfterrender: function () {
    var me = this;
  },
  uLTextspecialkey: function (obj, e, eOpts) {
    if (
      e.getKey() == e.ENTER &&
      obj.config.xtype == 'textfield' &&
      obj.id == 'WHR327_VW_tfTotalSearch'
    ) {
      this.onView();
    }
  },

  onchange: function (field, nValue, oValue) {
    var me = this;

    switch (field.itemId) {
      case 'WHR327_VW_tfTotalSearch': {
        var grid = me.getView().down('#WHR327_VW_grid_01');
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
   * 이벤트명 : onBtnClick(obj)
   * 내용설명 : 버튼기능 함수
   *-------------------------------------------------------------------------*/
  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'WHR327_VW_btnCreate': {
        me.onBtn_WHR327_VW_btnCreate(btn);
        break;
      }
    }
  },

  onBtn_WHR327_VW_btnCreate: function (btn) {
    var me = this;

    var grid = me.getView().down('#WHR327_VW_grid_01');
    var store = grid.getStore();
    var records = store.getRange();
    var RegCheck = false;

    store.each(function (record) {
      if (record.get('SELECT_FLAG') == true) {
        RegCheck = true;
      }
    });

    if (!RegCheck) {
      showToast('알림', '선택된  사원이 없습니다.');
      return;
    }

    // 먼저 함수를 정의한다.
    repeatKtData = function (i, callback) {
      setTimeout(function () {
        var record = records[i];

        if (record.get('SELECT_FLAG') == true) {
          me.onCalcAnnual(record);
        }

        if (i >= store.getCount() - 1) {
          callback();
        } else {
          repeatKtData(i + 1, callback);
        }
      }, 1);
    };

    // 이제 함수를 실행한다.
    repeatKtData(0, function () {
      // 함수의 실행이 모두 끝난 뒤에 이곳에 있는 코드가 실행된다.
      //			console.log('done');
      showToast('알림', '선택된 사원의 연차생성이 완료되었습니다.');
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onCalcAnnual()
   * 내용설명 : 연차생성함수
   *-------------------------------------------------------------------------*/
  onCalcAnnual: function (RevRecord) {
    var me = this;
    var sCalGbn;

    if (me.getView().down('#YC_CAL_GBN1').getValue() == true) {
      sCalGbn = '0';
    } else {
      sCalGbn = '1';
    }

    var storeFunction = Ext.getStore('common.store_Function');
    if (!storeFunction) {
      storeFunction = Ext.create('iPlusERP.store.common.store_Function');
    }

    storeFunction.load({
      url: Ext.manifest.api_url + '/com/HR/WHR300/jvWHR327_01_CALYC',
      params: {
        FACTORY_CODE: gFactoryCode,
        YEAR: me.getView().down('#WHR327_VW_yymm').getValue(),
        CAL_GBN: sCalGbn,
        EMPLOYEE_NO: RevRecord.get('EMPLOYEE_NO'),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          RevRecord.set('APPLY_FROM_DATE', records[0].get('APPLY_FROM_DATE'));
          RevRecord.set('APPLY_TO_DATE', records[0].get('APPLY_TO_DATE'));
          RevRecord.set('APPLY_DATE', records[0].get('APPLY_DATE'));
          RevRecord.set('KS_YEAR', records[0].get('KS_YEAR'));
          RevRecord.set('FROM_RESTYEAR', records[0].get('FROM_RESTYEAR'));
          RevRecord.set('T_PAYYEAR1', records[0].get('T_PAYYEAR1'));
          RevRecord.set('T_PAYYEAR2', records[0].get('T_PAYYEAR2'));
          RevRecord.set('T_PAYYEAR', records[0].get('T_PAYYEAR'));
          RevRecord.set('USED_PAYYEAR', records[0].get('USED_PAYYEAR'));
          RevRecord.set('REST_PAYYEAR', records[0].get('REST_PAYYEAR'));
          RevRecord.set('CAL_GBN', sCalGbn);
          RevRecord.set('CREATE_GBN', 'O');
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onComboChange()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onComboChange: function (dv, newValue, oldValue, eOpts) {
    var me = this;

    switch (dv.itemId) {
      case 'WHR327_VW_cboFactory': {
        me.onView();

        break;
      }
      case 'WHR327_VW_cboJiGroup': {
        dv.getTrigger('clear')[dv.getValue() ? 'show' : 'hide']();
        break;
      }
      case 'WHR327_VW_cboPayType': {
        dv.getTrigger('clear')[dv.getValue() ? 'show' : 'hide']();
        break;
      }
      case 'WHR327_VW_cboWG': {
        dv.getTrigger('clear')[(dv.getValue()) ? 'show' : 'hide']();
        break;
      }
    }
  },

  onClearTrigger: function (dv) {
    var me = this;
    var grid = dv.up('grid');

    switch (dv.itemId) {
      case 'WHR327_VW_cboJiGroup': {
        dv.setValue('');
        break;
      }
      case 'WHR327_VW_cboPayType': {
        dv.setValue('');
        break;
      }
      case 'WHR327_VW_cboWG': {
        dv.setValue('');
        break;
      }
      case 'WHR327_VW_tfTotalSearch': {
        dv.setValue('');
        dv.getTrigger('clear').hide();
        me.onView();
        break;
      }
    }
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onReg(obj)
   * 내용설명 : 데이타 저장 실행함수
   *-------------------------------------------------------------------------*/
  onReg: function () {
    var me = this;

    var grid = me.getView().down('#WHR327_VW_grid_01');
    var store = grid.getStore();

    var modifiedRecords = store.getModifiedRecords(); // 수정여부 확인
    var removedRecords = store.getRemovedRecords(); // 삭제여부 확인

    if (modifiedRecords.length == 0 && removedRecords.length == 0) {
      showToast('알림', '변경된 내용이 없습니다.');
      return;
    }

    // 체크된 행만 추출
    var selected = store.queryBy(function (rec) {
      return rec.get('SELECT_FLAG') === true;
    });

    if (selected.length === 0) {
      showToast('알림', '대상을 선택하세요.');
      return;
    }

    for (var i = 0; i < modifiedRecords.length; i++) {
      var rec = modifiedRecords[i];

      if (rec.dirty) {
        if (rec.get('SELECT_FLAG') == true) {
          rec.set(
            'FACTORY_CODE',
            me.getView().down('#WHR327_VW_cboFactory').getValue()
          );
          rec.set(
            'APPLY_YEAR',
            me.getView().down('#WHR327_VW_yymm').getValue()
          );
          rec.set(
            'CREATE_DATE',
            Ext.util.Format.date(
              me.getView().down('#WHR327_VW_CREATE_DATE').getValue(),
              'Ymd'
            )
          );
          rec.set('OPMAN_CODE', gUserId);
          rec.set('IRU', 'IU');
        }
      }
    }
    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
        store.reload();
      },
      callback: function () {
        //				store.reload();
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onDelete(obj)
   * 내용설명 : 데이타 삭제 실행함수
   *-------------------------------------------------------------------------*/
  onDelete: function (btn) {
    var me = this;

    var grid = me.getView().down('#WHR327_VW_grid_01');
    var store = grid.getStore();

    if (store) {
      Ext.MessageBox.show({
        title: '알림',
        msg: '선택된 사원의 연차정보를 삭제하시겠습니까?',
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.WARNING,
        buttonText: {
          yes: '예(Y)',
          no: '아니요(N)',
        },
        fn: function (btn) {
          if (btn == 'yes') {
            var record = [];
            for (var i = 0; i < store.getCount(); i++) {
              var rec = store.getAt(i);

              if (rec.get('SELECT_FLAG') == true) {
                rec.set('OPMAN_CODE', gUserId);
                rec.set('IRU', 'D');
                record.push(rec);
              }
            }

            var modifiedRecords = store.getModifiedRecords(); // 수정여부 확인
            var removedRecords = store.getRemovedRecords(); // 삭제여부 확인

            if (modifiedRecords.length == 0 && removedRecords.length == 0) {
              showToast('알림', '삭제할 내용이 없습니다.');
              return;
            }

            store.sync({
              success: function () {
                showToast('알림', '삭제 하였습니다.');
              },
              callback: function () {
                store.reload();
              },
            });
          }
        },
      });
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onbeforecheckchange(obj)
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onbeforecheckchange: function (checkcolumn, rowIndex, checked, eOpts) {
    var me = this;

    var grid = checkcolumn.view;
    var store = grid.getStore();
    var record = store.getAt(rowIndex);

    //grid.getSelectionModel().select(rowIndex);

    if (checkcolumn.dataIndex != 'SELECT_FLAG') {
      return false;
    }
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onHeaderCheckChange(obj)
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onHeaderCheckChange: function (column, checked, e, eOpts) {
    var me = this;

    var grid = column.up('grid');
    var store = grid.getStore();

    store.each(function (record) {
      if (record.get('DONT_DELETE_FLAG')) {
        record.set('SELECT_FLAG', false);
      }
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onMonthPre(obj)
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onMonthPre: function () {
    var me = this;
    var strDate;
    var nYymm = me.getView().down('#WHR327_VW_yymm').getValue();
    strDate = nYymm.substr(0, 4);
    var nDate = new Date(strDate);
    nDate = Ext.Date.add(nDate, Ext.Date.YEAR, -1);

    //        var mm = (nDate.getMonth()+1).toString(); //January is 0!
    var yyyy = nDate.getFullYear().toString();
    me.getView().down('#WHR327_VW_yymm').setValue(yyyy);

    this.onView();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onMonthNext(obj)
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onMonthNext: function () {
    var me = this;
    var strDate;
    var nYymm = me.getView().down('#WHR327_VW_yymm').getValue();

    strDate = nYymm.substr(0, 4);
    var nDate = new Date(strDate);
    nDate = Ext.Date.add(nDate, Ext.Date.YEAR, 1);

    var yyyy = nDate.getFullYear().toString();
    me.getView().down('#WHR327_VW_yymm').setValue(yyyy);

    this.onView();
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onView(obj)
   * 내용설명 : 근무조별 근태설정 조회
   *-------------------------------------------------------------------------*/
  onView: function () {
    var me = this;

    var grid = me.getView().down('#WHR327_VW_grid_01');
    grid.store.sorters.clear();
    var store = this.getViewModel().getStore('store_01');

    store.load({
      params: {
        FACTORY_CODE: me.getView().down('#WHR327_VW_cboFactory').getValue(),
        APPLY_YEAR: me.getView().down('#WHR327_VW_yymm').getValue(),
        JOIN_DATE: Ext.util.Format.date(
          me.getView().down('#WHR327_VW_CREATE_DATE').getValue(),
          'Ymd'
        ),
        JIGROUP_CODE: me.getView().down('#WHR327_VW_cboJiGroup').getValue(),
        PAY_TYPE_CODE: me.getView().down('#WHR327_VW_cboPayType').getValue(),
        SEARCH_ITEM_NAME: me
          .getView()
          .down('#WHR327_VW_tfTotalSearch')
          .getValue(),
        RETIRE_FLAG: me.getView().down('#cboRetire').getValue(),
        WG_CODE: me.getView().down('#WHR327_VW_cboWG').getValue(),
      },
      callback: function (records, op, success) {
        if (success) {
          //grid.getView().refresh();
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetCombo_Factory(obj)
   * 내용설명 : FACTORY 세팅함수
   *-------------------------------------------------------------------------*/
  onSetCombo_Factory: function () {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_Factory');
    store.load({
      params: {
        CODE_ID1: '301', // 회사명 코드
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down('#WHR327_VW_cboFactory').setValue(gFactoryCode);
          //					me.onSetCombo_PayType();
          //					me.onSetCombo_JiGroup();
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetCombo_HDDbn(obj)
   * 내용설명 : 급여형태 세팅함수
   *-------------------------------------------------------------------------*/
  onSetCombo_PayType: function () {
    var me = this;
    var store = this.getViewModel().getStore('cboStore_PayType');
    store.load({
      params: {
        FACTORY_CODE: me.getView().down('#WHR327_VW_cboFactory').getValue(),
      },
      callback: function (records, operation, success) {
        if (success) {
          //					me.getView().down('#WHR327_VW_cboPayType').setValue(null);
          //					if(records.length != 0){
          //						me.getView().down('#WHR327_VW_cboPayType').setValue(records[0].get('PAY_TYPE_CODE'));
          //					}
        }
      },
    });
  },
  /*-------------------------------------------------------------------------
   * 이벤트명 : onSetCombo_JiGroup(obj)
   * 내용설명 : 급여지급군 세팅함수
   *-------------------------------------------------------------------------*/
  onSetCombo_JiGroup: function () {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_JiGroup');
    store.load({
      params: {
        FACTORY_CODE: me.getView().down('#WHR327_VW_cboFactory').getValue(), // 회사명 코드
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length != 0) {
            me.getView()
              .down('#WHR327_VW_cboJiGroup')
              .setValue(records[0].get('Ji_Group_Code'));
          }
        }
      },
    });
  },

  onGridCellChange: function (editor, context, eOpts) {
    var me = this;

    var grid = me.getView().down('#WHR327_VW_grid_01');
    var sel_model = grid.getSelectionModel();
    var record = sel_model.getSelection()[0];

    var t_payyear1;
    var t_payyear2;
    var t_payyear;
    var used_payyear;
    if (
      context.field == 'FROM_RESTYEAR' ||
      context.field == 'T_PAYYEAR1' ||
      context.field == 'T_PAYYEAR2'
    ) {
      from_restyear = record.get('FROM_RESTYEAR');
      t_payyear1 = record.get('T_PAYYEAR1');
      t_payyear2 = record.get('T_PAYYEAR2');
      t_payyear = record.get('T_PAYYEAR');
      used_payyear = record.get('USED_PAYYEAR');

      from_restyear = parseFloat(Ext.Number.toFixed(from_restyear, 1));
      t_payyear1 = parseFloat(Ext.Number.toFixed(t_payyear1, 1));
      t_payyear2 = parseFloat(Ext.Number.toFixed(t_payyear2, 1));
      t_payyear = parseFloat(Ext.Number.toFixed(t_payyear, 1));
      used_payyear = parseFloat(Ext.Number.toFixed(used_payyear, 1));

      record.set('T_PAYYEAR', from_restyear + t_payyear1 + t_payyear2);
      record.set(
        'REST_PAYYEAR',
        from_restyear + t_payyear1 + t_payyear2 - used_payyear
      );
    } else if (context.field == 'T_PAYYEAR') {
      from_restyear = record.get('FROM_RESTYEAR');
      t_payyear1 = record.get('T_PAYYEAR1');
      t_payyear2 = record.get('T_PAYYEAR2');
      t_payyear = record.get('T_PAYYEAR');
      used_payyear = record.get('USED_PAYYEAR');

      from_restyear = parseFloat(Ext.Number.toFixed(from_restyear, 1));
      t_payyear1 = parseFloat(Ext.Number.toFixed(t_payyear1, 1));
      t_payyear2 = parseFloat(Ext.Number.toFixed(t_payyear2, 1));
      t_payyear = parseFloat(Ext.Number.toFixed(t_payyear, 1));
      used_payyear = parseFloat(Ext.Number.toFixed(used_payyear, 1));

      record.set(
        'REST_PAYYEAR',
        from_restyear + t_payyear1 + t_payyear2 - used_payyear
      );
    } else if (context.field == 'USED_PAYYEAR') {
      // from_restyear = record.get('FROM_RESTYEAR');
      // t_payyear1 = record.get('T_PAYYEAR1');
      // t_payyear2 = record.get('T_PAYYEAR2');
      // t_payyear = record.get('T_PAYYEAR');
      // used_payyear = record.get('USED_PAYYEAR');

      // from_restyear = parseFloat(Ext.Number.toFixed(from_restyear, 1));
      // t_payyear1 = parseFloat(Ext.Number.toFixed(t_payyear1, 1));
      // t_payyear2 = parseFloat(Ext.Number.toFixed(t_payyear2, 1));
      // t_payyear = parseFloat(Ext.Number.toFixed(t_payyear, 1));
      // used_payyear = parseFloat(Ext.Number.toFixed(used_payyear, 1));

      // record.set(
      //   'REST_PAYYEAR',
      //   from_restyear + t_payyear1 + t_payyear2 - used_payyear
      // );
      var t_payyear = parseFloat(record.get('T_PAYYEAR')) || 0;        //총사용 가능연차
      var used_payyear = parseFloat(record.get('USED_PAYYEAR')) || 0;  //사용한 연차

      record.set('REST_PAYYEAR', t_payyear - used_payyear);            //잔여연차
    }
  },
});
