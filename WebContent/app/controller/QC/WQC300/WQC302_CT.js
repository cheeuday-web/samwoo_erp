/***************************************************************************
 * 프로그램명 : 품질관리>자재검사>원자재 입고검사등록
 * 파  일  명 : WQC302_ST.js
 * 작  성  자 : 손다연
 * 작  성  일 : 2019.02.28
 * 수정이력
 *    1. 2019.02.28
 *       - 수정자   : 손다연
 *       - 수정내역 :
 * 설      명 : 원자재 입고검사등록 내역 조회 및 변경하는 controller
 ***************************************************************************/

Ext.define('iPlusERP.controller.QC.WQC300.WQC302_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WQC302_CT',

  rSelect: 0,
  rRecord: false,
  rViewOption: 'new',

  init: function () {
    this.control({
      'WQC302_VW menu': {
        show: this.onMenu_Show,
        click: this.onMenu_Click,
        mouseover: this.onMenu_MouseOver,
      },
      'WQC302_VW #search_field textfield': {
        specialkey: this.onKeyPress,
      },
      'WQC302_VW #tf_Search': {
        specialkey: this.onKeyPress,
      },
      'WQC302_VW #grid_01': {
        select: this.onSelect_01,
      },
      'WQC302_VW #grid_04': {
        select: this.onSelect_03,
      },
      'WQC302_VW textfield': {
        change: this.onChange,
      },
      'WQC302_VW #GD_QTY': {
        keyup: this.onKeyUP,
      },
      'WQC302_VW #NGD_QTY': {
        keyup: this.onKeyUP,
      },
      'WQC302_VW combo': {
        change: this.onChange,
      },
      'WQC302_VW radiogroup': {
        fieldvaliditychange: this.onFieldValidityChange,
      },
      'WQC302_VW button': {
        click: this.onBtn_Click,
      },
    });

    this.onInit();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onInit()
   * 내용설명 :
   *-------------------------------------------------------------------------*/
  onInit: function () {
    var me = this;

    //      me.onSet_Factory();
    me.onSet_Plnat();
    me.onSet_StateGbn();
    me.onSet_SampleMethod();
    me.onSet_ErrorExe();
    me.onSet_ReuseFlag();
    me.onSet_ReuseContent();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Factory()
   * 내용설명 : 사업장 세팅
   *-------------------------------------------------------------------------*/
  onSet_Factory: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_Plant');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        CODE_ID1: '131',
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down('#cboPlant').setStore(store);
          me.getView().down('#cboPlant').setValue(store.getAt(0));
        }
      },
    });
  },

  onSet_Plnat: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_Plant');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        CODE_ID1: '132',
      },
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down('#cboPlant').setStore(store);
          // me.getView().down('#cboPlant').setValue(store.getAt(0));
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_StateGbn()
   * 내용설명 : 진행상태 세팅
   *-------------------------------------------------------------------------*/
  onSet_StateGbn: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_StateGbn');
    store.load({
      params: {},
      callback: function (records, operation, success) {
        if (success) {
          me.getView().down('#cboState').setStore(store);
          me.getView().down('#cboState').setValue(0);
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_SampleMethod()
   * 내용설명 : 시료검사방법 세팅
   *-------------------------------------------------------------------------*/
  onSet_SampleMethod: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_SampleMethod');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        CODE_ID1: '431',
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_ErrorExe()
   * 내용설명 : 부합처리 세팅
   *-------------------------------------------------------------------------*/
  onSet_ErrorExe: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_ErrorExe');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        CODE_ID1: '432',
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_ReuseFlag()
   * 내용설명 : 특채조건여부 세팅
   *-------------------------------------------------------------------------*/
  onSet_ReuseFlag: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_ReuseFlag');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        CODE_ID1: '433',
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_ReuseContent()
   * 내용설명 : 특채조건여부 세팅
   *-------------------------------------------------------------------------*/
  onSet_ReuseContent: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_ReuseContent');
    store.load({
      params: {
        SYS_ID: window.localStorage.getItem('sysId'),
        LANG_CD: window.localStorage.getItem('lang'),
        CODE_ID1: '434',
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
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

    if (item && item.xtype == 'textfield') {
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

  // 조회버튼 클릭
  onView: function () {
    var me = this,
      plant_code = me.getView().down('#cboPlant').getValue(),
      state_gbn = me.getView().down('#cboState').getValue();

    //		if (!factory_code || factory_code == '') {
    //			Ext.Msg.alert('알림', '사업장을 선택하세요.');
    //			return;
    //		}

    me.rViewOption = 'new';
    me.onView_grid01();
  },

  onView_grid01: function () {
    var me = this,
      grid = me.getView().down('#grid_01'),
      store = me.getViewModel().getStore('gridStore_01'),
      fake_input_from = Ext.util.Format.date(
        me.getView().down('#df_Search01_FromDate').getValue(),
        'Ymd',
      ),
      fake_input_to = Ext.util.Format.date(
        me.getView().down('#df_Search01_ToDate').getValue(),
        'Ymd',
      ),
      order_date_from = Ext.util.Format.date(
        me.getView().down('#df_Search02_FromDate').getValue(),
        'Ymd',
      ),
      order_date_to = Ext.util.Format.date(
        me.getView().down('#df_Search02_ToDate').getValue(),
        'Ymd',
      ),
      search_cust_name = me.getView().down('#serchCustName').getValue(),
      search_item_name = me.getView().down('#SearchItem').getValue(),
      order_no = me.getView().down('#serchOrderNo').getValue(),
      plant_code = me.getView().down('#cboPlant').getValue().toString(),
      search_name = me.getView().down('#tf_Search').getValue().toString(),
      state_gbn = me.getView().down('#cboState').getValue();

    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        FAKE_INPUT_FROM: fake_input_from,
        FAKE_INPUT_TO: fake_input_to,
        ORDER_DATE_FROM: order_date_from,
        ORDER_DATE_TO: order_date_to,
        SEARCH_CUST_NAME: search_cust_name,
        SEARCH_ITEM_NAME: search_item_name,
        ORDER_NO: order_no,
        STATE_GBN: state_gbn,
        PLANT_CODE: plant_code,
        SEARCH_NAME: search_name,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length > 0) {
            grid.getSelectionModel().select(me.rSelect);
          }
        }
      },
    });
  },

  onView_grid02: function (opt) {
    var me = this,
      grid = me.getView().down('#grid_02'),
      store = me.getViewModel().getStore('gridStore_02'),
      sm_01 = me
        .getView()
        .down('#grid_01')
        .getSelectionModel()
        .getSelection()[0],
      sm_03 = me
        .getView()
        .down('#grid_04')
        .getSelectionModel()
        .getSelection()[0],
      cust_params = {
        FACTORY_CODE: sm_01.get('FACTORY_CODE'),
        FAKE_INPUT_NO: sm_01.get('FAKE_INPUT_NO'),
        FAKE_INPUT_SEQNO: sm_01.get('FAKE_INPUT_SEQNO'),
        INSPECT_NO: sm_03 ? sm_03.get('INSPECT_NO') : '',
        INSPECT_SEQNO: sm_03 ? sm_03.get('INSPECT_SEQNO') : '',
        VIEW_OPTION: opt == 'new' ? 'N' : 'O',
      };

    if (!sm_01) {
      Ext.Msg.alert('알림', '검사대상 품목을 선택하세요.');
      return;
    }

    store.load({
      params: cust_params,
      callback: function (records, op, success) {
        if (success) {
          store.each(function (record, index) {
            if (opt == 'new') {
              record.set('GD_FLAG', '1', { dirty: false });
            }
            //						record.set('INSPECT_VALUE',sm_01.get('FAKE_INPUT_QTY'))
          });
          if (opt == 'new') {
            me.onView_grid03(sm_01.get('MATERIAL_CODE'));
            me.onView_grid04(cust_params);
          }
        }
      },
    });
  },

  //	onView_grid03: function(cust_params) {
  //		var me = this,
  //			grid = me.getView().down('#grid_03'),
  //			store = me.getViewModel().getStore('gridStore_03');
  //
  //		store.load({
  //			params: cust_params
  //		});
  //	},

  onView_grid03: function (MATERIAL_CODE) {
    var me = this,
      grid = me.getView().down('#grid_03'),
      store = me.getViewModel().getStore('gridStore_03');

    store.load({
      params: {
        MATERIAL_CODE: MATERIAL_CODE,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length > 0) {
            // grid.getSelectionModel().select(0);
          }
        }
      },
    });
  },

  onView_grid04: function (cust_params) {
    var me = this,
      grid = me.getView().down('#grid_04'),
      store = me.getViewModel().getStore('gridStore_04');

    store.load({
      params: cust_params,
      callback: function (records, op, success) {
        if (success) {
          if (records.length > 0) {
            //                        grid.getSelectionModel().select(0);
          }
        }
      },
    });
  },

  onView_form: function (sm, opt) {
    var me = this,
      form = me.getView().down('#form_01').getForm(),
      total_inspect_end_qty = 0,
      total_gd_qty = 0,
      total_ngd_qty = 0,
      total_input_qty = 0,
      records;

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC302_03_LIST',
      method: 'GET',
      async: false,
      params: {
        FACTORY_CODE: sm.get('FACTORY_CODE'),
        FAKE_INPUT_NO: sm.get('FAKE_INPUT_NO'),
        FAKE_INPUT_SEQNO: sm.get('FAKE_INPUT_SEQNO'),
      },
      success: function (response) {
        records = JSON.parse(response.responseText);

        if (records.length > 0) {
          total_inspect_end_qty = records[0].TOTAL_INSPECT_END_QTY;
          total_gd_qty = records[0].TOTAL_GD_QTY;
          total_ngd_qty = records[0].TOTAL_NGD_QTY;
          total_input_qty = records[0].TOTAL_INPUT_QTY;
        }

        // 선택한 가입고건 검사실적 Fieldset
        form.findField('TOTAL_INSPECT_END_QTY').setValue(total_inspect_end_qty);
        form.findField('TOTAL_GD_QTY').setValue(total_gd_qty);
        form.findField('TOTAL_NGD_QTY').setValue(total_ngd_qty);
        form
          .findField('TOTAL_INPUT_QTY')
          .setValue(me.rRecord.get('INSPECT_END_QTY'));

        // 검사항목별 검사결과 등록 조회
        me.onView_grid02(opt);
      },
    });
  },

  onSelect_01: function (view, record, idx, eOpts) {
    var me = this,
      form = me.getView().down('#form_01').getForm();

    me.rSelect = idx;
    me.rRecord = record;
    me.rViewOption = 'new';
    // Toggle Button (검사결과) reset
    me.getView().down('#RESULT_GBN_01').toggle(false);
    me.getView().down('#RESULT_GBN_02').toggle(false);

    // Radio Group (검사방법) reset 및 하위 연계된 옵션 호출
    form.reset();

    me.onChangeField_INSPECT_METHOD(true);
    form.findField('GD_QTY').setDisabled(false);
    form.findField('NGD_QTY').setDisabled(false);

    form.loadRecord(record);

    var ngdQty = parseInt(form.findField('NGD_QTY').getValue() || 0),
      errorExeCodeField = form.findField('ERROR_EXE_CODE');
    if (ngdQty > 0) {
      errorExeCodeField.setDisabled(false); // 버튼 활성화
    } else {
      errorExeCodeField.setValue(''); // 값 초기화
      errorExeCodeField.setDisabled(true); // 버튼 비활성화
    }

    form
      .findField('INSPECT_QTY')
      .setValue(record.get('FAKE_INPUT_QTY') - record.get('INSPECT_END_QTY'));
    form
      .findField('GD_QTY')
      .setValue(record.get('FAKE_INPUT_QTY') - record.get('INSPECT_END_QTY'));

    form.findField('TOTAL_INPUT_QTY').setValue(record.get('INSPECT_END_QTY'));
    me.onView_form(record, 'new');
  },

  onSelect_03: function (view, record, idx, eOpts) {
    var me = this,
      form = me.getView().down('#form_01').getForm();

    me.rViewOption = 'old';

    form.reset();
    // Toggle Button (검사결과) reset
    me.getView().down('#RESULT_GBN_01').toggle(false);
    me.getView().down('#RESULT_GBN_02').toggle(false);

    form.findField('GD_QTY').setDisabled(false);
    form.findField('NGD_QTY').setDisabled(false);

    form
      .findField('INSPECT_METHOD')
      .setValue({ METHOD: record.get('INSPECT_METHOD_FLAG') });
    form.findField('FAKE_INPUT_QTY').setValue(me.rRecord.get('FAKE_INPUT_QTY'));
    form.loadRecord(record);
    record.set('FACTORY_CODE', me.rRecord.get('FACTORY_CODE'));
    record.set('FAKE_INPUT_NO', me.rRecord.get('FAKE_INPUT_NO'));
    record.set('FAKE_INPUT_SEQNO', me.rRecord.get('FAKE_INPUT_SEQNO'));

    me.onView_form(record, 'old');
  },

  onReg: function () {
    var me = this,
      form = me.getView().down('#form_01').getForm(),
      inspect_no = form.findField('INSPECT_NO').getValue(),
      inspect_seqno = form.findField('INSPECT_SEQNO').getValue(),
      input_qty = form.findField('TOTAL_INPUT_QTY').getValue(),
      sm_01 = me
        .getView()
        .down('#grid_01')
        .getSelectionModel()
        .getSelection()[0],
      grid = me.getView().down('#grid_02'),
      store = grid.getStore();

    //		if (sm_01.get('INSPECT_STATUS') == '1'
    //				&& (!inspect_no || inspect_no == '')) {
    //			Ext.Msg.alert('알림', '수입검사가 완료된 자료입니다.');
    //			return;
    //		}

    //		if (parseInt(input_qty) > 0) {
    //			Ext.Msg.alert('알림', '입고처리된 정보는 수정할 수 없습니다.');
    //			return;
    //		}

    if (!me.onValidCheck_form(form)) {
      return;
    }

    if (!me.onValidCheck_grid(store)) {
      return;
    }

    if (form.getValues().INSPECT_NO == '') {
      Ext.MessageBox.show({
        title: replaceLocale(TITLE_INFO),
        msg: replaceLocale(MESSAGE_REG_QUESTION),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        fn: function (msg) {
          if (msg == 'yes') {
            me.getNewInspectNo();
          }
        },
      });
    } else {
      Ext.MessageBox.show({
        title: replaceLocale(TITLE_INFO),
        msg: replaceLocale(MESSAGE_REG_QUESTION),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        fn: function (msg) {
          if (msg == 'yes') {
            me.onReg_form(inspect_no, inspect_seqno);
          }
        },
      });
    }
  },

  onValidCheck_form: function (form) {
    var me = this,
      radio_inspect = form.findField('INSPECT_METHOD').getValue(),
      sample_qty = form.findField('SAMPLE_QTY').getValue(),
      sample_inspect = form.findField('SAMPLE_INSPECT_METHOD').getValue(),
      inspect_qty = form.findField('INSPECT_QTY').getValue(),
      gd_qty = form.findField('GD_QTY').getValue(),
      ngd_qty = form.findField('NGD_QTY').getValue(),
      result_gbn = me.getView().down('#RESULT_GBN').getValue(),
      error_exe_code = form.findField('ERROR_EXE_CODE').getValue();

    if (!radio_inspect.METHOD) {
      Ext.Msg.alert('알림', '검사방법을 선택하세요.');
      return false;
    }

    if (radio_inspect.METHOD == '1') {
      if (parseInt(sample_qty) < 1) {
        Ext.Msg.alert('알림', '시료량을 입력하세요.');
        return false;
      }

      if (!sample_inspect) {
        Ext.Msg.alert('알림', '시료검사방법을 선택하세요.');
        return false;
      }

      if (!result_gbn) {
        Ext.Msg.alert('알림', '검사결과를 선택하세요.');
        return false;
      }
    }

    if (parseInt(gd_qty) < 1 && parseInt(ngd_qty) < 1) {
      if (parseInt(gd_qty) < 1) {
        Ext.Msg.alert('알림', '양품량을 입력하세요.');
        return false;
      }
    }

    if (parseInt(gd_qty) < 0 || parseInt(ngd_qty) < 0) {
      Ext.Msg.alert('알림', '[양품, 불량]량은 0보다 작을 수 없습니다.');
      return false;
    }

    if (parseInt(gd_qty) + parseInt(ngd_qty) > parseInt(inspect_qty)) {
      Ext.Msg.alert(
        '알림',
        '[양품 + 불량]량은 모집단 수량을 초과할 수 없습니다.',
      );
      return false;
    }

    if (parseInt(ngd_qty) > 0 && !error_exe_code) {
      Ext.Msg.alert('알림', '불량수량에 대한 부적합처리를 선택하세요.');
      return false;
    }

    return true;
  },

  onValidCheck_grid: function (store) {
    var me = this,
      form_val = me.getView().down('#form_01').getForm().getValues(),
      sm = me.getView().down('#grid_01').getSelectionModel().getSelection()[0],
      i,
      record,
      inspect_name = '',
      select_cnt = 0;

    for (i = 0; i < store.getCount(); i++) {
      record = store.getAt(i);

      if (record.get('SELECT_FLAG')) {
        select_cnt += 1;

        if (record.get('INSPECT_VALUE') < 1) {
          Ext.Msg.alert('알림', '검사량을 입력하세요.');
          return false;
        }

        if (!record.get('GD_FLAG')) {
          Ext.Msg.alert('알림', '합격여부를 선택하세요.');
          return false;
        }

        if (record.get('GD_FLAG') == '0') {
          if (record.get('FLAW_QTY') < 1) {
            Ext.Msg.alert('알림', '부적합량을 입력하세요.');
            return false;
          }

          if (!record.get('BIGO') || record.get('BIGO') == '') {
            Ext.Msg.alert('알림', '부적합 상세내용을 입력하세요.');
            return false;
          }
        }

        if (record.dirty) {
          record.set('SELECT_FLAG', true);
          record.set('OPMAN_CODE', gUserId);
          record.set('IUD', 'IU');
        }
      }
    }

    var form = me.getView().down('#form_01').getForm();

    if (form.findField('INSPECT_METHOD').getValue().METHOD != '2') {
      if (select_cnt < 1) {
        Ext.Msg.alert('알림', '검사항목을 선택하세요.');
        return false;
      }
    }

    return true;
  },

  // 새 수입검사No 가져오기
  getNewInspectNo: function () {
    var me = this,
      sm = me.getView().down('#grid_01').getSelectionModel().getSelection()[0],
      factory_code = sm.get('FACTORY_CODE'),
      obj,
      new_inspect_no,
      new_inspect_seqno;

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC302_GET_NEW_INSPECT_NO',
      method: 'GET',
      async: false,
      params: {
        FACTORY_CODE: factory_code,
      },
      success: function (response) {
        obj = JSON.parse(response.responseText);
        new_inspect_no = obj[0].NEW_INSPECT_NO;
        new_inspect_seqno = obj[0].NEW_INSPECT_SEQNO;

        me.onReg_form(new_inspect_no, new_inspect_seqno);
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '수입검사No를 생성하지 못했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
        );
        return;
      },
    });
  },

  onReg_form: function (new_inspect_no, new_inspect_seqno) {
    var me = this,
      form = me.getView().down('#form_01').getForm();

    //        console.log(new_inspect_no);
    //        console.log(new_inspect_seqno);

    form.findField('INSPECT_NO').setValue(new_inspect_no);
    form.findField('INSPECT_SEQNO').setValue(new_inspect_seqno);
    form.findField('OPMAN_CODE').setValue(gUserId);
    form.findField('IUD').setValue('IU');

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC302_03_IUD',
      method: 'POST',
      async: false,
      params: {
        data: Ext.util.JSON.encode(form.getValues()),
      },
      success: function (response) {
        if (form.findField('INSPECT_METHOD').getValue().METHOD != '2') {
          me.onReg_grid(new_inspect_no, new_inspect_seqno);
        } else {
          me.onView();
        }
      },
    });
  },

  onReg_grid: function (new_inspect_no, new_inspect_seqno) {
    var me = this,
      grid = me.getView().down('#grid_02'),
      store = grid.getStore(),
      i,
      record;

    for (i = 0; i < store.getCount(); i++) {
      record = store.getAt(i);

      if (record.get('SELECT_FLAG')) {
        record.set('INSPECT_NO', new_inspect_no);
        record.set('INSPECT_SEQNO', new_inspect_seqno);
      } else {
        if (record.dirty) {
          record.reject();
        }
      }
    }

    store.sync({
      success: function () {
        showToast('알림', '수입검사결과를 등록 하였습니다.');
        me.onView();
      },
      failure: function () {
        Ext.Msg.alert(
          '시스템',
          '수입검사결과를 저장하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
        );
        return;
      },
    });
  },

  onDelete: function (btn) {
    var me = this,
      sm_03 = me
        .getView()
        .down('#grid_04')
        .getSelectionModel()
        .getSelection()[0],
      params;

    if (!sm_03) {
      Ext.Msg.alert('알림', '삭제할 내역을 선택하세요.');
      return;
    }

    if (parseInt(sm_03.get('INPUT_QTY')) > 0) {
      Ext.Msg.alert('알림', '입고처리 된 내역은 삭제하실 수 없습니다.');
      return;
    }

    Ext.MessageBox.show({
      title: '알림',
      msg: '해당 수입검사내역을 삭제하시겠습니까?',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.WWARNING,
      fn: function (btn) {
        if (btn == 'yes') {
          params = {
            FACTORY_CODE: sm_03.get('FACTORY_CODE'),
            INSPECT_NO: sm_03.get('INSPECT_NO'),
            INSPECT_SEQNO: sm_03.get('INSPECT_SEQNO'),
            OPMAN_CODE: gUserId,
            IUD: 'D',
          };

          Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/QC/WQC300/jvWQC302_03_IUD',
            method: 'POST',
            params: {
              data: Ext.util.JSON.encode(params),
            },
            success: function (response) {
              obj = Ext.JSON.decode(response.responseText);
              if (obj.success) {
                showToast('알림', '삭제 하였습니다.');
                me.onView();
              } else {
                Ext.Msg.alert(
                  '시스템',
                  '수입검사내역을 삭제하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
                );
                return;
              }
            },
            failure: function () {
              Ext.Msg.alert(
                '시스템',
                '수입검사내역을 삭제하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.',
              );
              return;
            },
          });
        }
      },
    });
  },

  onBtn_Click: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_Apply': {
        me.onBtn_Menu_Click(btn);
        break;
      }
      case 'btn_Apply2': {
        me.onBtn_Menu_Click(btn);
        break;
      }
      case 'btn_Search': {
        me.onView_SearchField(btn);
        break;
      }
      case 'btn_SearchReset': {
        me.onReset_SearchField(btn);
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

  onFieldValidityChange: function (view, field) {
    var me = this,
      form = me.getView().down('#form_01').getForm();

    switch (field.name) {
      // 검사방법 샘플검사 선택 시에만 시료 수량, 검사방법 활성화
      case 'INSPECT_METHOD': {
        if (field.getValue()) {
          form.findField('GD_QTY').setDisabled(false);
          form.findField('NGD_QTY').setDisabled(false);

          if (field.getValue().METHOD == '1') {
            me.onChangeField_INSPECT_METHOD(false);
          } else {
            me.onChangeField_INSPECT_METHOD(true);
          }
        }
        break;
      }
    }
  },

  onChange: function (field) {
    var me = this,
      form = me.getView().down('#form_01').getForm(),
      sm_01 = me
        .getView()
        .down('#grid_01')
        .getSelectionModel()
        .getSelection()[0],
      sm_02 = me
        .getView()
        .down('#grid_02')
        .getSelectionModel()
        .getSelection()[0];

    switch (field.name) {
      // 부적합처리 선택 시에만 특채조건여부, 특채조건내용 활성화
      case 'ERROR_EXE_CODE': {
        field.getTrigger('clear')[field.getValue() ? 'show' : 'hide']();

        if (field.getValue() == '002') {
          form.findField('REUSE_SPECIAL_CONDITION_FLAG').setDisabled(false);
          form.findField('REUSE_SPECIAL_CONDITION_CONTENT').setDisabled(false);
        } else {
          form.findField('REUSE_SPECIAL_CONDITION_FLAG').setValue('');
          form.findField('REUSE_SPECIAL_CONDITION_CONTENT').setValue('');

          form.findField('REUSE_SPECIAL_CONDITION_FLAG').setDisabled(true);
          form.findField('REUSE_SPECIAL_CONDITION_CONTENT').setDisabled(true);
        }
        break;
      }
      // 검사항목별 검사결과 등록 내 합격여부 선택 시 '선택' 자동 체크 처리
      case 'GD_FLAG': {
        if (field.getValue()) {
          sm_02.set('SELECT_FLAG', true);
        } else {
          sm_02.set('SELECT_FLAG', false);
        }
      }
    }
  },

  onChange_radioGroup: function (field, newVal, oldVal, eOpts) {
    var me = this,
      form = me.getView().down('#form_01').getForm();

    form.findField('GD_QTY').setDisabled(false);
    form.findField('NGD_QTY').setDisabled(false);

    if (field.inputValue == '1' && newVal) {
      form.findField('SAMPLE_QTY').focus(false, 100);
      me.onChangeField_INSPECT_METHOD(false);
    } else if (
      (field.inputValue == '0' && newVal) ||
      (field.inputValue == '2' && newVal)
    ) {
      me.onChangeField_INSPECT_METHOD(true);
    }
  },

  onKeyPress: function (textfield, event, options) {
    var me = this,
      btn = me.getView().down('#btn_Search');

    if (event.getKey() == event.ENTER) {
      this.onView_SearchField(btn);
    }
  },

  onKeyUP: function (field) {
    var me = this;

    switch (field.name) {
      // 양품/불량 수량 입력시 자동계산
      case 'GD_QTY': {
        me.onCalc_GD_NGD_QTY(field);
        break;
      }
      case 'NGD_QTY': {
        me.onCalc_GD_NGD_QTY(field);
        break;
      }
    }
  },

  onCalc_GD_NGD_QTY: function (field) {
    var me = this,
      form = me.getView().down('#form_01').getForm(),
      total_qty = parseInt(form.findField('INSPECT_QTY').getValue() || 0),
      gd_qty = parseInt(form.findField('GD_QTY').getValue() || 0),
      ngd_qty = parseInt(form.findField('NGD_QTY').getValue() || 0),
      result_gd_qty = 0,
      result_ngd_qty = 0;

    if (field.name === 'GD_QTY') {
      gd_qty = parseInt(field.getValue() || 0);
      result_gd_qty = gd_qty;
      result_ngd_qty = total_qty - gd_qty;
    } else if (field.name === 'NGD_QTY') {
      ngd_qty = parseInt(field.getValue() || 0);
      result_gd_qty = total_qty - ngd_qty;
      result_ngd_qty = ngd_qty;
    }

    // GD_QTY와 NGD_QTY 값 업데이트
    form.findField('GD_QTY').setValue(result_gd_qty);
    form.findField('NGD_QTY').setValue(result_ngd_qty);

    // NGD_QTY 값이 존재하는 경우 버튼 활성화
    var errorExeCodeField = form.findField('ERROR_EXE_CODE');
    if (result_ngd_qty > 0) {
      errorExeCodeField.setDisabled(false); // 버튼 활성화
    } else {
      errorExeCodeField.setValue(''); // 값 초기화
      errorExeCodeField.setDisabled(true); // 버튼 비활성화
    }
  },

  onChangeField_INSPECT_METHOD: function (bool) {
    var me = this,
      form = me.getView().down('#form_01').getForm(),
      inspect_method = form.findField('INSPECT_METHOD').getValue().METHOD,
      sm_01 = me
        .getView()
        .down('#grid_01')
        .getSelectionModel()
        .getSelection()[0],
      inspect_qty = sm_01 ? sm_01.get('INSPECT_QTY') : 0;

    if (!sm_01) {
      Ext.Msg.alert('알림', '대상을 선택하세요.');
      return;
    }

    if (bool) {
      form.findField('SAMPLE_QTY').setValue(0.0);
      form.findField('SAMPLE_INSPECT_METHOD').setValue('');
    }

    if (inspect_method == '0' || inspect_method == '1') {
      //			form.findField('GD_QTY').setValue(inspect_qty);

      form.findField('INSPECT_QTY').setDisabled(false).setReadOnly(false);
      form.findField('GD_QTY').setDisabled(false).setReadOnly(false);
      form.findField('NGD_QTY').setDisabled(false).setReadOnly(false);
    } else if (inspect_method == '2') {
      // 무검사 선택시 모집단수량/양품량에 INSPECT_QTY 세팅
      //			form.findField('INSPECT_QTY').setValue(inspect_qty);
      //			form.findField('GD_QTY').setValue(inspect_qty);
      //			form.findField('NGD_QTY').setValue(0);
      form
        .findField('INSPECT_QTY')
        .setValue(sm_01.get('FAKE_INPUT_QTY') - sm_01.get('INSPECT_END_QTY'));
      form
        .findField('GD_QTY')
        .setValue(sm_01.get('FAKE_INPUT_QTY') - sm_01.get('INSPECT_END_QTY'));

      //            form.findField('INSPECT_QTY').setDisabled(true).setReadOnly(true);
      //            form.findField('GD_QTY').setDisabled(true).setReadOnly(true);
      //            form.findField('NGD_QTY').setDisabled(true).setReadOnly(true);
      //			me.getViewModel().getStore('gridStore_02').each(function(record, index) {
      //				record.set('SELECT_FLAG', true);
      //				record.set('INSPECT_VALUE', inspect_qty);
      //				record.set('FLAW_QTY', 0);
      //				record.set('GD_FLAG', '1');
      //			})
    } else if (me.rViewOption == 'new') {
      form.findField('GD_QTY').setValue(0.0);
      form.findField('NGD_QTY').setValue(0.0);
      form.findField('INSPECT_QTY').setDisabled(false).setReadOnly(false);
      form.findField('GD_QTY').setDisabled(false).setReadOnly(false);
      form.findField('NGD_QTY').setDisabled(false).setReadOnly(false);
    }

    me.getView().down('#RESULT_GBN_01').toggle(false);
    me.getView().down('#RESULT_GBN_02').toggle(false);

    form.findField('SAMPLE_QTY').setDisabled(bool);
    form.findField('SAMPLE_INSPECT_METHOD').setDisabled(bool);

    me.getView().down('#RESULT_GBN').setDisabled(bool);
    me.getView().down('#RESULT_GBN_LABEL').setDisabled(bool);
  },

  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue('');
    me.onChange(field);
  },

  onBtn_Menu_Click: function (menu) {
    var me = this,
      btn = menu.up('button');

    if (btn.itemId == 'btn_SearchDate01') {
      me.onSet_BtnText(btn, '가입고일', menu);
    } else if (btn.itemId == 'btn_SearchDate02') {
      me.onSet_BtnText(btn, '발주일', menu);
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

      if (btn.itemId == 'btn_SearchDate02') {
        fromDate = null;
        toDate = null;
      }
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
    var me = this,
      search1 = me.getView().down('#serchCustName').getValue(),
      search2 = me.getView().down('#SearchItem').getValue(),
      search3 = me.getView().down('#serchOrderNo').getValue(),
      menu = btn.up('toolbar').ownerCt;

    if (search1 || search2 || search3) {
      btn.up('button').setText('검색어 설정됨');
    } else {
      btn.up('button').setText('검색어');
    }

    menu.hide();
    me.onView();
  },

  onReset_SearchField: function (btn) {
    var me = this;

    btn.up('button').setText('검색어');

    me.getView().down('#serchCustName').setValue('');
    me.getView().down('#SearchItem').setValue('');
    me.getView().down('#serchOrderNo').setValue('');
  },

  onView_OptionField: function (btn) {
    var me = this,
      opt1 = me.getView().down('#cboPlant').getValue(),
      opt2 = me.getView().down('#cboState').getValue(),
      menu = btn.up('toolbar').ownerCt;

    if (opt1 || opt2) {
      btn.up('button').setText('선택사항 설정됨');
    } else {
      btn.up('button').setText('선택사항');
    }

    menu.hide();
    me.onView();
  },

  onReset_OptionField: function (btn) {
    var me = this;

    btn.up('button').setText('선택사항');

    me.getView().down('#cboPlant').setValue(gFactoryCode);
    me.getView().down('#cboState').setValue('2');
  },

  onToggle: function (segmented, btn, isPressed, eOpts) {
    var me = this,
      sm = me.getView().down('#grid_01').getSelectionModel().getSelection()[0],
      form = me.getView().down('#form_01').getForm(),
      radio_inspect = form.findField('INSPECT_METHOD').getValue(),
      result_gd_qty = 0,
      result_ngd_qty = 0;

    const grid_02 = me.getView().down('#grid_02');

    if (!sm) {
      Ext.Msg.alert('알림', '대상 품목을 선택하세요.');
      btn.toggle(false);
      return;
    }

    if (!radio_inspect.METHOD) {
      Ext.Msg.alert('알림', '검사방법을 선택하세요.');
      btn.toggle(false);
      return;
    }

    // 검사방법이 샘플검사일 경우
    if (radio_inspect.METHOD == '1') {
      if (parseInt(form.findField('SAMPLE_QTY').getValue()) < 1) {
        Ext.Msg.alert('알림', '시료 수량을 입력하세요.');
        btn.toggle(false);
        return;
      }
    }

    if (btn.value == '1') {
      // 합격
      result_gd_qty = form.findField('INSPECT_QTY').getValue();
      result_ngd_qty = 0;
    } else if (btn.value == '0') {
      // 불합격
      result_gd_qty = 0;
      result_ngd_qty = form.findField('INSPECT_QTY').getValue();
    }

    grid_02.getStore().each(function (record) {
      record.set('GD_FLAG', btn.value);
      record.commit(); // 변경 확정
    });

    // UI 새로고침
    grid_02.getView().refresh();

    // NGD_QTY 값이 존재하는 경우 버튼 활성화
    var errorExeCodeField = form.findField('ERROR_EXE_CODE');
    if (result_ngd_qty > 0) {
      errorExeCodeField.setDisabled(false); // 버튼 활성화
    } else {
      errorExeCodeField.setValue(''); // 값 초기화
      errorExeCodeField.setDisabled(true); // 버튼 비활성화
    }

    form.findField('GD_QTY').setValue(result_gd_qty);
    form.findField('NGD_QTY').setValue(result_ngd_qty);
  },

  onRenderer_RESULT_GBN: function (
    value,
    metaData,
    record,
    rowIdx,
    colIdx,
    store,
    view,
  ) {
    var me = this;
    var store = this.getViewModel().getStore('storeCombo_ResultGbn');
    if (!store || value === null || value === undefined) {
      return ''; // 값이 없으면 빈 문자열 반환
    }

    var rec = store.findRecord('CODE_ID', value, 0, false, true, true);
    return rec ? rec.get('CODE_NAME') : '';
  },

  /*
   * 	검사항목별 검사결과 등록 그리드 (grid_02)의 부적합사진 등록을 위한 함수
   */
  onView_FixMaterialImage: function (grid, rowIdx, colIdx) {
    grid.getSelectionModel().select(rowIdx);

    var me = this,
      sm = grid.getSelectionModel().getSelection()[0],
      win;

    if (!sm.get('INSPECT_NO') || sm.get('INSPECT_NO') == '') {
      Ext.Msg.alert('알림', '검사결과를 등록 후 첨부 가능합니다.');
      return;
    }

    if (!win) {
      win = Ext.create('iPlusERP.view.QC.WQC300.WQC302_WIN01');
      win.getController().pCtrl = me;
      win.getController().pLocation = '';
      win.getController().pParam1 = sm.get('FACTORY_CODE');
      win.getController().pParam2 = sm.get('INSPECT_NO');
      win.getController().pParam3 = sm.get('INSPECT_SEQNO');
      win.getController().pParam4 = sm.get('INSPECT_CODE');
      win.getController().onView();
    }
    win.show();
    win.on('close', function () {
      grid.getStore().reload();
    });
  },

  onOpenWindow: function () {
    var me = this,
      factory_code = me.getView().down('#cboPlant').getValue(),
      grid = me.getView().down('#grid_02'),
      win;

    if (!win) {
      win = Ext.create('iPlusERP.view.QC.WQC200.WQC202_WIN01');
      win.getController().pCtrl = me;
      win.getController().pLocation = '';
      win.getController().pParam1 = factory_code;
      win.getController().onView();
    }
    win.show();
    win.on('close', function () {
      grid.getStore().reload();
    });
  },

  /*
   * 	수입검사등록 엑셀
   */
  onExcel: function () {
    var me = this,
      grid = me.getView().down('#grid_01'),
      store = grid.getStore(),
      excelArray = [],
      win;

    if (store.getCount() < 1) {
      Ext.Msg.alert('알림', '데이터가 없습니다.');
      return;
    }

    grid.excelTitle = '수입검사현황';
    excelArray.push(grid);

    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmSY112_Window');
      win.getController().pCtrl = me;
      win.getController().pLocation = '';
      win.getController().pParam1 = excelArray;
      win.getController().pParam2 = '';
      win.getController().onSetExcel();
    }
    win.show();
  },
});
