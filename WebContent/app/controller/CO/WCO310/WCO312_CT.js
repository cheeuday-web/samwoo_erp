Ext.define('iPlusERP.controller.CO.WCO310.WCO312_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.WCO312_CT',

  rSelect: 0,
  rSelectMaterial: '',
  imageCnt: 0,
  NAMES: [],
  SIZES: [],
  TYPES: [],
  arrayDocu: '',
  useMaterial: '',
  chkAlter: false,

  init: function () {
    this.control({
      WCO312_VW: {
        beforeclose: this.onBeforeClose,
      },
      'WCO312_VW fieldset textfield': {
        keypress: this.onKeyPress,
      },
      'WCO312_VW #grid_01': {
        select: this.onSelect,
      },
      'WCO312_VW #grid_Docu': {
        cellclick: this.onCellClick,
      },
      'WCO312_VW combo': {
        select: this.onSelect_Combo,
        change: this.onChange,
      },
      'WCO312_VW button': {
        click: this.onBtnClick,
      },
      'WCO312_VW form textfield': {
        keydown: this.onKeyDown,
        change: this.onChange_tf,
      },
      'WCO312_VW form numberfield': {
        focusleave: this.onFocusleave,
      },
    });

    this.onSetCombo01(); // 품목계정
    this.onSetCombo02(); // 대분류
    this.onSetCombo07(); // 대분류

    //		onSetCommonCombo(this, 'storeCombo_05', '125'); // 사용구분
    //		onSetCommonCombo(this, 'storeCombo_11', '161'); // 보관방법
    //		onSetCommonCombo(this, 'storeCombo_12', '162'); // 계량구분
    //		onSetCommonCombo(this, 'storeCombo_13', '106'); // 단위

    //		onSetCommonCombo2(this, 'cboStore_INTER_LOCK_GBN_CODE', '171', '001'); // 등록업무

    this.onSet_BeginValue();
  },

  onSet_BeginValue: function () {
    var me = this;

    var form = me.getView().down('#form_Detail');

    // 폼의 최초 세팅값을 다시 설정함.
    var fields = form.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.beginValue = field.originalValue;
      field.dirtyCls = 'fieldDirtyCls01';
    });
  },

  onKeyPress: function (field, event, options) {
    if (field.itemId != 'tf_MAKER_CUST' && field.itemId != 'tf_SUPPLIER_CUST') {
      if (event.getKey() == event.ENTER) {
        this.onView();
      }
    }
  },

  onSetCombo01: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_01');
    store.load({
      params: {
        TAC_CODE: 'A0402',
        DR_CR_FLAG: '0',
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSetCombo02: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_02');
    store.load({
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSetCombo03: function (ITEM_KIND1) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_03');
    store.load({
      params: {
        ITEM_KIND1: ITEM_KIND1,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSetCombo04: function (ITEM_KIND1, ITEM_KIND2) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_04');
    store.load({
      params: {
        ITEM_KIND1: ITEM_KIND1,
        ITEM_KIND2: ITEM_KIND2,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSetCombo07: function () {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_07');
    store.load({
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSetCombo08: function (ITEM_KIND1) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_08');
    store.load({
      params: {
        ITEM_KIND1: ITEM_KIND1,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onSetCombo09: function (ITEM_KIND1, ITEM_KIND2) {
    var me = this;

    var store = this.getViewModel().getStore('storeCombo_09');
    store.load({
      params: {
        ITEM_KIND1: ITEM_KIND1,
        ITEM_KIND2: ITEM_KIND2,
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length > 0) {
            me.getView().down('#combo_09').setValue(store.getAt(0));
          }
        }
      },
    });
  },

  onNew: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    grid.getSelectionModel().deselect(me.rSelect);

    me.rSelect = 0;

    var form = me.getView().down('#form_Detail');

    // 폼의 최초 세팅값을 다시 설정함.
    var fields = form.getForm().getFields().items;
    Ext.each(fields, function (field) {
      field.originalValue = field.beginValue;
    });

    form.reset(); // 세부정보 폼 초기화
    me.getView().down('#form_InterLock').reset(); // 인터락 폼 초기화

    var tabpanel = me.getView().down('tabpanel');
    tabpanel.setActiveTab(0);
    for (var i = 0; i < tabpanel.items.length; i++) {
      var tabs = tabpanel.items.items[i];
      tabs.setDisabled(i != 0);
    }

    me.getViewModel().getStore('gridStore_InterLockStatus').removeAll(); // 인터락 상태 그리드 초기화
    me.getViewModel().getStore('gridStore_Docu').removeAll(); // 첨부파일 그리드 초기화

    var imagePanel = me.getView().lookup('imagePanel');
    imagePanel.addTool({
      xtype: 'displayfield',
      margin: '0 5 -8 0',
      value: '<span style="color:#fff">최적 사이즈 300px X 300px</span>',
    });
    var items = [];

    imagePanel.removeAll();
    items.push({
      xtype: 'image',
      itemId: 'card02-0',
      src: 'resources/images/default_item_image.jpg',
      style: 'border:1px solid #d0d0d0; background:#fff;',
      width: 300,
      height: 300,
    });
    imagePanel.add(items);
  },

  onView: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = this.getViewModel().getStore('store_01');
    store.load({
      params: {
        MATERIAL_FLAG: me.getView().down('#combo_01').getValue(),
        MATERIAL_CODE: '',
        MATERIAL_NAME: me.getView().down('#tf_Search').getValue(),
        MATERIAL_SPEC: '',
        ITEM_KIND1: me.getView().down('#combo_02').getValue()
          ? me.getView().down('#combo_02').getValue()
          : '',
        ITEM_KIND2: me.getView().down('#combo_03').getValue()
          ? me.getView().down('#combo_03').getValue()
          : '',
        ITEM_KIND3: me.getView().down('#combo_04').getValue()
          ? me.getView().down('#combo_04').getValue()
          : '',
        USE_FLAG: me.getView().down('#combo_05').getValue()
          ? me.getView().down('#combo_05').getValue()
          : '',
        PLANT_CODE: me.getView().down('#cbf_PLANT').getValue()
          ? me.getView().down('#cbf_PLANT').getValue()
          : '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }

          var record1 = store.findRecord('MATERIAL_CODE', me.rSelectMaterial);
          var record2 = store.findRecord(
            'MATERIAL_NAME',
            me.rSelectMaterial,
            0,
            true,
            true
          );
          var record = record1 ? record1 : record2;
          if (record) {
            me.rSelect = store.indexOf(record);
          } else {
            me.rSelect = 0;
          }

          grid.getView().refresh();
          grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
          grid.getView().focusRow(me.rSelect);
          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },

  onView2: function (materialCode) {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = this.getViewModel().getStore('store_01');
    store.load({
      params: {
        MATERIAL_FLAG: '',
        MATERIAL_CODE: '',
        MATERIAL_NAME: materialCode,
        MATERIAL_SPEC: '',
        ITEM_KIND1: '',
        ITEM_KIND2: '',
        ITEM_KIND3: '',
        USE_FLAG: '',
        PLANT_CODE: '',
      },
      callback: function (records, op, success) {
        if (success) {
          if (records.length == 0) {
            return;
          }
          store.sorters.clear();

          var record1 = store.findRecord('MATERIAL_CODE', me.rSelectMaterial);
          var record2 = store.findRecord(
            'MATERIAL_NAME',
            me.rSelectMaterial,
            0,
            true,
            true
          );
          var record = record1 ? record1 : record2;
          if (record) {
            me.rSelect = store.indexOf(record);
          } else {
            me.rSelect = 0;
          }

          grid.getView().refresh();
          grid.view.bufferedRenderer.scrollTo(me.rSelect, false);
          grid.getView().focusRow(me.rSelect);
          grid.getSelectionModel().select(me.rSelect);
        }
      },
    });
  },

  onReg: function () {
    var me = this;

    var form = me.getView().down('#form_Detail').getForm(),
      values = form.getFieldValues();

    if (form.isValid()) {
      if (values.DELETE_FLAG == '1' && !me.chkAlter) {
        if (me.onChk_Material(values.MATERIAL_CODE)) {
          Ext.MessageBox.show({
            title: '알림',
            msg:
              '이미 [' +
              me.useMaterial +
              ']에서 사용중인 원재료입니다. <br>그래도 미사용으로 변경하시겠습니까?',
            buttons: Ext.Msg.YESNO,
            icon: Ext.MessageBox.WARNING,
            buttonText: {
              yes: '예(Y)',
              no: '아니요(N)',
            },
            fn: function (btn) {
              if (btn == 'yes') {
                me.chkAlter = true;
                me.onReg();
              }
            },
          });
          return;
        }
      }

      if (form.isDirty()) {
        if (values.DELETE_FLAG == '0') {
          if (
            me.onOverlap_Material(
              values.MATERIAL_CODE,
              values.MATERIAL_NAME,
              values.MATERIAL_SPEC,
              values.MATERIAL_FLAG,
              values.STORE_METHOD,
              values.EXPIRY_DAY_CNT,
              values.EXPIRY_MONTH_CNT
            )
          ) {
            Ext.Msg.alert(
              '알림',
              '이미 등록된 자재[' + values.MATERIAL_NAME + ']입니다.'
            );
            return;
          }
        }
      }

      form.submit({
        url: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO312_01_IUD',
        params: {
          EMPLOYEE_NO: gUserId,
          IUD: 'IU',
        },
        waitMsg: '원재료 저장중...',
        success: function (fp, res) {
          showToast('알림', '저장 하였습니다.');
          me.rSelectMaterial =
            values.MATERIAL_CODE != ''
              ? values.MATERIAL_CODE
              : values.MATERIAL_NAME;
          me.chkAlter = false;
          me.onView();
        },
        failure: function (response, request) {
          Ext.Msg.alert(
            '시스템',
            '자재 등록하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
          );
        },
      });
    }
  },

  onDelete: function () {
    var me = this;

    var form = me.getView().down('#form_Detail').getForm(),
      values = form.getFieldValues();

    if (me.onChk_Material(values.MATERIAL_CODE)) {
      Ext.Msg.alert(
        '알림',
        '이미 사용중인 원재료[' +
          values.MATERIAL_NAME +
          ']는 삭제할 수 없습니다.'
      );
      return;
    }

    if (form.isValid()) {
      Ext.MessageBox.show({
        title: '알림',
        msg:
          '이 원재료를 삭제하시겠습니까? <br><i class="fa fa-file-o" aria-hidden="true" style="padding:10px 0 0 0;font-size:14px;"></i>&nbsp' +
          values.MATERIAL_NAME,
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.WARNING,
        buttonText: {
          yes: '예(Y)',
          no: '아니요(N)',
        },
        fn: function (btn) {
          if (btn == 'yes') {
            form.submit({
              url: Ext.manifest.api_url + '/com/CO/WCO310/jvWCO312_01_IUD',
              params: {
                EMPLOYEE_NO: gUserId,
                IUD: 'D',
              },
              waitMsg: '자재 삭제중...',
              success: function (fp, res) {
                showToast('알림', '삭제 하였습니다.');
                me.onNew();
                me.onView();
              },
              failure: function (response, request) {
                Ext.Msg.alert(
                  '시스템',
                  '자재를 삭제하는 중에 문제가 발생했습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
                );
              },
            });
          }
        },
      });
    }
  },

  onChk_Material: function (materialCode) {
    var me = this;

    var isThare = false;
    me.useMaterial = '';

    Ext.Ajax.request({
      url:
        Ext.manifest.api_url + '/com/common/jvStoreFunction_CHECK_USE_MATERIAL',
      async: false,
      params: {
        MATERIAL_CODE: materialCode,
      },
      success: function (response) {
        var obj = JSON.parse(response.responseText);

        if (Number(obj[0].CNT) > 0) {
          me.useMaterial =
            obj[0].MATERIAL_NAME.split(',')[0] +
            '외 ' +
            (Number(obj[0].CNT) - 1) +
            '건';
          isThare = true;
        }
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '원재료 사용여부를 체크하는중에 문제가 발생하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
      },
    });

    return isThare;
  },

  onOverlap_Material: function (
    MATERIAL_CODE,
    MATERIAL_NAME,
    MATERIAL_SPEC,
    MATERIAL_FLAG,
    STORE_METHOD,
    EXPIRY_DAY_CNT,
    EXPIRY_MONTH_CNT
  ) {
    var me = this;

    var isThare = false;

    Ext.Ajax.request({
      url:
        Ext.manifest.api_url +
        '/com/common/jvStoreFunction_CHECK_OVERLAP_MATERIAL',
      async: false,
      params: {
        MATERIAL_CODE: MATERIAL_CODE,
        MATERIAL_NAME: MATERIAL_NAME,
        MATERIAL_SPEC: MATERIAL_SPEC,
        MATERIAL_FLAG: MATERIAL_FLAG,
        STORE_METHOD: STORE_METHOD,
        EXPIRY_DAY_CNT: EXPIRY_DAY_CNT,
        EXPIRY_MONTH_CNT: EXPIRY_MONTH_CNT,
      },
      success: function (response) {
        var obj = JSON.parse(response.responseText);

        if (Number(obj[0].CNT) > 0) {
          isThare = true;
        }
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '원재료 중복여부를 체크하는중에 문제가 발생하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
      },
    });

    return isThare;
  },

  onSelect_Combo: function (field, record) {
    var me = this;

    switch (field.itemId) {
      case 'combo_07': {
        // 대분류
        me.getView().down('#combo_08').setValue(null);
        me.getView().down('#combo_09').setValue(null);
        me.onSetCombo08(field.getValue());
        break;
      }
      case 'combo_08': {
        // 중분류
        me.getView().down('#combo_09').setValue(null);
        me.onSetCombo09(
          me.getView().down('#combo_07').getValue(),
          field.getValue()
        );
        break;
      }
      case 'cboINTER_LOCK_GBN_CODE': {
        // 등록업무
        me.onChkInterLock(field);
        break;
      }
    }
  },

  onChange: function (field, record) {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();
    var fValue = field.getValue();

    switch (field.itemId) {
      case 'combo_02': {
        // 대분류
        field.getTrigger('clear')[field.getValue() ? 'show' : 'hide']();
        me.getView().down('#combo_03').setValue(null);
        me.getView().down('#combo_04').setValue(null);
        me.onSetCombo03(field.getValue());
        break;
      }
      case 'combo_03': {
        // 중분류
        field.getTrigger('clear')[field.getValue() ? 'show' : 'hide']();
        me.getView().down('#combo_04').setValue(null);
        me.onSetCombo04(
          me.getView().down('#combo_02').getValue(),
          field.getValue()
        );
        break;
      }
      case 'tf_Search': {
        // 통합검색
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
      //			case 'combo_01':  // 품목계정
      case 'combo_04': // 소분류
      case 'combo_05': {
        // 사용구분
        field.getTrigger('clear')[field.getValue() ? 'show' : 'hide']();
        break;
      }
    }
  },

  filterStore: function (field, value, store) {
    var me = this;

    store.clearFilter();
    if (!!value) {
      var filters = [
        new Ext.util.Filter({
          filterFn: function (item) {
            return (
              item
                .get('MATERIAL_CODE')
                .toLowerCase()
                .indexOf(value.toLowerCase()) > -1 ||
              item
                .get('MATERIAL_NAME')
                .toLowerCase()
                .indexOf(value.toLowerCase()) > -1 ||
              item
                .get('MATERIAL_SPEC')
                .toLowerCase()
                .indexOf(value.toLowerCase()) > -1
            );
          },
        }),
      ];
      store.filter(filters);
    }
  },

  onRenderer: function (value, meta, record) {
    var me = this;

    var searchString = me.getView().down('#tf_Search').getValue();

    if (searchString.length > 0) {
      return me.strMarkRedPlus(searchString, value);
    }
    return value;
  },

  strMarkRedPlus: function (search, subject) {
    if (regExp_escape(search)) {
      return subject;
    }

    return subject.replace(
      new RegExp('(' + search + ')', 'gi'),
      "<span style='color:red;'><b>$1</b></span>"
    );
  },

  onClearTriggerClick: function (field) {
    var me = this;

    field.setValue('');
  },

  onChange_tf: function (field, value) {
    var me = this;

    switch (field.itemId) {
      case 'tf_COUNTRYOFORIN': // 원산지
      case 'tf_MAKER_CUST':
      case 'tf_SUPPLIER_CUST': {
        if (value.length > 0) {
          field.getTrigger('search').hide();
          field.getTrigger('clear').show();
        } else {
          field.getTrigger('search').show();
          field.getTrigger('clear').hide();

          me.onRemove_FieldValue(field);
        }
        break;
      }
    }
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

      me.onInsertTCO403H_02(view, record, url); // 열람이력
    }
  },

  onInsertTCO403H_02: function (view, record, url) {
    var me = this;

    var store = view.getStore();

    var myObj = {
      MATERIAL_CODE: record.get('MATERIAL_CODE').trim(),
      DOCU_CODE: record.get('DOCU_CODE').trim(),
      VIEW_SEQ: 0,
      EMPLOYEE_NO: gUserId,
      VIEW_TIME: Ext.util.Format.date(getServerDateSync(), 'YmdHis'),
      VIEW_FLAG: '2',
      JIKWI_NAME: gLevelName,
      OPMAN_CODE: gUserId,
      IUD: 'IU',
    };

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_04_IUD2',
      method: 'POST',
      async: false,
      params: {
        data: Ext.util.JSON.encode(myObj),
      },
      success: function (response) {
        window.open(url, '_self');
        store.reload();
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '열람이력을 저장하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        return;
      },
    });
  },

  onSelect: function (grid, record, index, eOpts) {
    var me = this;

    me.rSelect = index;
    me.rSelectMaterial = record.get('MATERIAL_CODE');

    var tabpanel = me.getView().down('tabpanel');
    for (var i = 0; i < tabpanel.items.length; i++) {
      var tabs = tabpanel.items.items[i];
      tabs.setDisabled(false);
    }

    me.getView().down('#form_InterLock').reset(); // 인터락 폼 초기화
    me.getView().down('#segBtn01').setDisabled(false);
    me.getView().down('#segBtn02').setDisabled(false);
    me.getView().down('segmentedbutton').setValue(0);

    me.onAllCombo(record); // 대,중,소 콤보 세팅
    me.onSetImage(record); // 자재 이미지 세팅
    me.onView_InterLockStatus(record); // 인터락 상태 조회
    me.onView_InterLock(record); // 인터락 조회
    me.onLsb_GetDocuInfo(record.get('MATERIAL_CODE')); // 첨부파일 조회
  },

  onAllCombo: function (record) {
    var me = this;

    var store = me.getViewModel().getStore('storeCombo_08');
    store.load({
      params: {
        ITEM_KIND1: record.get('ITEM_KIND1'),
      },
      callback: function (records, op, success) {
        if (success) {
          var store = me.getViewModel().getStore('storeCombo_09');
          store.load({
            params: {
              ITEM_KIND1: record.get('ITEM_KIND1'),
              ITEM_KIND2: record.get('ITEM_KIND2'),
            },
            callback: function (records, op, success) {
              if (success) {
                var form = me.getView().down('#form_Detail');
                form.getForm().loadRecord(record);
              }
            },
          });
        }
      },
    });
  },

  onSetImage: function (record) {
    var me = this;

    var imagePanel = me.getView().lookup('imagePanel');
    var items = [];

    imagePanel.removeAll();

    var store = this.getViewModel().getStore('store_02');
    store.load({
      params: {
        MATERIAL_CODE: record.get('MATERIAL_CODE').trim(),
      },
      callback: function (records, op, success) {
        if (success) {
          imagePanel.down('#card-prev').setDisabled(true);
          imagePanel.down('#card-next').setDisabled(true);

          if (records.length == 0) {
            items.push({
              xtype: 'image',
              itemId: 'card02-0',
              src: 'resources/images/default_item_image.jpg',
              style: 'border:1px solid #d0d0d0; background:#fff;',
              width: 300,
              height: 300,
            });
            imagePanel.add(items);
            return;
          }

          if (records.length > 1) {
            imagePanel.down('#card-next').setDisabled(false);
          }

          me.imageCnt = records.length;

          for (var i = 0; i < records.length; i++) {
            var record = records[i];

            items.push({
              xtype: 'image',
              itemId: 'card02-' + i,
              src:
                materialUrl +
                record.get('MATERIAL_CODE').trim() +
                '_' +
                record.get('IMAGE_SEQ'),
              style: 'border:1px solid #d0d0d0; background:#fff;',
              width: 300,
              height: 300,
            });
          }

          imagePanel.add(items);
        }
      },
    });
  },

  onView_InterLockStatus: function (record) {
    var me = this;

    var store = this.getViewModel().getStore('gridStore_InterLockStatus');
    store.load({
      params: {
        MATERIAL_CODE: record.get('MATERIAL_CODE').trim(),
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onView_InterLock: function (record) {
    var me = this;

    var store = this.getViewModel().getStore('gridStore_InterLock');
    store.load({
      params: {
        MATERIAL_CODE: record.get('MATERIAL_CODE').trim(),
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onLsb_GetDocuInfo: function (MATERIAL_CODE) {
    var me = this;

    var store = this.getViewModel().getStore('gridStore_Docu');
    store.load({
      params: {
        MATERIAL_CODE: MATERIAL_CODE,
        EMP_CODE: gUserId,
      },
      callback: function (records, op, success) {
        if (success) {
        }
      },
    });
  },

  onCreateImage: function (btn) {
    var me = this;

    var MATERIAL_CODE = me.getView().down('#MATERIAL_CODE').getValue().trim();
    if (MATERIAL_CODE == '') {
      Ext.Msg.alert('알림', '자재를 먼저 등록 후 이미지를 등록하세요.');
      return;
    }

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.CO.WCO300.WCO302_WIN01');
      win.getController().pCtrl = me;
      win.getController().pLocation = me.getView().lookup('imagePanel');
      win.getController().pParam1 = MATERIAL_CODE;
      win.getController().pParam2 = '';
      win.getController().onView();
      win.on('close', function () {
        me.onView();
      });
    }
    win.show();
  },

  showNext: function () {
    this.doCardNavigation(1);
  },

  showPrevious: function (btn) {
    this.doCardNavigation(-1);
  },

  doCardNavigation: function (incr) {
    var me = this;

    var imagePanel = me.getView().lookup('imagePanel');
    var l = imagePanel.getLayout();
    var i = l.activeItem.itemId.split('card02-')[1];
    var next = parseInt(i, 10) + incr;
    l.setActiveItem(next);

    imagePanel.down('#card-prev').setDisabled(next === 0);
    imagePanel.down('#card-next').setDisabled(next === me.imageCnt - 1);
  },

  onChkInterLock: function (combo) {
    var me = this;

    var grid = combo.up('grid');

    me.getView().down('#segBtn01').setDisabled(false);
    me.getView().down('#segBtn02').setDisabled(true);
    me.getView().down('segmentedbutton').setValue(0);

    if (combo.getValue() == '001') {
      me.onChkInterLockFlag(grid, '001');
    } else if (combo.getValue() == '002') {
      me.onChkInterLockFlag(grid, '002');
    }
  },

  onChkInterLockFlag: function (grid, gubun) {
    var me = this;

    var store = this.getViewModel().getStore('gridStore_InterLockStatus');
    store.each(function (record) {
      if (record.get('INTER_LOCK_GBN_CODE') == gubun) {
        if (record.get('INTER_LOCK_FLAG') == '0') {
          me.getView().down('#segBtn01').setDisabled(false);
          me.getView().down('#segBtn02').setDisabled(true);
        } else if (record.get('INTER_LOCK_FLAG') == '1') {
          me.getView().down('#segBtn01').setDisabled(true);
          me.getView().down('#segBtn02').setDisabled(false);
        }
        me.getView()
          .down('segmentedbutton')
          .setValue(Number(record.get('INTER_LOCK_FLAG')) == 0 ? 0 : 1);
      }
    });
  },

  onBtnClick: function (btn) {
    var me = this;

    switch (btn.itemId) {
      case 'BtnInterLock': {
        me.onBtnInterLock(btn);
        break;
      }
      case 'btn_SaveAs': {
        me.onBtn_SaveAs(btn);
        break;
      }
    }
  },

  onBtnInterLock: function (btn) {
    var me = this;

    var MATERIAL_CODE = me.getView().down('#MATERIAL_CODE').getValue().trim();
    if (MATERIAL_CODE == '') {
      return;
    }

    var grid = btn.up('grid');
    var store = grid.getStore();

    var form = btn.up('form').getForm(),
      values = form.getFieldValues();

    if (form.isValid()) {
      var record = {
        MATERIAL_CODE: MATERIAL_CODE,
        INTER_LOCK_GBN_CODE: values.INTER_LOCK_GBN_CODE,
        INTER_LOCK_SEQ: 0,
        INTER_LOCK_FLAG:
          me.getView().down('segmentedbutton').getValue() == 0 ? '1' : '0',
        INTER_LOCK_FLAG_NAME:
          me.getView().down('segmentedbutton').getValue() == 0
            ? '설정'
            : '해제',
        INTER_LOCK_APPLY_TIME:
          Ext.util.Format.date(values.INTER_LOCK_APPLY_DATE, 'Ymd') +
          values.INTER_LOCK_APPLY_TIME,
        INTER_LOCK_CNT: values.INTER_LOCK_CNT,
        REG_MAN_CODE: gUserId,
        REG_MAN_NAME: gBaseName,
        REG_TIME: Ext.util.Format.date(getServerDateSync(), 'YmdHi'),
        OPMAN_CODE: gUserId,
        IUD: 'IU',
      };
      store.insert(0, record);
      store.sync({
        success: function () {
          showToast('알림', 'Inter-Lock을 실행 하였습니다.');
        },
        callback: function () {
          me.onView();
          form.reset();
        },
      });
    }
  },

  onRenderer_INTER_LOCK_GBN_CODE: function (value) {
    var me = this;

    var store = this.getViewModel().getStore('cboStore_INTER_LOCK_GBN_CODE');
    if (value) {
      var record = store.findRecord('CODE_ID2', value);
      if (record) {
        return record.get('CODE_NAME_FULL');
      }
    }
  },

  uploadAfterrender: function (fileObj) {
    fileObj.fileInputEl.set({ multiple: 'multiple' });
  },

  uploadChange: function (btn, e, value) {
    var me = this;

    var MATERIAL_CODE = me.getView().down('#MATERIAL_CODE').getValue().trim();
    if (MATERIAL_CODE == '') {
      return;
    }

    this.duringFileSelect = true;

    (upload = btn.fileInputEl.dom), (files = upload.files);

    me.arrayDocu = '';
    me.NAMES = [];
    me.SIZES = [];
    me.TYPES = [];
    value = '';

    if (files) {
      for (var i = 0; i < files.length; i++) {
        me.NAMES.push(files[i].name);
        me.SIZES.push(files[i].size);
        me.TYPES.push(getFileType(files[i].name));
        value = me.NAMES.join(',');
      }
    }

    btn.fileInputEl = btn.button.fileInputEl;
    btn.inputEl.dom.value = value;

    delete this.duringFileSelect;

    me.onLfn_TDO704_TCO403H_IUD(MATERIAL_CODE);
    me.ftpSubmit(MATERIAL_CODE);
  },

  onLfn_TDO704_TCO403H_IUD: function (MATERIAL_CODE) {
    var me = this;

    var vDocCode = '';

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
            DOCU_CODE: DOCU_CODE,
            DOCU_NAME: me.NAMES[i],
            FILE_SIZE: me.SIZES[i],
            FILE_EXT: me.TYPES[i].toLowerCase(),
            MATERIAL_CODE: MATERIAL_CODE,
            SECURITY_ALL_OPEN_FLAG: '1',
            OPMAN_CODE: gUserId,
            IUD: 'I',
          };

          Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_04_IUD',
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

  ftpSubmit: function (MATERIAL_CODE) {
    var me = this;

    var form = this.getView().down('#form_Docu').getForm();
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
        me.onLsb_GetDocuInfo(MATERIAL_CODE);
      },
      failure: function (response, request) {
        Ext.Msg.alert(
          '알림',
          '첨부파일을 등록하는데 실패 하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        me.getView()
          .down('filefield')
          .fileInputEl.set({ multiple: 'multiple' });

        var vStr = DOCU_CODE.split(',');
        for (var i = 0; i < vStr.length; i++) {
          var myObj = {
            DOCU_CODE: vStr[i],
            DOCU_NAME: '',
            FILE_SIZE: 0,
            FILE_EXT: '',
            MATERIAL_CODE: '',
            SECURITY_ALL_OPEN_FLAG: '1',
            OPMAN_CODE: gUserId,
            IUD: 'D',
          };

          Ext.Ajax.request({
            url: Ext.manifest.api_url + '/com/CO/WCO300/jvWCO302_04_IUD',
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
        me.onLsb_GetDocuInfo(MATERIAL_CODE);
      },
    });
  },

  onOpenDocu: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);
    var sm = grid.getSelectionModel().getSelection()[0];

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmSY109_Window');
      win
        .getController()
        .onSetView_04(
          this,
          sm.get('MATERIAL_CODE').trim(),
          '',
          sm.get('DOCU_CODE').trim()
        );
    }
    win.show();
  },

  onDelDocu: function (grid, rowIndex, colIndex) {
    var me = this;

    grid.getSelectionModel().select(rowIndex);
    var sm = grid.getSelectionModel().getSelection()[0];
    var store = grid.getStore();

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

  onFocusleave: function (field) {
    var me = this;

    switch (field.name) {
      case 'UNIT_WEIGHT':
      case 'PACKING_WEIGHT':
      case 'PACKING_EA': {
        me.onAutoNumber(field);
      }
    }
  },

  onAutoNumber: function (field) {
    var me = this;

    var form = field.up('form').getForm();

    var vUNIT_WEIGHT = form.findField('UNIT_WEIGHT').getValue();
    var vPACKING_WEIGHT = form.findField('PACKING_WEIGHT').getValue();
    var vPACKING_EA = form.findField('PACKING_EA').getValue();

    if (field.name == 'PACKING_WEIGHT') {
      form.findField('PACKING_EA').setValue(vPACKING_WEIGHT / vUNIT_WEIGHT);
    } else {
      form.findField('PACKING_WEIGHT').setValue(vUNIT_WEIGHT * vPACKING_EA);
    }
  },

  onKeyDown: function (field, event) {
    var me = this;

    switch (field.name) {
      case 'MAKER_CUST_NAME':
      case 'SUPPLIER_CUST_NAME': {
        if (event.getKey() == event.ENTER && field.getValue().length > 0) {
          var win;
          if (!win) {
            win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
            win.getController().pCtrl = me;
            win.getController().pLocation = field;
            win.getController().pParam1 = field.getValue();
            win.getController().pParam2 = '';
            win.getController().onView();
          }
          win.show();
        }
        break;
      }
    }
  },

  onOpenWindow: function (field, event) {
    var me = this;

    switch (field.name) {
      case 'MAKER_CUST_NAME':
      case 'SUPPLIER_CUST_NAME': {
        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.common.window.FrmCO203_Window');
          win.getController().pCtrl = me;
          win.getController().pLocation = field;
          win.getController().pParam1 = field.getValue();
          win.getController().pParam2 = '';
          win.getController().onView();
        }
        win.show();
        break;
      }

      case 'QC_KIND_NAME1':
      case 'QC_KIND_NAME2': {
        var win;
        if (!win) {
          win = Ext.create('iPlusERP.view.QC.WQC100.WQC102_WIN01');
          win.getController().pCtrl = me;
          win.getController().pLocation = field.up('form').getForm();
          win.getController().pSingleFlag = '1';
          win.getController().pParam1 = '';
          win.getController().pParam2 = '';
          win.getController().onView();
        }
        win.show();
        break;
      }

      case 'COUNTRYOFORIN_NAME': {
        // 원산지
        me.onOpen_WCO302_WIN02(field);
        break;
      }
    }
  },

  onOpen_WCO302_WIN02: function (field) {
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
    win.down('#tf_Search').setValue(field.getValue());
    win.getController().onView();
  },

  onSet_GubunText: function (field, pRecord) {
    var me = this;

    var form = field.up('form').getForm();

    form.findField(field.tagField).setValue(pRecord.get('CODE_ID2').trim());
    form.findField(field.name).setValue(pRecord.get('CODE_NAME').trim());
  },

  onSet_QC_Single: function (form, record, combo, KFDA_REPORT_NO) {
    var me = this;

    form.findField('QC_KIND1').setValue(record.get('QC_KIND1'));
    form.findField('QC_KIND_NAME1').setValue(record.get('QC_KIND_NAME1'));

    form.findField('QC_KIND2').setValue(record.get('QC_KIND2'));
    form.findField('QC_KIND_NAME2').setValue(record.get('QC_KIND_NAME2'));
  },

  onSet_CUSTOMER: function (location, record) {
    var me = this;

    if (location.xtype == 'grid') {
      var sm = location.getSelectionModel().getSelection()[0];
      if (sm) {
        sm.set('CUSTOMER_CODE', record.get('CUSTOMER_CODE').trim());
        sm.set('CUSTOMER_NAME', record.get('CUSTOMER_NAME').trim());
      }
    } else if (location.xtype == 'textfield') {
      var form = location.up('form').getForm();
      form
        .findField(location.tagField)
        .setValue(record.get('CUSTOMER_CODE').trim());
      form
        .findField(location.name)
        .setValue(record.get('CUSTOMER_NAME').trim());
    }
  },

  onClearTrigger: function (field) {
    var me = this;

    switch (field.name) {
      case 'COUNTRYOFORIN_NAME': // 원산지
      case 'MAKER_CUST_NAME': // 제조사
      case 'SUPPLIER_CUST_NAME': {
        // 공급처
        me.onRemove_FieldValue(field);
        break;
      }
    }
  },

  onRemove_FieldValue: function (field) {
    var me = this;

    var form = field.up('form').getForm();

    if (field.name == 'MAKER_CUST_NAME') {
      form.findField('MAKER_CUST').setValue('');
    } else if (field.name == 'SUPPLIER_CUST_NAME') {
      form.findField('SUPPLIER_CUST').setValue('');
    } else if (field.name == 'COUNTRYOFORIN_NAME') {
      // 원산지
      form.findField('COUNTRYOFORIN_CODE').setValue('');
    }
    field.setValue('');
  },

  onBeforeClose: function () {
    var me = this;

    var form = me.getView().down('#form_Detail');
    if (form.isDirty()) {
      Ext.MessageBox.show({
        title: '알림',
        msg: '변경된 내역이 있습니다. <br>저장하시겠습니까?',
        buttons: Ext.Msg.YESNO,
        icon: Ext.MessageBox.INFO,
        buttonText: {
          yes: '예(Y)',
          no: '아니요(N)',
        },
        fn: function (btn) {
          if (btn == 'yes') {
            me.onReg();
          } else if (btn == 'no') {
            form.getForm().reset();
            me.getView().up('tabpanel').getTabBar().closeTab(me.getView().tab);
          }
        },
      });
      return false;
    }
  },

  onBtn_SaveAs: function (btn) {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var sm = grid.getSelectionModel().getSelection()[0];

    if (!sm) {
      Ext.Msg.alert('알림', '원재료를 선택하세요.');
      return;
    }

    var form = me.getView().down('#form_Detail').getForm();

    Ext.MessageBox.show({
      title: '알림',
      msg:
        '해당 원재료를 <span style="font-weight:bold;">[' +
        form.findField('MATERIAL_NAME').getValue() +
        ']</span> 다른 원재료로 저장하시겠습니까?',
      buttons: Ext.Msg.YESNO,
      icon: Ext.MessageBox.INFO,
      buttonText: {
        yes: '예(Y)',
        no: '아니요(N)',
      },
      fn: function (btn) {
        if (btn == 'yes') {
          form.findField('MATERIAL_CODE').setValue('');
          me.rSelectMaterial = form.findField('MATERIAL_NAME').getValue();
          me.onReg();
        }
      },
    });
  },
});
