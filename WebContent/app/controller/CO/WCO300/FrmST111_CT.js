/***************************************************************************
 * 프로그램명 : 기준정보>시스템관리>사업장권한설정 
 * 파  일  명 : FrmST111_CT.js
 * 작  성  자 : 박선희
 * 작  성  일 : 2018.12.28
 * 수정이력 
 *    1. 2018.12.28
 *       - 수정자   : 박선희
 *       - 수정내역 : 

 * 설      명 : 사업장권한설정 controller
 ***************************************************************************/
Ext.define('iPlusERP.controller.CO.WCO300.FrmST111_CT', {
  extend: 'Ext.app.ViewController',

  alias: 'controller.FrmST111_CT',

  rSelect: 0,
  rSelect_EmployeeNo: '',
  systemAuthFlag: false,

  init: function () {
    this.control({
      FrmST111_VW: {
        show: this.onShow,
      },
      'FrmST111_VW #grid_01': {
        select: this.onSelect,
      },
    });
    this.onView();
  },

  onShow: function () {
    var me = this;

    me.getView().down('#searchField').focus();
  },

  onView: function () {
    var me = this;

    me.onGridView();
  },

  onReg: function () {
    var me = this;

    var isThare = false;

    var grid = me.getView().down('#grid_02');
    var store = me.getViewModel().getStore('store_02');

    /*store.each(function(record) {
			if (record.get('SELECT2')) {
				isThare = true;
			}
		});
		
		if (!isThare) {
			Ext.Msg.alert('알림', '변경된 내역이 없습니다.');
			return;
		}*/

    store.each(function (record) {
      record.set('EMPLOYEE_NO', me.rSelect_EmployeeNo);

      if (record.get('SELECT2')) {
        record.set('IRU', 'IU');
      } else {
        record.set('IRU', 'D');
      }
    });

    store.sync({
      success: function () {
        showToast('알림', '저장 하였습니다.');
      },
      callback: function () {
        store.reload();
      },
    });
  },

  onGridView: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var store = me.getViewModel().getStore('store_01');
    store.load({
      params: {
        BASE_NAME: '',
        EMPLOYEE_NO: '',
        DEPT_NAME: '',
      },
      callback: function (records, operation, success) {
        if (success) {
          if (records.length > 0) {
            grid.getSelectionModel().select(me.rSelect);
          }
        }
      },
    });
  },

  onSelect: function (rowmodel, record, index, eOpts) {
    var me = this;

    me.rSelect = index;

    me.rSelect_EmployeeNo = record.get('EMPLOYEE_NO');

    me.onPlantView(record);
  },

  onPlantView: function (record) {
    var me = this;

    var grid = me.getView().down('#grid_02');
    var store = me.getViewModel().getStore('store_02');
    store.load({
      params: {
        FACTORY_CODE: gFactoryCode,
        EMPLOYEE_NO: record.get('EMPLOYEE_NO'),
      },
      callback: function (records, operation, success) {
        if (success) {
        }
      },
    });
  },

  /*onItemClick: function(grid, record, item, index, e) {
		var me = this;
		
		me.rSelect = index;
		
		me.onPlantView(record);
	},*/

  onChange: function (field, event, eOpts) {
    var me = this;

    var grid = field.up('#grid_01');
    var store = grid.getStore();
    var value = field.getValue();

    if (value == '') {
      field.getTrigger('clear').hide();
      me.filterStore(value, store);
      lastFilterValue = value;
    } else if (value && value !== lastFilterValue) {
      field.getTrigger('clear')[value.length > 0 ? 'show' : 'hide']();
      me.filterStore(value, store);
      lastFilterValue = value;
    }
  },

  filterStore: function (value, store) {
    var me = this;

    store.clearFilter();
    if (!!value) {
      var filters = [
        new Ext.util.Filter({
          filterFn: function (item) {
            return (
              item.get('FULL_NAME').toLowerCase().indexOf(value.toLowerCase()) >
              -1
            );
          },
        }),
      ];
      store.filter(filters);
    }
  },

  onRenderer: function (value) {
    var me = this;

    var searchString = me.getView().down('#searchField').getValue();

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

  onClearTriggerClick: function (field) {
    // 내장함수(field: textfield 안에 있는 자신)
    var me = this;

    var grid = field.up('#grid_01');
    var store = grid.getStore();

    field.setValue();
    store.clearFilter();
    field.getTrigger('clear').hide(); // clear는  view에서 handler: 'onClearTriggerClick'의 이름
  },

  onBtn_CopyAuth: function (btn) {
    var me = this;

    var isThare = false;

    var grid = me.getView().down('#grid_01');
    var store = grid.getStore();

    store.each(function (record) {
      if (record.get('SELECT')) {
        isThare = true;
      }
    });

    if (!isThare) {
      Ext.Msg.alert('알림', '권한을 부여할 사용자을 선택 체크하세요.');
      return;
    }

    var win;
    if (!win) {
      win = Ext.create('iPlusERP.view.common.window.FrmHR107_Window');
      win.getController().onSetView(me, grid, '');
    }
    win.show();
  },

  onSetAddrMan: function (grid, cName, empCode, empName) {
    var me = this;

    var arrayItems = [];

    var store = grid.getStore();
    store.each(function (record) {
      if (record.get('SELECT')) {
        var myObj = {
          EMPLOYEE_NO: record.get('EMPLOYEE_NO'), // 권한복사대상
          EMPLOYEE_NO2: empCode, // 권한복사할사용자
          OPMAN_CODE: gUserId,
          IUD: 'IU',
        };
        arrayItems.push(myObj);
      }
    });

    Ext.Ajax.request({
      url: Ext.manifest.api_url + '/com/CO/WCO300/jvFrmST111_COPY_AUTH_USER',
      method: 'POST',
      params: {
        data: Ext.util.JSON.encode(arrayItems),
      },
      success: function (response) {
        showToast('알림', '선택하신 사용자에게 새로운 권한이 부여 되었습니다.');
        me.onView();
      },
      failure: function () {
        Ext.Msg.alert(
          '알림',
          '사업장 권한 복사중에 문제가 발생하였습니다. <br><br>계속 문제가 발생할 경우 관리자에게 문의하세요.'
        );
        return;
      },
    });
  },

  onrendererPictuerColumn: function (value, meta, rec) {
    // 사진로드
    var me = this;

    var imageGubun = rec.get('EMP_IMAGE_GUBUN');
    var empNo = Ext.util.Format.trim(rec.get('EMPLOYEE_NO'));

    var date = getServerDateSync();
    var dateMsec = date.getTime();

    if (imageGubun == '0') {
      value =
        '<img src="resources/images/user.png" width="40" height="40" style="cursor:pointer;"/>';
    } else {
      value =
        '<img class="setUserImage" src="' +
        Ext.manifest.imageUrl +
        'userImage/' +
        empNo +
        '?' +
        dateMsec +
        '"  width="40" height="40" style="cursor:pointer;" onError=this.src="resources/images/user.png" />';
    }
    return value;
  },

  onExcel: function () {
    var me = this;

    var grid = me.getView().down('#grid_01');
    var sm = grid.getSelectionModel().getSelection()[0];

    if (!sm) {
      Ext.Msg.alert('알림', '제품을 선택하세요.');
      return;
    }

    var excelArray = [];

    excelArray.push(me.getView().down('#grid_01')); // 메인리스트
    excelArray.push(me.getView().down('#grid_02')); // 디테일리스트

    var win;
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
