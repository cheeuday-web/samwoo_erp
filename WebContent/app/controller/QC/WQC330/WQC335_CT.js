Ext.define('iPlusERP.controller.QC.WQC330.WQC335_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WQC335_CT',

  rSelectRecord: false,
  rSelectIndex: 0,
  rRecord: false,
  rMsgRecord: false,
  pCtrl: false,
  NAMES: [],
  SIZES: [],
  TYPES: [],
  arrayDocu: '',
  saveFalg: false,

  init: function () {
    this.control({
      'WQC335_VW textfield': {
        change: this.onChange,
      },
      'WQC335_VW numberfield': {
        change: this.onChange,
      },
      'WQC335_VW datefield': {},
      'WQC335_VW #grid_Docu': {
        cellclick: this.onCellClick,
      },
      'WQC335_VW checkboxfield': {},
      'WQC335_VW button': {
        click: this.onBtnClick,
      },
    });

    //		onSetCommonCombo(this, 'cboStore_Plant', '132'); 		// 사업장

    this.onInit();
  },

  onInit: function () {
    var me = this;

    me.onSet_BeginValue();
    me.onSet_Factory();
  },

  /*-------------------------------------------------------------------------
   * 이벤트명 : onSet_Factory()
   * 내용설명 : 사업장 세팅
   *-------------------------------------------------------------------------*/
  onSet_Factory: function () {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_Plant');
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

  uploadAfterrender: function (fileObj) {
    var me = this;
    fileObj.fileInputEl.set({ multiple: 'multiple' });
  },

  onCellClick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    var dataIndex = view.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'DOCU_NAME') {
      var DOCU_CODE = record.get('DOCU_CODE').trim();
      var DOCU_NAME = record.get('DOCU_NAME').trim();

      var url =
        Ext.manifest.api_url +
        '/com/eqg/jvFileDownload2?FileCode=' +
        DOCU_CODE +
        '&FileName=' +
        encodeURIComponent(DOCU_NAME) +
        '&GubunCode=01';

      window.open(url, '_self'); //다운로드
    }
  },

  uploadChange: function (btn, e, value) {
    var me = this;
    var INCONGRUITY_REQ_NO = me
      .getView()
      .down('#inconGruityReqNo')
      .getValue()
      .trim();
    this.duringFileSelect = true;
    if (INCONGRUITY_REQ_NO == '') {
      showToast('알림', '접수등록 후 첨부파일이 등록 가능합니다.');
      return;
    }
    (upload = btn.fileInputEl.dom), (files = upload.files);
    me.arrayDocu = '';
    me.NAMES = [];
    me.SIZES = [];
    me.TYPES = [];
    value = '';

    if (files) {
      var store = me.getViewModel().getStore('gridStore_Docu');
      var date = getServerDateSync();
      for (var i = 0; i < files.length; i++) {
        me.NAMES.push(files[i].name);
        me.SIZES.push(files[i].size);
        me.TYPES.push(getFileType(files[i].name));
        value = me.NAMES.join(',');
        var record = {
          DOCU_NAME: me.NAMES[i],
          FILE_SIZE: me.SIZES[i],
          FILE_EXT: me.TYPES[i],
          BASE_NAME: gBaseName,
          OPTIME: getServerDateSync(),
        };
        //				for (var i=0; i<store.getCount(); i++) {
        //					var record2 = store.getAt(i);
        //					if (record2.dirty) {
        //						record2.set('DOCU_NAME', record.NAMES);
        //						record2.set('FILE_SIZE', record.SIZES);
        //						record2.set('FILE_EXT',record.TYPES);
        //						record2.set('BASE_NAME', record.BASE_NAME);
        //						record2.set('OPTIME', record.OPTIME);
        //					}
        //					}
        store.add(record);
      }
    }

    btn.fileInputEl = btn.button.fileInputEl;
    btn.inputEl.dom.value = value;

    delete this.duringFileSelect;

    me.onLfn_TDO704_WQC335_01_IUD(INCONGRUITY_REQ_NO);
    me.ftpSubmit(INCONGRUITY_REQ_NO);
  },

  onLfn_TDO704_WQC335_01_IUD: function (btn, INCONGRUITY_REQ_NO) {
    var me = this;
    var INCONGRUITY_REQ_NO = me
      .getView()
      .down('#inconGruityReqNo')
      .getValue()
      .trim();
    var vDocCode = '';
    var store = me.getViewModel().getStore('gridStore_Docu');
    for (var i = 0; i < me.NAMES.length; i++) {
      Ext.Ajax.request({
        url: Ext.manifest.api_url + '/com/common/jvStoreMax_05',
        method: 'GET',
        async: false,
        params: {
          DOCU_CODE: '',
        },
        success: function (response) {
          var obj = JSON.parse(response.responseText);

          var DOCU_CODE = obj[0].DOCU_CODE;

          var myObj = {
            FACTORY_CODE: gFactoryCode,
            DOCU_CODE: DOCU_CODE,
            DOCU_NAME: me.NAMES[i],
            FILE_SIZE: me.SIZES[i],
            FILE_EXT: me.TYPES[i].toLowerCase(),
            INCONGRUITY_REQ_NO: INCONGRUITY_REQ_NO,
            OPMAN_CODE: gUserId,
            IUD: 'I',
          };

          Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_03_IUD',
            method: 'POST',
            async: false,
            params: {
              data: Ext.util.JSON.encode(myObj),
            },
            success: function (response) {
              if (i == 0) {
                vDocCode = DOCU_CODE;
              } else {
                vDocCode += ',' + DOCU_CODE;
              }

              me.arrayDocu = vDocCode;
              store.reload();
            },
            failure: function () {
              Ext.Msg.alert(
                '알림',
                '문서를 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
              );
              return;
            },
          });
        },
      });
    }
  },

  ftpSubmit: function (INCONGRUITY_REQ_NO) {
    var me = this;
    var form = this.getView().down('#form_Docu').getForm();
    var store = me.getViewModel().getStore('gridStore_Docu');
    form.submit({
      url:
        Ext.manifest.api_url +
        '/com/etc/jvFileUpload?DOCU_CODE=' +
        me.arrayDocu +
        '&GUBUN_CODE=01',
      waitMsg: '파일 업로드중..',
      success: function (fp, res) {
        showToast('알림', '파일을 업로드 하였습니다.');
        me.getView()
          .down('filefield')
          .fileInputEl.set({ multiple: 'multiple' });
        store.reload();
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          '알림',
          '첨부파일을 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        me.getView()
          .down('filefield')
          .fileInputEl.set({ multiple: 'multiple' });
        //	var INCONGRUITY_REQ_NO = me.getView().down('#inconGruityReqNo').getValue().trim();
        var vStr = me.arrayDocu.split(',');
        for (var i = 0; i < vStr.length; i++) {
          var myObj = {
            DOCU_CODE: vStr[i],
            DOCU_NAME: '',
            FILE_SIZE: 0,
            FILE_EXT: '',
            CUSTOMER_CODE: '',
            SECURITY_ALL_OPEN_FLAG: '1',
            OPMAN_CODE: gUserId,
            IUD: 'D',
          };

          Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_03_IUD',
            method: 'POST',
            async: false,
            params: {
              data: Ext.util.JSON.encode(myObj),
            },
            success: function (response) {},
            failure: function () {
              Ext.Msg.alert(
                '알림',
                '잠시 네트워크에 장애가 발생하고 있습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
              );
              return;
            },
          });
        }
        me.arrayDocu = '';
      },
    });
  },

  onCellClick: function (view, td, cellIndex, record, tr, rowIndex, e, eOpts) {
    var me = this;

    var dataIndex = view.getGridColumns()[cellIndex].dataIndex;
    if (dataIndex == 'DOCU_NAME') {
      var DOCU_CODE = record.get('DOCU_CODE').trim();
      var DOCU_NAME = record.get('DOCU_NAME').trim();

      var url =
        Ext.manifest.api_url +
        '/com/etc/jvFileDownload2?FileCode=' +
        DOCU_CODE +
        '&FileName=' +
        encodeURIComponent(DOCU_NAME) +
        '&GubunCode=01';

      window.open(url, '_self'); //다운로드
    }
  },

  onDelDocu: function (grid, rowIndex, colIndex) {
    var me = this;
    var INCONGRUITY_REQ_NO = me
      .getView()
      .down('#inconGruityReqNo')
      .getValue()
      .trim();
    grid.getSelectionModel().select(rowIndex);
    var sm = grid.getSelectionModel().getSelection()[0];
    var store = me.getViewModel().getStore('gridStore_Docu');

    if (sm) {
      Ext.MessageBox.show({
        title: '알림',
        msg:
          '이 파일을 삭제하시겠습니까? <br><i class="fa fa-file-o" aria-hidden="true" style="padding:10px 0 0 0;font-size:14px;"></i>&nbsp' +
          sm.get('DOCU_NAME'),
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.WARNING,
        buttonText: {
          yes: '예(Y)',
          no: '아니요(N)',
        },
        fn: function (btn) {
          if (btn == 'yes') {
            sm.set('INCONGRUITY_REQ_NO', INCONGRUITY_REQ_NO);
            sm.set('OPMAN_CODE', gUserId);
            sm.set('IUD', 'D');
            store.remove(sm);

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

  onSet_BeginValue: function () {
    var me = this;

    me.getView().down('#cboPlant').setValue(gPlantCode); // 사업장

    var form_status = me.getView().down('#form_status');
    var form_D2 = me.getView().down('#form_D2'),
      form_D3 = me.getView().down('#form_D3'),
      form_D5 = me.getView().down('#form_D5'),
      form_D8 = me.getView().down('#form_D8');

    // 폼의 최초 세팅값을 다시 설정함.
    var fields = form_status.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.beginValue = field.originalValue;
      field.dirtyCls = 'fieldDirtyCls01';
    });

    fields = form_D2.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.beginValue = field.originalValue;
      field.dirtyCls = 'fieldDirtyCls01';
    });
    fields = form_D3.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.beginValue = field.originalValue;
      field.dirtyCls = 'fieldDirtyCls01';
    });
    fields = form_D5.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.beginValue = field.originalValue;
      field.dirtyCls = 'fieldDirtyCls01';
    });
    fields = form_D8.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.beginValue = field.originalValue;
      field.dirtyCls = 'fieldDirtyCls01';
    });
  },

  onNew: function () {
    var me = this;

    me.rSelectRecord = false; //중요!

    me.onNew_form_status();
    me.onNew_form_Docu();
    me.onNew_form_D2();
    me.onNew_form_D3();
    me.onNew_form_D5();
    me.onNew_form_D8();
  },

  onNew_form_status: function () {
    var me = this;
    var form_status = me.getView().down('#form_status');
    form_status.reset(); // 세부정보 폼 초기화

    var fields = form_status.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.originalValue = field.beginValue;
    });

    form_status.reset(); // 세부정보 폼 초기화
  },
  onNew_form_Docu: function () {
    var me = this;
    var form_Docu = me.getView().down('#form_Docu');
    form_Docu.reset(); // 세부정보 폼 초기화

    var fields = form_Docu.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.originalValue = field.beginValue;
    });

    form_Docu.reset(); // 세부정보 폼 초기화
  },

  onNew_form_D2: function () {
    var me = this;
    var form_D2 = me.getView().down('#form_D2');
    form_D2.reset(); // 세부정보 폼 초기화

    var fields = form_D2.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.originalValue = field.beginValue;
    });
    var grid_Docu = me.getView().down('#grid_Docu');
    grid_Docu.getStore().removeAll();
    grid_Docu.getStore().clearData();
    form_D2.reset(); // 세부정보 폼 초기화
  },

  onNew_form_D3: function () {
    var me = this;
    var form_D3 = me.getView().down('#form_D3');
    form_D3.reset(); // 세부정보 폼 초기화

    var fields = form_D3.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.originalValue = field.beginValue;
    });

    form_D3.reset(); // 세부정보 폼 초기화
  },

  onNew_form_D5: function () {
    var me = this;
    var form_D5 = me.getView().down('#form_D5');
    form_D5.reset(); // 세부정보 폼 초기화

    var fields = form_D5.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.originalValue = field.beginValue;
    });

    form_D5.reset(); // 세부정보 폼 초기화

    var grid_01 = me.getView().down('#grid_01'),
      grid_02 = me.getView().down('#grid_02');
    grid_01.getStore().removeAll();
    grid_01.getStore().clearData();
    grid_02.getStore().removeAll();
    grid_02.getStore().clearData();
  },

  onNew_form_D8: function () {
    var me = this;
    var form_D8 = me.getView().down('#form_D8');
    form_D8.reset(); // 세부정보 폼 초기화

    var fields = form_D8.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.originalValue = field.beginValue;
    });

    form_D8.reset(); // 세부정보 폼 초기화
  },

  onAddRow: function (btn) {
    var me = this;
    var grid = btn.up('grid');
    var store = grid.getStore();

    var record = {
      GBN_CODE: grid.itemId == 'grid_01' ? '1' : '2',
      SEQ: 0,
      REMARK: '',
      ACTION_DATE: '',
    };

    store.add(record);
    store.getAt(store.getCount() - 1).set('IUD', 'IU'); //dirty
  },

  onDeleteRow: function (grid, rowIndex, colIndex) {
    var me = this;
    var store = grid.getStore();

    grid.getSelectionModel().select(rowIndex);
    var sm = grid.getSelectionModel().getSelection()[0];

    sm.set('IUD', 'D');
    sm.set('OPMAN_CODE', gUserId);
    store.remove(sm);
  },

  onOpenWindow: function (field) {
    var me = this;

    switch (field.name) {
      case 'INCONGRUITY_REQ_NO': {
        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.QC.WQC330.WQC335_WIN02');
          win.getController().pCtrl = me;
          win.getController().pLocation = field.up('form');
          win.getController().pSingleFlag = '1';
          win.getController().pParam1 = '';
          win.getController().pParam2 = '';
        }
        win.show();
        break;
      }
      case 'INCON_GBN2_NAME': {
        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.QC.WQC330.WQC335_WIN01');
          win.getController().pCtrl = me;
          win.getController().pLocation = field.up('form');
          win.getController().pSingleFlag = '1';
          win.getController().pParam1 = '';
          win.getController().pParam2 = '';
        }
        win.show();
        break;
      }
      case 'STATUS_FLAG_NAME':
      case 'ACTION_SCALE_NAME':
      case 'REPEAT_FLAG_NAME':
      case 'D3CONFIRM_NAME':
      case 'D3MANUFACTORY_NAME':
      case 'D3SOLUTION_NAME':
      case 'LINK_GBN_NAME': {
        me.onOpenCommonWindow(field);
        break;
      }
      case 'PARENT_ITEM_CODE':
      case 'TARGET_ITEM_CODE':
      case 'MODULE_ITEM_CODE': {
        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.common.window.AddMaterial');
          win.getController().pCtrl = me;
          win.getController().pLocation = field; // field(=textfield전체)를 위치를 win창에 보내기
          win.getController().pSingleFlag = '1';
          win.getController().pParam1 = '';
          win.getController().pParam2 = '';
          win.getController().pParam3 = '';
          //					win.down('#grid_Material').columnManager.getHeaderByDataIndex('SELECT').setHidden(true);
          //					win.down('#panel_BtnAll').setHidden(true);
          //					win.down('#grid_SelectMaterial').setHidden(true);
          win.getController().onView();
        }
        win.show();
        break;
      }
      case 'PLAN_CHARGE_NAME':
      case 'ACTION_CHARGE_NAME':
      case 'CONFIRM_CHARGE_NAME': {
        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.common.window.AddUsers');
          win.getController().pCtrl = me;
          win.getController().pLocation = field; // field(=textfield전체)를 위치를 win창에 보내기
          win.getController().pSingleFlag = true; // 단일여부
          win.getController().pOverapFlag = false; // 중복여부
          //					win.getController().onSetView(me, field, '');
          win.getController().onView();
        }
        win.show();
        break;
      }
      case 'PLAN_DEPT_NAME': {
        // 검색필드 내 관리부서
        if (!win) {
          win = Ext.create('iPlusERP.view.common.window.AddDept');
          win.getController().pCtrl = me;
          win.getController().pLocation = field; // field(=textfield전체)를 위치를 win창에 보내기
          win.getController().pSingleFlag = true; // 단일여부
          win.getController().pOverapFlag = false; // 중복여부
          //					win.getController().onSetView(me, 'tf_MngDept', '');
        }
        win.show();
        break;
      }
    }
  },

  onSetSingleMaterial: function (location, record) {
    var me = this;

    switch (location.name) {
      case 'PARENT_ITEM_CODE': {
        me.getView()
          .down('#tf_parentItemCode')
          .setValue(record.get('MATERIAL_CODE'));
        me.getView()
          .down('#tf_parentItemName')
          .setValue(record.get('MATERIAL_NAME'));
        me.getView()
          .down('#tf_parentItemSpec')
          .setValue(record.get('MATERIAL_SPEC'));
        break;
      }
      case 'TARGET_ITEM_CODE': {
        me.getView()
          .down('#tf_targetItemCode')
          .setValue(record.get('MATERIAL_CODE'));
        me.getView()
          .down('#tf_targetItemName')
          .setValue(record.get('MATERIAL_NAME'));
        me.getView()
          .down('#tf_targetItemSpec')
          .setValue(record.get('MATERIAL_SPEC'));
        me.getView()
          .down('#tf_targetItemManufactory')
          .setValue(record.get('MANUFACTORY'));
        break;
      }
      case 'MODULE_ITEM_CODE': {
        me.getView()
          .down('#tf_moduleItemCode')
          .setValue(record.get('MATERIAL_CODE'));
        me.getView()
          .down('#tf_moduleItemName')
          .setValue(record.get('MATERIAL_NAME'));
        me.getView()
          .down('#tf_moduleItemSpec')
          .setValue(record.get('MATERIAL_SPEC'));
        break;
      }
    }
  },

  onOpenCommonWindow: function (field) {
    var me = this;

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmSY113_Window');
      win.getController().pCtrl = me;
      win.getController().pLocation = field;
      win.getController().pSingleFlag = '1';
      win.getController().pParam1 = field.fieldGubun;
      win.getController().pParam2 = '';
      win
        .down('grid')
        .setTitle(
          field.fieldLabel.replace(
            '<span style="color:red;font-weight:bold" data-qtip="Required">*</span>',
            ''
          ) +
            ' 선택 <span style="font-size:12px;">(공통코드:' +
            field.fieldGubun +
            ')'
        );
    }
    win.show();
    win.getController().onView();
  },

  onSet_GubunText: function (field, pRecord) {
    var me = this;
    var form = field.up('form').getForm();

    form
      .findField(field.name.substring(0, field.name.length - 5))
      .setValue(pRecord.get('CODE_ID2'));
    form.findField(field.name).setValue(pRecord.get('CODE_NAME'));
  },

  onSetSingleUser: function (cLocation, record) {
    var me = this;
    var form = cLocation.up('form').getForm();

    console.log(form);

    form.findField(cLocation.name).setValue(record.get('EMPLOYEE_NO'));
    form.findField(cLocation.name).setValue(record.get('BASE_NAME'));
  },

  onSetSingleDept: function (cLocation, record) {
    var me = this;
    var form = me.getView().down('#form_D2').getForm();

    form.findField(cLocation.name).setValue(record.get('DEPT_CD'));
    form.findField(cLocation.name).setValue(record.get('DEPT_NM'));
    //		form.findField(cLocation.name).setValue(record.get('DEPT_CD'));
  },

  onSet_Work: function (form, parentRecord, record) {
    var me = this;

    var form = form.getForm();

    form.findField('INCON_GBN1_NAME').setValue(parentRecord.get('CODE_NAME'));
    form.findField('INCON_GBN1').setValue(parentRecord.get('CODE_ID2'));
    form.findField('INCON_GBN2_NAME').setValue(record.get('CODE_NAME'));
    form.findField('INCON_GBN2').setValue(record.get('CODE_ID2'));
  },

  onSet_INCONGRUITY_REQ_NO: function (location, record) {
    var me = this;

    var form_status = me.getView().down('#form_status');
    var form_Docu = me.getView().down('#form_Docu');
    var form_D2 = me.getView().down('#form_D2'),
      form_D3 = me.getView().down('#form_D3'),
      form_D5 = me.getView().down('#form_D5'),
      form_D8 = me.getView().down('#form_D8');

    me.onNew();

    me.rSelectRecord = record;

    form_status.loadRecord(record);

    //각 단계별 대표정보 1개를 이용해서 등록/삭제 여부를 판단함.
    if (
      record.get('INCONGRUITY_REQ_NO') &&
      record.get('INCONGRUITY_REQ_NO') != ''
    ) {
      form_D2.loadRecord(record);
      var grid_Docu = me.getView().down('#grid_Docu');
      me.onView_Grid_docu(grid_Docu);
    }
    if (record.get('PLAN_CHARGE') && record.get('PLAN_CHARGE') != '') {
      form_D3.loadRecord(record);
    }
    if (record.get('ACTION_SCALE') && record.get('ACTION_SCALE') != '') {
      form_D5.loadRecord(record);

      var grid_01 = me.getView().down('#grid_01'),
        grid_02 = me.getView().down('#grid_02');
      me.onView_Grid(grid_01);
      me.onView_Grid(grid_02);
    }
    if (record.get('CONFIRM_CHARGE') && record.get('CONFIRM_CHARGE') != '') {
      form_D8.loadRecord(record);
    }
  },

  onClearTrigger: function (field) {
    var me = this;
    var form = field.up('form').getForm();

    field.setValue('');

    switch (field.name) {
      case 'INCON_GBN2_NAME': {
        form.findField('INCON_GBN1').setValue('');
        form.findField('INCON_GBN1_NAME').setValue('');
        form.findField('INCON_GBN2').setValue('');
        form.findField('INCON_GBN2_NAME').setValue('');
        break;
      }
      case 'PLAN_DEPT_NAME':
      case 'STATUS_FLAG_NAME':
      case 'PLAN_CHARGE_NAME':
      case 'ACTION_CHARGE_NAME':
      case 'CONFIRM_CHARGE_NAME':
      case 'ACTION_SCALE_NAME':
      case 'REPEAT_FLAG_NAME':
      case 'D3CONFIRM_NAME':
      case 'D3MANUFACTORY_NAME':
      case 'D3SOLUTION_NAME':
      case 'LINK_GBN_NAME': {
        form
          .findField(field.name.substring(0, field.name.length - 5))
          .setValue('');
        break;
      }
      case 'PARENT_ITEM_CODE': {
        form.findField('PARENT_ITEM_NAME').setValue('');
        form.findField('PARENT_ITEM_SPEC').setValue('');
        break;
      }
      case 'TARGET_ITEM_CODE': {
        form.findField('TARGET_ITEM_NAME').setValue('');
        form.findField('TARGET_ITEM_SPEC').setValue('');
        form.findField('TARGET_ITEM_NAME').setValue('');
        form.findField('TARGET_ITEM_SPEC').setValue('');
        form.findField('TARGET_MANUFACTORY').setValue('');
        break;
      }
      case 'MODULE_ITEM_CODE': {
        form.findField('MODULE_ITEM_NAME').setValue('');
        form.findField('MODULE_ITEM_SPEC').setValue('');
        break;
      }
    }
  },

  onChange: function (field, record) {
    var me = this;

    switch (field.name) {
      case 'INCON_GBN2_NAME':
      case 'PLAN_DEPT_NAME':
      case 'STATUS_FLAG_NAME':
      case 'PLAN_CHARGE_NAME':
      case 'ACTION_CHARGE_NAME':
      case 'CONFIRM_CHARGE_NAME':
      case 'ACTION_SCALE_NAME':
      case 'REPEAT_FLAG_NAME':
      case 'D3CONFIRM_NAME':
      case 'D3MANUFACTORY_NAME':
      case 'D3SOLUTION_NAME':
      case 'LINK_GBN_NAME':
      case 'PARENT_ITEM_CODE':
      case 'TARGET_ITEM_CODE':
      case 'MODULE_ITEM_CODE': {
        field.getTrigger('search')[field.getValue() ? 'hide' : 'show']();
        break;
      }
      case 'ISSUE_QTY':
      case 'TOT_QTY': {
        var form = field.up('form').getForm();
        var issueQty = form.findField('ISSUE_QTY').getValue(),
          totQty = form.findField('TOT_QTY').getValue(),
          ngPer = form.findField('NG_PER');

        ngPer.setValue(totQty != 0 ? (issueQty / totQty) * 100 : 0);
      }
    }
  },

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'btn_D2Add':
      case 'btn_D3Add':
      case 'btn_D5Add':
      case 'btn_D8Add': {
        me.onBtn_Add(btn);
        break;
      }

      case 'btn_D2Delete':
      case 'btn_D3Delete':
      case 'btn_D5Delete':
      case 'btn_D8Delete': {
        me.onBtn_Delete(btn);
        break;
      }
    }
  },

  onCheck_Status: function (regOpt) {
    var me = this;

    if (!me.rSelectRecord) {
      return false;
    }

    //각 단계별 대표정보 1개를 이용해서 등록/삭제 여부를 판단함.
    if (regOpt == '1' && me.rSelectRecord.get('INCONGRUITY_REQ_NO')) {
      //등록번호
      return true;
    } else if (regOpt == '2' && me.rSelectRecord.get('PLAN_CHARGE')) {
      //담당자
      return true;
    } else if (regOpt == '3' && me.rSelectRecord.get('ACTION_SCALE')) {
      //횡전개
      return true;
    } else if (regOpt == '4' && me.rSelectRecord.get('CONFIRM_CHARGE')) {
      //승인자
      return true;
    } else {
      return false;
    }
  },

  onBtn_Delete: function (btn) {
    var me = this;
    var form = btn.up('form');
    var formArr = ['form_D2', 'form_D3', 'form_D5', 'form_D8'];
    var textArr = ['접수(D2)', '조치(D3,D4)', '개선(D5,D6,D7)', '승인(D8)'];
    var idx = formArr.indexOf(form.itemId);
    var regOpt = idx + 1 + '';

    var loopFlag = true;
    for (var i = idx; i < formArr.length; i++) {
      if (i == idx && !me.onCheck_Status(i + 1 + '')) {
        loopFlag = false;
        Ext.Msg.alert('알림', '등록한 내역이 없습니다.');
        return;
      } else if (i > idx && me.onCheck_Status(i + 1 + '')) {
        Ext.Msg.alert('알림', '다음 단계를 먼저 삭제한 후 진행하세요.');
        loopFlag = false;
        return;
      }
    }
    if (!loopFlag) {
      return;
    }

    Ext.MessageBox.show({
      title: '알림',
      msg: textArr[idx] + '를 삭제하시겠습니까?',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          form.reset(); //필수 값을 지운 상태에서 삭제를 위해 form.submit을 할 경우, 오류 발생. reset() 후 삭제를 진행해야 함.

          form.submit({
            url: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_01_IUD',
            params: {
              REG_OPT: regOpt,
              INCONGRUITY_REQ_NO: me.rSelectRecord.get('INCONGRUITY_REQ_NO')
                ? me.rSelectRecord.get('INCONGRUITY_REQ_NO')
                : '',
              CUR_OPMAN_CODE: gUserId, //OPMAN_CODE로 보내면, form_D2의 OPMAN_CODE가 우선적으로 보내지기 때문에 - 빈값이 계속 넘어감;;
              IUD: 'D',
            },
            waitMsg: '삭제중...',
            success: function (fp, res) {
              showToast('알림', '삭제를 완료했습니다.');
              me.onView_InconGruityReqNo(
                me.rSelectRecord.get('INCONGRUITY_REQ_NO'),
                regOpt,
                'D'
              );
            },
            failure: function (response, request) {
              Ext.Msg.alert(
                '알림',
                textArr[idx] +
                  '를 삭제하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
              );
              return;
            },
          });
        } else if (btn == 'no') {
          return false;
        }
      },
    });
  },

  onCheck_regGrid: function () {
    var me = this;
    var grid_01 = me.getView().down('#grid_01'),
      grid_02 = me.getView().down('#grid_02');
    var store_01 = grid_01.getStore(),
      store_02 = grid_02.getStore();

    var check01 = true;
    for (var i = 0; i < store_01.getCount(); i++) {
      var record = store_01.getAt(i);

      if (record.dirty) {
        if (record.get('REMARK') == '') {
          check01 = false;
          onCellEditFocus2(store_01.indexOf(record), 'REMARK', grid_01);
          return;
        }

        record.set(
          'INCONGRUITY_REQ_NO',
          me.rSelectRecord.get('INCONGRUITY_REQ_NO')
        );
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');
      }
    }
    if (!check01) {
      return false;
    }

    var check02 = true;
    for (var i = 0; i < store_02.getCount(); i++) {
      var record = store_02.getAt(i);

      if (record.dirty) {
        if (record.get('REMARK') == '') {
          check02 = false;
          onCellEditFocus2(store_02.indexOf(record), 'REMARK', grid_02);
          return;
        }

        record.set(
          'INCONGRUITY_REQ_NO',
          me.rSelectRecord.get('INCONGRUITY_REQ_NO')
        );
        record.set('OPMAN_CODE', gUserId);
        record.set('IUD', 'IU');
      }
    }
    if (!check02) {
      return false;
    }

    return true;
  },

  onBtn_Add: function (btn) {
    var me = this;
    var form = btn.up('form');
    var formArr = ['form_D2', 'form_D3', 'form_D5', 'form_D8'];
    var idx = formArr.indexOf(form.itemId);

    if (form.itemId != 'form_D2' && !me.onCheck_Status(idx + '')) {
      Ext.Msg.alert('알림', '이전 단계를 먼저 등록한 후 진행하세요.');
      return;
    }

    if (form.isValid()) {
      //4개의 form 모두 등록을 진행해야하기 때문에 별도로 조건을 추가함.
      if (
        !me.getView().down('#tf_STATUS_FLAG').getValue() ||
        me.getView().down('#tf_STATUS_FLAG').getValue() == ''
      ) {
        Ext.Msg.alert('알림', '상태 값을 입력하세요');
        me.getView().down('#tf_STATUS_FLAG').focus();
        return;
      }

      var regOpt = '';
      var msg = '';

      if (form.itemId == 'form_D2') {
        regOpt = '1';
        msg = '접수(D2)';
      } else if (form.itemId == 'form_D3') {
        regOpt = '2';
        msg = '조치(D3,D4)';
      } else if (form.itemId == 'form_D5') {
        regOpt = '3';
        msg = '개선(D5,D6,D7)';

        if (!me.onCheck_regGrid()) {
          showToast('알림', '대책 내용을 입력하세요.');
          return;
        }
      } else if (form.itemId == 'form_D8') {
        regOpt = '4';
        msg = '승인(D8)';
      }

      form.submit({
        url: Ext.manifest.api_url + '/com/QC/WQC330/jvWQC335_01_IUD',
        params: {
          REG_OPT: regOpt,
          INCONGRUITY_REQ_NO: me.rSelectRecord
            ? me.rSelectRecord.get('INCONGRUITY_REQ_NO')
            : '',
          STATUS_FLAG: me.getView().down('#tf_STATUS_FLAG').getValue(), //form_D2에 속해있으므로 무조건 저장하기위해, 따로 파라미터로 보냄.
          INCOM_FLAG: me.getView().down('#chk_INCOM_FLAG').getValue(), //form_D2에 속해있으므로 무조건 저장하기위해, 따로 파라미터로 보냄.
          CUR_OPMAN_CODE: gUserId, //OPMAN_CODE로 보내면, form_D2의 OPMAN_CODE가 우선적으로 보내지기 때문에 - 빈값이 계속 넘어감;;
          IUD: 'IU',
        },
        waitMsg: '저장중...',
        success: function (fp, res) {
          var obj = JSON.parse(res.response.responseText);
          var inconGruityReqNo = obj.INCONGRUITY_REQ_NO;
          if (form.itemId != 'form_D5') {
            showToast('알림', msg + ' 등록을 완료했습니다.');
            //						me.onView_InconGruityReqNo(inconGruityReqNo, regOpt, 'IU');
          } else {
            //form_D5는 그리드 저장을 이어서 해야함.
            me.onReg_Grid(inconGruityReqNo, regOpt, msg);
          }
        },
        failure: function (response, request) {
          Ext.Msg.alert(
            '알림',
            msg +
              '를 등록하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
          );
          return;
        },
      });
    } else {
      Ext.Msg.alert('알림', '필수 값을 입력하세요');
      return;
    }
  },

  onReg_Grid: function (inconGruityReqNo, regOpt, msg) {
    var me = this;
    var grid_01 = me.getView().down('#grid_01'),
      grid_02 = me.getView().down('#grid_02');
    var store_01 = grid_01.getStore(),
      store_02 = grid_02.getStore();

    var modiGrid01 = store_01.getModifiedRecords(),
      remoGrid01 = store_01.getRemovedRecords();
    var modiGrid02 = store_02.getModifiedRecords(),
      remoGrid02 = store_02.getRemovedRecords();

    var case1 =
      modiGrid01.length == 0 &&
      remoGrid01.length == 0 &&
      modiGrid02.length == 0 &&
      remoGrid02.length == 0
        ? true
        : false; //grid 저장없음.
    var case2 =
      (modiGrid01.length != 0 || remoGrid01.length != 0) &&
      modiGrid02.length == 0 &&
      remoGrid02.length == 0
        ? true
        : false; //유츌대책 저장
    var case3 =
      modiGrid01.length == 0 &&
      remoGrid01.length == 0 &&
      (modiGrid02.length != 0 || remoGrid02.length != 0)
        ? true
        : false; //개선대책 저장
    var case4 =
      (modiGrid01.length != 0 || remoGrid01.length != 0) &&
      (modiGrid02.length != 0 || remoGrid02.length != 0)
        ? true
        : false; //유출대책 & 개선대책 저장.

    if (case1) {
      showToast('알림', msg + ' 등록을 완료했습니다.');
      me.onView_InconGruityReqNo(inconGruityReqNo, regOpt, 'IU');
    } else {
      if (case2) {
        store_01.sync({
          success: function () {
            showToast('알림', msg + ' 등록을 완료했습니다.');
            me.onView_InconGruityReqNo(inconGruityReqNo, regOpt, 'IU');
          },
          callback: function () {},
        });
      } else if (case3) {
        store_02.sync({
          success: function () {
            showToast('알림', msg + ' 등록을 완료했습니다.');
            me.onView_InconGruityReqNo(inconGruityReqNo, regOpt, 'IU');
          },
          callback: function () {},
        });
      } else if (case4) {
        store_01.sync({
          success: function () {
            store_02.sync({
              success: function () {
                showToast('알림', msg + ' 등록을 완료했습니다.');
                me.onView_InconGruityReqNo(inconGruityReqNo, regOpt, 'IU');
              },
              callback: function () {},
            });
          },
          callback: function () {},
        });
      }
    }
  },

  onView_Grid_docu: function (grid) {
    var me = this;
    var store = me.getViewModel().getStore('gridStore_Docu');
    //var store = me.getViewModel().getStore('gridStore_Docu');
    store.load({
      params: {
        INCONGRUITY_REQ_NO: me.rSelectRecord.get('INCONGRUITY_REQ_NO'),
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          me.getView()
            .down('filefield')
            .fileInputEl.set({ multiple: 'multiple' });
        }
      },
    });
  },

  onView_Grid: function (grid) {
    var me = this,
      store = grid.getStore();
    store.load({
      params: {
        INCONGRUITY_REQ_NO: me.rSelectRecord.get('INCONGRUITY_REQ_NO'),
        GBN_CODE: grid.itemId == 'grid_01' ? '1' : '2',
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

  onView_InconGruityReqNo: function (inconGruityReqNo, regOpt, iud) {
    var me = this;
    var form_status = me.getView().down('#form_status');
    var form_D2 = me.getView().down('#form_D2'),
      form_D3 = me.getView().down('#form_D3'),
      form_D5 = me.getView().down('#form_D5'),
      form_D8 = me.getView().down('#form_D8');

    var store = me.getViewModel().getStore('formStore');

    store.load({
      params: {
        INCONGRUITY_REQ_NO: inconGruityReqNo,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            me.onNew();
            return;
          }

          me.rSelectRecord = records[0];

          form_status.loadRecord(records[0]);

          if (regOpt == '1') {
            me.onNew_form_D2();

            if (iud == 'IU') {
              //삭제 후 기본값을 뿌릴 수 없기 떄문에, 삭제('D')일 경우에는 loadRecord를 수행하지 않는다.
              form_D2.loadRecord(records[0]);
            }
          } else if (regOpt == '2') {
            me.onNew_form_D3();

            if (iud == 'IU') {
              //삭제 후 기본값을 뿌릴 수 없기 떄문에, 삭제('D')일 경우에는 loadRecord를 수행하지 않는다.
              form_D3.loadRecord(records[0]);
            }
          } else if (regOpt == '3') {
            me.onNew_form_D5();

            if (iud == 'IU') {
              //삭제 후 기본값을 뿌릴 수 없기 떄문에, 삭제('D')일 경우에는 loadRecord를 수행하지 않는다.
              form_D5.loadRecord(records[0]);
            }

            me.onView_Grid(me.getView().down('#grid_01'));
            me.onView_Grid(me.getView().down('#grid_02'));
          } else if (regOpt == '4') {
            me.onNew_form_D8();

            if (iud == 'IU') {
              //삭제 후 기본값을 뿌릴 수 없기 떄문에, 삭제('D')일 경우에는 loadRecord를 수행하지 않는다.
              form_D8.loadRecord(records[0]);
            }
          } else if (regOpt == '1234') {
            me.onNew_form_D2();
            me.onNew_form_D3();
            me.onNew_form_D5();
            me.onNew_form_D8();

            form_D2.loadRecord(records[0]);

            if (me.onCheck_Status('2')) {
              form_D3.loadRecord(records[0]);
            }
            if (me.onCheck_Status('3')) {
              form_D5.loadRecord(records[0]);
              me.onView_Grid(me.getView().down('#grid_01'));
              me.onView_Grid(me.getView().down('#grid_02'));
            }
            if (me.onCheck_Status('4')) {
              form_D8.loadRecord(records[0]);
            }
          }
        }
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          '시스템',
          '부적합접수/처리등록을 조회하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        return;
      },
    });
  },
});
